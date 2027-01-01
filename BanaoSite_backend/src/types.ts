export type PlanTier = "free" | "starter" | "pro";

export type TemplateCategory =
  | "clinic"
  | "medical-store"
  | "cafe"
  | "portfolio"
  | "salon";

export interface SiteTheme {
  primaryColor: string;
  accentColor: string;
  bgColor: string;
  surfaceColor: string;
  textColor: string;
  fontPair:
    | "bricolage-inter"
    | "serif-sans"
    | "poppins-inter"
    | "devanagari-clean"
    | "luxury-editorial"
    | "swiss-grotesk"
    | "cyber-mono";
  grain?: boolean;
}

export interface PuckBlock {
  type: string;
  props: Record<string, unknown>;
}

export interface PuckData {
  content: PuckBlock[];
  root: {
    props: Record<string, unknown>;
  };
  zones?: Record<string, PuckBlock[]>;
}

export interface BusinessInfo {
  businessName: string;
  tagline: string;
  category: TemplateCategory;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  mapUrl: string;
  upiId: string;
  timings: string;
  leadName: string;
  leadRole: string;
  heroImage: string;
  galleryImages: string[];
  servicesText: string;
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  plan: PlanTier;
  createdAt: string;
}

export interface TemplateRecord {
  id: string;
  slug: string;
  name: string;
  category: TemplateCategory;
  description: string;
  specialSections: string[];
  thumbnail: string;
  theme: SiteTheme;
  data: PuckData;
  defaultBusinessInfo: BusinessInfo;
}

export interface SiteRecord {
  id: string;
  ownerId: string;
  templateId: string;
  subdomain: string;
  customDomain?: string | null;
  customDomainStatus?: "pending" | "active" | null;
  businessInfo: BusinessInfo;
  draft: PuckData;
  published: PuckData | null;
  theme: SiteTheme;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryRecord {
  id: string;
  siteId: string;
  subdomain: string;
  name: string;
  phone: string;
  message: string;
  date: string;
}

export interface SubscriptionRecord {
  id: string;
  userId: string;
  plan: PlanTier;
  billingCycle: "monthly" | "yearly";
  razorpayId: string;
  status: "active" | "cancelled";
  expiry: string;
  createdAt: string;
}

export interface ReportRecord {
  id: string;
  subdomain: string;
  reason: string;
  details: string;
  createdAt: string;
}

export interface OtpChallenge {
  email: string;
  code: string;
  expiresAt: number;
}
