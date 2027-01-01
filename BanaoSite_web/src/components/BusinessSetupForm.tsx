"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";
import { api } from "@/lib/api";
import type {
  BusinessInfo,
  TemplateCategory,
  TemplateRecord,
  UserRecord,
} from "@/lib/types";

const SETUP_CATEGORIES: Array<{ id: "all" | TemplateCategory; label: string }> = [
  { id: "all", label: "All Styles" },
  { id: "portfolio", label: "Portfolios" },
  { id: "clinic", label: "Clinics" },
  { id: "cafe", label: "Cafes" },
  { id: "salon", label: "Salons" },
  { id: "medical-store", label: "Retail & Medical" },
];

export function BusinessSetupForm({
  initialTemplateSlug = "clinic",
  initialUser = null,
}: {
  initialTemplateSlug?: string;
  initialUser?: UserRecord | null;
}) {
  const router = useRouter();
  const [templates, setTemplates] = useState<TemplateRecord[]>([]);
  const [templateFilter, setTemplateFilter] = useState<"all" | TemplateCategory>("all");
  const [selectedId, setSelectedId] = useState<string>("");
  const [subdomain, setSubdomain] = useState("");
  const [form, setForm] = useState<BusinessInfo>({
    businessName: "",
    tagline: "",
    category: "clinic",
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
    city: "",
    mapUrl: "",
    upiId: "",
    timings: "",
    leadName: "",
    leadRole: "",
    heroImage: "",
    galleryImages: [],
    servicesText: "",
  });
  const [user, setUser] = useState<UserRecord | null>(initialUser);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [{ templates: list }, meRes] = await Promise.all([
          api.listTemplates(),
          api.me().catch(() => null),
        ]);
        if (!active) return;
        setTemplates(list);
        if (meRes?.user) setUser(meRes.user);

        const match =
          list.find(
            (t) => t.slug === initialTemplateSlug || t.id === initialTemplateSlug,
          ) || list[0];
        if (match) {
          setSelectedId(match.id);
          setForm({ ...match.defaultBusinessInfo });
          setSubdomain(
            match.defaultBusinessInfo.businessName
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, "")
              .slice(0, 24),
          );
        }
      } catch (err) {
        if (active) setError((err as Error).message);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [initialTemplateSlug]);

  function handleSelectTemplate(tpl: TemplateRecord) {
    setSelectedId(tpl.id);
    setForm({ ...tpl.defaultBusinessInfo });
    setSubdomain(
      tpl.defaultBusinessInfo.businessName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 24),
    );
  }

  async function handleHeroUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!user) {
      setError("Please sign in first to upload a photo.");
      return;
    }
    setUploading(true);
    setError("");
    try {
      const uploaded = await api.uploadImage(file);
      setForm((prev) => ({ ...prev, heroImage: uploaded.url }));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!user) {
      setError("Please sign in with Google or Email OTP above before creating your website.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.createSite({
        templateId: selectedId,
        subdomain: subdomain.trim() || undefined,
        businessInfo: form,
      });
      router.push(`/builder/${res.site.id}`);
    } catch (err) {
      setError((err as Error).message);
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="bs-card p-8 text-center text-sm font-semibold">
        Loading templates &amp; business form...
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Step 1: Template choice */}
      <div className="bs-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
              Step 1
            </span>
            <h2 className="font-display text-2xl font-bold text-[var(--primary)]">
              Pick your business template
            </h2>
          </div>
          {!user ? (
            <div className="flex flex-wrap items-center gap-3">
              <GoogleSignInButton
                onSuccess={async () => {
                  const me = await api.me().catch(() => null);
                  if (me?.user) setUser(me.user);
                }}
                onError={(msg) => {
                  if (msg) setError(msg);
                }}
              />
              <Link
                href="/login"
                className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs font-bold text-[var(--primary)]"
              >
                Or Email OTP
              </Link>
            </div>
          ) : (
            <span className="rounded-xl bg-emerald-900/10 px-3 py-1.5 text-xs font-bold text-[var(--primary)]">
              Signed in as {user.email} ({user.plan})
            </span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-4 border-b border-[var(--border)] text-xs font-bold">
          {SETUP_CATEGORIES.map((cat) => {
            const count =
              cat.id === "all"
                ? templates.length
                : templates.filter((t) => t.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setTemplateFilter(cat.id)}
                className={`border-b-2 pb-2 transition ${
                  templateFilter === cat.id
                    ? "border-[#C42B1B] text-[var(--primary)]"
                    : "border-transparent text-[var(--muted)] hover:text-[var(--primary)]"
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {templates
            .filter(
              (tpl) =>
                templateFilter === "all" || tpl.category === templateFilter,
            )
            .map((tpl) => {
              const active = tpl.id === selectedId;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => handleSelectTemplate(tpl)}
                  className={`overflow-hidden rounded-2xl border text-left transition ${
                    active
                      ? "border-[#C42B1B] ring-2 ring-[#C42B1B]"
                      : "border-[var(--border)] hover:border-[var(--primary)]"
                  } bg-[var(--bg)]`}
                >
                  <img
                    src={tpl.thumbnail}
                    alt={tpl.name}
                    className="h-28 w-full object-cover"
                  />
                  <div className="p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-bold text-[var(--primary)]">
                        {tpl.name}
                      </p>
                      <span
                        className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                        style={{ backgroundColor: tpl.theme.accentColor }}
                      />
                    </div>
                    <p className="mt-0.5 text-xs capitalize text-[var(--muted)]">
                      {tpl.category.replace("-", " ")}
                    </p>
                  </div>
                </button>
              );
            })}
        </div>
      </div>

      {/* Step 2: Single Business Form */}
      <div className="bs-card p-6 sm:p-8">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
          Step 2
        </span>
        <h2 className="font-display text-2xl font-bold text-[var(--primary)]">
          Fill one form — we populate every section
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Your name, phone, WhatsApp, timings, services, UPI QR, and photos go into the entire website automatically.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-semibold">Business Name *</label>
            <input
              type="text"
              required
              value={form.businessName}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
              placeholder="e.g. Asha Dental Clinic"
              className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Website Subdomain *
            </label>
            <div className="flex items-center overflow-hidden rounded-xl border border-[var(--border)] bg-white">
              <input
                type="text"
                required
                value={subdomain}
                onChange={(e) =>
                  setSubdomain(
                    e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""),
                  )
                }
                placeholder="ashaclinic"
                className="w-full px-3.5 py-2.5 text-sm text-[#1C1F1D] outline-none"
              />
              <span className="shrink-0 bg-slate-100 px-3 py-2.5 text-xs font-semibold text-slate-600">
                .banaosite.in
              </span>
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-semibold">
              Short Tagline / What you do
            </label>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              placeholder="e.g. Gentle dental & family care in Indiranagar"
              className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">Phone Number *</label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 98450 11223"
              className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              WhatsApp Number (with 91)
            </label>
            <input
              type="tel"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              placeholder="919845011223"
              className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">City</label>
            <input
              type="text"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="Bengaluru / Pune / Jaipur"
              className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              UPI ID (for instant QR code)
            </label>
            <input
              type="text"
              value={form.upiId}
              onChange={(e) => setForm({ ...form, upiId: e.target.value })}
              placeholder="yourshop@upi"
              className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-semibold">Full Address</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Shop 4, Main Road, Near Metro Station..."
              className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">Google Maps Link</label>
            <input
              type="url"
              value={form.mapUrl}
              onChange={(e) => setForm({ ...form, mapUrl: e.target.value })}
              placeholder="https://maps.google.com/?q=..."
              className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Timings (separate slots with |)
            </label>
            <input
              type="text"
              value={form.timings}
              onChange={(e) => setForm({ ...form, timings: e.target.value })}
              placeholder="Mon-Sat: 9:30 AM - 8:30 PM | Sun: Closed"
              className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Owner / Lead Doctor Name
            </label>
            <input
              type="text"
              value={form.leadName}
              onChange={(e) => setForm({ ...form, leadName: e.target.value })}
              placeholder="Dr. Ananya Sharma"
              className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">
              Qualification / Role
            </label>
            <input
              type="text"
              value={form.leadRole}
              onChange={(e) => setForm({ ...form, leadRole: e.target.value })}
              placeholder="Chief Dental Surgeon (11 yrs exp.)"
              className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-semibold">
              Hero Photo URL or Upload
            </label>
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={form.heroImage}
                onChange={(e) => setForm({ ...form, heroImage: e.target.value })}
                placeholder="https://..."
                className="min-w-[220px] flex-1 rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
              />
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-semibold text-[var(--primary)]">
                <Upload className="h-4 w-4" />
                {uploading ? "Uploading..." : "Upload photo"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  onChange={handleHeroUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-semibold">
              Services / Menu / Catalogue (one per line: Name | Price | Short note)
            </label>
            <textarea
              rows={4}
              value={form.servicesText}
              onChange={(e) => setForm({ ...form, servicesText: e.target.value })}
              placeholder="General Consultation|₹400|Thorough OPD checkup"
              className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 font-mono text-xs text-[#1C1F1D]"
            />
          </div>
        </div>

        {error && (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-800">
            {error}
          </p>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[var(--muted)]">
            You can drag, drop, hide, or change any section in the editor next.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-[#C42B1B] px-7 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#a82214] disabled:opacity-60"
          >
            {submitting ? "Building your site..." : "Generate My Website"}
          </button>
        </div>
      </div>
    </form>
  );
}
