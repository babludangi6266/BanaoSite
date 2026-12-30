"use client";

import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  Globe,
  Inbox,
  Link2,
  QrCode,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import type { SiteRecord } from "@/lib/types";

export function SiteCard({
  site,
  enquiryCount,
  isBusy,
  onPublishToggle,
  onQuickEdit,
  onCustomDomain,
  onShare,
  onRequestDelete,
}: {
  site: SiteRecord;
  enquiryCount: number;
  isBusy: boolean;
  onPublishToggle: (site: SiteRecord) => void;
  onQuickEdit: (site: SiteRecord) => void;
  onCustomDomain: (site: SiteRecord) => void;
  onShare: (site: SiteRecord) => void;
  onRequestDelete: (site: SiteRecord) => void;
}) {
  const isPublished = Boolean(site.published);
  const heroImage = site.businessInfo.heroImage?.trim();

  return (
    <article className="bs-card flex flex-col justify-between overflow-hidden shadow-sm transition hover:shadow-lg">
      <div>
        {/* Visual Preview Banner */}
        <div
          className="relative h-40 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${site.theme.primaryColor}, ${site.theme.accentColor})`,
          }}
        >
          {heroImage && (
            <img
              src={heroImage}
              alt={site.businessInfo.businessName}
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold shadow-xs ${
                isPublished
                  ? "bg-emerald-100 text-emerald-950"
                  : "bg-amber-100 text-amber-950"
              }`}
            >
              {isPublished ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
              ) : (
                <Clock className="h-3.5 w-3.5 text-amber-700" />
              )}
              {isPublished ? "Published Live" : "Draft Only"}
            </span>

            <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
              <Inbox className="h-3 w-3" />
              {enquiryCount} {enquiryCount === 1 ? "enquiry" : "enquiries"}
            </span>
          </div>

          <div className="absolute inset-x-4 bottom-3 text-white">
            <h2 className="font-display truncate text-xl font-extrabold sm:text-2xl">
              {site.businessInfo.businessName}
            </h2>
            <p className="truncate font-mono text-xs text-white/85">
              {site.customDomain
                ? `${site.customDomain} · /site/${site.subdomain}`
                : `/site/${site.subdomain}`}
            </p>
          </div>
        </div>

        {/* Metadata & Palette */}
        <div className="space-y-3 p-5">
          <p className="line-clamp-2 text-sm text-[var(--muted)]">
            {site.businessInfo.tagline ||
              `${site.businessInfo.city || "Local"} · ${site.businessInfo.phone}`}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 border-y border-[var(--border)] py-2.5 text-xs">
            <div className="flex items-center gap-2 text-[var(--muted)]">
              <span className="font-semibold text-[var(--primary)]">
                {site.businessInfo.phone}
              </span>
              {site.businessInfo.upiId && (
                <span>· UPI: {site.businessInfo.upiId}</span>
              )}
            </div>
            <div className="flex items-center gap-1.5" aria-label="Site theme colours">
              <span
                className="h-3.5 w-3.5 rounded-full border border-black/20"
                style={{ backgroundColor: site.theme.primaryColor }}
              />
              <span
                className="h-3.5 w-3.5 rounded-full border border-black/20"
                style={{ backgroundColor: site.theme.accentColor }}
              />
            </div>
          </div>

          <p className="text-[11px] text-[var(--muted)]">
            Updated{" "}
            {new Date(site.updatedAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
            {site.publishedAt
              ? ` · Live since ${new Date(site.publishedAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                })}`
              : " · Not visible to visitors yet"}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)] bg-[var(--bg)]/45 px-5 py-4">
        <Link
          href={`/builder/${site.id}`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A4433] px-4 py-2 text-xs font-bold text-[#F0E4CC] transition hover:opacity-90"
        >
          <Edit3 className="h-3.5 w-3.5" />
          Visual Editor
        </Link>

        <button
          type="button"
          onClick={() => onQuickEdit(site)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-white px-3.5 py-2 text-xs font-bold text-[#1C1F1D] transition hover:bg-slate-50"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Quick Edit
        </button>

        <button
          type="button"
          onClick={() => onCustomDomain(site)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-white px-3.5 py-2 text-xs font-bold text-[#1C1F1D] transition hover:bg-slate-50"
        >
          <Link2 className="h-3.5 w-3.5" />
          {site.customDomain ? "Domain" : "Connect Domain"}
        </button>

        <button
          type="button"
          disabled={isBusy}
          onClick={() => onPublishToggle(site)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition disabled:opacity-60 ${
            isPublished
              ? "border border-[var(--border)] bg-white text-[#1C1F1D] hover:bg-slate-50"
              : "bg-[#C42B1B] text-white hover:bg-[#a82214]"
          }`}
        >
          <Globe className="h-3.5 w-3.5" />
          {isBusy ? "Updating..." : isPublished ? "Unpublish" : "Publish Live"}
        </button>

        {isPublished && (
          <>
            <button
              type="button"
              onClick={() => onShare(site)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-xs font-bold text-[#1C1F1D] hover:bg-slate-50"
            >
              <QrCode className="h-3.5 w-3.5" />
              Share &amp; QR
            </button>
            <Link
              href={`/site/${site.subdomain}`}
              target="_blank"
              className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-xs font-bold text-[#1A4433] hover:bg-slate-50"
            >
              Open
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </>
        )}

        <button
          type="button"
          onClick={() => onRequestDelete(site)}
          aria-label={`Delete ${site.businessInfo.businessName}`}
          className="ml-auto inline-flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-bold text-red-700 hover:bg-red-50"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Delete
        </button>
      </div>
    </article>
  );
}
