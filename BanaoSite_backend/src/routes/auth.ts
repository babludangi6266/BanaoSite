import { Router } from "express";
import crypto from "node:crypto";
import { z } from "zod";
import { store } from "../db/store.js";
import {
  requireAuth,
  signAuthToken,
  type AuthenticatedRequest,
} from "../middleware/auth.js";

const router = Router();

const RequestOtpSchema = z.object({
  email: z.string().email(),
});

const VerifyOtpSchema = z.object({
  email: z.string().email(),
  code: z.string().length(6),
  name: z.string().min(1).max(80).optional(),
});

const GoogleAuthSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(80).optional(),
});

function setAuthCookie(res: import("express").Response, token: string): void {
  const isProd = process.env.NODE_ENV === "production";
  res.cookie("banaosite_token", token, {
    httpOnly: true,
    sameSite: isProd ? "none" : "lax",
    secure: isProd,
    maxAge: 14 * 24 * 60 * 60 * 1000,
  });
}

router.post("/request-otp", async (req, res) => {
  const parsed = RequestOtpSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please enter a valid email address" });
    return;
  }

  const code = String(crypto.randomInt(100000, 999999));
  await store.setOtp(parsed.data.email, code);

  const isDev = process.env.NODE_ENV !== "production";
  console.log(`[auth] OTP for ${parsed.data.email}: ${code}`);

  res.json({
    ok: true,
    message: "6-digit verification code generated.",
    ...(isDev ? { devOtp: code } : {}),
  });
});

router.post("/verify-otp", async (req, res) => {
  const parsed = VerifyOtpSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Valid email and 6-digit OTP are required" });
    return;
  }

  const valid = await store.verifyOtp(parsed.data.email, parsed.data.code);
  if (!valid) {
    res.status(400).json({ error: "Invalid or expired OTP code" });
    return;
  }

  const user = await store.createOrGetUser(parsed.data.email, parsed.data.name);
  const token = signAuthToken(user.id);
  setAuthCookie(res, token);
  res.json({ user, token });
});

router.post("/demo", async (_req, res) => {
  const allowDemo =
    process.env.NODE_ENV !== "production" ||
    process.env.ALLOW_DEMO_LOGIN === "true";
  if (!allowDemo) {
    res.status(403).json({ error: "Demo login is disabled in production" });
    return;
  }

  const user = await store.createOrGetUser(
    "demo@banaosite.in",
    "Demo Business Owner",
  );
  const token = signAuthToken(user.id);
  setAuthCookie(res, token);
  res.json({ user, token });
});

router.post("/google", async (req, res) => {
  const parsed = GoogleAuthSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Google profile email is required" });
    return;
  }
  const user = await store.createOrGetUser(parsed.data.email, parsed.data.name);
  const token = signAuthToken(user.id);
  setAuthCookie(res, token);
  res.json({ user, token });
});

router.get("/me", requireAuth, async (req: AuthenticatedRequest, res) => {
  const subscription = await store.getLatestSubscription(req.user!.id);
  res.json({ user: req.user, subscription });
});

router.post("/logout", (_req, res) => {
  res.clearCookie("banaosite_token");
  res.json({ ok: true });
});

export default router;
