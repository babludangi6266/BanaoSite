"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  MessageCircle,
  Trash2,
  X,
} from "lucide-react";
import {
  DomainDnsSetupCard,
  type DnsTargets,
} from "@/components/dashboard/DomainDnsSetupCard";
import { api } from "@/lib/api";
import type { BusinessInfo, SiteRecord } from "@/lib/types";

export function QuickEditSiteModal({
  site,
  onClose,
  onSaved,
}: {
  site: SiteRecord;
  onClose: () => void;
  onSaved: (updated: SiteRecord) => void;
}) {
  const [subdomain, setSubdomain] = useState(site.subdomain);
  const [info, setInfo] = useState<BusinessInfo>({ ...site.businessInfo });
  const [rehydrate, setRehydrate] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await api.updateSite(site.id, {
        subdomain: subdomain.trim(),
        businessInfo: info,
        rehydrateFromBusinessInfo: rehydrate,
      });
      onSaved(res.site);
    } catch (err) {
      setError((err as Error).message || "Could not update site details");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
              Quick Edit Details
            </p>
            <h2 className="font-display mt-1 text-2xl font-extrabold text-[var(--primary)]">
              {site.businessInfo.businessName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-xl border border-[var(--border)] p-2 hover:bg-[var(--bg)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold">Business Name *</label>
              <input
                type="text"
                required
                minLength={2}
                value={info.businessName}
                onChange={(e) => setInfo({ ...info, businessName: e.target.value })}
                className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold">Website URL Slug *</label>
              <div className="flex items-center overflow-hidden rounded-xl border border-[var(--border)] bg-white">
                <span className="bg-slate-100 px-2.5 py-2.5 text-xs font-semibold text-slate-600">
                  /site/
                </span>
                <input
                  type="text"
                  required
                  value={subdomain}
                  onChange={(e) =>
                    setSubdomain(
                      e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""),
                    )
                  }
                  className="w-full px-3 py-2.5 text-sm text-[#1C1F1D] outline-none"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold">Short Tagline</label>
              <input
                type="text"
                value={info.tagline}
                onChange={(e) => setInfo({ ...info, tagline: e.target.value })}
                className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold">Phone *</label>
              <input
                type="tel"
                required
                value={info.phone}
                onChange={(e) => setInfo({ ...info, phone: e.target.value })}
                className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold">WhatsApp Number</label>
              <input
                type="tel"
                value={info.whatsapp}
                onChange={(e) => setInfo({ ...info, whatsapp: e.target.value })}
                className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold">City</label>
              <input
                type="text"
                value={info.city}
                onChange={(e) => setInfo({ ...info, city: e.target.value })}
                className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold">UPI ID</label>
              <input
                type="text"
                value={info.upiId}
                onChange={(e) => setInfo({ ...info, upiId: e.target.value })}
                className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold">Address</label>
              <input
                type="text"
                value={info.address}
                onChange={(e) => setInfo({ ...info, address: e.target.value })}
                className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold">Timings</label>
              <input
                type="text"
                value={info.timings}
                onChange={(e) => setInfo({ ...info, timings: e.target.value })}
                className="w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[#1C1F1D]"
              />
            </div>
          </div>

          <label className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-3.5 text-xs">
            <input
              type="checkbox"
              checked={rehydrate}
              onChange={(e) => setRehydrate(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#1A4433]"
            />
            <span>
              <strong>Sync into draft sections automatically</strong> — updates your Hero, Navbar, Contact, Timings, and Footer in the draft (keeps your live site safe until you click Publish).
            </span>
          </label>

          {error && (
            <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-bold text-red-800">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#1A4433] px-6 py-2.5 text-xs font-bold text-[#F0E4CC] disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function ShareQrModal({
  site,
  liveUrl,
  onClose,
}: {
  site: SiteRecord;
  liveUrl: string;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(liveUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback ignored
    }
  }

  const whatsappShare = `https://wa.me/?text=${encodeURIComponent(
    `Check out ${site.businessInfo.businessName} online: ${liveUrl}`,
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center text-[var(--text)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 text-left">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-strong)]">
              Share Website
            </p>
            <h3 className="font-display text-lg font-extrabold text-[var(--primary)]">
              {site.businessInfo.businessName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share modal"
            className="rounded-xl border border-[var(--border)] p-1.5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 inline-flex flex-col items-center rounded-2xl border border-black/10 bg-white p-5 shadow-xs">
          <QRCodeSVG value={liveUrl} size={180} level="M" />
          <p className="mt-3 text-xs font-bold text-[#1A4433]">
            Scan to open website on any phone
          </p>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-white p-2 text-left">
          <span className="flex-1 truncate px-2 font-mono text-xs text-[#1C1F1D]">
            {liveUrl}
          </span>
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#1A4433] px-3 py-1.5 text-xs font-bold text-[#F0E4CC]"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <a
            href={whatsappShare}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800"
          >
            <MessageCircle className="h-4 w-4" />
            Share on WhatsApp
          </a>
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] px-4 py-2.5 text-xs font-bold text-[var(--primary)]"
          >
            Open Live
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function ConfirmDeleteModal({
  site,
  deleting,
  onCancel,
  onConfirm,
}: {
  site: SiteRecord;
  deleting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] shadow-2xl">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-red-100 text-red-700">
          <Trash2 className="h-5 w-5" />
        </div>
        <h3 className="font-display mt-4 text-xl font-extrabold text-[var(--primary)]">
          Delete &ldquo;{site.businessInfo.businessName}&rdquo;?
        </h3>
        <p className="mt-2 text-sm text-[var(--muted)]">
          This permanently removes the draft, published page (<code>/site/{site.subdomain}</code>), and configuration. This cannot be undone.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            disabled={deleting}
            onClick={onCancel}
            className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-xs font-bold"
          >
            Keep Website
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={onConfirm}
            className="rounded-xl bg-[#C42B1B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#a82214] disabled:opacity-60"
          >
            {deleting ? "Deleting..." : "Yes, Delete Permanently"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function CustomDomainModal({
  site,
  onClose,
  onUpdated,
}: {
  site: SiteRecord;
  onClose: () => void;
  onUpdated: (updated: SiteRecord, message?: string) => void;
}) {
  const [dnsTargets, setDnsTargets] = useState<DnsTargets>({
    ip: null,
    cname: "banaosite.babludangi2000.workers.dev",
  });

  useEffect(() => {
    api
      .getPublicConfig()
      .then((cfg) => {
        setDnsTargets({
          ip: cfg.customDomainIp ?? null,
          cname: cfg.customDomainCname || "banaosite.babludangi2000.workers.dev",
        });
      })
      .catch(() => {
        // Keep safe defaults
      });
  }, []);

  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://banaosite.babludangi2000.workers.dev";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#1A4433]/10 text-[#1A4433]">
              <Globe className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
                Domains
              </p>
              <h3 className="font-display text-xl font-extrabold text-[var(--primary)]">
                Put your website on your own domain
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Change one DNS record and we do the rest, free SSL included.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close custom domain modal"
            className="rounded-xl border border-[var(--border)] p-1.5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5">
          <DomainDnsSetupCard
            site={site}
            dnsTargets={dnsTargets}
            origin={origin}
            onUpdated={onUpdated}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/55 px-4 py-3 text-xs">
          <p className="text-[var(--muted)]">
            <strong>Not sure how to do this?</strong> Send us your domain name
            and registrar, and we&apos;ll set it up with you.
          </p>
          <a
            href={`mailto:hello@banaosite.in?subject=${encodeURIComponent(
              `Help connecting domain for ${site.businessInfo.businessName}`,
            )}`}
            className="inline-flex items-center gap-1.5 font-bold text-[#1A4433] underline"
          >
            <Mail className="h-3.5 w-3.5" />
            hello@banaosite.in
          </a>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--border)] px-5 py-2 text-xs font-bold"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
