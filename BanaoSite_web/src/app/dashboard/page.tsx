"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  CreditCard,
  Globe,
  Inbox,
  LayoutGrid,
  LogOut,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";
import { SiteCard } from "@/components/dashboard/SiteCard";
import { DomainsPanel } from "@/components/dashboard/DomainsPanel";
import { EnquiriesPanel } from "@/components/dashboard/EnquiriesPanel";
import {
  ConfirmDeleteModal,
  CustomDomainModal,
  QuickEditSiteModal,
  ShareQrModal,
} from "@/components/dashboard/DashboardModals";
import { api } from "@/lib/api";
import type {
  EnquiryRecord,
  PlanTier,
  SiteRecord,
  SubscriptionRecord,
  UserRecord,
} from "@/lib/types";

type DashTab = "sites" | "domains" | "enquiries" | "account";

const PLAN_LIMITS: Record<PlanTier, number> = {
  free: 1,
  starter: 2,
  pro: 3,
};

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserRecord | null>(null);
  const [subscription, setSubscription] = useState<SubscriptionRecord | null>(null);
  const [sites, setSites] = useState<SiteRecord[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<DashTab>("sites");
  const [siteSearch, setSiteSearch] = useState("");
  const [busySiteId, setBusySiteId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const [editingSite, setEditingSite] = useState<SiteRecord | null>(null);
  const [domainSite, setDomainSite] = useState<SiteRecord | null>(null);
  const [sharingSite, setSharingSite] = useState<SiteRecord | null>(null);
  const [deletingSite, setDeletingSite] = useState<SiteRecord | null>(null);
  const [deletingBusy, setDeletingBusy] = useState(false);

  function showToast(text: string, kind: "ok" | "err" = "ok") {
    setToast({ text, kind });
    setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 3500);
  }

  async function loadAll() {
    setLoading(true);
    try {
      const me = await api.me();
      setUser(me.user);
      setSubscription(me.subscription);
      const [sitesRes, enqRes] = await Promise.all([
        api.listSites(),
        api.listEnquiries(),
      ]);
      setSites(sitesRes.sites);
      setEnquiries(enqRes.enquiries);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadAll();
  }, []);

  async function handlePublishToggle(site: SiteRecord) {
    setBusySiteId(site.id);
    try {
      if (site.published) {
        await api.unpublishSite(site.id);
        showToast(`Unpublished ${site.businessInfo.businessName}`);
      } else {
        await api.publishSite(site.id);
        showToast(`${site.businessInfo.businessName} is now live!`);
      }
      await loadAll();
    } catch (err) {
      showToast((err as Error).message || "Action failed", "err");
    } finally {
      setBusySiteId(null);
    }
  }

  async function handleConfirmDelete() {
    if (!deletingSite) return;
    setDeletingBusy(true);
    try {
      await api.deleteSite(deletingSite.id);
      showToast(`Deleted ${deletingSite.businessInfo.businessName}`);
      setDeletingSite(null);
      await loadAll();
    } catch (err) {
      showToast((err as Error).message || "Could not delete site", "err");
    } finally {
      setDeletingBusy(false);
    }
  }

  async function handleLogout() {
    await api.logout();
    router.push("/login");
  }

  const enquiryCountBySite = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of enquiries) {
      map.set(e.siteId, (map.get(e.siteId) || 0) + 1);
    }
    return map;
  }, [enquiries]);

  const filteredSites = useMemo(() => {
    const q = siteSearch.trim().toLowerCase();
    if (!q) return sites;
    return sites.filter(
      (s) =>
        s.businessInfo.businessName.toLowerCase().includes(q) ||
        s.subdomain.toLowerCase().includes(q) ||
        s.businessInfo.city.toLowerCase().includes(q),
    );
  }, [sites, siteSearch]);

  const publishedCount = sites.filter((s) => Boolean(s.published)).length;
  const planLimit = user ? PLAN_LIMITS[user.plan] ?? 1 : 1;
  const origin =
    typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />

      {toast && (
        <div
          role="status"
          className={`fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold shadow-xl ${
            toast.kind === "ok"
              ? "bg-[#1A4433] text-[#F0E4CC]"
              : "bg-[#C42B1B] text-white"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast.text}</span>
        </div>
      )}

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-10">
        {loading ? (
          <div className="bs-card p-12 text-center text-sm font-semibold">
            Loading your workspace...
          </div>
        ) : !user ? (
          <div className="bs-card mx-auto my-8 max-w-lg p-8 text-center shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
              Owner Workspace
            </p>
            <h1 className="font-display mt-2 text-3xl font-extrabold text-[var(--primary)]">
              Welcome to your Dashboard
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              Manage your websites, publish updates safely, download your QR code, and reply to customer enquiries on WhatsApp.
            </p>
            <div className="mt-7 space-y-3">
              <GoogleSignInButton
                onSuccess={() => void loadAll()}
                onError={(msg) => {
                  if (msg) showToast(msg, "err");
                }}
              />
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  href="/login"
                  className="rounded-xl bg-[#1A4433] px-5 py-3 text-sm font-bold text-[#F0E4CC] hover:opacity-90"
                >
                  Sign in with Email OTP
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Top Welcome Header */}
            <div className="flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-6 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                  {user.plan.toUpperCase()} Plan · {user.email}
                </p>
                <h1 className="font-display mt-1 text-3xl font-extrabold text-[var(--primary)] sm:text-4xl">
                  Welcome back, {user.name}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/templates"
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-bold text-[var(--primary)] hover:opacity-85"
                >
                  Browse Templates
                </Link>
                <Link
                  href="/builder/new"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#C42B1B] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#a82214]"
                >
                  <Plus className="h-4 w-4" />
                  New Website
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-3.5 py-2.5 text-xs font-bold hover:bg-[var(--surface)]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign out
                </button>
              </div>
            </div>

            {/* 4-Card Overview Strip */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bs-card p-5">
                <div className="flex items-center justify-between text-xs font-bold text-[var(--muted)]">
                  <span>Websites Used</span>
                  <LayoutGrid className="h-4 w-4 text-[var(--primary)]" />
                </div>
                <p className="font-display mt-2 text-3xl font-extrabold text-[var(--primary)]">
                  {sites.length} / {planLimit}
                </p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg)]">
                  <div
                    className="h-full rounded-full bg-[#1A4433]"
                    style={{
                      width: `${Math.min(100, Math.round((sites.length / planLimit) * 100))}%`,
                    }}
                  />
                </div>
              </div>

              <div className="bs-card p-5">
                <div className="flex items-center justify-between text-xs font-bold text-[var(--muted)]">
                  <span>Published Live</span>
                  <Globe className="h-4 w-4 text-emerald-700" />
                </div>
                <p className="font-display mt-2 text-3xl font-extrabold text-[var(--primary)]">
                  {publishedCount}
                </p>
                <p className="mt-2 text-xs text-[var(--muted)]">
                  {sites.length - publishedCount} in draft mode
                </p>
              </div>

              <button
                type="button"
                onClick={() => setTab("enquiries")}
                className="bs-card p-5 text-left transition hover:border-[var(--primary)]"
              >
                <div className="flex items-center justify-between text-xs font-bold text-[var(--muted)]">
                  <span>Enquiries Inbox</span>
                  <Inbox className="h-4 w-4 text-[#C42B1B]" />
                </div>
                <p className="font-display mt-2 text-3xl font-extrabold text-[var(--primary)]">
                  {enquiries.length}
                </p>
                <p className="mt-2 text-xs font-semibold text-[var(--accent-strong)]">
                  View &amp; reply on WhatsApp →
                </p>
              </button>

              <button
                type="button"
                onClick={() => setTab("account")}
                className="bs-card p-5 text-left transition hover:border-[var(--primary)]"
              >
                <div className="flex items-center justify-between text-xs font-bold text-[var(--muted)]">
                  <span>Current Plan</span>
                  <CreditCard className="h-4 w-4 text-[var(--primary)]" />
                </div>
                <p className="font-display mt-2 text-3xl font-extrabold uppercase text-[var(--primary)]">
                  {user.plan}
                </p>
                <p className="mt-2 text-xs font-semibold text-[var(--accent-strong)]">
                  {user.plan === "pro" ? "All limits unlocked" : "Upgrade for more sites →"}
                </p>
              </button>
            </div>

            {/* Navigation Tabs + Search */}
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] sm:flex-row sm:items-center">
              <div className="flex gap-6 text-sm font-bold">
                <button
                  type="button"
                  onClick={() => setTab("sites")}
                  className={`border-b-2 pb-3 transition ${
                    tab === "sites"
                      ? "border-[#C42B1B] text-[var(--primary)]"
                      : "border-transparent text-[var(--muted)] hover:text-[var(--primary)]"
                  }`}
                >
                  My Websites ({sites.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab("domains")}
                  className={`border-b-2 pb-3 transition ${
                    tab === "domains"
                      ? "border-[#C42B1B] text-[var(--primary)]"
                      : "border-transparent text-[var(--muted)] hover:text-[var(--primary)]"
                  }`}
                >
                  Domains ({sites.filter((s) => Boolean(s.customDomain)).length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab("enquiries")}
                  className={`border-b-2 pb-3 transition ${
                    tab === "enquiries"
                      ? "border-[#C42B1B] text-[var(--primary)]"
                      : "border-transparent text-[var(--muted)] hover:text-[var(--primary)]"
                  }`}
                >
                  Enquiries ({enquiries.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab("account")}
                  className={`border-b-2 pb-3 transition ${
                    tab === "account"
                      ? "border-[#C42B1B] text-[var(--primary)]"
                      : "border-transparent text-[var(--muted)] hover:text-[var(--primary)]"
                  }`}
                >
                  Plan &amp; Billing
                </button>
              </div>

              {tab === "sites" && sites.length > 0 && (
                <div className="relative pb-2 sm:pb-3">
                  <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-[var(--muted)]" />
                  <input
                    type="search"
                    value={siteSearch}
                    onChange={(e) => setSiteSearch(e.target.value)}
                    placeholder="Filter websites..."
                    className="w-full rounded-xl border border-[var(--border)] bg-white py-1.5 pr-3 pl-8 text-xs text-[#1C1F1D] outline-none focus:border-[#1A4433] sm:w-56"
                  />
                </div>
              )}
            </div>

            {/* Tab Content */}
            {tab === "sites" && (
              <>
                {sites.length === 0 ? (
                  <div className="bs-card p-10 text-center">
                    <Sparkles className="mx-auto h-8 w-8 text-[#C42B1B]" />
                    <h2 className="font-display mt-3 text-2xl font-extrabold text-[var(--primary)]">
                      Create your first business website
                    </h2>
                    <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted)]">
                      Pick a template, fill one 5-minute form with your business details, and publish live on your free link.
                    </p>
                    <Link
                      href="/builder/new"
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#C42B1B] px-6 py-3 text-sm font-bold text-white"
                    >
                      <Plus className="h-4 w-4" />
                      Launch Website Wizard
                    </Link>
                  </div>
                ) : filteredSites.length === 0 ? (
                  <div className="bs-card p-8 text-center text-sm text-[var(--muted)]">
                    No websites matched &ldquo;{siteSearch}&rdquo;.
                  </div>
                ) : (
                  <div className="grid gap-6 md:grid-cols-2">
                    {filteredSites.map((site) => (
                      <SiteCard
                        key={site.id}
                        site={site}
                        enquiryCount={enquiryCountBySite.get(site.id) || 0}
                        isBusy={busySiteId === site.id}
                        onPublishToggle={handlePublishToggle}
                        onQuickEdit={setEditingSite}
                        onCustomDomain={setDomainSite}
                        onShare={setSharingSite}
                        onRequestDelete={setDeletingSite}
                      />
                    ))}
                  </div>
                )}
              </>
            )}

            {tab === "domains" && (
              <DomainsPanel
                sites={sites}
                userEmail={user.email}
                onUpdated={async (_updated, message) => {
                  if (message) showToast(message);
                  await loadAll();
                }}
              />
            )}

            {tab === "enquiries" && (
              <EnquiriesPanel enquiries={enquiries} sites={sites} />
            )}

            {tab === "account" && (
              <section className="bs-card grid gap-6 p-6 sm:p-8 md:grid-cols-12">
                <div className="md:col-span-7">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                    Subscription Summary
                  </p>
                  <h2 className="font-display mt-2 text-2xl font-extrabold uppercase text-[var(--primary)]">
                    {user.plan} Plan
                  </h2>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    Account email: <strong>{user.email}</strong>
                  </p>
                  {subscription ? (
                    <div className="mt-4 space-y-1 text-sm">
                      <p>
                        Billing cycle:{" "}
                        <strong className="capitalize">
                          {subscription.billingCycle}
                        </strong>
                      </p>
                      <p>
                        Status:{" "}
                        <strong className="capitalize">{subscription.status}</strong>
                      </p>
                      <p>
                        Valid until:{" "}
                        <strong>
                          {new Date(subscription.expiry).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </strong>
                      </p>
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-[var(--muted)]">
                      You are currently on the Free plan (1 website included).
                    </p>
                  )}
                </div>

                <div className="flex flex-col justify-center gap-3 md:col-span-5 md:items-end">
                  <Link
                    href="/pricing"
                    className="rounded-xl bg-[#C42B1B] px-6 py-3 text-center text-sm font-bold text-white hover:bg-[#a82214]"
                  >
                    {user.plan === "pro" ? "View Plan Details" : "Upgrade Plan"}
                  </Link>
                  <p className="text-xs text-[var(--muted)]">
                    Allows up to {planLimit} website{planLimit > 1 ? "s" : ""}.
                  </p>
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      {editingSite && (
        <QuickEditSiteModal
          site={editingSite}
          onClose={() => setEditingSite(null)}
          onSaved={async () => {
            setEditingSite(null);
            showToast("Business details updated in draft");
            await loadAll();
          }}
        />
      )}

      {domainSite && (
        <CustomDomainModal
          site={domainSite}
          onClose={() => setDomainSite(null)}
          onUpdated={async (updated, message) => {
            setDomainSite(updated);
            if (message) showToast(message);
            await loadAll();
          }}
        />
      )}

      {sharingSite && (
        <ShareQrModal
          site={sharingSite}
          liveUrl={
            sharingSite.customDomain && sharingSite.customDomainStatus === "active"
              ? `https://${sharingSite.customDomain}`
              : `${origin}/site/${sharingSite.subdomain}`
          }
          onClose={() => setSharingSite(null)}
        />
      )}

      {deletingSite && (
        <ConfirmDeleteModal
          site={deletingSite}
          deleting={deletingBusy}
          onCancel={() => setDeletingSite(null)}
          onConfirm={handleConfirmDelete}
        />
      )}

      <PublicFooter />
    </div>
  );
}
