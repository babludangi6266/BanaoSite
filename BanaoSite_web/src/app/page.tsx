"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  Sparkles,
} from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { LetterGridLoader } from "@/components/LetterGridLoader";
import { PourSection } from "@/components/PourSection";
import { HeroGravityBlocks } from "@/components/HeroGravityBlocks";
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
    defaultName: "Shanti Dental Clinic",
    city: "Indiranagar, Bengaluru",
    hours: "Open Today · 9:30 AM – 8:30 PM",
    cta: "Book Appointment",
    services: ["OPD Checkup · ₹400", "Dental Scaling · ₹800"],
    photo: "/images/clinic-hero.jpg",
  },
  {
    id: "cafe",
    label: "Cafe",
    defaultName: "Banyan Filter Cafe",
    city: "Koramangala, Bengaluru",
    hours: "Open Today · 7:30 AM – 10:30 PM",
    cta: "Reserve a Table",
    services: ["Filter Kaapi · ₹50", "Warm Bun Maska · ₹75"],
    photo: "/images/cafe-hero.jpg",
  },
  {
    id: "medical",
    label: "Medical",
    defaultName: "Seva Medical Store",
    city: "Station Road, Pune",
    hours: "Open Daily · 8:00 AM – 11:00 PM",
    cta: "Check Stock on WhatsApp",
    services: ["Chronic Care · In Stock", "First Aid · In Stock"],
    photo: "/images/medical-hero.jpg",
  },
  {
    id: "salon",
    label: "Salon",
    defaultName: "Glow & Trim Salon",
    city: "C-Scheme, Jaipur",
    hours: "Open Daily · 10:00 AM – 9:00 PM",
    cta: "Book Styling Slot",
    services: ["Haircut & Blowdry · ₹499", "Glow Facial · ₹1,499"],
    photo: "/images/salon-hero.jpg",
  },
] as const;

