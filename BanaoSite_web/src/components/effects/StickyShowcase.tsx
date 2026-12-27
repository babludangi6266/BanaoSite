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
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <div className="grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
            {eyebrow}
          </p>
          <RisingLines
            lines={titleLines}
            className="section-heading mt-3 text-[var(--primary)]"
          />
          <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
            {subtitle}
          </p>
          <div className="mt-7 flex items-center gap-6 text-sm font-bold">
            <Link
              href="/templates"
              className="rounded-xl bg-[#1A4433] px-5 py-3 text-[#F0E4CC] transition hover:opacity-90"
            >
              Browse templates
            </Link>
            <Link
              href="/builder/new"
              className="text-[var(--primary)] underline underline-offset-4 hover:text-[var(--accent-strong)]"
            >
              Start free →
            </Link>
          </div>
        </div>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-7">
          {items.map((item, idx) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="group grid items-center gap-6 py-8 sm:grid-cols-12"
            >
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] sm:col-span-5">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-48 w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="sm:col-span-7">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  <span className="text-[var(--accent-strong)]">{item.step}</span>
                  <span>{item.badge}</span>
                </div>
                <h3 className="font-display mt-2 text-2xl font-bold text-[var(--primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>

                {item.slug && (
                  <div className="mt-4 flex items-center gap-5 text-xs font-bold">
                    <Link
                      href={`/builder/new?template=${item.slug}`}
                      className="text-[var(--accent-strong)] underline underline-offset-4"
                    >
                      Use this template →
                    </Link>
                    <Link
                      href="/templates"
                      className="text-[var(--primary)] hover:underline"
                    >
                      Preview
                    </Link>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
