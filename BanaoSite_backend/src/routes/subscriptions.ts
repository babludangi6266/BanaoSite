import { Router } from "express";
import crypto from "node:crypto";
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

function getRazorpayKeys(): { keyId: string; keySecret: string } | null {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
  if (!keyId || !keySecret) return null;
  return { keyId, keySecret };
}

function timingSafeHexEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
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
  if (!Number.isFinite(amount) || amount < 100) {
    res.status(400).json({ error: "Minimum order amount is 100 paise" });
    return;
  }

  const keys = getRazorpayKeys();
  if (keys) {
    try {
      const auth = Buffer.from(`${keys.keyId}:${keys.keySecret}`).toString(
        "base64",
      );
      const receipt = `bs_${req.user!.id}_${Date.now()}`.slice(0, 40);
      const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount,
          currency: "INR",
          receipt,
        }),
      });

      const order = (await rzpRes.json()) as {
        id?: string;
        amount?: number;
        currency?: string;
        error?: { description?: string };
      };

      if (!rzpRes.ok || !order.id) {
        res.status(500).json({
          error:
            order.error?.description ||
            "Failed to create Razorpay order",
        });
        return;
      }

      res.json({
        mode: "razorpay",
        keyId: keys.keyId,
        orderId: order.id,
        amount: order.amount ?? amount,
        currency: order.currency ?? "INR",
        plan,
        billingCycle,
      });
      return;
    } catch (err) {
      res.status(500).json({
        error:
          (err as Error).message || "Unable to reach Razorpay Orders API",
      });
      return;
    }
  }

  // Local dev fallback when Razorpay keys are not configured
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

  const {
    plan,
    billingCycle,
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature,
  } = parsed.data;

  const keys = getRazorpayKeys();
  if (keys) {
    if (!razorpaySignature?.trim()) {
      res.status(400).json({ error: "Missing Razorpay payment signature" });
      return;
    }
    const expected = crypto
      .createHmac("sha256", keys.keySecret)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest("hex");

    if (!timingSafeHexEqual(expected, razorpaySignature.trim())) {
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
