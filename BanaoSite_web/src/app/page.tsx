"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, MessageCircle, Phone, QrCode } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import {
  FullBleedCinemaHero,
  ScrollCameraExplodedView,
} from "@/components/CinemaShowcase";
import { DaybreakScrollView } from "@/puck/blocks/ThreeGsapBlocks";
import { FilmGrain } from "@/components/effects/FilmGrain";
import { ParallaxLayers } from "@/components/effects/ParallaxLayers";
import { CurvedTextBadge } from "@/components/effects/CurvedText";
import { RisingLines } from "@/components/effects/RisingLines";
import { StickyShowcase } from "@/components/effects/StickyShowcase";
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
        {/* 1. Full-Bleed Low-Key Lighting + Three.js Depth-of-Field + Type in the Scene Hero */}
        <FullBleedCinemaHero />

        {/* 2. Scroll Camera + 4-Layer Exploded View Architecture */}
        <ScrollCameraExplodedView />

        {/* 3. GSAP ScrollTrigger: Night -> Dawn -> Morning Workflow */}
        <DaybreakScrollView
          eyebrow="GSAP ScrollTrigger · Night to Morning"
          nightTitle="Start with a blank link late at night"
          nightCaption="Pick from 19 modern templates, type your details once, and preview in 3D without writing code."
          dawnTitle="Every section fills and animates cleanly"
          dawnCaption="Colors, 8pt spacing, Three.js hero cards, WhatsApp chats, and UPI QR snap into place automatically."
          morningTitle="Wake up live on your own domain"
          morningCaption="Publish in one click, connect your custom domain with clear DNS steps, and receive morning leads."
          ctaText="Create your website free"
          ctaHref="/builder/new"
        />

        {/* Parallax Editorial Showcase */}
        <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 sm:px-8 lg:px-12 md:pt-24">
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

        {/* Sticky Titles + Diverse Business Rows */}
        <StickyShowcase
          eyebrow="19 Modular Templates"
          titleLines={["Made for every", "kind of business"]}
          subtitle="Start with a tailored preset or reshape any template with drag-and-drop blocks, Three.js 3D heroes, GSAP ScrollTrigger timelines, WhatsApp, and UPI QR."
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
                        className={`border-b-2 pb-1 transition ${demoTheme === opt.id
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
                      className={`border-b-2 pb-1 transition ${demoFont === "display"
                          ? "border-[#C42B1B] text-[var(--primary)]"
                          : "border-transparent text-[var(--muted)] hover:text-[var(--primary)]"
                        }`}
                    >
                      Modern Display
                    </button>
                    <button
                      type="button"
                      onClick={() => setDemoFont("serif")}
                      className={`border-b-2 pb-1 transition ${demoFont === "serif"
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
        <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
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
              <div key={item.title} className="p-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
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
      </main>

      <PublicFooter />
    </div>
  );
}
