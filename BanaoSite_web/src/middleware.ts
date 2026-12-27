import { NextResponse, type NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const host = req.headers.get("host") || "";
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

  // Handle <subdomain>.localhost:3000 or <subdomain>.banaosite.in
  const hostname = host.split(":")[0].toLowerCase();
  const parts = hostname.split(".");

  let subdomain: string | null = null;
  if (hostname.endsWith(".localhost") && parts.length === 2 && parts[0] !== "www") {
    subdomain = parts[0];
  } else if (
    parts.length >= 3 &&
    !hostname.startsWith("www.") &&
    !hostname.endsWith(".vercel.app")
  ) {
    subdomain = parts[0];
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
