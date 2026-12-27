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

export default function FeaturesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6 md:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
            Features
          </p>
          <h1 className="section-heading mt-2 text-[var(--primary)]">
            Everything a local business needs, without the bloat
          </h1>
          <p className="mt-3 text-base text-[var(--muted)]">
            Built so a clinic, medical store, cafe, or salon owner can go live in 5 minutes and edit anytime.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
      </main>

      <PublicFooter />
    </div>
  );
}
