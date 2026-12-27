import Link from "next/link";
import { SiteRendererClient } from "@/components/SiteRendererClient";
import type { PuckData, SiteTheme } from "@/lib/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

interface PublicSiteResponse {
  site: {
    id: string;
    subdomain: string;
    businessName: string;
    published: PuckData;
    theme: SiteTheme;
    publishedAt: string | null;
    showBadge: boolean;
  };
}

export default async function PublishedSitePage({
  params,
}: {
  params: Promise<{ subdomain: string }>;
}) {
  const { subdomain } = await params;

  let payload: PublicSiteResponse | null = null;
  try {
    const res = await fetch(
      `${API_BASE}/api/sites/public/${encodeURIComponent(subdomain)}`,
      { cache: "no-store" },
    );
    if (res.ok) {
      payload = (await res.json()) as PublicSiteResponse;
    }
  } catch {
    payload = null;
  }

  if (!payload?.site) {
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
      subdomain={payload.site.subdomain}
      data={payload.site.published}
      theme={payload.site.theme}
      showBadge={payload.site.showBadge}
      enableReport
    />
  );
}
