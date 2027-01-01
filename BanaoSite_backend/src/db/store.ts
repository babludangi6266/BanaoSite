import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { MongoClient, type Db, type Filter } from "mongodb";
import type {
  EnquiryRecord,
  OtpChallenge,
  PlanTier,
  ReportRecord,
  SiteRecord,
  SubscriptionRecord,
  TemplateCategory,
  TemplateRecord,
  UserRecord,
} from "../types.js";
import { buildSeedTemplates, hydrateTemplateData } from "./seedTemplates.js";

interface LocalDbSchema {
  users: UserRecord[];
  templates: TemplateRecord[];
  sites: SiteRecord[];
  enquiries: EnquiryRecord[];
  subscriptions: SubscriptionRecord[];
  reports: ReportRecord[];
}

function buildInitialSeed(): LocalDbSchema {
  const now = new Date().toISOString();
  const templates = buildSeedTemplates();
  const demoUser: UserRecord = {
    id: "usr-demo-1",
    name: "Demo Business Owner",
    email: "demo@banaosite.in",
    plan: "pro",
    createdAt: now,
  };

  const clinicTpl = templates[0];
  const cafeTpl = templates[2];
  const demoClinicData = hydrateTemplateData(clinicTpl, clinicTpl.defaultBusinessInfo);
  const demoCafeData = hydrateTemplateData(cafeTpl, cafeTpl.defaultBusinessInfo);

  const demoSites: SiteRecord[] = [
    {
      id: "site-citycare",
      ownerId: demoUser.id,
      templateId: clinicTpl.id,
      subdomain: "citycare",
      businessInfo: clinicTpl.defaultBusinessInfo,
      draft: demoClinicData,
      published: demoClinicData,
      theme: clinicTpl.theme,
      publishedAt: now,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "site-banyancafe",
      ownerId: demoUser.id,
      templateId: cafeTpl.id,
      subdomain: "banyancafe",
      businessInfo: cafeTpl.defaultBusinessInfo,
      draft: demoCafeData,
      published: demoCafeData,
      theme: cafeTpl.theme,
      publishedAt: now,
      createdAt: now,
      updatedAt: now,
    },
  ];

  const demoEnquiries: EnquiryRecord[] = [
    {
      id: "enq-demo-1",
      siteId: "site-citycare",
      subdomain: "citycare",
      name: "Karthik Rao",
      phone: "+91 98451 22334",
      message: "Looking for a dental cleaning slot this Saturday morning at 10 AM.",
      date: now,
    },
    {
      id: "enq-demo-2",
      siteId: "site-banyancafe",
      subdomain: "banyancafe",
      name: "Divya Menon",
      phone: "+91 99001 88776",
      message: "Can we reserve a table for 6 people on Sunday at 5 PM?",
      date: now,
    },
  ];

  return {
    users: [demoUser],
    templates,
    sites: demoSites,
    enquiries: demoEnquiries,
    subscriptions: [
      {
        id: "sub-demo-1",
        userId: demoUser.id,
        plan: "pro",
        billingCycle: "yearly",
        razorpayId: "demo_seed_pro",
        status: "active",
        expiry: new Date(Date.now() + 365 * 86400 * 1000).toISOString(),
        createdAt: now,
      },
    ],
    reports: [],
  };
}

class Store {
  private client: MongoClient | null = null;
  private db: Db | null = null;
  private seededMongo = false;
  private initPromise: Promise<"mongodb" | "local"> | null = null;
  private otpMap = new Map<string, OtpChallenge>();

  private getLocalPaths() {
    const dataDir = path.resolve(process.cwd(), "data");
    return {
      dataDir,
      dbFile: path.join(dataDir, "db.json"),
    };
  }

  async ensureInitialized(): Promise<"mongodb" | "local"> {
    if (this.db) return "mongodb";
    if (!this.initPromise) {
      this.initPromise = this.init().catch((err) => {
        this.initPromise = null;
        throw err;
      });
    }
    return this.initPromise;
  }

