"use client";

import { useEffect, useState } from "react";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  HelpCircle,
  Link2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { api } from "@/lib/api";
import type { SiteRecord } from "@/lib/types";

export interface DnsTargets {
  ip: string | null;
  cname: string;
}

export function DomainDnsSetupCard({
  site,
  dnsTargets,
  origin,
  onUpdated,
}: {
  site: SiteRecord;
  dnsTargets: DnsTargets;
  origin: string;
  onUpdated: (updated: SiteRecord, message?: string) => void;
}) {
  const [domainInput, setDomainInput] = useState(site.customDomain || "");
  const [saving, setSaving] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [error, setError] = useState("");
  const [diagnostic, setDiagnostic] = useState<string>("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setDomainInput(site.customDomain || "");
  }, [site.customDomain]);

  // Re-check pending DNS every 60 seconds while dashboard/modal is open
  useEffect(() => {
    if (!site.customDomain || site.customDomainStatus === "active") return;
    const timer = window.setInterval(() => {
      void handleVerify(true);
    }, 60_000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [site.id, site.customDomain, site.customDomainStatus]);

  async function copyText(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setDiagnostic("");
    try {
      const res = await api.setCustomDomain(site.id, domainInput);
      setDomainInput(res.site.customDomain || "");
      onUpdated(
        res.site,
        `Saved ${res.site.customDomain}. Follow the DNS instructions below to go live.`,
      );
    } catch (err) {
      setError((err as Error).message || "Could not save custom domain");
    } finally {
      setSaving(false);
    }
  }

  async function handleVerify(silent = false) {
    if (!site.customDomain) return;
    setVerifying(true);
    if (!silent) setError("");
    try {
      const res = await api.verifyCustomDomain(site.id);
      if (res.verified) {
        setDiagnostic("");
        onUpdated(
          res.site,
          `${res.site.customDomain} is verified and ready!`,
        );
      } else {
        const expectedText = dnsTargets.ip
          ? `an A record pointing to ${dnsTargets.ip}`
          : `a CNAME record pointing to ${dnsTargets.cname}`;
        const found = [...res.records.a, ...res.records.cname].join(", ");
        setDiagnostic(
          found
            ? `www.${site.customDomain} currently points to ${found}, not ${dnsTargets.ip || dnsTargets.cname}. Update your record to ${expectedText}.`
            : `www.${site.customDomain} has no matching ${dnsTargets.ip ? "A" : "CNAME"} record yet. Add ${expectedText}. DNS changes can take a few minutes, sometimes a few hours.`,
        );
        if (!silent) {
          onUpdated(res.site);
        }
      }
    } catch (err) {
      if (!silent) {
        setError((err as Error).message || "Could not verify DNS");
      }
    } finally {
      setVerifying(false);
    }
  }

  async function handleRemove() {
    setRemoving(true);
    setError("");
    setDiagnostic("");
    try {
      const res = await api.removeCustomDomain(site.id);
      setDomainInput("");
      onUpdated(res.site, `Disconnected domain from ${site.businessInfo.businessName}.`);
    } catch (err) {
      setError((err as Error).message || "Could not disconnect domain");
    } finally {
      setRemoving(false);
    }
  }

  const rootDomain = (process.env.NEXT_PUBLIC_ROOT_DOMAIN || "")
    .split(":")[0]
    .trim();
  const tempDisplay = rootDomain
    ? `${site.subdomain}.${rootDomain}`
    : `${origin.replace(/^https?:\/\//, "")}/site/${site.subdomain}`;
  const tempHref = rootDomain
    ? `https://${site.subdomain}.${rootDomain}`
    : `${origin}/site/${site.subdomain}`;

  const activeDomain = site.customDomain;
  const isVerified = site.customDomainStatus === "active";
  const recordType = dnsTargets.ip ? "A" : "CNAME";
  const targetValue = dnsTargets.ip || dnsTargets.cname;

  return (
    <div className="bs-card space-y-5 p-6">
      {/* Site Header + Temporary Address + Status Badge */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <h3 className="font-display text-xl font-extrabold text-[var(--primary)]">
            {site.businessInfo.businessName}
          </h3>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Temporary address:{" "}
            <a
              href={tempHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono font-semibold text-[#1A4433] underline hover:opacity-80"
            >
              {tempDisplay}
              <ExternalLink className="h-3 w-3" />
            </a>
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
            !activeDomain
              ? "bg-slate-100 text-slate-700"
              : isVerified
                ? "bg-emerald-100 text-emerald-900"
                : "bg-amber-100 text-amber-900"
          }`}
        >
          {!activeDomain ? (
            <Globe className="h-3.5 w-3.5" />
          ) : isVerified ? (
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
          ) : (
            <Clock className="h-3.5 w-3.5 text-amber-700" />
          )}
          {!activeDomain
            ? "No Custom Domain"
            : isVerified
              ? "Connected"
              : "Waiting for DNS"}
        </span>
      </div>

      {/* Domain Input Form */}
      <form onSubmit={handleSave} className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Link2 className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-[var(--muted)]" />
          <input
            type="text"
            value={domainInput}
            onChange={(e) => setDomainInput(e.target.value)}
            placeholder="Enter your domain (for example bakery.com)"
            className="w-full rounded-xl border border-[var(--border)] bg-white py-2.5 pr-3 pl-10 text-sm text-[#1C1F1D] outline-none focus:border-[#1A4433]"
          />
        </div>
        <button
          type="submit"
          disabled={saving || !domainInput.trim()}
          className="rounded-xl bg-[#1A4433] px-5 py-2.5 text-xs font-bold text-[#F0E4CC] hover:opacity-90 disabled:opacity-60"
        >
          {saving ? "Saving..." : activeDomain ? "Update Domain" : "Connect Domain"}
        </button>
        {activeDomain && (
          <button
            type="button"
            disabled={removing}
            onClick={handleRemove}
            className="rounded-xl border border-red-200 px-4 py-2.5 text-xs font-bold text-red-700 hover:bg-red-50 disabled:opacity-60"
          >
            {removing ? "Removing..." : "Disconnect"}
          </button>
        )}
      </form>

      {/* DNS Instructions & Record Table when domain is configured */}
      {activeDomain && (
        <div className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/55 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-extrabold text-[var(--primary)]">
                www.{activeDomain}{" "}
                <span className="font-normal text-[var(--muted)]">
                  ({activeDomain} goes there too)
                </span>
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                At the company where you bought <strong>{activeDomain}</strong>{" "}
                (GoDaddy, Namecheap, Hostinger…), open its DNS settings and
                create these records. Delete any other A, AAAA or CNAME record
                for the same names.
              </p>
            </div>
          </div>

          {/* 3-Column DNS Table */}
          <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-white text-[#1C1F1D]">
            <div className="grid grid-cols-12 border-b border-[var(--border)] bg-slate-50 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-600">
              <span className="col-span-2">Type</span>
              <span className="col-span-4">Name / Host</span>
              <span className="col-span-6">Value / Points to</span>
            </div>

            {[
              { id: "apex", host: "@", label: `@ (${activeDomain})` },
              { id: "www", host: "www", label: `www.${activeDomain}` },
            ].map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-12 items-center gap-2 border-b border-[var(--border)] px-3.5 py-2.5 text-xs last:border-b-0"
              >
                <span className="col-span-2 font-mono font-extrabold text-[#1A4433]">
                  {recordType}
                </span>
                <span
                  className="col-span-4 truncate font-mono font-semibold"
                  title={row.label}
                >
                  {row.host}
                </span>
                <div className="col-span-6 flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[11px] font-semibold">
                    {targetValue}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(row.id, targetValue)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1 text-[11px] font-bold hover:bg-slate-50"
                  >
                    {copiedKey === row.id ? (
                      <Check className="h-3 w-3 text-emerald-700" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {copiedKey === row.id ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Live Connection Status + Action */}
          <div
            className={`flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center ${
              isVerified
                ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                : "border-amber-200 bg-amber-50 text-amber-950"
            }`}
          >
            <div className="space-y-1 text-xs leading-relaxed">
              <p className="flex items-center gap-1.5 font-extrabold">
                {isVerified ? (
                  <>
                    <ShieldCheck className="h-4 w-4 text-emerald-700" />
                    Connected live with SSL
                  </>
                ) : (
                  <>
                    <HelpCircle className="h-4 w-4 text-amber-700" />
                    Not connected yet
                  </>
                )}
              </p>

              {isVerified ? (
                <p>
                  <strong>https://{activeDomain}</strong> is verified and pointing
                  to your BanaoSite website.
                </p>
              ) : (
                <>
                  <p>
                    {diagnostic ||
                      `www.${activeDomain} has no matching ${recordType} record yet. Add ${
                        dnsTargets.ip
                          ? `an A record pointing to ${targetValue}`
                          : `a CNAME record pointing to ${targetValue}`
                      }. DNS changes can take a few minutes, sometimes a few hours.`}
                  </p>
                  <p className="text-[11px] opacity-85">
                    We re-check automatically while this page is open (or click
                    Check DNS). When DNS points here and Cloudflare Custom
                    Hostnames is active, your website goes live with a free SSL
                    certificate — nothing else to do.
                  </p>
                </>
              )}
            </div>

            <button
              type="button"
              disabled={verifying}
              onClick={() => void handleVerify(false)}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#1A4433] px-4 py-2.5 text-xs font-bold text-[#F0E4CC] hover:opacity-90 disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${verifying ? "animate-spin" : ""}`}
              />
              {verifying ? "Checking..." : "Check DNS"}
            </button>
          </div>
        </div>
      )}

      {error && (
        <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