const TEMPLATE_SHOWCASE = [
  {
    step: "01 · CLINIC",
    badge: "Doctor & OPD",
    slug: "clinic",
    title: "Clinic & Dental Practice",
    description:
      "Doctor profile, clear consultation fees, OPD morning/evening timings, and instant WhatsApp appointment booking.",
    image: "/images/clinic-hero.jpg",
  },
  {
    step: "02 · MEDICAL STORE",
    badge: "Catalogue + Enquiry",
    slug: "medical-store",
    title: "Pharmacy & Wellness Store",
    description:
      "Product categories, store hours, pharmacist desk contact, and WhatsApp stock check—without online medicine checkout.",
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
      "Clean bio, skills & packages, project gallery, resume download link, and client enquiry inbox.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function HomePage() {
  const [showLoader, setShowLoader] = useState(false);
  const [presetIdx, setPresetIdx] = useState(0);
  const [sampleName, setSampleName] = useState<string>(HERO_PRESETS[0].defaultName);
  const [demoTheme, setDemoTheme] = useState<"green" | "red" | "warm">("green");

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
  const previewSlug =
    (sampleName || activePreset.defaultName)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 22) || "yourshop";

  const demoPalette =
    demoTheme === "green"
      ? { bg: "#1A4433", btn: "#F23D2A", text: "#FBF7EE" }
      : demoTheme === "red"
        ? { bg: "#581C38", btn: "#C42B1B", text: "#FFFFFF" }
        : { bg: "#FBF7EE", btn: "#1A4433", text: "#1C1F1D" };

  return (
    <div className="min-h-screen flex flex-col">
      <FilmGrain />

      <AnimatePresence>
        {showLoader && <LetterGridLoader onDone={handleLoaderDone} />}
      </AnimatePresence>

      <PublicHeader />

      <main className="flex-1">
        {/* Hero with Architectural Grid, Dual-Device Stage, HeroZoom, RisingLines & Gravity */}
        <section
          className="relative overflow-hidden border-b border-[var(--border)]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, rgba(242, 61, 42, 0.08), transparent 45%), radial-gradient(circle at 15% 10%, rgba(26, 68, 51, 0.09), transparent 45%), linear-gradient(to right, rgba(26, 68, 51, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(26, 68, 51, 0.045) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px",
          }}
        >
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 md:pb-24 md:pt-16">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Hero Copy + Metrics + Gravity Tray */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A4433] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F0E4CC]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F23D2A]" />
                    Form-first builder for India
                  </span>
                  <span className="text-xs font-semibold text-[var(--muted)]">
                    Live:{" "}
                    <LinkPreview
                      href="/site/citycare"
                      title="City Care Dental Clinic"
                      subtitle="Clinic template · Indiranagar, Bengaluru"
                      image="/images/clinic-hero.jpg"
                      className="font-bold text-[var(--accent-strong)] underline"
                    >
                      City Care
                    </LinkPreview>
                    {" · "}
                    <LinkPreview
                      href="/site/banyancafe"
                      title="Banyan Tree Filter Cafe"
                      subtitle="Cafe template · Koramangala, Bengaluru"
                      image="/images/cafe-hero.jpg"
                      className="font-bold text-[var(--accent-strong)] underline"
                    >
                      Banyan Cafe
                    </LinkPreview>
                  </span>
                </div>

                <RisingLines
                  as="h1"
                  lines={["Your business website,", "banao in minutes"]}
                  className="hero-headline mt-5 text-[var(--primary)]"
                />

                <p className="mt-5 max-w-xl text-lg text-[var(--text)]/85">
                  Pick a template, fill one 5-minute form, publish. WhatsApp, Google Maps, timings, and UPI QR flow into every section automatically.
                </p>

                {/* Proof Stats Row */}
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    { value: "5 min", label: "One-form setup" },
                    { value: "5", label: "Shop templates" },
                    { value: "₹0", label: "Free to publish" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 px-3.5 py-3 shadow-xs"
                    >
                      <p className="font-display text-2xl font-extrabold text-[var(--primary)]">
                        {stat.value}
                      </p>
                      <p className="text-[11px] font-semibold text-[var(--muted)]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      href="/builder/new"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#C42B1B] px-6 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-[#a82214]"
                    >
                      Start free
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                    <LinkPreview
                      href="/templates"
                      title="5 Industry Templates"
                      subtitle="Clinic, Medical store, Cafe, Portfolio & Salon"
                      image="/images/salon-hero.jpg"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-base font-bold text-[var(--primary)] transition hover:opacity-90"
                    >
                      See templates
                    </LinkPreview>
                  </motion.div>
                </div>

                <HeroGravityBlocks />
              </div>

              {/* Right Dual-Device Live Preview Stage */}
              <div className="relative lg:col-span-6">
                <div className="absolute -top-8 -right-3 z-20 hidden text-[var(--primary)] sm:block">
                  <CurvedTextBadge size={114} />
                </div>

                <HeroZoom className="rounded-3xl">
                  <div className="bs-card p-4 shadow-xl sm:p-5">
                    {/* Interactive Type-Your-Shop Bar */}
                    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                      <input
                        id="hero-sample-name"
                        type="text"
                        value={sampleName}
                        onChange={(e) => setSampleName(e.target.value)}
                        placeholder="Type your shop or clinic name..."
                        aria-label="Try typing your shop or clinic name"
                        className="flex-1 rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm font-bold text-[#1C1F1D] shadow-inner outline-none focus:ring-2 focus:ring-[#1A4433]"
                      />
                      <div className="flex flex-wrap gap-1.5">
                        {HERO_PRESETS.map((preset, idx) => (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => selectPreset(idx)}
                            className={`rounded-lg px-2.5 py-2 text-[11px] font-bold transition ${
                              presetIdx === idx
                                ? "bg-[#C42B1B] text-white shadow-xs"
                                : "border border-[var(--border)] bg-[var(--bg)] text-[var(--primary)] hover:opacity-85"
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Desktop + Overlapping Mobile Phone Stage */}
                    <div className="relative mt-4 pb-6 sm:pr-10">
                      {/* Desktop Browser Mockup */}
                      <div className="overflow-hidden rounded-2xl border border-black/15 bg-[#FBF7EE] text-[#1C1F1D] shadow-md">
                        <div className="flex items-center justify-between border-b border-black/10 bg-[#F0E4CC] px-3.5 py-2">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#F23D2A]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                          </div>
                          <span className="truncate rounded-md bg-white/85 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1A4433]">
                            {previewSlug}.banaosite.in
                          </span>
                          <span className="rounded bg-[#1A4433] px-2 py-0.5 text-[10px] font-bold text-[#F0E4CC]">
                            LIVE
                          </span>
                        </div>

                        <div className="relative h-56 sm:h-64">
                          <img
                            src={activePreset.photo}
                            alt={activePreset.label}
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#10241B] via-[#10241B]/45 to-transparent" />
                          <div className="absolute inset-x-4 bottom-4 text-[#F0E4CC]">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#F23D2A]">
                              {activePreset.hours}
                            </p>
                            <h2 className="font-display mt-1 text-2xl font-extrabold leading-tight sm:text-3xl">
                              {sampleName || activePreset.defaultName}
                            </h2>
                            <p className="mt-1 text-xs text-[#F0E4CC]/85">
                              {activePreset.city}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              <span className="rounded-lg bg-[#F23D2A] px-3 py-1.5 text-xs font-bold text-white">
                                {activePreset.cta}
                              </span>
                              <span className="rounded-lg border border-white/30 bg-black/25 px-3 py-1.5 text-xs font-bold backdrop-blur-xs">
                                Call Desk
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Service Cards Row */}
                        <div className="grid grid-cols-2 gap-2.5 bg-white p-3.5 text-xs">
                          {activePreset.services.map((svc) => (
                            <div
                              key={svc}
                              className="flex items-center gap-1.5 rounded-xl border border-black/10 bg-[#FBF7EE] px-3 py-2 font-bold text-[#1A4433]"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C42B1B]" />
                              <span className="truncate">{svc}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Floating Mobile Phone Preview */}
                      <div className="mt-4 rounded-2xl border-2 border-[#1A4433] bg-[#1A4433] p-3 text-[#F0E4CC] shadow-2xl sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:w-52">
                        <div className="flex items-center justify-between border-b border-white/15 pb-2 text-[10px] font-bold">
                          <span className="truncate">
                            {sampleName || activePreset.defaultName}
                          </span>
                          <span className="rounded bg-[#F23D2A] px-1.5 py-0.5 text-[9px] text-white">
                            360px
                          </span>
                        </div>
                        <div className="mt-2.5 flex items-center gap-2.5">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#1A4433]">
                            <QrCode className="h-6 w-6" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] font-bold uppercase tracking-wide text-[#F23D2A]">
                              UPI QR Ready
                            </p>
                            <p className="truncate text-xs font-semibold">
                              {previewSlug}@upi
                            </p>
                            <p className="text-[10px] opacity-75">
                              WhatsApp &amp; Map inside
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </HeroZoom>
              </div>
            </div>
          </div>
        </section>

        {/* Curved Wave Text Band */}
        <CurvedWaveText />

        {/* Parallax Layers Showcase */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
                Real Shops Online
              </p>
              <RisingLines
                lines={["Warm, trustworthy sites", "for neighbourhood businesses"]}
                className="section-heading mt-1 text-[var(--primary)]"
              />
            </div>
            <LinkPreview
              href="/templates"
              title="Browse Templates"
              subtitle="Filter by Clinic, Medical Store, Cafe, Portfolio, or Salon"
              image="/images/medical-hero.jpg"
              className="text-sm font-bold text-[var(--accent-strong)] underline"
            >
              Explore all templates →
            </LinkPreview>
          </div>

          <ParallaxLayers
            items={[
              {
                src: "/images/clinic-hero.jpg",
                alt: "Neighbourhood dental clinic reception",
                label: "City Care Clinic",
                tag: "Clinic",
                metric: "OPD Slot Confirmed",
              },
              {
                src: "/images/cafe-hero.jpg",
                alt: "South Indian filter coffee cafe table",
                label: "Banyan Filter Cafe",
                tag: "Cafe",
                metric: "Table Enquiry · 6 Guests",
              },
              {
                src: "/images/salon-hero.jpg",
                alt: "Boutique salon interior with arched mirrors",
                label: "Glow & Trim Salon",
                tag: "Salon",
                metric: "UPI QR · ₹499 Paid",
              },
            ]}
          />
        </section>

        {/* Pour Section 1: How it works */}
        <PourSection color="#1A4433">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F0E4CC]/75">
              How it works
            </p>
            <h2 className="section-heading mt-2 text-[#F0E4CC]">
              1. Choose a template · 2. Fill your details · 3. Publish and share
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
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
                <div
                  key={card.step}
                  className="rounded-2xl border border-[#F0E4CC]/20 bg-white/5 p-6"
                >
                  <span className="font-display text-2xl font-extrabold text-[#F23D2A]">
                    {card.step}
                  </span>
                  <h3 className="font-display mt-2 text-xl font-bold">{card.title}</h3>
                  <p className="mt-2 text-sm text-[#F0E4CC]/85">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </PourSection>

        {/* Scroll Video Reel */}
        <ScrollVideoReel />

        {/* Sticky Titles + Photo Cards for the 5 Templates */}
        <StickyShowcase
          eyebrow="First 5 Templates"
          titleLines={["Made for your", "kind of business"]}
          subtitle="Every template includes WhatsApp enquiries, one-tap calling, Google Map directions, UPI QR, and clean mobile layouts out of the box."
          items={TEMPLATE_SHOWCASE}
        />

        {/* Live Editing Demo */}
        <section className="border-y border-[var(--border)] bg-[var(--surface)] px-4 py-16 sm:px-6">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
                Editing
              </p>
              <RisingLines
                lines={["Change anything.", "See it live."]}
                className="section-heading mt-1 text-[var(--primary)]"
              />
              <p className="mt-3 text-base text-[var(--muted)]">
                Drag and drop sections on desktop, or edit from your phone with a quick form. Switch colours and fonts across your entire website in one click.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setDemoTheme("green")}
                  className={`rounded-xl border px-4 py-2 text-xs font-bold ${
                    demoTheme === "green"
                      ? "border-[#1A4433] bg-[#1A4433] text-white"
                      : "border-[var(--border)]"
                  }`}
                >
                  Alpine Green
                </button>
                <button
                  type="button"
                  onClick={() => setDemoTheme("red")}
                  className={`rounded-xl border px-4 py-2 text-xs font-bold ${
                    demoTheme === "red"
                      ? "border-[#581C38] bg-[#581C38] text-white"
                      : "border-[var(--border)]"
                  }`}
                >
                  Salon Plum
                </button>
                <button
                  type="button"
                  onClick={() => setDemoTheme("warm")}
                  className={`rounded-xl border px-4 py-2 text-xs font-bold ${
                    demoTheme === "warm"
                      ? "border-[#1C1F1D] bg-[#F0E4CC] text-[#1C1F1D]"
                      : "border-[var(--border)]"
                  }`}
                >
                  Panna Cotta Light
                </button>
              </div>
            </div>

            <div className="md:col-span-6">
              <div
                style={{ backgroundColor: demoPalette.bg, color: demoPalette.text }}
                className="overflow-hidden rounded-2xl border border-[var(--border)] shadow-sm transition-colors duration-300"
              >
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
                  alt="Business owner editing website on laptop"
                  className="h-44 w-full object-cover"
                />
                <div className="p-7">
                  <p className="text-xs font-bold uppercase tracking-wider opacity-75">
                    Live Theme Preview
                  </p>
                  <h3 className="font-display mt-2 text-3xl font-extrabold">
                    {sampleName || "Your Local Business"}
                  </h3>
                  <p className="mt-2 text-sm opacity-85">
                    Every heading, service card, and button updates immediately—without breaking your published site.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <span
                      style={{ backgroundColor: demoPalette.btn }}
                      className="rounded-xl px-4 py-2 text-xs font-bold text-white"
                    >
                      Book Appointment
                    </span>
                    <Link
                      href="/site/citycare"
                      className="rounded-xl border border-current/30 px-4 py-2 text-xs font-bold"
                    >
                      View Live Demo Site
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Local Tools */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
              Local tools
            </p>
            <h2 className="section-heading mt-1 text-[var(--primary)]">
              WhatsApp, call, map and UPI QR, ready on every site
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: MessageCircle,
                title: "WhatsApp Button",
                text: "Pre-filled enquiry chats straight to your phone.",
              },
              {
                icon: Phone,
                title: "One-Tap Call",
                text: "Mobile visitors call your desk in a single tap.",
              },
              {
                icon: MapPin,
                title: "Google Map Link",
                text: "Clear directions so neighbourhood customers find you.",
              },
              {
                icon: QrCode,
                title: "Instant UPI QR",
                text: "Auto-generated QR from your UPI ID on every contact section.",
              },
            ].map((item) => (
              <div key={item.title} className="bs-card p-5">
                <item.icon className="h-6 w-6 text-[#C42B1B]" />
                <h3 className="font-display mt-3 text-lg font-bold text-[var(--primary)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--muted)]">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pour Section 2: Final Call */}
        <PourSection color="#1A4433">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <Sparkles className="h-7 w-7 text-[#F23D2A]" />
            <h2 className="section-heading mt-3 text-[#F0E4CC]">
              Your customers are searching. Let them find you.
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#F0E4CC]/85">
              Launch your first site free today. Keep draft and published separate so edits never break your live shop.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/builder/new"
                className="rounded-xl bg-[#F23D2A] px-7 py-3.5 text-base font-bold text-white hover:bg-[#d93322]"
              >
                Start free
              </Link>
              <Link
                href="/pricing"
                className="rounded-xl border border-[#F0E4CC]/30 px-7 py-3.5 text-base font-bold text-[#F0E4CC] hover:bg-white/10"
              >
                See plans
              </Link>
            </div>
          </div>
        </PourSection>
      </main>

      <PublicFooter />
    </div>
  );
}
