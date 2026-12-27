"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Edit3,
  ExternalLink,
  Globe,
  Inbox,
  LogOut,
  Plus,
  Trash2,
} from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { api } from "@/lib/api";
import type { EnquiryRecord, SiteRecord, UserRecord } from "@/lib/types";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserRecord | null>(null);
  const [sites, setSites] = useState<SiteRecord[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadAll() {
    setLoading(true);
    try {
      const me = await api.me();
      setUser(me.user);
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

  async function handleDemoSignIn() {
    await api.demoLogin();
    await loadAll();
  }

  async function handlePublishToggle(site: SiteRecord) {
    if (site.published) {
      await api.unpublishSite(site.id);
    } else {
      await api.publishSite(site.id);
    }
    await loadAll();
  }

  async function handleDelete(siteId: string) {
    await api.deleteSite(siteId);
    await loadAll();
  }

  async function handleLogout() {
    await api.logout();
    router.push("/login");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6">
        {loading ? (
          <div className="bs-card p-8 text-center text-sm font-semibold">
            Loading your dashboard...
          </div>
        ) : !user ? (
          <div className="bs-card mx-auto max-w-lg p-8 text-center">
            <h1 className="font-display text-3xl font-extrabold text-[var(--primary)]">
              Welcome to your Dashboard
            </h1>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Sign in with Email OTP or try the pre-seeded demo owner account with City Care Clinic &amp; Banyan Cafe.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleDemoSignIn}
                className="rounded-xl bg-[#1A4433] px-5 py-3 text-sm font-bold text-[#F0E4CC]"
              >
                1-Click Demo Owner Sign-in
              </button>
              <Link
                href="/login"
                className="rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-bold text-[var(--primary)]"
              >
                Email OTP Sign-in
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
                  Plan: {user.plan.toUpperCase()}
                </p>
                <h1 className="font-display text-3xl font-extrabold text-[var(--primary)]">
                  My Websites ({sites.length})
                </h1>
                <p className="text-sm text-[var(--muted)]">{user.email}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/pricing"
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-bold text-[var(--primary)]"
                >
                  Upgrade Plan
                </Link>
                <Link
                  href="/builder/new"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#C42B1B] px-4 py-2.5 text-xs font-bold text-white"
                >
                  <Plus className="h-4 w-4" />
                  New Website
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-3.5 py-2.5 text-xs font-bold"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign out
                </button>
              </div>
            </div>

            {/* Sites Grid */}
            <div className="grid gap-5 md:grid-cols-2">
              {sites.map((site) => (
                <div key={site.id} className="bs-card p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          site.published
                            ? "bg-emerald-100 text-emerald-900"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {site.published ? "Published Live" : "Draft Only"}
                      </span>
                      <h2 className="font-display mt-2 text-2xl font-bold text-[var(--primary)]">
                        {site.businessInfo.businessName}
                      </h2>
                      <p className="text-xs text-[var(--muted)]">
                        /site/{site.subdomain} · {site.subdomain}.localhost:3000
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <Link
                      href={`/builder/${site.id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A4433] px-4 py-2 text-xs font-bold text-[#F0E4CC]"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit Site
                    </Link>
                    <button
                      type="button"
                      onClick={() => handlePublishToggle(site)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-bold text-[var(--primary)]"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      {site.published ? "Unpublish" : "Publish Now"}
                    </button>
                    {site.published && (
                      <Link
                        href={`/site/${site.subdomain}`}
                        target="_blank"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-3.5 py-2 text-xs font-bold text-[var(--primary)]"
                      >
                        Open Live
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(site.id)}
                      className="ml-auto inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Enquiries Received */}
            <section className="bs-card p-6">
              <div className="flex items-center gap-2.5">
                <Inbox className="h-5 w-5 text-[#C42B1B]" />
                <h2 className="font-display text-2xl font-bold text-[var(--primary)]">
                  Enquiries Received ({enquiries.length})
                </h2>
              </div>
              {enquiries.length === 0 ? (
                <p className="mt-4 text-sm text-[var(--muted)]">
                  No customer enquiries yet. Share your published link to start receiving messages!
                </p>
              ) : (
                <div className="mt-4 divide-y divide-[var(--border)]">
                  {enquiries.map((enq) => (
                    <div
                      key={enq.id}
                      className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-bold text-[var(--primary)]">
                          {enq.name}{" "}
                          <span className="font-normal text-[var(--muted)]">
                            ({enq.phone})
                          </span>
                        </p>
                        <p className="mt-1 text-sm">{enq.message}</p>
                      </div>
                      <div className="shrink-0 text-right text-xs text-[var(--muted)]">
                        <p className="font-bold">/{enq.subdomain}</p>
                        <p>{new Date(enq.date).toLocaleDateString("en-IN")}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}
