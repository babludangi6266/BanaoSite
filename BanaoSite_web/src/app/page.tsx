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

const SAMPLE_TEMPLATES = [
  { slug: "clinic", name: "Clinic", note: "Doctor profile, OPD timings, appointment form" },
  { slug: "medical-store", name: "Medical Store", note: "Product catalogue, timings, WhatsApp enquiry" },
  { slug: "cafe", name: "Cafe", note: "Menu with prices, gallery, table enquiry, map" },
  { slug: "portfolio", name: "Portfolio", note: "About, skills, projects, resume link" },
  { slug: "salon", name: "Salon", note: "Services with prices, lookbook, booking request" },
];

export default function HomePage() {
  const [showLoader, setShowLoader] = useState(false);
  const [sampleName, setSampleName] = useState("Shanti Dental Clinic");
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
      <AnimatePresence>
        {showLoader && <LetterGridLoader onDone={handleLoaderDone} />}
      </AnimatePresence>

      <PublicHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-20">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                Built for Indian local businesses
              </span>
              <h1 className="hero-headline mt-5 text-[var(--primary)]">
                Your business website, banao in minutes
              </h1>
              <p className="mt-5 max-w-xl text-lg text-[var(--text)]/85">
                Pick a template, fill one form, publish. No coding needed.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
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
                  <Link
                    href="/templates"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-base font-bold text-[var(--primary)] transition hover:opacity-90"
                  >
                    See templates
                  </Link>
                </motion.div>
              </div>

              <HeroGravityBlocks />
            </div>

            {/* Live interactive Hero preview card */}
            <div className="lg:col-span-5">
              <div className="bs-card p-5 shadow-sm">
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

                <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border)] bg-[#FBF7EE] text-[#1C1F1D]">
                  <div className="flex items-center justify-between border-b border-black/10 px-4 py-2.5 text-xs font-bold text-[#1A4433]">
                    <span className="truncate">{sampleName || "Your Shop Name"}</span>
                    <span className="rounded-md bg-[#1A4433] px-2 py-0.5 text-[10px] text-white">
                      LIVE
                    </span>
                  </div>
                  <div className="bg-[#1A4433] p-5 text-[#F0E4CC]">
                    <p className="text-[11px] font-semibold uppercase tracking-wider opacity-80">
                      Open Today · 9:30 AM – 8:30 PM
                    </p>
                    <h3 className="font-display mt-1.5 text-2xl font-extrabold leading-tight">
                      {sampleName || "Your Shop Name"}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#F0E4CC]/85">
                      Verified neighbourhood business with instant WhatsApp, Google Maps, and UPI QR.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-lg bg-[#F23D2A] px-3 py-1.5 text-xs font-bold text-white">
                        WhatsApp Us
                      </span>
                      <span className="rounded-lg border border-white/30 px-3 py-1.5 text-xs font-bold">
                        Call Now
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 p-3 text-center text-[11px] font-semibold">
                    <div className="rounded-lg bg-white p-2 border border-black/5">
                      Services &amp; Prices
                    </div>
                    <div className="rounded-lg bg-white p-2 border border-black/5">
                      Google Map
                    </div>
                    <div className="rounded-lg bg-white p-2 border border-black/5">
                      UPI QR Ready
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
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

        {/* Templates Gallery */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
                Templates
              </p>
              <h2 className="section-heading mt-1 text-[var(--primary)]">
                Made for your kind of business
              </h2>
            </div>
            <Link
              href="/templates"
              className="text-sm font-bold text-[var(--accent-strong)] underline"
            >
              Preview all 5 templates
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SAMPLE_TEMPLATES.map((tpl, idx) => (
              <motion.div
                key={tpl.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="bs-card flex flex-col justify-between p-6"
              >
                <div>
                  <span className="rounded-lg bg-[var(--bg)] px-2.5 py-1 text-xs font-bold text-[var(--primary)]">
                    Template
                  </span>
                  <h3 className="font-display mt-3 text-2xl font-bold text-[var(--primary)]">
                    {tpl.name}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{tpl.note}</p>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <Link
                    href={`/builder/new?template=${tpl.slug}`}
                    className="rounded-xl bg-[#C42B1B] px-4 py-2 text-xs font-bold text-white hover:bg-[#a82214]"
                  >
                    Use this
                  </Link>
                  <Link
                    href={`/templates?filter=${tpl.slug}`}
                    className="text-xs font-bold text-[var(--primary)] underline"
                  >
                    Preview
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Live Editing Demo */}
        <section className="border-y border-[var(--border)] bg-[var(--surface)] px-4 py-16 sm:px-6">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
                Editing
              </p>
              <h2 className="section-heading mt-1 text-[var(--primary)]">
                Change anything. See it live.
              </h2>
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
                className="rounded-2xl border border-[var(--border)] p-8 shadow-sm transition-colors duration-300"
              >
                <p className="text-xs font-bold uppercase tracking-wider opacity-75">
                  Live Theme Preview
                </p>
                <h3 className="font-display mt-2 text-3xl font-extrabold">
                  {sampleName || "Your Local Business"}
                </h3>
                <p className="mt-2 text-sm opacity-85">
                  Every heading, service card, and button updates immediately—without breaking your published site.
                </p>
                <div className="mt-5 flex gap-3">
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
