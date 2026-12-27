import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import mongoose from "mongoose";
import type {
  EnquiryRecord,
  OtpChallenge,
  PlanTier,
  ReportRecord,
  SiteRecord,
  SubscriptionRecord,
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

const DATA_DIR = path.resolve(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

// Mongoose models (used only when MONGODB_URI is configured)
const UserSchema = new mongoose.Schema<UserRecord>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    plan: { type: String, enum: ["free", "starter", "pro"], default: "free" },
    createdAt: { type: String, required: true },
  },
  { versionKey: false },
);

const TemplateSchema = new mongoose.Schema<TemplateRecord>(
  {
    id: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    specialSections: { type: [String], default: [] },
    thumbnail: { type: String, required: true },
    theme: { type: mongoose.Schema.Types.Mixed, required: true },
    data: { type: mongoose.Schema.Types.Mixed, required: true },
    defaultBusinessInfo: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { versionKey: false },
);

const SiteSchema = new mongoose.Schema<SiteRecord>(
  {
    id: { type: String, required: true, unique: true },
    ownerId: { type: String, required: true, index: true },
    templateId: { type: String, required: true },
    subdomain: { type: String, required: true, unique: true },
    businessInfo: { type: mongoose.Schema.Types.Mixed, required: true },
    draft: { type: mongoose.Schema.Types.Mixed, required: true },
    published: { type: mongoose.Schema.Types.Mixed, default: null },
    theme: { type: mongoose.Schema.Types.Mixed, required: true },
    publishedAt: { type: String, default: null },
    createdAt: { type: String, required: true },
    updatedAt: { type: String, required: true },
  },
  { versionKey: false },
);

const EnquirySchema = new mongoose.Schema<EnquiryRecord>(
  {
    id: { type: String, required: true, unique: true },
    siteId: { type: String, required: true, index: true },
    subdomain: { type: String, required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    message: { type: String, required: true },
    date: { type: String, required: true },
  },
  { versionKey: false },
);

const SubscriptionSchema = new mongoose.Schema<SubscriptionRecord>(
  {
    id: { type: String, required: true, unique: true },
    userId: { type: String, required: true, index: true },
    plan: { type: String, enum: ["free", "starter", "pro"], required: true },
    billingCycle: { type: String, enum: ["monthly", "yearly"], required: true },
    razorpayId: { type: String, required: true },
    status: { type: String, enum: ["active", "cancelled"], default: "active" },
    expiry: { type: String, required: true },
    createdAt: { type: String, required: true },
  },
  { versionKey: false },
);

const ReportSchema = new mongoose.Schema<ReportRecord>(
  {
    id: { type: String, required: true, unique: true },
    subdomain: { type: String, required: true },
    reason: { type: String, required: true },
    details: { type: String, default: "" },
    createdAt: { type: String, required: true },
  },
  { versionKey: false },
);

const UserModel =
  (mongoose.models.User as mongoose.Model<UserRecord>) ||
  mongoose.model<UserRecord>("User", UserSchema);
const TemplateModel =
  (mongoose.models.Template as mongoose.Model<TemplateRecord>) ||
  mongoose.model<TemplateRecord>("Template", TemplateSchema);
const SiteModel =
  (mongoose.models.Site as mongoose.Model<SiteRecord>) ||
  mongoose.model<SiteRecord>("Site", SiteSchema);
const EnquiryModel =
  (mongoose.models.Enquiry as mongoose.Model<EnquiryRecord>) ||
  mongoose.model<EnquiryRecord>("Enquiry", EnquirySchema);
const SubscriptionModel =
  (mongoose.models.Subscription as mongoose.Model<SubscriptionRecord>) ||
  mongoose.model<SubscriptionRecord>("Subscription", SubscriptionSchema);
const ReportModel =
  (mongoose.models.Report as mongoose.Model<ReportRecord>) ||
  mongoose.model<ReportRecord>("Report", ReportSchema);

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
  private useMongo = false;
  private otpMap = new Map<string, OtpChallenge>();

  async init(): Promise<"mongodb" | "local"> {
    const mongoUri = process.env.MONGODB_URI?.trim();
    if (mongoUri) {
      try {
        await mongoose.connect(mongoUri);
        this.useMongo = true;
        await this.ensureMongoSeed();
        return "mongodb";
      } catch (err) {
        console.warn(
          "[store] Failed to connect to MONGODB_URI, falling back to local JSON store:",
          (err as Error).message,
        );
      }
    }

    this.ensureLocalFile();
    return "local";
  }

  getMode(): "mongodb" | "local" {
    return this.useMongo ? "mongodb" : "local";
  }

  private ensureLocalFile(): void {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      const seed = buildInitialSeed();
      fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), "utf-8");
    }
  }

  private readLocal(): LocalDbSchema {
    this.ensureLocalFile();
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(raw) as LocalDbSchema;
  }

  private writeLocal(data: LocalDbSchema): void {
    this.ensureLocalFile();
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  }

  private async ensureMongoSeed(): Promise<void> {
    const count = await TemplateModel.countDocuments();
    if (count === 0) {
      const seed = buildInitialSeed();
      await TemplateModel.insertMany(seed.templates);
      await UserModel.insertMany(seed.users);
      await SiteModel.insertMany(seed.sites);
      await EnquiryModel.insertMany(seed.enquiries);
      await SubscriptionModel.insertMany(seed.subscriptions);
    }
  }

  // OTP challenges (in-memory with 10 min TTL)
  setOtp(email: string, code: string): void {
    this.otpMap.set(email.toLowerCase(), {
      email: email.toLowerCase(),
      code,
      expiresAt: Date.now() + 10 * 60 * 1000,
    });
  }

  verifyOtp(email: string, code: string): boolean {
    const challenge = this.otpMap.get(email.toLowerCase());
    if (!challenge) return false;
    if (Date.now() > challenge.expiresAt) {
      this.otpMap.delete(email.toLowerCase());
      return false;
    }
    if (challenge.code !== code) return false;
    this.otpMap.delete(email.toLowerCase());
    return true;
  }

  // Users
  async findUserById(id: string): Promise<UserRecord | null> {
    if (this.useMongo) {
      return UserModel.findOne({ id }).lean<UserRecord>().exec();
    }
    return this.readLocal().users.find((u) => u.id === id) ?? null;
  }

  async findUserByEmail(email: string): Promise<UserRecord | null> {
    const normalized = email.toLowerCase();
    if (this.useMongo) {
      return UserModel.findOne({ email: normalized }).lean<UserRecord>().exec();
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
    if (this.useMongo) {
      await UserModel.create(user);
      return user;
    }
    const db = this.readLocal();
    db.users.push(user);
    this.writeLocal(db);
    return user;
  }

  async updateUserPlan(userId: string, plan: PlanTier): Promise<UserRecord | null> {
    if (this.useMongo) {
      return UserModel.findOneAndUpdate({ id: userId }, { plan }, { new: true })
        .lean<UserRecord>()
        .exec();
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
    if (this.useMongo) {
      const filter = category && category !== "all" ? { category } : {};
      return TemplateModel.find(filter).lean<TemplateRecord[]>().exec();
    }
    const all = this.readLocal().templates;
    if (!category || category === "all") return all;
    return all.filter((t) => t.category === category);
  }

  async getTemplate(idOrSlug: string): Promise<TemplateRecord | null> {
    if (this.useMongo) {
      return TemplateModel.findOne({
        $or: [{ id: idOrSlug }, { slug: idOrSlug }],
      })
        .lean<TemplateRecord>()
        .exec();
    }
    return (
      this.readLocal().templates.find(
        (t) => t.id === idOrSlug || t.slug === idOrSlug,
      ) ?? null
    );
  }

  // Sites
  async listSitesByOwner(ownerId: string): Promise<SiteRecord[]> {
    if (this.useMongo) {
      return SiteModel.find({ ownerId }).sort({ updatedAt: -1 }).lean<SiteRecord[]>().exec();
    }
    return this.readLocal()
      .sites.filter((s) => s.ownerId === ownerId)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  async getSiteById(id: string): Promise<SiteRecord | null> {
    if (this.useMongo) {
      return SiteModel.findOne({ id }).lean<SiteRecord>().exec();
    }
    return this.readLocal().sites.find((s) => s.id === id) ?? null;
  }

  async getSiteBySubdomain(subdomain: string): Promise<SiteRecord | null> {
    const normalized = subdomain.toLowerCase();
    if (this.useMongo) {
      return SiteModel.findOne({ subdomain: normalized }).lean<SiteRecord>().exec();
    }
    return this.readLocal().sites.find((s) => s.subdomain === normalized) ?? null;
  }

  async createSite(site: SiteRecord): Promise<SiteRecord> {
    if (this.useMongo) {
      await SiteModel.create(site);
      return site;
    }
    const db = this.readLocal();
    db.sites.push(site);
    this.writeLocal(db);
    return site;
  }

  async updateSite(id: string, patch: Partial<SiteRecord>): Promise<SiteRecord | null> {
    if (this.useMongo) {
      return SiteModel.findOneAndUpdate(
        { id },
        { ...patch, updatedAt: new Date().toISOString() },
        { new: true },
      )
        .lean<SiteRecord>()
        .exec();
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
    if (this.useMongo) {
      const res = await SiteModel.deleteOne({ id }).exec();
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
    if (this.useMongo) {
      await EnquiryModel.create(enquiry);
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
    if (this.useMongo) {
      return EnquiryModel.find({ siteId: { $in: Array.from(siteIds) } })
        .sort({ date: -1 })
        .lean<EnquiryRecord[]>()
        .exec();
    }
    return this.readLocal().enquiries.filter((e) => siteIds.has(e.siteId));
  }

  // Subscriptions
  async createSubscription(sub: SubscriptionRecord): Promise<SubscriptionRecord> {
    if (this.useMongo) {
      await SubscriptionModel.create(sub);
      return sub;
    }
    const db = this.readLocal();
    db.subscriptions.unshift(sub);
    this.writeLocal(db);
    return sub;
  }

  async getLatestSubscription(userId: string): Promise<SubscriptionRecord | null> {
    if (this.useMongo) {
      return SubscriptionModel.findOne({ userId })
        .sort({ createdAt: -1 })
        .lean<SubscriptionRecord>()
        .exec();
    }
    return (
      this.readLocal().subscriptions.find((s) => s.userId === userId) ?? null
    );
  }

  // Reports
  async createReport(report: ReportRecord): Promise<ReportRecord> {
    if (this.useMongo) {
      await ReportModel.create(report);
      return report;
    }
    const db = this.readLocal();
    db.reports.unshift(report);
    this.writeLocal(db);
    return report;
  }
}

export const store = new Store();
