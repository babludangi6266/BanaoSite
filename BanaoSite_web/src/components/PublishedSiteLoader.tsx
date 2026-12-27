"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { SiteRendererClient } from "@/components/SiteRendererClient";
import type { PuckData, SiteTheme } from "@/lib/types";

interface PublicSiteData {
  id: string;
  subdomain: string;
  businessName: string;
  published: PuckData;
  theme: SiteTheme;
  publishedAt: string | null;
  showBadge: boolean;
}

export function PublishedSiteLoader({ subdomain }: { subdomain: string }) {
  const [site, setSite] = useState<PublicSiteData | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "not_found">("loading");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await api.getPublicSite(subdomain);
        if (!active) return;
        setSite(res.site);
        setStatus("ready");
      } catch {
        if (active) setStatus("not_found");
      }
    })();
    return () => {
      active = false;
    };
  }, [subdomain]);

  if (status === "loading") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F0E4CC] px-4 text-sm font-bold text-[#1A4433]">
        Loading website...
      </main>
    );
  }

  if (status === "not_found" || !site) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#F0E4CC] px-4 text-center text-[#1A4433]">
        <h1 className="font-display text-3xl font-extrabold">
          Site not published yet
        </h1>
        <p className="mt-2 max-w-md text-sm text-[#1C1F1D]/80">
          No published website was found at <strong>{subdomain}</strong>. If you own this site, open your dashboard to publish it.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 rounded-xl bg-[#C42B1B] px-5 py-2.5 text-sm font-bold text-white"
        >
          Go to BanaoSite Dashboard
        </Link>
      </main>
    );
  }

  return (
    <SiteRendererClient
      subdomain={site.subdomain}
      data={site.published}
      theme={site.theme}
      showBadge={site.showBadge}
      enableReport
    />
  );
}
