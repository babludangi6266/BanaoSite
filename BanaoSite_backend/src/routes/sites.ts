import { Router } from "express";
import crypto from "node:crypto";
import { z } from "zod";
import { store } from "../db/store.js";
import { hydrateTemplateData } from "../db/seedTemplates.js";
import {
  requireAuth,
  type AuthenticatedRequest,
} from "../middleware/auth.js";
import { sanitizeUnknown, slugifySubdomain } from "../utils/sanitize.js";
import type { BusinessInfo, PlanTier, PuckData, SiteTheme } from "../types.js";

const router = Router();

const PLAN_SITE_LIMITS: Record<PlanTier, number> = {
  free: 1,
  starter: 2,
  pro: 3,
};

const BusinessInfoSchema = z.object({
  businessName: z.string().min(2).max(120),
  tagline: z.string().max(240).default(""),
  category: z.enum(["clinic", "medical-store", "cafe", "portfolio", "salon"]),
  phone: z.string().min(5).max(30),
  whatsapp: z.string().max(30).default(""),
  email: z.string().max(120).default(""),
  address: z.string().max(240).default(""),
  city: z.string().max(80).default(""),
  mapUrl: z.string().max(500).default(""),
  upiId: z.string().max(100).default(""),
  timings: z.string().max(240).default("Mon-Sat: 9:30 AM - 8:30 PM"),
  leadName: z.string().max(120).default(""),
  leadRole: z.string().max(120).default(""),
  heroImage: z.string().max(600).default(""),
  galleryImages: z.array(z.string().max(600)).max(12).default([]),
  servicesText: z.string().max(4000).default(""),
});

const ThemeSchema = z.object({
  primaryColor: z.string().min(4).max(20),
  accentColor: z.string().min(4).max(20),
  bgColor: z.string().min(4).max(20),
  surfaceColor: z.string().min(4).max(20),
  textColor: z.string().min(4).max(20),
  fontPair: z.enum([
    "bricolage-inter",
    "serif-sans",
    "poppins-inter",
    "devanagari-clean",
  ]),
});

const CreateSiteSchema = z.object({
  templateId: z.string().min(1),
  subdomain: z.string().min(2).max(40).optional(),
  businessInfo: BusinessInfoSchema,
});

const UpdateSiteSchema = z.object({
  subdomain: z.string().min(2).max(40).optional(),
  businessInfo: BusinessInfoSchema.optional(),
  draft: z
    .object({
      content: z.array(
        z.object({
          type: z.string(),
          props: z.record(z.string(), z.unknown()),
        }),
      ),
      root: z.object({
        props: z.record(z.string(), z.unknown()),
      }),
      zones: z.record(z.string(), z.array(z.unknown())).optional(),
    })
    .optional(),
  theme: ThemeSchema.optional(),
  rehydrateFromBusinessInfo: z.boolean().optional(),
});

// Public endpoint to render a published site by subdomain (no editor/draft data leaked)
router.get("/public/:subdomain", async (req, res) => {
  const subdomain = slugifySubdomain(req.params.subdomain);
  const site = await store.getSiteBySubdomain(subdomain);
  if (!site || !site.published) {
    res.status(404).json({ error: "Published site not found" });
    return;
  }
  const owner = await store.findUserById(site.ownerId);
  res.json({
    site: {
      id: site.id,
      subdomain: site.subdomain,
      businessName: site.businessInfo.businessName,
      published: site.published,
      theme: site.theme,
      publishedAt: site.publishedAt,
      showBadge: !owner || owner.plan === "free",
    },
  });
});

// Authenticated owner endpoints
router.get("/", requireAuth, async (req: AuthenticatedRequest, res) => {
  const sites = await store.listSitesByOwner(req.user!.id);
  res.json({ sites });
});

router.post("/", requireAuth, async (req: AuthenticatedRequest, res) => {
  const parsed = CreateSiteSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "Invalid site details",
      issues: parsed.error.flatten(),
    });
    return;
  }

  const user = req.user!;
  const existingSites = await store.listSitesByOwner(user.id);
  const limit = PLAN_SITE_LIMITS[user.plan] ?? 1;
  if (existingSites.length >= limit) {
    res.status(403).json({
      error: `Your ${user.plan} plan allows up to ${limit} site(s). Upgrade your plan to create more.`,
    });
    return;
  }

  const template = await store.getTemplate(parsed.data.templateId);
  if (!template) {
    res.status(404).json({ error: "Selected template does not exist" });
    return;
  }

  const cleanInfo = sanitizeUnknown(parsed.data.businessInfo) as BusinessInfo;
  let subdomain = slugifySubdomain(
    parsed.data.subdomain || cleanInfo.businessName,
  );
  if (!subdomain || subdomain.length < 2) {
    subdomain = `shop-${crypto.randomUUID().slice(0, 6)}`;
  }

  const conflict = await store.getSiteBySubdomain(subdomain);
  if (conflict) {
    subdomain = `${subdomain.slice(0, 32)}-${crypto.randomUUID().slice(0, 4)}`;
  }

  const draft = hydrateTemplateData(template, cleanInfo);
  const now = new Date().toISOString();
  const site = await store.createSite({
    id: `site-${crypto.randomUUID().slice(0, 8)}`,
    ownerId: user.id,
    templateId: template.id,
    subdomain,
    businessInfo: cleanInfo,
    draft,
    published: null,
    theme: { ...template.theme },
    publishedAt: null,
    createdAt: now,
    updatedAt: now,
  });

  res.status(201).json({ site });
});

