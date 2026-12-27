"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, MessageCircle, Phone, QrCode } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import CloudLedgeHero from "@/components/ui/cloud-ledge-hero";
import { PourSection } from "@/components/PourSection";
import { FilmGrain } from "@/components/effects/FilmGrain";
import { ParallaxLayers } from "@/components/effects/ParallaxLayers";
import {
  CurvedTextBadge,
  CurvedWaveText,
} from "@/components/effects/CurvedText";
import { RisingLines } from "@/components/effects/RisingLines";
import { StickyShowcase } from "@/components/effects/StickyShowcase";
import { ScrollVideoReel } from "@/components/effects/ScrollVideoReel";
import { LinkPreview } from "@/components/effects/LinkPreview";

const BUSINESS_SHOWCASE = [
  {
    step: "01 · SERVICES & STUDIOS",
    badge: "Bookings & Rates",
    slug: "salon",
    title: "Service Studios, Salons & Agencies",
    description:
      "Clear rate cards, visual work galleries, team profiles, and instant booking requests routed straight to your WhatsApp or dashboard.",
    image: "/images/salon-hero.jpg",
  },
  {
    step: "02 · RETAIL & SHOPS",
    badge: "Catalogue + Enquiry",
    slug: "medical-store",
    title: "Local Stores & Product Catalogues",
    description:
      "Showcase product categories, store hours, and availability with one-tap WhatsApp stock enquiries and scannable UPI payments.",
    image: "/images/medical-hero.jpg",
  },
  {
    step: "03 · HOSPITALITY",
    badge: "Menus & Tables",
    slug: "cafe",
    title: "Cafes, Bakeries & Dining",
    description:
      "Highlight your menu with prices, ambience photography, table reservation requests, and direct Google Maps directions.",
    image: "/images/cafe-hero.jpg",
  },
  {
    step: "04 · PRACTICES & CLINICS",
    badge: "Profiles & Slots",
    slug: "clinic",
    title: "Clinics, Consultants & Practices",
    description:
      "Specialist bios, transparent consultation fees, visiting hours, and appointment requests in one clean mobile-ready layout.",
    image: "/images/clinic-hero.jpg",
  },
  {
    step: "05 · INDEPENDENTS",
    badge: "Work & Contact",
    slug: "portfolio",
    title: "Freelancers, Creators & Portfolios",
    description:
      "Present your story, core skills, selected projects, resume download link, and a spam-protected client enquiry form.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function HomePage() {
  const [sampleName, setSampleName] = useState("Nirmaan Craft Studio");
  const [demoTheme, setDemoTheme] = useState<"green" | "plum" | "ivory">("green");
  const [demoFont, setDemoFont] = useState<"display" | "serif">("display");

  const demoPalette =
    demoTheme === "green"
      ? { bg: "#1A4433", btn: "#F23D2A", text: "#F0E4CC" }
      : demoTheme === "plum"
        ? { bg: "#581C38", btn: "#F23D2A", text: "#FFFFFF" }
        : { bg: "#FBF7EE", btn: "#1A4433", text: "#1C1F1D" };

  return (
    <div className="min-h-screen flex flex-col">
      <FilmGrain />
      <PublicHeader />

      <main className="flex-1">
        {/* Hero: Cloud Ledge Hero customized for BanaoSite (all business types) */}
        <CloudLedgeHero
          eyebrow="Every business deserves its own"
          word="website"
          blurb="Fill one 5-minute form and publish a fast, mobile-ready site—built for shops, services, studios, practices, and independent teams."
          ctaLabel="Start free"
          ctaHref="/builder/new"
          name="BanaoSite"
          logoLetter="B"
          note="One form · Drag & drop · Live in minutes"
          services={["one-form", "templates", "publish"]}
          height="min(92svh, 860px)"
        />

        {/* Scroll Video With Gravity Text (seamless continuation from Hero) */}
        <ScrollVideoReel />

        {/* Curved Wave Text Ribbon */}
        <CurvedWaveText />

        {/* Parallax Editorial Showcase */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 md:pt-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                Built for Every Business
              </p>
              <RisingLines
                lines={["Warm, credible websites", "that feel like your brand"]}
                className="section-heading mt-2 text-[var(--primary)]"
              />
            </div>
            <LinkPreview
              href="/templates"
              title="Explore All Templates"
              subtitle="Pick any layout and tailor it for your business in 5 minutes"
              image="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
              className="text-sm font-bold text-[var(--primary)] underline underline-offset-4 hover:text-[var(--accent-strong)]"
            >
              Browse templates →
            </LinkPreview>
          </div>

          <ParallaxLayers
            items={[
              {
                src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
                alt: "Modern local studio and office space",
                label: "Studios & Agencies",
                location: "Portfolio & Services",
                href: "/templates",
              },
              {
                src: "/images/cafe-hero.jpg",
                alt: "Independent neighbourhood hospitality business",
                label: "Shops & Hospitality",
                location: "Menus, Maps & Enquiries",
                href: "/templates",
              },
              {
                src: "/images/salon-hero.jpg",
                alt: "Boutique service studio interior",
                label: "Service Businesses",
                location: "Rates, Timings & Booking",
                href: "/templates",
              },
            ]}
          />
        </section>

        {/* Pour Section 1: 3-Step Flow */}
        <PourSection color="#1A4433">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0E4CC]/70">
              How It Works
            </p>
            <h2 className="section-heading mt-2 text-[#F0E4CC]">
              1. Choose a layout · 2. Fill one form · 3. Publish and share
            </h2>
            <div className="mt-12 grid gap-8 border-t border-[#F0E4CC]/20 pt-10 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Choose a starting layout",
                  desc: "Pick any template and adapt it to your business—change every heading, section, photo, and button.",
                },
                {
                  step: "02",
                  title: "Fill one 5-minute form",
                  desc: "Enter your business name, phone, WhatsApp, timings, offerings, and photos once. Every section updates automatically.",
                },
                {
                  step: "03",
                  title: "Publish and share",
                  desc: "Go live on your own subdomain in one click, preview on mobile and desktop, and receive customer enquiries.",
                },
              ].map((card) => (
                <div key={card.step}>
                  <span className="font-display text-3xl font-extrabold text-[#F23D2A]">
                    {card.step}
                  </span>
                  <h3 className="font-display mt-3 text-xl font-bold text-[#F0E4CC]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F0E4CC]/80">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </PourSection>

        {/* Sticky Titles + Diverse Business Rows */}
        <StickyShowcase
          eyebrow="Flexible Templates"
          titleLines={["Made for every", "kind of business"]}
          subtitle="Start with a tailored preset or reshape any template with 12 drag-and-drop blocks, WhatsApp integration, Google Maps, and UPI QR."
          items={BUSINESS_SHOWCASE}
        />

        {/* Interactive Brand & Theme Studio */}
        <section className="border-y border-[var(--border)] bg-[var(--surface)] px-4 py-20 sm:px-6">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                Live Customizer
              </p>
              <RisingLines
                lines={["Change anything.", "See it live."]}
                className="section-heading mt-2 text-[var(--primary)]"
              />
              <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
                Type your business name and switch palettes or typography in one click. Drafts stay separate so edits never break your live site.
              </p>

              <div className="mt-6">
                <label
                  htmlFor="customizer-name"
                  className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)]"
                >
                  Your Business Name
                </label>
                <input
                  id="customizer-name"
                  type="text"
                  value={sampleName}
                  onChange={(e) => setSampleName(e.target.value)}
                  placeholder="Enter any business name..."
                  className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#1C1F1D] outline-none focus:border-[#1A4433]"
                />
              </div>

              <div className="mt-6 space-y-5 border-t border-[var(--border)] pt-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    Site Palette
                  </p>
                  <div className="mt-2.5 flex gap-5 text-sm font-bold">
                    {[
                      { id: "green" as const, label: "Alpine Green" },
                      { id: "plum" as const, label: "Studio Plum" },
                      { id: "ivory" as const, label: "Warm Ivory" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDemoTheme(opt.id)}
                        className={`border-b-2 pb-1 transition ${
                          demoTheme === opt.id
                            ? "border-[#C42B1B] text-[var(--primary)]"
                            : "border-transparent text-[var(--muted)] hover:text-[var(--primary)]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    Typography
                  </p>
                  <div className="mt-2.5 flex gap-5 text-sm font-bold">
                    <button
                      type="button"
                      onClick={() => setDemoFont("display")}
                      className={`border-b-2 pb-1 transition ${
                        demoFont === "display"
                          ? "border-[#C42B1B] text-[var(--primary)]"
                          : "border-transparent text-[var(--muted)] hover:text-[var(--primary)]"
                      }`}
                    >
                      Modern Display
                    </button>
                    <button
                      type="button"
                      onClick={() => setDemoFont("serif")}
                      className={`border-b-2 pb-1 transition ${
                        demoFont === "serif"
                          ? "border-[#C42B1B] text-[var(--primary)]"
                          : "border-transparent text-[var(--muted)] hover:text-[var(--primary)]"
                      }`}
                    >
                      Editorial Serif
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-7">
              <div
                style={{
                  backgroundColor: demoPalette.bg,
                  color: demoPalette.text,
                  fontFamily:
                    demoFont === "serif"
                      ? "Georgia, 'Times New Roman', serif"
                      : undefined,
                }}
                className="overflow-hidden rounded-3xl border border-[var(--border)] shadow-lg transition-colors duration-300"
              >
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                  alt="Business showcase preview"
                  className="h-56 w-full object-cover"
                />
                <div className="p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-75">
                    Live Preview
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold tracking-tight">
                    {sampleName.trim() || "Your Business Name"}
                  </h3>
                  <p className="mt-2.5 max-w-lg text-sm leading-relaxed opacity-85">
                    Every heading, service card, and enquiry button updates across your whole website immediately—with draft and published kept separate.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      href="/builder/new"
                      style={{ backgroundColor: demoPalette.btn }}
                      className="rounded-xl px-5 py-3 text-xs font-bold text-white transition hover:opacity-90"
                    >
                      Customize yours free
                    </Link>
                    <Link
                      href="/templates"
                      className="text-xs font-bold underline underline-offset-4"
                    >
                      Explore all templates →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Architectural 4-Column Local Capabilities Grid */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                Built-in Essentials
              </p>
              <RisingLines
                lines={["WhatsApp, call, map and UPI QR,", "ready on every site"]}
                className="section-heading mt-2 text-[var(--primary)]"
              />
            </div>
            <div className="hidden text-[var(--primary)] sm:block">
              <CurvedTextBadge size={108} />
            </div>
          </div>

          <div className="mt-12 grid divide-y divide-[var(--border)] border-y border-[var(--border)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {[
              {
                icon: MessageCircle,
                title: "WhatsApp Desk",
                text: "Pre-filled enquiry chats route straight to your business phone.",
              },
              {
                icon: Phone,
                title: "One-Tap Call",
                text: "Mobile visitors connect with your team in a single tap.",
              },
              {
                icon: MapPin,
                title: "Google Maps",
                text: "Direct location links so nearby customers find you fast.",
              },
              {
                icon: QrCode,
                title: "Instant UPI QR",
                text: "Auto-generated scannable QR from your UPI ID on every contact block.",
              },
            ].map((item) => (
              <div key={item.title} className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <item.icon className="h-5 w-5 text-[#C42B1B]" />
                <h3 className="font-display mt-4 text-xl font-bold text-[var(--primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Pour Section 2: Final Call */}
        <PourSection color="#1A4433">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F0E4CC]/70">
              Launch Today
            </p>
            <h2 className="section-heading mt-3 text-[#F0E4CC]">
              Your customers are searching. Let them find you.
            </h2>
            <p className="mt-4 max-w-xl text-base text-[#F0E4CC]/85">
              Start free with 1 website on your own subdomain. Upgrade only when you need more sites or your custom domain.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/builder/new"
                className="rounded-xl bg-[#F23D2A] px-8 py-4 text-base font-bold text-white transition hover:bg-[#d93322]"
              >
                Start free
              </Link>
              <Link
                href="/pricing"
                className="rounded-xl border border-[#F0E4CC]/30 px-8 py-4 text-base font-bold text-[#F0E4CC] transition hover:bg-white/10"
              >
                Compare plans
              </Link>
            </div>
          </div>
        </PourSection>
      </main>

      <PublicFooter />
    </div>
  );
}
