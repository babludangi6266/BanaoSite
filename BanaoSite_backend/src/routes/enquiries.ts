import { Router, type NextFunction, type Request, type Response } from "express";
import crypto from "node:crypto";
import { z } from "zod";
import { store } from "../db/store.js";
import {
  requireAuth,
  type AuthenticatedRequest,
} from "../middleware/auth.js";
import { sanitizeText } from "../utils/sanitize.js";

const router = Router();

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function publicEnquiryLimiter(req: Request, res: Response, next: NextFunction): void {
  const key =
    (req.headers["cf-connecting-ip"] as string) ||
    req.ip ||
    req.socket?.remoteAddress ||
    "unknown";
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const max = 15;

  const entry = rateBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    next();
    return;
  }

  if (entry.count >= max) {
    res.status(429).json({
      error: "Too many enquiries sent. Please wait a few minutes.",
    });
    return;
  }

  entry.count += 1;
  next();
}

const CreateEnquirySchema = z.object({
  subdomain: z.string().min(2).max(40),
  name: z.string().min(2).max(80),
  phone: z.string().min(6).max(24),
  message: z.string().min(2).max(600),
  website: z.string().optional(), // Honeypot field: bots fill this, humans leave it blank
});

const CreateReportSchema = z.object({
  subdomain: z.string().min(2).max(40),
  reason: z.string().min(3).max(120),
  details: z.string().max(600).default(""),
});

router.post("/", publicEnquiryLimiter, async (req, res) => {
  const parsed = CreateEnquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please fill name, phone, and message" });
    return;
  }

  // Honeypot spam protection
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    res.status(201).json({ ok: true });
    return;
  }

  const site = await store.getSiteBySubdomain(parsed.data.subdomain);
  if (!site || !site.published) {
    res.status(404).json({ error: "Target site not found" });
    return;
  }

  const enquiry = await store.createEnquiry({
    id: `enq-${crypto.randomUUID().slice(0, 8)}`,
    siteId: site.id,
    subdomain: site.subdomain,
    name: sanitizeText(parsed.data.name),
    phone: sanitizeText(parsed.data.phone),
    message: sanitizeText(parsed.data.message),
    date: new Date().toISOString(),
  });

  res.status(201).json({ ok: true, enquiry });
});

router.get("/", requireAuth, async (req: AuthenticatedRequest, res) => {
  const enquiries = await store.listEnquiriesForOwner(req.user!.id);
  res.json({ enquiries });
});

router.post("/report", publicEnquiryLimiter, async (req, res) => {
  const parsed = CreateReportSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Reason and subdomain are required" });
    return;
  }

  const report = await store.createReport({
    id: `rep-${crypto.randomUUID().slice(0, 8)}`,
    subdomain: sanitizeText(parsed.data.subdomain),
    reason: sanitizeText(parsed.data.reason),
    details: sanitizeText(parsed.data.details),
    createdAt: new Date().toISOString(),
  });

  res.status(201).json({ ok: true, reportId: report.id });
});

export default router;
