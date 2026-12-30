import { NextResponse, type NextRequest } from "next/server";

const PLATFORM_HOST_SUFFIXES = [
  ".workers.dev",
  ".pages.dev",
  ".vercel.app",
  ".netlify.app",
  ".onrender.com",
  ".railway.app",
];

export function middleware(req: NextRequest) {
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
  const url = req.nextUrl.clone();

  // Skip internal Next.js paths, static assets, and direct /site/ routes
  if (
    url.pathname.startsWith("/_next") ||
    url.pathname.startsWith("/api") ||
    url.pathname.startsWith("/site/") ||
    url.pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const hostname = host.split(":")[0].toLowerCase().trim();
  if (!hostname || hostname === "localhost" || hostname === "127.0.0.1") {
    return NextResponse.next();
  }

  // Never treat default platform hosting domains (e.g. *.workers.dev) as tenant subdomains
  if (PLATFORM_HOST_SUFFIXES.some((suffix) => hostname.endsWith(suffix))) {
    return NextResponse.next();
  }

  const parts = hostname.split(".");
  let subdomain: string | null = null;

  // Local dev: <subdomain>.localhost:3000
  if (hostname.endsWith(".localhost") && parts.length === 2 && parts[0] !== "www") {
    subdomain = parts[0];
  } else {
    const configuredRoot = (process.env.NEXT_PUBLIC_ROOT_DOMAIN || "")
      .split(":")[0]
      .toLowerCase()
      .trim();

    if (configuredRoot && configuredRoot !== "localhost") {
      if (hostname === configuredRoot || hostname === `www.${configuredRoot}`) {
        return NextResponse.next();
      }
      if (hostname.endsWith(`.${configuredRoot}`)) {
        const sub = hostname.slice(0, -(configuredRoot.length + 1));
        if (sub && sub !== "www" && !sub.includes(".")) {
          subdomain = sub;
        }
      } else {
        // External customer custom domain (e.g. punebakery.in or www.punebakery.in)
        subdomain = hostname.replace(/^www\./, "");
      }
    } else if (parts.length >= 3 && !hostname.startsWith("www.")) {
      // Fallback for custom root domain without NEXT_PUBLIC_ROOT_DOMAIN set
      subdomain = parts[0];
    } else if (parts.length >= 2) {
      // External customer apex or www custom domain
      subdomain = hostname.replace(/^www\./, "");
    }
  }

  if (subdomain) {
    url.pathname = `/site/${subdomain}${url.pathname === "/" ? "" : url.pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
