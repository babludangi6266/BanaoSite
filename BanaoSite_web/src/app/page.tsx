"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, MapPin, MessageCircle, Phone, QrCode } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { LetterGridLoader } from "@/components/LetterGridLoader";
import { PourSection } from "@/components/PourSection";
import { FilmGrain } from "@/components/effects/FilmGrain";
import { HeroScrollVideoGravity } from "@/components/effects/HeroScrollVideoGravity";
import { ParallaxLayers } from "@/components/effects/ParallaxLayers";
import {
  CurvedTextBadge,
  CurvedWaveText,
} from "@/components/effects/CurvedText";
import { RisingLines } from "@/components/effects/RisingLines";
import { StickyShowcase } from "@/components/effects/StickyShowcase";
import { LinkPreview } from "@/components/effects/LinkPreview";

const TEMPLATE_SHOWCASE = [
  {
    step: "01 · CLINIC",
    badge: "Doctor & OPD",
    slug: "clinic",
    title: "Clinic & Dental Practice",
    description:
      "Doctor profile, clear consultation fees, OPD morning and evening timings, and instant WhatsApp appointment booking.",
    image: "/images/clinic-hero.jpg",
  },
  {
    step: "02 · MEDICAL STORE",
    badge: "Catalogue + Enquiry",
    slug: "medical-store",
    title: "Pharmacy & Wellness Store",
    description:
      "Product categories, store hours, pharmacist desk contact, and WhatsApp stock check—kept strictly as a catalogue and enquiry site.",
    image: "/images/medical-hero.jpg",
  },
  {
    step: "03 · CAFE",
    badge: "Menu + Table Booking",
    slug: "cafe",
    title: "Cafe, Bakery & Tiffin Room",
    description:
      "Menu with prices, cozy photo gallery, table enquiry form, UPI QR code, and one-tap Google Maps directions.",
    image: "/images/cafe-hero.jpg",
  },
  {
    step: "04 · SALON",
    badge: "Rate Card + Slots",
    slug: "salon",
    title: "Salon & Beauty Studio",
    description:
      "Service rate card, recent lookbook photos, stylist profiles, and quick booking request straight to your phone.",
    image: "/images/salon-hero.jpg",
  },
  {
    step: "05 · PORTFOLIO",
    badge: "Freelance & Studio",
    slug: "portfolio",
    title: "Independent & Creative Portfolio",
    description:
      "Clean bio, skills and packages, project gallery, resume download link, and client enquiry inbox.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function HomePage() {
  const [showLoader, setShowLoader] = useState(false);
  const [sampleName, setSampleName] = useState("City Care Dental Clinic");
  const [activeCity, setActiveCity] = useState("Indiranagar, Bengaluru");
  const [demoTheme, setDemoTheme] = useState<"green" | "plum" | "ivory">("green");
  const [demoFont, setDemoFont] = useState<"display" | "serif">("display");

  useEffect(() => {
    const seen = window.sessionStorage.getItem("banaosite_loader_seen");
    if (!seen) {
      setShowLoader(true);
    }
  }, []);

  function handleLoaderDone() {
    window.sessionStorage.setItem("banaosite_loader_seen", "1");
    setShowLoader(false);
  }

  const demoPalette =
    demoTheme === "green"
      ? { bg: "#1A4433", btn: "#F23D2A", text: "#F0E4CC" }
      : demoTheme === "plum"
        ? { bg: "#581C38", btn: "#F23D2A", text: "#FFFFFF" }
        : { bg: "#FBF7EE", btn: "#1A4433", text: "#1C1F1D" };

  return (
    <div className="min-h-screen flex flex-col">
      <FilmGrain />

      <AnimatePresence>
        {showLoader && <LetterGridLoader onDone={handleLoaderDone} />}
      </AnimatePresence>

      <PublicHeader />

      <main className="flex-1">
        {/* Centered Editorial Hero + Scroll Video & Interactive Gravity Text */}
        <section
          className="relative pb-16 pt-10 sm:pt-14 md:pb-24"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(251, 247, 238, 0.9), transparent 75%), linear-gradient(to right, rgba(26, 68, 51, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(26, 68, 51, 0.035) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 56px 56px, 56px 56px",
          }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent-strong)]">
                BanaoSite · Form-First Website Builder for India
              </p>

              <RisingLines
                as="h1"
                accentLastLine
                lines={["Your business website,", "banao in minutes."]}
                className="hero-headline mt-4 text-[var(--primary)]"
              />

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text)]/80 sm:text-lg">
                Pick an industry template, fill one 5-minute form, and publish a fast website with WhatsApp, Google Maps, timings, and UPI QR built in.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-5">
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/builder/new"
                    className="inline-flex items-center gap-2.5 rounded-xl bg-[#C42B1B] px-7 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-[#a82214]"
                  >
                    Start free
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>

                <LinkPreview
                  href="/templates"
                  title="5 Industry Templates"
                  subtitle="Clinic, Medical store, Cafe, Portfolio & Salon"
                  image="/images/salon-hero.jpg"
                  className="inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-base font-bold text-[var(--primary)] transition hover:border-[var(--primary)]"
                >
                  Explore templates
                </LinkPreview>
              </div>
            </div>

            {/* Hero Scroll Video + Matter.js Gravity Text Stage */}
            <HeroScrollVideoGravity
              sampleName={sampleName}
              onSampleNameChange={setSampleName}
              onPresetCityChange={setActiveCity}
            />

            {/* Clean Architectural Proof Row */}
            <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 divide-x divide-[var(--border)] border-y border-[var(--border)] py-5 text-center">
              <div>
                <p className="font-display text-2xl font-extrabold text-[var(--primary)] sm:text-3xl">
                  5 min
                </p>
                <p className="mt-0.5 text-xs text-[var(--muted)]">One-form setup</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-[var(--primary)] sm:text-3xl">
                  12 blocks
                </p>
                <p className="mt-0.5 text-xs text-[var(--muted)]">Drag &amp; drop editor</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-[var(--primary)] sm:text-3xl">
                  ₹0
                </p>
                <p className="mt-0.5 text-xs text-[var(--muted)]">Free to publish</p>
              </div>
            </div>
          </div>
        </section>

        {/* Curved Wave Text Ribbon */}
        <CurvedWaveText />

        {/* Parallax Editorial Showcase */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 md:pt-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                Built for Real Shops
              </p>
              <RisingLines
                lines={["Warm, credible websites", "that feel like your business"]}
                className="section-heading mt-2 text-[var(--primary)]"
              />
            </div>
            <LinkPreview
              href="/site/citycare"
              title="City Care Dental Clinic"
              subtitle="Live published BanaoSite website"
              image="/images/clinic-hero.jpg"
              className="text-sm font-bold text-[var(--primary)] underline underline-offset-4 hover:text-[var(--accent-strong)]"
            >
              Visit a live site →
            </LinkPreview>
          </div>

          <ParallaxLayers
            items={[
              {
                src: "/images/clinic-hero.jpg",
                alt: "Neighbourhood dental clinic reception",
                label: "City Care Clinic",
                location: "Indiranagar, Bengaluru",
                href: "/site/citycare",
              },
              {
                src: "/images/cafe-hero.jpg",
                alt: "South Indian filter coffee cafe table",
                label: "Banyan Filter Cafe",
                location: "Koramangala, Bengaluru",
                href: "/site/banyancafe",
              },
              {
                src: "/images/salon-hero.jpg",
                alt: "Boutique salon interior with arched mirrors",
                label: "Glow & Trim Salon",
                location: "C-Scheme, Jaipur",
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
              1. Choose a template · 2. Fill your details · 3. Publish and share
            </h2>
            <div className="mt-12 grid gap-8 border-t border-[#F0E4CC]/20 pt-10 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Choose a template",
                  desc: "Pick from Clinic, Medical Store, Cafe, Portfolio, or Salon—each crafted with the exact sections local customers look for.",
                },
                {
                  step: "02",
                  title: "Fill one 5-minute form",
                  desc: "Enter your name, phone, WhatsApp, timings, services, and photos once. Every section updates automatically.",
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

        {/* Sticky Titles + Template Rows */}
        <StickyShowcase
          eyebrow="First 5 Templates"
          titleLines={["Made for your", "kind of business"]}
          subtitle="Every template includes WhatsApp enquiries, one-tap calling, Google Map directions, UPI QR, and clean mobile layouts out of the box."
          items={TEMPLATE_SHOWCASE}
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
                Switch your whole site&apos;s palette and typography in one click, or rearrange sections safely in draft mode without touching your live site.
              </p>

              <div className="mt-8 space-y-5 border-t border-[var(--border)] pt-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    Site Palette
                  </p>
                  <div className="mt-2.5 flex gap-5 text-sm font-bold">
                    {[
                      { id: "green" as const, label: "Alpine Green" },
                      { id: "plum" as const, label: "Salon Plum" },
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
                  src="/images/cafe-hero.jpg"
                  alt="Local cafe showcase"
                  className="h-56 w-full object-cover"
                />
                <div className="p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-75">
                    {activeCity}
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold tracking-tight">
                    {sampleName.trim() || "City Care Dental Clinic"}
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
                      href="/site/banyancafe"
                      className="text-xs font-bold underline underline-offset-4"
                    >
                      View live Cafe demo →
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
                Local Tools Built In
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
                text: "Mobile visitors connect with your front desk in a single tap.",
              },
              {
                icon: MapPin,
                title: "Google Maps",
                text: "Direct store coordinates so neighbourhood customers find you fast.",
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