router.get("/:id", requireAuth, async (req: AuthenticatedRequest, res) => {
  const site = await store.getSiteById(String(req.params.id));
  if (!site) {
    res.status(404).json({ error: "Site not found" });
    return;
  }
  if (site.ownerId !== req.user!.id) {
    res.status(403).json({ error: "You do not own this site" });
    return;
  }
  res.json({ site });
});

router.put("/:id", requireAuth, async (req: AuthenticatedRequest, res) => {
  const site = await store.getSiteById(String(req.params.id));
  if (!site) {
    res.status(404).json({ error: "Site not found" });
    return;
  }
  if (site.ownerId !== req.user!.id) {
    res.status(403).json({ error: "You do not own this site" });
    return;
  }

  const parsed = UpdateSiteSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "Invalid site update payload",
      issues: parsed.error.flatten(),
    });
    return;
  }

  const patch: {
    subdomain?: string;
    businessInfo?: BusinessInfo;
    draft?: PuckData;
    theme?: SiteTheme;
  } = {};

  if (parsed.data.subdomain) {
    const cleanSub = slugifySubdomain(parsed.data.subdomain);
    if (cleanSub.length < 2) {
      res.status(400).json({ error: "Subdomain must be at least 2 characters" });
      return;
    }
    const existing = await store.getSiteBySubdomain(cleanSub);
    if (existing && existing.id !== site.id) {
      res.status(409).json({ error: "Subdomain is already taken" });
      return;
    }
    patch.subdomain = cleanSub;
  }

  if (parsed.data.businessInfo) {
    patch.businessInfo = sanitizeUnknown(
      parsed.data.businessInfo,
    ) as BusinessInfo;
    if (parsed.data.rehydrateFromBusinessInfo) {
      const tpl = await store.getTemplate(site.templateId);
      if (tpl) {
        patch.draft = hydrateTemplateData(tpl, patch.businessInfo);
      }
    }
  }

  if (parsed.data.draft && !patch.draft) {
    patch.draft = sanitizeUnknown(parsed.data.draft) as PuckData;
  }

  if (parsed.data.theme) {
    patch.theme = sanitizeUnknown(parsed.data.theme) as SiteTheme;
  }

  const updated = await store.updateSite(site.id, patch);
  res.json({ site: updated });
});

router.post("/:id/publish", requireAuth, async (req: AuthenticatedRequest, res) => {
  const site = await store.getSiteById(String(req.params.id));
  if (!site) {
    res.status(404).json({ error: "Site not found" });
    return;
  }
  if (site.ownerId !== req.user!.id) {
    res.status(403).json({ error: "You do not own this site" });
    return;
  }

  const updated = await store.updateSite(site.id, {
    published: JSON.parse(JSON.stringify(site.draft)),
    publishedAt: new Date().toISOString(),
  });
  res.json({ site: updated });
});

router.post("/:id/unpublish", requireAuth, async (req: AuthenticatedRequest, res) => {
  const site = await store.getSiteById(String(req.params.id));
  if (!site) {
    res.status(404).json({ error: "Site not found" });
    return;
  }
  if (site.ownerId !== req.user!.id) {
    res.status(403).json({ error: "You do not own this site" });
    return;
  }

  const updated = await store.updateSite(site.id, {
    published: null,
    publishedAt: null,
  });
  res.json({ site: updated });
});

router.delete("/:id", requireAuth, async (req: AuthenticatedRequest, res) => {
  const site = await store.getSiteById(String(req.params.id));
  if (!site) {
    res.status(404).json({ error: "Site not found" });
    return;
  }
  if (site.ownerId !== req.user!.id) {
    res.status(403).json({ error: "You do not own this site" });
    return;
  }

  await store.deleteSite(site.id);
  res.json({ ok: true });
});

export default router;
