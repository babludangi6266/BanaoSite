import { Router } from "express";
import crypto from "node:crypto";
import Razorpay from "razorpay";
import { z } from "zod";
import { store } from "../db/store.js";
import {
  requireAuth,
  type AuthenticatedRequest,
} from "../middleware/auth.js";

const router = Router();

const PLAN_PRICES_PAISE = {
  starter: { monthly: 24900, yearly: 19900 * 12 },
  pro: { monthly: 59900, yearly: 49900 * 12 },
} as const;

const CheckoutSchema = z.object({
  plan: z.enum(["starter", "pro"]),
  billingCycle: z.enum(["monthly", "yearly"]).default("yearly"),
});

const VerifySchema = z.object({
  plan: z.enum(["starter", "pro"]),
  billingCycle: z.enum(["monthly", "yearly"]).default("yearly"),
  razorpayOrderId: z.string().min(1),
  razorpayPaymentId: z.string().min(1),
  razorpaySignature: z.string().optional(),
});

function hasRazorpay(): boolean {
  return Boolean(
    process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET,
  );
}

router.get("/me", requireAuth, async (req: AuthenticatedRequest, res) => {
  const subscription = await store.getLatestSubscription(req.user!.id);
  res.json({ plan: req.user!.plan, subscription });
});

router.post("/checkout", requireAuth, async (req: AuthenticatedRequest, res) => {
  const parsed = CheckoutSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Choose starter or pro plan" });
    return;
  }

  const { plan, billingCycle } = parsed.data;
  const amount = PLAN_PRICES_PAISE[plan][billingCycle];

  if (hasRazorpay()) {
    const rzp = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });
    const order = await rzp.orders.create({
      amount,
      currency: "INR",
      receipt: `bs_${req.user!.id}_${Date.now()}`.slice(0, 40),
    });
    res.json({
      mode: "razorpay",
      keyId: process.env.RAZORPAY_KEY_ID,
      orderId: order.id,
      amount,
      currency: "INR",
      plan,
      billingCycle,
    });
    return;
  }

  // Local dev test checkout
  res.json({
    mode: "dev",
    orderId: `order_dev_${crypto.randomUUID().slice(0, 8)}`,
    amount,
    currency: "INR",
    plan,
    billingCycle,
  });
});

router.post("/verify", requireAuth, async (req: AuthenticatedRequest, res) => {
  const parsed = VerifySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid payment verification payload" });
    return;
  }

  const { plan, billingCycle, razorpayOrderId, razorpayPaymentId, razorpaySignature } =
    parsed.data;

  if (hasRazorpay()) {
    const expected = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest("hex");
    if (expected !== razorpaySignature) {
      res.status(400).json({ error: "Payment signature verification failed" });
      return;
    }
  }

  const days = billingCycle === "yearly" ? 365 : 30;
  const expiry = new Date(Date.now() + days * 86400 * 1000).toISOString();

  await store.updateUserPlan(req.user!.id, plan);
  const subscription = await store.createSubscription({
    id: `sub-${crypto.randomUUID().slice(0, 8)}`,
    userId: req.user!.id,
    plan,
    billingCycle,
    razorpayId: razorpayPaymentId,
    status: "active",
    expiry,
    createdAt: new Date().toISOString(),
  });

  res.json({ ok: true, plan, subscription });
});

export default router;
