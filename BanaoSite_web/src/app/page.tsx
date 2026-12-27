"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Laptop,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  Smartphone,
} from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { LetterGridLoader } from "@/components/LetterGridLoader";
import { PourSection } from "@/components/PourSection";
import { FilmGrain } from "@/components/effects/FilmGrain";
import { HeroZoom } from "@/components/effects/HeroZoom";
import { ParallaxLayers } from "@/components/effects/ParallaxLayers";
import {
  CurvedTextBadge,
  CurvedWaveText,
} from "@/components/effects/CurvedText";
import { RisingLines } from "@/components/effects/RisingLines";
import { StickyShowcase } from "@/components/effects/StickyShowcase";
import { ScrollVideoReel } from "@/components/effects/ScrollVideoReel";
import { LinkPreview } from "@/components/effects/LinkPreview";

const HERO_PRESETS = [
  {
    id: "clinic",
    label: "Clinic",
    defaultName: "City Care Dental Clinic",
    tagline: "Gentle, transparent dental & family care with same-day OPD slots.",
    city: "Indiranagar, Bengaluru",
    hours: "Mon–Sat · 9:30 AM – 8:30 PM",
    cta: "Book Appointment",
    services: [
      { name: "General OPD Consultation", price: "₹400" },
      { name: "Dental Scaling & Polish", price: "₹800" },
      { name: "Root Canal Treatment", price: "₹3,500" },
    ],
    photo: "/images/clinic-hero.jpg",
    liveHref: "/site/citycare",
  },
  {
    id: "cafe",
    label: "Cafe",
    defaultName: "Banyan Filter Cafe",
    tagline: "Fresh Chikmagalur filter coffee, warm bun maska & all-day tiffin.",
    city: "Koramangala, Bengaluru",
    hours: "Tue–Sun · 7:30 AM – 10:30 PM",
    cta: "Reserve a Table",
    services: [
      { name: "Madras Filter Coffee", price: "₹50" },
      { name: "Warm Irani Bun Maska", price: "₹75" },
      { name: "Ghee Podi Mini Idli", price: "₹110" },
    ],
    photo: "/images/cafe-hero.jpg",
    liveHref: "/site/banyancafe",
  },
  {
    id: "medical",
    label: "Pharmacy",
    defaultName: "Seva Medical Store",
    tagline: "Genuine medicines, wellness essentials & surgical supplies near you.",
    city: "Station Road, Pune",
    hours: "Open Daily · 8:00 AM – 11:00 PM",
    cta: "Check Stock on WhatsApp",
    services: [
      { name: "Diabetes & BP Care", price: "In Stock" },
      { name: "Baby Care & Nutrition", price: "In Stock" },
      { name: "First Aid & Surgical", price: "In Stock" },
    ],
    photo: "/images/medical-hero.jpg",
    liveHref: "/templates",
  },
  {
    id: "salon",
    label: "Salon",
    defaultName: "Glow & Trim Salon",
    tagline: "Precision haircuts, botanical hair spa & bridal styling studio.",
    city: "C-Scheme, Jaipur",
    hours: "Open Daily · 10:00 AM – 9:00 PM",
    cta: "Request Booking Slot",
    services: [
      { name: "Haircut & Blowdry", price: "₹499" },
      { name: "Global Hair Colour", price: "₹2,499" },
      { name: "Hydra Glow Facial", price: "₹1,499" },
    ],
    photo: "/images/salon-hero.jpg",
    liveHref: "/templates",
  },
] as const;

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
  const [presetIdx, setPresetIdx] = useState(0);
  const [sampleName, setSampleName] = useState<string>(HERO_PRESETS[0].defaultName);
  const [heroViewport, setHeroViewport] = useState<"desktop" | "mobile">("desktop");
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

  function selectPreset(index: number) {
    setPresetIdx(index);
    setSampleName(HERO_PRESETS[index].defaultName);
  }

  const activePreset = HERO_PRESETS[presetIdx];
  const displayTitle = sampleName.trim() || activePreset.defaultName;
  const previewSlug =
    displayTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 22) || "yourshop";

  const demoPalette =
    demoTheme === "green"
      ? { bg: "#1A4433", surface: "#123023", btn: "#F23D2A", text: "#F0E4CC" }
      : demoTheme === "plum"
        ? { bg: "#581C38", surface: "#411228", btn: "#F23D2A", text: "#FFFFFF" }
        : { bg: "#FBF7EE", surface: "#F0E4CC", btn: "#1A4433", text: "#1C1F1D" };

  return (
    <div className="min-h-screen flex flex-col">
      <FilmGrain />

      <AnimatePresence>
        {showLoader && <LetterGridLoader onDone={handleLoaderDone} />}
      </AnimatePresence>

      <PublicHeader />

      <main className="flex-1">
        {/* Centered Editorial Hero + Full-Width Interactive Live Website Studio */}
        <section
          className="relative overflow-hidden pb-16 pt-10 sm:pt-14 md:pb-24"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(251, 247, 238, 0.9), transparent 75%), linear-gradient(to right, rgba(26, 68, 51, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(26, 68, 51, 0.035) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 56px 56px, 56px 56px",
          }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            {/* Centered Headline Block */}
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

            {/* Wide Interactive Live Website Studio Stage */}
            <div className="mx-auto mt-10 max-w-5xl">
              <HeroZoom className="rounded-3xl">
                <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_28px_70px_-18px_rgba(26,68,51,0.22)]">
                  {/* Studio Control Toolbar */}
                  <div className="flex flex-col gap-3 border-b border-[var(--border)] px-5 py-3.5 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-6 overflow-x-auto text-xs font-bold">
                      {HERO_PRESETS.map((preset, idx) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => selectPreset(idx)}
                          className={`whitespace-nowrap border-b-2 pb-1 transition ${
                            presetIdx === idx
                              ? "border-[#C42B1B] text-[var(--primary)]"
                              : "border-transparent text-[var(--muted)] hover:text-[var(--primary)]"
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <label htmlFor="hero-sample-name" className="sr-only">
                        Business name
                      </label>
                      <input
                        id="hero-sample-name"
                        type="text"
                        value={sampleName}
                        onChange={(e) => setSampleName(e.target.value)}
                        placeholder="Type your shop name..."
                        className="min-w-[180px] flex-1 rounded-lg border border-[var(--border)] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1F1D] outline-none focus:border-[#1A4433] md:w-56 md:flex-none"
                      />

                      <div className="flex items-center gap-1 border-l border-[var(--border)] pl-3 text-[var(--muted)]">
                        <button
                          type="button"
                          onClick={() => setHeroViewport("desktop")}
                          aria-label="Desktop preview"
                          className={`rounded-md p-1.5 transition ${
                            heroViewport === "desktop"
                              ? "bg-[#1A4433] text-[#F0E4CC]"
                              : "hover:text-[var(--primary)]"
                          }`}
                        >
                          <Laptop className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setHeroViewport("mobile")}
                          aria-label="Mobile preview"
                          className={`rounded-md p-1.5 transition ${
                            heroViewport === "mobile"
                              ? "bg-[#1A4433] text-[#F0E4CC]"
                              : "hover:text-[var(--primary)]"
                          }`}
                        >
                          <Smartphone className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Live Rendered Website Preview */}
                  <div className="bg-[var(--bg)]/55 p-4 sm:p-6">
                    <motion.div
                      layout
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className={`mx-auto overflow-hidden rounded-2xl border border-black/10 bg-[#FBF7EE] text-[#1C1F1D] shadow-xl ${
                        heroViewport === "mobile" ? "max-w-[340px]" : "w-full"
                      }`}
                    >
                      {/* Browser Chrome */}
                      <div className="flex items-center justify-between border-b border-black/10 bg-[#F0E4CC]/85 px-4 py-2 text-[11px] text-[#1A4433]">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="hidden gap-1 sm:flex" aria-hidden="true">
                            <span className="h-2 w-2 rounded-full bg-[#F23D2A]" />
                            <span className="h-2 w-2 rounded-full bg-amber-400" />
                            <span className="h-2 w-2 rounded-full bg-emerald-600" />
                          </span>
                          <span className="truncate font-mono font-semibold">
                            {previewSlug}.banaosite.in
                          </span>
                        </div>
                        <Link
                          href={activePreset.liveHref}
                          className="shrink-0 font-bold text-[#C42B1B] hover:underline"
                        >
                          Open live example →
                        </Link>
                      </div>

                      {/* Mini Site Header */}
                      <div className="flex items-center justify-between border-b border-black/5 bg-white px-5 py-3">
                        <span className="font-display truncate text-sm font-extrabold text-[#1A4433]">
                          {displayTitle}
                        </span>
                        <div className="flex items-center gap-5 text-xs font-semibold text-[#1C1F1D]/70">
                          {heroViewport === "desktop" && (
                            <>
                              <span className="hidden sm:inline">Services</span>
                              <span className="hidden sm:inline">Timings</span>
                              <span className="hidden sm:inline">Contact</span>
                            </>
                          )}
                          <span className="font-bold text-[#C42B1B]">
                            {activePreset.cta}
                          </span>
                        </div>
                      </div>

                      {/* Split Mini-Website Body */}
                      <div
                        className={`grid items-stretch bg-[#1A4433] text-[#F0E4CC] ${
                          heroViewport === "mobile" ? "grid-cols-1" : "md:grid-cols-12"
                        }`}
                      >
                        <div
                          className={`flex flex-col justify-between p-6 sm:p-7 ${
                            heroViewport === "mobile" ? "" : "md:col-span-6"
                          }`}
                        >
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F0E4CC]/75">
                              {activePreset.city} · {activePreset.hours}
                            </p>
                            <h2 className="font-display mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">
                              {displayTitle}
                            </h2>
                            <p className="mt-2.5 text-xs leading-relaxed text-[#F0E4CC]/85 sm:text-sm">
                              {activePreset.tagline}
                            </p>
                          </div>

                          <div className="mt-6 flex flex-wrap items-center gap-4">
                            <span className="rounded-lg bg-[#F23D2A] px-4 py-2 text-xs font-bold text-white">
                              {activePreset.cta}
                            </span>
                            <span className="text-xs font-bold text-[#F0E4CC] underline underline-offset-4">
                              Call or Directions
                            </span>
                          </div>
                        </div>

                        <div
                          className={`relative min-h-[210px] overflow-hidden ${
                            heroViewport === "mobile" ? "" : "md:col-span-6"
                          }`}
                        >
                          <AnimatePresence mode="wait">
                            <motion.img
                              key={activePreset.photo}
                              src={activePreset.photo}
                              alt={activePreset.label}
                              initial={{ opacity: 0.25, scale: 1.04 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0.25 }}
                              transition={{ duration: 0.35 }}
                              className="h-full w-full object-cover"
                            />
                          </AnimatePresence>
                        </div>
                      </div>

                      {/* Mini-Site Services & UPI Row */}
                      <div
                        className={`grid divide-y divide-black/10 bg-white text-xs sm:divide-y-0 ${
                          heroViewport === "mobile"
                            ? "grid-cols-1"
                            : "sm:grid-cols-3 sm:divide-x"
                        }`}
                      >
                        {activePreset.services.map((svc) => (
                          <div
                            key={svc.name}
                            className="flex items-center justify-between px-4 py-3"
                          >
                            <span className="font-semibold text-[#1C1F1D]">
                              {svc.name}
                            </span>
                            <span className="font-bold text-[#1A4433]">
                              {svc.price}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </HeroZoom>
            </div>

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

        {/* Scroll-Scrubbed Launch Reel */}
        <ScrollVideoReel />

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
                  src="/images/cafe-hero.jpg"
                  alt="Local cafe showcase"
                  className="h-56 w-full object-cover"
                />
                <div className="p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-75">
                    {activePreset.city}
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold tracking-tight">
                    {displayTitle}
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
