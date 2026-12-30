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
  idToken: z.string().min(20).optional(),
  email: z.string().email().optional(),
  name: z.string().min(1).max(80).optional(),
});

interface GoogleTokenInfo {
  aud?: string;
  email?: string;
  email_verified?: string | boolean;
  name?: string;
  exp?: string;
}

async function verifyGoogleIdToken(
  idToken: string,
): Promise<{ email: string; name?: string }> {
  const res = await fetch(
    `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`,
  );
  if (!res.ok) {
    throw new Error("Invalid Google sign-in token");
  }

  const info = (await res.json()) as GoogleTokenInfo;
  const expectedClientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const isProd = process.env.NODE_ENV === "production";

  if (isProd && !expectedClientId) {
    throw new Error("GOOGLE_CLIENT_ID is not configured on the backend");
  }
  if (expectedClientId && info.aud !== expectedClientId) {
    throw new Error("Google token audience mismatch");
  }
  if (
    !info.email ||
    (info.email_verified !== "true" && info.email_verified !== true)
  ) {
    throw new Error("Google account email is not verified");
  }
  if (info.exp && Number(info.exp) * 1000 < Date.now()) {
    throw new Error("Google sign-in token has expired");
  }

  return {
    email: info.email,
    name: info.name,
  };
}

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
    res.status(400).json({ error: "Invalid Google authentication request" });
    return;
  }

  try {
    let email: string;
    let name: string | undefined;

    if (parsed.data.idToken) {
      const verified = await verifyGoogleIdToken(parsed.data.idToken);
      email = verified.email;
      name = verified.name;
    } else if (
      process.env.NODE_ENV !== "production" &&
      !process.env.GOOGLE_CLIENT_ID &&
      parsed.data.email
    ) {
      email = parsed.data.email;
      name = parsed.data.name;
    } else {
      res.status(400).json({ error: "Google ID token is required" });
      return;
    }

    const user = await store.createOrGetUser(email, name);
    const token = signAuthToken(user.id);
    setAuthCookie(res, token);
    res.json({ user, token });
  } catch (err) {
    res.status(401).json({
      error: (err as Error).message || "Google authentication failed",
    });
  }
});

router.get("/config", (_req, res) => {
  res.json({
    googleClientId: process.env.GOOGLE_CLIENT_ID?.trim() || null,
    razorpayKeyId: process.env.RAZORPAY_KEY_ID?.trim() || null,
    demoLoginEnabled:
      process.env.NODE_ENV !== "production" ||
      process.env.ALLOW_DEMO_LOGIN === "true",
  });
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
