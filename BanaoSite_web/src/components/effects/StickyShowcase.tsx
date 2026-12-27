"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { RisingLines } from "./RisingLines";

export interface StickyStoryItem {
  step: string;
  title: string;
  description: string;
  image: string;
  badge: string;
  slug?: string;
}

export function StickyShowcase({
  eyebrow,
  titleLines,
  subtitle,
  items,
}: {
  eyebrow: string;
  titleLines: string[];
  subtitle: string;
  items: StickyStoryItem[];
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <div className="grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
            {eyebrow}
          </p>
          <RisingLines
            lines={titleLines}
            className="section-heading mt-2 text-[var(--primary)]"
          />
          <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
            {subtitle}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/templates"
              className="rounded-xl bg-[#1A4433] px-5 py-2.5 text-xs font-bold text-[#F0E4CC] hover:opacity-90"
            >
              Preview all templates
            </Link>
            <Link
              href="/builder/new"
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-xs font-bold text-[var(--primary)]"
            >
              Start free →
            </Link>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          {items.map((item, idx) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              whileHover={{ y: -3 }}
              className="bs-card group overflow-hidden shadow-sm transition hover:shadow-md"
            >
              <div className="grid sm:grid-cols-12">
                <div className="overflow-hidden sm:col-span-5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-full"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-extrabold text-[var(--accent-strong)]">
                        {item.step}
                      </span>
                      <span className="rounded-lg bg-[var(--bg)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--primary)]">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl font-bold text-[var(--primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                      {item.description}
                    </p>
                  </div>

                  {item.slug && (
                    <div className="mt-4 flex items-center gap-3 pt-2">
                      <Link
                        href={`/builder/new?template=${item.slug}`}
                        className="rounded-lg bg-[#C42B1B] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#a82214]"
                      >
                        Use template
                      </Link>
                      <Link
                        href="/templates"
                        className="text-xs font-bold text-[var(--primary)] underline"
                      >
                        Preview mobile &amp; desktop
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
