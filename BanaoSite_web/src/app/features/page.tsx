"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Eye,
  FileText,
  Inbox,
  LayoutGrid,
  Palette,
  Smartphone,
} from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { FilmGrain } from "@/components/effects/FilmGrain";
import { HeroZoom } from "@/components/effects/HeroZoom";
import { RisingLines } from "@/components/effects/RisingLines";
import { CurvedWaveText } from "@/components/effects/CurvedText";
import { StickyShowcase } from "@/components/effects/StickyShowcase";
import { LinkPreview } from "@/components/effects/LinkPreview";

const FEATURES = [
  {
    icon: FileText,
    title: "One form, full website",
    desc: "Enter your details once—business name, phone, WhatsApp, address, timings, services, UPI ID, and photos flow into every section automatically.",
  },
  {
    icon: LayoutGrid,
    title: "Drag and drop",
    desc: "Move, duplicate, hide, or delete sections on desktop using our visual editor powered by Puck. 12 reusable business blocks included.",
  },
  {
    icon: Palette,
    title: "Your colours and fonts",
    desc: "Change the whole look in one click. Pick custom primary, accent, and background colours plus font pairs with Devanagari and Bengali support.",
  },
  {
    icon: Eye,
    title: "Live preview",
    desc: "Check how your website looks on 360px phones, tablets, and desktops before publishing—and keep drafts separate from your live site.",
  },
  {
    icon: Smartphone,
    title: "Phone-first editing",
    desc: "No laptop? Edit headings, reorder sections, upload shop photos, and publish straight from your smartphone.",
  },
  {
    icon: Inbox,
    title: "Enquiries dashboard",
    desc: "Every enquiry form submission lands neatly in your dashboard with customer name, phone, message, and timestamp.",
  },
];

const WORKFLOW_STORIES = [
  {
    step: "01 · FORM-FIRST",
    badge: "5-Minute Setup",
    title: "No blank canvas anxiety",
    description:
      "Start with real industry copy and sections tailored to clinics, medical stores, cafes, salons, or portfolios—then overwrite everything from one form.",
    image: "/images/clinic-hero.jpg",
  },
  {
    step: "02 · VISUAL EDITOR",
    badge: "Desktop + Mobile",
    title: "Edit on a laptop or on your shop counter phone",
    description:
      "Desktop gives you the full drag-and-drop Puck canvas; phones show a clean card editor with one-tap live preview.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  },
  {
    step: "03 · LOCAL CONVERSION",
    badge: "WhatsApp & UPI",
    title: "Built to get calls, visits, and enquiries",
    description:
      "Customers don't need to register—they tap WhatsApp, open Google Maps, scan your UPI QR, or send an enquiry straight to your inbox.",
    image: "/images/medical-hero.jpg",
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <FilmGrain />
      <PublicHeader />

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 md:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
                Features
              </p>
              <RisingLines
                as="h1"
                lines={["Everything a local business needs,", "without the bloat"]}
                className="section-heading mt-2 text-[var(--primary)]"
              />
              <p className="mt-4 text-base text-[var(--muted)]">
                Built so a clinic, medical store, cafe, or salon owner can go live in 5 minutes and edit anytime.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/builder/new"
                  className="rounded-xl bg-[#C42B1B] px-5 py-3 text-sm font-bold text-white hover:bg-[#a82214]"
                >
                  Try the one-form builder
                </Link>
                <LinkPreview
                  href="/templates"
                  title="See 5 Industry Templates"
                  subtitle="Preview desktop and 360px mobile views"
                  image="/images/cafe-hero.jpg"
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-bold text-[var(--primary)]"
                >
                  Preview templates
                </LinkPreview>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroZoom className="rounded-2xl border border-[var(--border)] shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
                  alt="Small business owner designing website"
                  className="h-72 w-full object-cover sm:h-80"
                />
              </HeroZoom>
            </div>
          </div>
        </section>

        <CurvedWaveText />

        <StickyShowcase
          eyebrow="Built for Real Owners"
          titleLines={["From one form", "to a live shop site"]}
          subtitle="Keep your draft separate from your published website so you can test new offers or photos safely."
          items={WORKFLOW_STORIES}
        />

        <section className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feat, idx) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                className="bs-card p-6"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A4433] text-[#F0E4CC]">
                  <feat.icon className="h-5 w-5" />
                </div>
                <h2 className="font-display mt-4 text-xl font-bold text-[var(--primary)]">
                  {feat.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 bs-card flex flex-wrap items-center justify-between gap-4 p-7">
            <div>
              <h2 className="font-display text-2xl font-bold text-[var(--primary)]">
                Ready to try the one-form builder?
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Start free with 1 website on your own subdomain.
              </p>
            </div>
            <Link
              href="/builder/new"
              className="rounded-xl bg-[#C42B1B] px-6 py-3 text-sm font-bold text-white hover:bg-[#a82214]"
            >
              Start free
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
