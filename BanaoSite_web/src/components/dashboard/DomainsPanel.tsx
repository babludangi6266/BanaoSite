"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Globe, LifeBuoy, Mail, Plus, ShieldCheck } from "lucide-react";
import { api } from "@/lib/api";
import type { SiteRecord } from "@/lib/types";
import {
  DomainDnsSetupCard,
  type DnsTargets,
} from "@/components/dashboard/DomainDnsSetupCard";

export function DomainsPanel({
  sites,
  userEmail,
  onUpdated,
}: {
  sites: SiteRecord[];
  userEmail: string;
  onUpdated: (updated: SiteRecord, message?: string) => void;
}) {
  const [dnsTargets, setDnsTargets] = useState<DnsTargets>({
    ip: null,
    cname: "banaosite.babludangi2000.workers.dev",
  });
  const [assistOpen, setAssistOpen] = useState(false);
  const [assistDomain, setAssistDomain] = useState("");
  const [assistRegistrar, setAssistRegistrar] = useState("GoDaddy");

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

  const recordStepLabel = dnsTargets.ip ? "Add an A record" : "Add a CNAME record";
  const recordStepDesc = dnsTargets.ip
    ? `For your domain (@) and for www, pointing to ${dnsTargets.ip}, at your domain company.`
    : `For your domain (@) and for www, pointing to ${dnsTargets.cname}, at your domain company.`;

  const assistMailHref = `mailto:hello@banaosite.in?subject=${encodeURIComponent(
    `Connect my domain${assistDomain ? `: ${assistDomain}` : ""}`,
  )}&body=${encodeURIComponent(
    `Hi BanaoSite team,\n\nPlease help connect my custom domain:\n- Account Email: ${userEmail}\n- Domain Name: ${
      assistDomain || "(enter your domain)"
    }\n- Bought From (Registrar): ${assistRegistrar}\n- Website(s): ${sites
      .map((s) => `${s.businessInfo.businessName} (/site/${s.subdomain})`)
      .join(", ")}\n`,
  )}`;

  return (
    <div className="space-y-6">
      {/* Intro & Assisted Setup Callout */}
      <section className="bs-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
              Custom Domains
            </p>
            <h2 className="font-display mt-1 text-2xl font-extrabold text-[var(--primary)] sm:text-3xl">
              Domains
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Put each Website on your own domain. Change one DNS record and we
              do the rest, free SSL included.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/65 p-4 lg:max-w-md">
            <div className="flex items-start gap-3">
              <LifeBuoy className="mt-0.5 h-5 w-5 shrink-0 text-[#C42B1B]" />
              <div className="text-xs leading-relaxed">
                <p className="font-bold text-[var(--primary)]">
                  Not sure how to do this? We&apos;ll connect your domain for you.
                </p>
                <p className="mt-1 text-[var(--muted)]">
                  Send us your domain name and the company you bought it from,
                  and we&apos;ll set it up with you.
                </p>
                <button
                  type="button"
                  onClick={() => setAssistOpen((v) => !v)}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#1A4433] px-3.5 py-1.5 font-bold text-[#F0E4CC] hover:opacity-90"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {assistOpen ? "Hide Help Form" : "Send us your domain details"}
                </button>
              </div>
            </div>

            {assistOpen && (
              <div className="mt-3 space-y-2 border-t border-[var(--border)] pt-3 text-xs">
                <input
                  type="text"
                  value={assistDomain}
                  onChange={(e) => setAssistDomain(e.target.value)}
                  placeholder="Your domain (e.g. bakery.com)"
                  className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-[#1C1F1D] outline-none"
                />
                <select
                  value={assistRegistrar}
                  onChange={(e) => setAssistRegistrar(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-[#1C1F1D] outline-none"
                >
                  <option value="GoDaddy">GoDaddy</option>
                  <option value="Namecheap">Namecheap</option>
                  <option value="Hostinger">Hostinger</option>
                  <option value="Cloudflare">Cloudflare</option>
                  <option value="BigRock">BigRock</option>
                  <option value="Other">Other Registrar</option>
                </select>
                <a
                  href={assistMailHref}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#C42B1B] px-3 py-2 font-bold text-white hover:bg-[#a82214]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email hello@banaosite.in
                </a>
              </div>
            )}
          </div>
        </div>

        {/* How it works — 3 Clear Steps */}
        <div className="mt-6 border-t border-[var(--border)] pt-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
            How it works
          </p>
          <div className="mt-3 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/50 p-4">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1A4433] text-xs font-bold text-[#F0E4CC]">
                1
              </span>
              <h3 className="mt-2 text-sm font-extrabold text-[var(--primary)]">
                Enter your domain
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)]">
                For example <code className="font-mono font-semibold">bakery.com</code>.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/50 p-4">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1A4433] text-xs font-bold text-[#F0E4CC]">
                2
              </span>
              <h3 className="mt-2 text-sm font-extrabold text-[var(--primary)]">
                {recordStepLabel}
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)]">{recordStepDesc}</p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/50 p-4">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1A4433] text-xs font-bold text-[#F0E4CC]">
                3
              </span>
              <h3 className="mt-2 flex items-center gap-1.5 text-sm font-extrabold text-[var(--primary)]">
                That&apos;s it
                <ShieldCheck className="h-4 w-4 text-emerald-700" />
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)]">
                We connect it and install a free SSL certificate automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Per-Website Domain Connection Cards */}
      {sites.length === 0 ? (
        <div className="bs-card p-10 text-center">
          <Globe className="mx-auto h-8 w-8 text-[#C42B1B]" />
          <h3 className="font-display mt-3 text-xl font-extrabold text-[var(--primary)]">
            No websites yet
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted)]">
            Create a website first, then connect your custom domain right here.
          </p>
          <Link
            href="/builder/new"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#C42B1B] px-5 py-2.5 text-sm font-bold text-white"
          >
            <Plus className="h-4 w-4" />
            Launch Website Wizard
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {sites.map((site) => (
            <DomainDnsSetupCard
              key={site.id}
              site={site}
              dnsTargets={dnsTargets}
              origin={origin}
              onUpdated={onUpdated}
            />
          ))}
        </div>
      )}
    </div>
  );
}
