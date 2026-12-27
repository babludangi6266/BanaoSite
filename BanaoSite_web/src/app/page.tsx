"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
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

const TEMPLATE_SHOWCASE = [
  {
    step: "01 · CLINIC",
    badge: "Doctor & OPD",
    title: "Clinic & Dental Practice",
    description:
      "Doctor profile, clear consultation fees, OPD morning/evening timings, and instant WhatsApp appointment booking.",
    image: "/images/clinic-hero.jpg",
  },
  {
    step: "02 · MEDICAL STORE",
    badge: "Catalogue + Enquiry",
    title: "Pharmacy & Wellness Store",
    description:
      "Product categories, store hours, pharmacist desk contact, and WhatsApp stock check—without online medicine checkout.",
    image: "/images/medical-hero.jpg",
  },
  {
    step: "03 · CAFE",
    badge: "Menu + Table Booking",
    title: "Cafe, Bakery & Tiffin Room",
    description:
      "Menu with prices, cozy photo gallery, table enquiry form, UPI QR code, and one-tap Google Maps directions.",
    image: "/images/cafe-hero.jpg",
  },
  {
    step: "04 · SALON",
    badge: "Rate Card + Slots",
    title: "Salon & Beauty Studio",
    description:
      "Service rate card, recent lookbook photos, stylist profiles, and quick booking request straight to your phone.",
    image: "/images/salon-hero.jpg",
  },
  {
    step: "05 · PORTFOLIO",
    badge: "Freelance & Studio",
    title: "Independent & Creative Portfolio",
    description:
      "Clean bio, skills & packages, project gallery, resume download link, and client enquiry inbox.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function HomePage() {
  const [showLoader, setShowLoader] = useState(false);
  const [sampleName, setSampleName] = useState("Shanti Dental Clinic");
  const [samplePhoto, setSamplePhoto] = useState<
    "/images/clinic-hero.jpg" | "/images/cafe-hero.jpg" | "/images/salon-hero.jpg"
  >("/images/clinic-hero.jpg");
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
        {/* Hero with Rising Lines + Hero Zoom + Curved Text Badge */}
        <section className="relative mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 md:pb-20 md:pt-18">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                  Built for Indian local businesses
                </span>
                <span className="text-xs font-semibold text-[var(--muted)]">
                  Live demos:{" "}
                  <LinkPreview
                    href="/site/citycare"
                    title="City Care Dental Clinic"
                    subtitle="Clinic template · Indiranagar, Bengaluru"
                    image="/images/clinic-hero.jpg"
                    className="font-bold text-[var(--accent-strong)] underline"
                  >
                    City Care Clinic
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
                Pick a template, fill one form, publish. No coding needed.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/builder/new"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C42B1B] px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#a82214]"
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

            {/* Live interactive Hero preview card wrapped in HeroZoom */}
            <div className="relative lg:col-span-5">
              <div className="absolute -top-6 -right-4 z-20 hidden text-[var(--primary)] sm:block">
                <CurvedTextBadge size={112} />
              </div>

              <HeroZoom className="rounded-2xl">
                <div className="bs-card p-5 shadow-md">
                  <label
                    htmlFor="hero-sample-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]"
                  >
                    Try it live — type your shop or clinic name
                  </label>
                  <input
                    id="hero-sample-name"
                    type="text"
                    value={sampleName}
                    onChange={(e) => setSampleName(e.target.value)}
                    placeholder="Enter your business name..."
                    className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#1C1F1D]"
                  />

                  <div className="mt-2.5 flex gap-1.5">
                    {[
                      { label: "Clinic", src: "/images/clinic-hero.jpg" as const },
                      { label: "Cafe", src: "/images/cafe-hero.jpg" as const },
                      { label: "Salon", src: "/images/salon-hero.jpg" as const },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setSamplePhoto(preset.src)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                          samplePhoto === preset.src
                            ? "bg-[#1A4433] text-[#F0E4CC]"
                            : "border border-[var(--border)] bg-[var(--bg)] text-[var(--primary)]"
                        }`}
                      >
                        {preset.label} Photo
                      </button>
                    ))}
                  </div>

                  <div className="mt-3 overflow-hidden rounded-2xl border border-[var(--border)] bg-[#FBF7EE] text-[#1C1F1D]">
                    <div className="flex items-center justify-between border-b border-black/10 px-4 py-2 text-xs font-bold text-[#1A4433]">
                      <span className="truncate">{sampleName || "Your Shop Name"}</span>
                      <span className="rounded-md bg-[#1A4433] px-2 py-0.5 text-[10px] text-white">
                        LIVE
                      </span>
                    </div>
                    <div className="relative h-36 overflow-hidden">
                      <img
                        src={samplePhoto}
                        alt="Sample local business"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A4433]/95 via-[#1A4433]/40 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 text-[#F0E4CC]">
                        <p className="text-[10px] font-bold uppercase tracking-wider opacity-85">
                          Open Today · 9:30 AM – 8:30 PM
                        </p>
                        <h3 className="font-display text-xl font-extrabold leading-tight">
                          {sampleName || "Your Shop Name"}
                        </h3>
                      </div>
                    </div>
                    <div className="bg-[#1A4433] px-4 py-3 text-[#F0E4CC]">
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-lg bg-[#F23D2A] px-3 py-1 text-xs font-bold text-white">
                          WhatsApp Us
                        </span>
                        <span className="rounded-lg border border-white/30 px-3 py-1 text-xs font-bold">
                          Call Now
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 p-3 text-center text-[11px] font-semibold">
                      <div className="rounded-lg border border-black/5 bg-white p-2">
                        Services
                      </div>
                      <div className="rounded-lg border border-black/5 bg-white p-2">
                        Google Map
                      </div>
                      <div className="rounded-lg border border-black/5 bg-white p-2">
                        UPI QR
                      </div>
                    </div>
                  </div>
                </div>
              </HeroZoom>
            </div>
          </div>
        </section>

        {/* Curved Wave Text */}
        <CurvedWaveText />

        {/* Parallax Layers Showcase */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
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
              },
              {
                src: "/images/cafe-hero.jpg",
                alt: "South Indian filter coffee cafe table",
                label: "Banyan Filter Cafe",
                tag: "Cafe",
              },
              {
                src: "/images/salon-hero.jpg",
                alt: "Boutique salon interior with arched mirrors",
                label: "Glow & Trim Salon",
                tag: "Salon",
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
