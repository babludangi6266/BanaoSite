import Link from "next/link";
import { ArrowUpRight, Globe, Sparkles } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="border-t border-[#F0E4CC]/12 bg-[#060908] text-[#F0E4CC]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        {/* Top Architectural Callout */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#F0E4CC]/12 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#F59E0B]">
              <Sparkles className="h-3.5 w-3.5" />
              BanaoSite Studio Engine
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#FBF7EE] sm:text-5xl">
              Apna business, apni website.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#F0E4CC]/75">
              19 customizable templates with Three.js 3D heroes, GSAP ScrollTrigger choreography, custom domain DNS verification, WhatsApp leads, and UPI QR.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/builder/new"
              className="inline-flex items-center gap-2 rounded-full bg-[#F23D2A] px-7 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#d93322]"
            >
              Launch Free Site
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/templates"
              className="rounded-full border border-[#F0E4CC]/25 px-6 py-3.5 text-sm font-bold text-[#F0E4CC] transition hover:bg-[#F0E4CC]/10"
            >
              Browse Templates
            </Link>
          </div>
        </div>

        {/* 4-Column Multi-Section Studio Footer */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="font-display text-lg font-extrabold text-[#FBF7EE]">
              BanaoSite
            </p>
            <p className="text-xs leading-relaxed text-[#F0E4CC]/70">
              Built for Indian portfolios, studios, clinics, cafes, pharmacies, and independent businesses.
            </p>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 text-[11px] font-bold text-[#34D399]">
              <Globe className="h-3.5 w-3.5" />
              Edge Workers + Custom Domains
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F0E4CC]/55">
              Platform
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li>
                <Link href="/features" className="hover:text-white hover:underline">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/templates" className="hover:text-white hover:underline">
                  All 19 Templates
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white hover:underline">
                  Pricing &amp; Plans
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white hover:underline">
                  Owner Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F0E4CC]/55">
              Popular Styles
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li>
                <Link
                  href="/builder/new?template=portfolio-unsloth"
                  className="hover:text-white hover:underline"
                >
                  Unsloth AI &amp; Systems
                </Link>
              </li>
              <li>
                <Link
                  href="/builder/new?template=portfolio-aurora"
                  className="hover:text-white hover:underline"
                >
                  Aurora Motion Lab
                </Link>
              </li>
              <li>
                <Link
                  href="/builder/new?template=medical-247"
                  className="hover:text-white hover:underline"
                >
                  Care 24x7 Pharmacy
                </Link>
              </li>
              <li>
                <Link
                  href="/builder/new?template=cafe-daybreak"
                  className="hover:text-white hover:underline"
                >
                  Daybreak Craft Bakery
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F0E4CC]/55">
              Company &amp; Support
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li>
                <Link href="/about" className="hover:text-white hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/about#contact"
                  className="hover:text-white hover:underline"
                >
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white hover:underline">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund" className="hover:text-white hover:underline">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#F0E4CC]/12 pt-8 text-xs text-[#F0E4CC]/55 sm:flex-row sm:items-center">
          <p>© 2027 BanaoSite. All rights reserved.</p>
          <p>Made in India · Designed on an 8pt Grid</p>
        </div>
      </div>
    </footer>
  );
}
