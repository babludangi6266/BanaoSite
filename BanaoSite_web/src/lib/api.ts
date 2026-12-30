import type {
  BusinessInfo,
  EnquiryRecord,
  PlanTier,
  PuckData,
  SiteRecord,
  SiteTheme,
  SubscriptionRecord,
  TemplateRecord,
  UserRecord,
} from "./types";

export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://banaosite-api.babludangi2000.workers.dev"
    : "http://localhost:4000");

const TOKEN_STORAGE_KEY = "banaosite_auth_token";

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token: string | null): void {
  if (typeof window === "undefined") return;
  if (token) {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getStoredToken();
  const headers = new Headers(options.headers || {});
  if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });

  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(payload.error || `Request failed (${res.status})`);
  }
  return payload as T;
}

export const api = {
  // Auth
  requestOtp(email: string) {
    return apiFetch<{ ok: boolean; message: string; devOtp?: string }>(
      "/api/auth/request-otp",
      {
        method: "POST",
        body: JSON.stringify({ email }),
      },
    );
  },
  async verifyOtp(email: string, code: string, name?: string) {
    const data = await apiFetch<{ user: UserRecord; token: string }>(
      "/api/auth/verify-otp",
      {
        method: "POST",
        body: JSON.stringify({ email, code, name }),
      },
    );
    setStoredToken(data.token);
    return data;
  },
  async googleLogin(payload: { idToken?: string; email?: string; name?: string }) {
    const data = await apiFetch<{ user: UserRecord; token: string }>(
      "/api/auth/google",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    );
    setStoredToken(data.token);
    return data;
  },
  getPublicConfig() {
    return apiFetch<{
      googleClientId: string | null;
      razorpayKeyId: string | null;
      customDomainIp: string | null;
      customDomainCname: string;
    }>("/api/auth/config");
  },
  me() {
    return apiFetch<{ user: UserRecord; subscription: SubscriptionRecord | null }>(
      "/api/auth/me",
    );
  },
  async logout() {
    await apiFetch<{ ok: boolean }>("/api/auth/logout", { method: "POST" }).catch(
      () => {},
    );
    setStoredToken(null);
  },

  // Templates
  listTemplates(category?: string) {
    const q = category && category !== "all" ? `?category=${encodeURIComponent(category)}` : "";
    return apiFetch<{ templates: TemplateRecord[] }>(`/api/templates${q}`);
  },
  getTemplate(idOrSlug: string) {
    return apiFetch<{ template: TemplateRecord }>(
      `/api/templates/${encodeURIComponent(idOrSlug)}`,
    );
  },

  // Sites
  listSites() {
    return apiFetch<{ sites: SiteRecord[] }>("/api/sites");
  },
  createSite(payload: {
    templateId: string;
    subdomain?: string;
    businessInfo: BusinessInfo;
  }) {
    return apiFetch<{ site: SiteRecord }>("/api/sites", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  getSite(id: string) {
    return apiFetch<{ site: SiteRecord }>(`/api/sites/${encodeURIComponent(id)}`);
  },
  updateSite(
    id: string,
    payload: {
      subdomain?: string;
      businessInfo?: BusinessInfo;
      draft?: PuckData;
      theme?: SiteTheme;
      rehydrateFromBusinessInfo?: boolean;
    },
  ) {
    return apiFetch<{ site: SiteRecord }>(
      `/api/sites/${encodeURIComponent(id)}`,
      {
        method: "PUT",
        body: JSON.stringify(payload),
      },
    );
  },
  publishSite(id: string) {
    return apiFetch<{ site: SiteRecord }>(
      `/api/sites/${encodeURIComponent(id)}/publish`,
      { method: "POST" },
    );
  },
  unpublishSite(id: string) {
    return apiFetch<{ site: SiteRecord }>(
      `/api/sites/${encodeURIComponent(id)}/unpublish`,
      { method: "POST" },
    );
  },
  deleteSite(id: string) {
    return apiFetch<{ ok: boolean }>(`/api/sites/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  },
  setCustomDomain(id: string, domain: string) {
    return apiFetch<{ site: SiteRecord }>(
      `/api/sites/${encodeURIComponent(id)}/domain`,
      {
        method: "PUT",
        body: JSON.stringify({ domain }),
      },
    );
  },
  verifyCustomDomain(id: string) {
    return apiFetch<{
      site: SiteRecord;
      verified: boolean;
      records: { a: string[]; cname: string[] };
    }>(`/api/sites/${encodeURIComponent(id)}/domain/verify`, {
      method: "POST",
    });
  },
  removeCustomDomain(id: string) {
    return apiFetch<{ site: SiteRecord }>(
      `/api/sites/${encodeURIComponent(id)}/domain`,
      { method: "DELETE" },
    );
  },

  // Public site
  getPublicSite(subdomain: string) {
    return apiFetch<{
      site: {
        id: string;
        subdomain: string;
        businessName: string;
        published: PuckData;
        theme: SiteTheme;
        publishedAt: string | null;
        showBadge: boolean;
      };
    }>(`/api/sites/public/${encodeURIComponent(subdomain)}`);
  },

  // Enquiries & Reports
  listEnquiries() {
    return apiFetch<{ enquiries: EnquiryRecord[] }>("/api/enquiries");
  },
  submitEnquiry(payload: {
    subdomain: string;
    name: string;
    phone: string;
    message: string;
    website?: string;
  }) {
    return apiFetch<{ ok: boolean }>("/api/enquiries", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  reportSite(payload: { subdomain: string; reason: string; details: string }) {
    return apiFetch<{ ok: boolean }>("/api/enquiries/report", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  // Uploads
  uploadImage(file: File) {
    const formData = new FormData();
    formData.append("file", file);
    return apiFetch<{ url: string; storage: string }>("/api/uploads", {
      method: "POST",
      body: formData,
    });
  },

  // Subscriptions
  createCheckout(plan: Exclude<PlanTier, "free">, billingCycle: "monthly" | "yearly") {
    return apiFetch<{
      mode: "razorpay" | "dev";
      keyId?: string;
      orderId: string;
      amount: number;
      currency: string;
      plan: PlanTier;
      billingCycle: "monthly" | "yearly";
    }>("/api/subscriptions/checkout", {
      method: "POST",
      body: JSON.stringify({ plan, billingCycle }),
    });
  },
  verifyCheckout(payload: {
    plan: Exclude<PlanTier, "free">;
    billingCycle: "monthly" | "yearly";
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature?: string;
  }) {
    return apiFetch<{ ok: boolean; plan: PlanTier; subscription: SubscriptionRecord }>(
      "/api/subscriptions/verify",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    );
  },
};
