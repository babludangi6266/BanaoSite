"use client";

import { useMemo, useState } from "react";
import { Inbox, MessageCircle, Phone, Search } from "lucide-react";
import type { EnquiryRecord, SiteRecord } from "@/lib/types";

export function EnquiriesPanel({
  enquiries,
  sites,
}: {
  enquiries: EnquiryRecord[];
  sites: SiteRecord[];
}) {
  const [siteFilter, setSiteFilter] = useState("all");
  const [search, setSearch] = useState("");

  const siteMap = useMemo(() => {
    const map = new Map<string, SiteRecord>();
    for (const s of sites) map.set(s.id, s);
    return map;
  }, [sites]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((enq) => {
      if (siteFilter !== "all" && enq.siteId !== siteFilter) return false;
      if (!q) return true;
      return (
        enq.name.toLowerCase().includes(q) ||
        enq.phone.toLowerCase().includes(q) ||
        enq.message.toLowerCase().includes(q) ||
        enq.subdomain.toLowerCase().includes(q)
      );
    });
  }, [enquiries, siteFilter, search]);

  return (
    <section className="bs-card p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A4433] text-[#F0E4CC]">
            <Inbox className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-[var(--primary)]">
              Customer Enquiries ({filtered.length})
            </h2>
            <p className="text-xs text-[var(--muted)]">
              Call or reply directly on WhatsApp in one tap.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone..."
              className="w-48 rounded-xl border border-[var(--border)] bg-white py-2 pr-3 pl-8 text-xs text-[#1C1F1D] outline-none focus:border-[#1A4433]"
            />
          </div>

          {sites.length > 1 && (
            <select
              value={siteFilter}
              onChange={(e) => setSiteFilter(e.target.value)}
              aria-label="Filter enquiries by website"
              className="rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-xs font-semibold text-[#1C1F1D]"
            >
              <option value="all">All websites</option>
              {sites.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.businessInfo.businessName}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-sm font-semibold text-[var(--primary)]">
            {enquiries.length === 0
              ? "No enquiries received yet"
              : "No enquiries match your search"}
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">
            {enquiries.length === 0
              ? "Share your published link or QR code so customers can send messages directly to your inbox."
              : "Try clearing the filter or search query."}
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[var(--border)]">
          {filtered.map((enq) => {
            const cleanDigits = enq.phone.replace(/[^0-9]/g, "");
            const waDigits =
              cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;
            const site = siteMap.get(enq.siteId);
            const businessName = site?.businessInfo.businessName || enq.subdomain;
            const replyText = encodeURIComponent(
              `Hi ${enq.name}, thank you for contacting ${businessName}. How can we assist you?`,
            );

            return (
              <div
                key={enq.id}
                className="flex flex-col justify-between gap-4 py-5 md:flex-row md:items-center"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-display text-base font-bold text-[var(--primary)]">
                      {enq.name}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[var(--muted)]">
                      {enq.phone}
                    </span>
                    <span className="rounded-md bg-[var(--bg)] px-2 py-0.5 text-[11px] font-bold text-[var(--primary)]">
                      /{enq.subdomain}
                    </span>
                  </div>
                  <p className="max-w-2xl text-sm leading-relaxed">{enq.message}</p>
                  <p className="text-[11px] text-[var(--muted)]">
                    Received{" "}
                    {new Date(enq.date).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {cleanDigits && (
                    <a
                      href={`tel:${enq.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-white px-3.5 py-2 text-xs font-bold text-[#1C1F1D] hover:bg-slate-50"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call
                    </a>
                  )}
                  {waDigits && (
                    <a
                      href={`https://wa.me/${waDigits}?text=${replyText}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Reply on WhatsApp
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