  async init(): Promise<"mongodb" | "local"> {
    const mongoUri = process.env.MONGODB_URI?.trim();
    const isWorker = process.env.CLOUDFLARE_WORKER === "true";

    if (mongoUri) {
      try {
        if (!this.client) {
          this.client = new MongoClient(mongoUri, {
            serverSelectionTimeoutMS: 8000,
            maxPoolSize: isWorker ? 3 : 10,
          });
          await this.client.connect();
        }
        this.db = this.client.db();
        if (!this.seededMongo) {
          await this.ensureMongoSeed(this.db);
          this.seededMongo = true;
        }
        return "mongodb";
      } catch (err) {
        this.client = null;
        this.db = null;
        if (isWorker) {
          throw new Error(
            `MongoDB connection failed on Worker: ${(err as Error).message}`,
          );
        }
        console.warn(
          "[store] Failed to connect to MONGODB_URI, falling back to local JSON store:",
          (err as Error).message,
        );
      }
    } else if (isWorker) {
      throw new Error(
        "MONGODB_URI secret is required when running on Cloudflare Workers",
      );
    }

    this.ensureLocalFile();
    return "local";
  }

  getMode(): "mongodb" | "local" {
    return this.db ? "mongodb" : "local";
  }

  private ensureLocalFile(): void {
    const { dataDir, dbFile } = this.getLocalPaths();
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(dbFile)) {
      const seed = buildInitialSeed();
      fs.writeFileSync(dbFile, JSON.stringify(seed, null, 2), "utf-8");
    }
  }

  private templatesNeedSync(existing: TemplateRecord[], latest: TemplateRecord[]): boolean {
    if (existing.length !== latest.length) return true;
    const byId = new Map(existing.map((t) => [t.id, t]));
    return latest.some((tpl) => {
      const curr = byId.get(tpl.id);
      if (!curr) return true;
      return (
        curr.theme?.primaryColor !== tpl.theme.primaryColor ||
        curr.theme?.accentColor !== tpl.theme.accentColor ||
        curr.theme?.bgColor !== tpl.theme.bgColor ||
        curr.theme?.fontPair !== tpl.theme.fontPair ||
        (curr.data?.content?.length ?? 0) !== tpl.data.content.length
      );
    });
  }

  private readLocal(): LocalDbSchema {
    this.ensureLocalFile();
    const { dbFile } = this.getLocalPaths();
    const raw = fs.readFileSync(dbFile, "utf-8");
    const parsed = JSON.parse(raw) as LocalDbSchema;
    const latest = buildSeedTemplates();
    if (this.templatesNeedSync(parsed.templates, latest)) {
      parsed.templates = latest;
      this.writeLocal(parsed);
    }
    return parsed;
  }

  private writeLocal(data: LocalDbSchema): void {
    this.ensureLocalFile();
    const { dbFile } = this.getLocalPaths();
    fs.writeFileSync(dbFile, JSON.stringify(data, null, 2), "utf-8");
  }

  private async ensureMongoSeed(db: Db): Promise<void> {
    const seed = buildInitialSeed();
    const count = await db.collection("templates").countDocuments();
    if (count === 0) {
      await db.collection("templates").insertMany(seed.templates);
      await db.collection("users").insertMany(seed.users);
      await db.collection("sites").insertMany(seed.sites);
      await db.collection("enquiries").insertMany(seed.enquiries);
      await db.collection("subscriptions").insertMany(seed.subscriptions);
      return;
    }

    // Sync new or upgraded built-in templates into MongoDB (never touches user sites)
    const existing = await db
      .collection<TemplateRecord>("templates")
      .find({}, { projection: { _id: 0, id: 1, theme: 1, "data.content.type": 1 } })
      .toArray();
    const sample = existing.find((t) => t.id === "tpl-clinic");
    const hasScrollReel = sample?.data?.content?.some(
      (b) => b.type === "ScrollReel",
    );

    if (!hasScrollReel || this.templatesNeedSync(existing, seed.templates)) {
      for (const tpl of seed.templates) {
        await db
          .collection<TemplateRecord>("templates")
          .updateOne({ id: tpl.id }, { $set: tpl }, { upsert: true });
      }
    }
  }

  // OTP challenges (MongoDB when connected, in-memory fallback locally)
  async setOtp(email: string, code: string): Promise<void> {
    const normalized = email.toLowerCase();
    const expiresAt = Date.now() + 10 * 60 * 1000;
    if (this.db) {
      await this.db
        .collection<OtpChallenge>("otpchallenges")
        .updateOne(
          { email: normalized },
          { $set: { email: normalized, code, expiresAt } },
          { upsert: true },
        );
      return;
    }
    this.otpMap.set(normalized, { email: normalized, code, expiresAt });
  }

  async verifyOtp(email: string, code: string): Promise<boolean> {
    const normalized = email.toLowerCase();
    if (this.db) {
      const col = this.db.collection<OtpChallenge>("otpchallenges");
      const challenge = await col.findOne({ email: normalized });
      if (!challenge) return false;
      if (Date.now() > challenge.expiresAt) {
        await col.deleteOne({ email: normalized });
        return false;
      }
      if (challenge.code !== code) return false;
      await col.deleteOne({ email: normalized });
      return true;
    }
    const challenge = this.otpMap.get(normalized);
    if (!challenge) return false;
    if (Date.now() > challenge.expiresAt) {
      this.otpMap.delete(normalized);
      return false;
    }
    if (challenge.code !== code) return false;
    this.otpMap.delete(normalized);
    return true;
  }

  // Users
  async findUserById(id: string): Promise<UserRecord | null> {
    if (this.db) {
      return this.db
        .collection<UserRecord>("users")
        .findOne({ id }, { projection: { _id: 0 } });
    }
    return this.readLocal().users.find((u) => u.id === id) ?? null;
  }

  async findUserByEmail(email: string): Promise<UserRecord | null> {
    const normalized = email.toLowerCase();
    if (this.db) {
      return this.db
        .collection<UserRecord>("users")
        .findOne({ email: normalized }, { projection: { _id: 0 } });
    }
    return this.readLocal().users.find((u) => u.email.toLowerCase() === normalized) ?? null;
  }

  async createOrGetUser(email: string, name?: string): Promise<UserRecord> {
    const normalized = email.toLowerCase();
    const existing = await this.findUserByEmail(normalized);
    if (existing) return existing;

    const user: UserRecord = {
      id: `usr-${crypto.randomUUID().slice(0, 8)}`,
      name: name?.trim() || normalized.split("@")[0],
      email: normalized,
      plan: "free",
      createdAt: new Date().toISOString(),
    };
    if (this.db) {
      await this.db.collection<UserRecord>("users").insertOne({ ...user });
      return user;
    }
    const db = this.readLocal();
    db.users.push(user);
    this.writeLocal(db);
    return user;
  }

  async updateUserPlan(userId: string, plan: PlanTier): Promise<UserRecord | null> {
    if (this.db) {
      return this.db
        .collection<UserRecord>("users")
        .findOneAndUpdate(
          { id: userId },
          { $set: { plan } },
          { returnDocument: "after", projection: { _id: 0 } },
        );
    }
    const db = this.readLocal();
    const user = db.users.find((u) => u.id === userId);
    if (!user) return null;
    user.plan = plan;
    this.writeLocal(db);
    return user;
  }

  // Templates
  async listTemplates(category?: string): Promise<TemplateRecord[]> {
    if (this.db) {
      const filter: Filter<TemplateRecord> =
        category && category !== "all"
          ? { category: category as TemplateCategory }
          : {};
      return this.db
        .collection<TemplateRecord>("templates")
        .find(filter, { projection: { _id: 0 } })
        .toArray();
    }
    const all = this.readLocal().templates;
    if (!category || category === "all") return all;
    return all.filter((t) => t.category === category);
  }

  async getTemplate(idOrSlug: string): Promise<TemplateRecord | null> {
    if (this.db) {
      return this.db
        .collection<TemplateRecord>("templates")
        .findOne(
          { $or: [{ id: idOrSlug }, { slug: idOrSlug }] },
          { projection: { _id: 0 } },
        );
    }
    return (
      this.readLocal().templates.find(
        (t) => t.id === idOrSlug || t.slug === idOrSlug,
      ) ?? null
    );
  }

  // Sites
  async listSitesByOwner(ownerId: string): Promise<SiteRecord[]> {
    if (this.db) {
      return this.db
        .collection<SiteRecord>("sites")
        .find({ ownerId }, { projection: { _id: 0 } })
        .sort({ updatedAt: -1 })
        .toArray();
    }
    return this.readLocal()
      .sites.filter((s) => s.ownerId === ownerId)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  async getSiteById(id: string): Promise<SiteRecord | null> {
    if (this.db) {
      return this.db
        .collection<SiteRecord>("sites")
        .findOne({ id }, { projection: { _id: 0 } });
    }
    return this.readLocal().sites.find((s) => s.id === id) ?? null;
  }

  async getSiteBySubdomain(subdomain: string): Promise<SiteRecord | null> {
    const normalized = subdomain.toLowerCase();
    if (this.db) {
      return this.db
        .collection<SiteRecord>("sites")
        .findOne({ subdomain: normalized }, { projection: { _id: 0 } });
    }
    return this.readLocal().sites.find((s) => s.subdomain === normalized) ?? null;
  }

  async getSiteByCustomDomain(domain: string): Promise<SiteRecord | null> {
    const normalized = domain.trim().toLowerCase().replace(/^www\./, "");
    if (!normalized) return null;
    if (this.db) {
      return this.db
        .collection<SiteRecord>("sites")
        .findOne({ customDomain: normalized }, { projection: { _id: 0 } });
    }
    return (
      this.readLocal().sites.find(
        (s) => (s.customDomain || "").toLowerCase() === normalized,
      ) ?? null
    );
  }

  async getSiteBySubdomainOrDomain(identifier: string): Promise<SiteRecord | null> {
    const raw = identifier.trim().toLowerCase().replace(/^www\./, "");
    if (!raw) return null;
    const sub = raw.replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
    if (this.db) {
      return this.db
        .collection<SiteRecord>("sites")
        .findOne(
          { $or: [{ subdomain: sub }, { customDomain: raw }] },
          { projection: { _id: 0 } },
        );
    }
    return (
      this.readLocal().sites.find(
        (s) =>
          s.subdomain === sub ||
          (s.customDomain || "").toLowerCase() === raw,
      ) ?? null
    );
  }

  async createSite(site: SiteRecord): Promise<SiteRecord> {
    if (this.db) {
      await this.db.collection<SiteRecord>("sites").insertOne({ ...site });
      return site;
    }
    const db = this.readLocal();
    db.sites.push(site);
    this.writeLocal(db);
    return site;
  }

  async updateSite(id: string, patch: Partial<SiteRecord>): Promise<SiteRecord | null> {
    if (this.db) {
      return this.db
        .collection<SiteRecord>("sites")
        .findOneAndUpdate(
          { id },
          { $set: { ...patch, updatedAt: new Date().toISOString() } },
          { returnDocument: "after", projection: { _id: 0 } },
        );
    }
    const db = this.readLocal();
    const idx = db.sites.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    db.sites[idx] = {
      ...db.sites[idx],
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    this.writeLocal(db);
    return db.sites[idx];
  }

  async deleteSite(id: string): Promise<boolean> {
    if (this.db) {
      const res = await this.db.collection<SiteRecord>("sites").deleteOne({ id });
      return res.deletedCount > 0;
    }
    const db = this.readLocal();
    const before = db.sites.length;
    db.sites = db.sites.filter((s) => s.id !== id);
    if (db.sites.length === before) return false;
    this.writeLocal(db);
    return true;
  }

  // Enquiries
  async createEnquiry(enquiry: EnquiryRecord): Promise<EnquiryRecord> {
    if (this.db) {
      await this.db.collection<EnquiryRecord>("enquiries").insertOne({ ...enquiry });
      return enquiry;
    }
    const db = this.readLocal();
    db.enquiries.unshift(enquiry);
    this.writeLocal(db);
    return enquiry;
  }

  async listEnquiriesForOwner(ownerId: string): Promise<EnquiryRecord[]> {
    const sites = await this.listSitesByOwner(ownerId);
    const siteIds = new Set(sites.map((s) => s.id));
    if (this.db) {
      return this.db
        .collection<EnquiryRecord>("enquiries")
        .find({ siteId: { $in: Array.from(siteIds) } }, { projection: { _id: 0 } })
        .sort({ date: -1 })
        .toArray();
    }
    return this.readLocal().enquiries.filter((e) => siteIds.has(e.siteId));
  }

  // Subscriptions
  async createSubscription(sub: SubscriptionRecord): Promise<SubscriptionRecord> {
    if (this.db) {
      await this.db
        .collection<SubscriptionRecord>("subscriptions")
        .insertOne({ ...sub });
      return sub;
    }
    const db = this.readLocal();
    db.subscriptions.unshift(sub);
    this.writeLocal(db);
    return sub;
  }

  async getLatestSubscription(userId: string): Promise<SubscriptionRecord | null> {
    if (this.db) {
      return this.db
        .collection<SubscriptionRecord>("subscriptions")
        .findOne(
          { userId },
          { sort: { createdAt: -1 }, projection: { _id: 0 } },
        );
    }
    return (
      this.readLocal().subscriptions.find((s) => s.userId === userId) ?? null
    );
  }

  // Reports
  async createReport(report: ReportRecord): Promise<ReportRecord> {
    if (this.db) {
      await this.db.collection<ReportRecord>("reports").insertOne({ ...report });
      return report;
    }
    const db = this.readLocal();
    db.reports.unshift(report);
    this.writeLocal(db);
    return report;
  }
}

export const store = new Store();
