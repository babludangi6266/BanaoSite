"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const REEL_FRAMES = [
  {
    frame: "01",
    label: "Select template",
    headline: "Start with an industry-crafted layout",
    caption:
      "Clinics, medical stores, cafes, salons, and portfolios—every template comes pre-structured with what local customers actually look for.",
    image: "/images/clinic-hero.jpg",
  },
  {
    frame: "02",
    label: "Fill one form",
    headline: "Enter your details once, populate the entire site",
    caption:
      "Your business name, phone, WhatsApp, opening hours, service rates, and UPI ID flow automatically into every section.",
    image: "/images/cafe-hero.jpg",
  },
  {
    frame: "03",
    label: "Tailor visually",
    headline: "Adjust colours, fonts, and sections with zero code",
    caption:
      "Reorder blocks on desktop or update headings right from your phone while keeping your published website untouched.",
    image: "/images/salon-hero.jpg",
  },
  {
    frame: "04",
    label: "Publish live",
    headline: "Go live on your subdomain and collect enquiries",
    caption:
      "Share a fast, mobile-ready link on Google Maps, WhatsApp status, and visiting cards from day one.",
    image: "/images/medical-hero.jpg",
  },
];

export function ScrollVideoReel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      REEL_FRAMES.length - 1,
      Math.max(0, Math.floor(latest * REEL_FRAMES.length)),
    );
    setActiveIdx(idx);
  });

  const barWidth = useTransform(scrollYProgress, [0, 1], ["10%", "100%"]);
  const trackX = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
  const imageZoom = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1.01]);
  const active = REEL_FRAMES[activeIdx];

  return (
    <section
      ref={containerRef}
      className="relative border-y border-[var(--border)] bg-[#143527] text-[#F0E4CC] lg:h-[220vh]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:sticky lg:top-20 lg:py-16">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F0E4CC]/15 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0E4CC]/70">
              Product Walkthrough · {active.frame} / 04
            </p>
            <h2 className="section-heading mt-2 text-[#F0E4CC]">
              From blank form to live website
            </h2>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-semibold">
            {REEL_FRAMES.map((item, idx) => (
              <button
                key={item.frame}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`border-b-2 pb-1 transition ${
                  activeIdx === idx
                    ? "border-[#F23D2A] text-[#F0E4CC]"
                    : "border-transparent text-[#F0E4CC]/50 hover:text-[#F0E4CC]/85"
                }`}
              >
                {item.frame}. {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
          <div className="relative h-72 overflow-hidden rounded-2xl border border-[#F0E4CC]/15 sm:h-96 lg:col-span-7 lg:h-[430px]">
            <motion.div
              style={
                reduce
                  ? { transform: `translateX(-${activeIdx * 25}%)` }
                  : { x: trackX, scale: imageZoom }
              }
              className="flex h-full w-[400%]"
            >
              {REEL_FRAMES.map((scene) => (
                <div key={scene.frame} className="relative h-full w-1/4 shrink-0">
                  <img
                    src={scene.image}
                    alt={scene.label}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10241B]/60 via-transparent to-transparent" />
                </div>
              ))}
            </motion.div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-5 lg:pl-4">
            <div>
              <span className="font-display text-5xl font-extrabold text-[#F23D2A]">
                {active.frame}
              </span>
              <h3 className="font-display mt-3 text-3xl font-bold leading-tight text-[#F0E4CC]">
                {active.headline}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#F0E4CC]/80">
                {active.caption}
              </p>

              <div className="mt-8">
                <Link
                  href="/builder/new"
                  className="inline-flex items-center rounded-xl bg-[#F23D2A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#d93322]"
                >
                  Start building free →
                </Link>
              </div>
            </div>

            <div className="mt-10">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#F0E4CC]/65">
                <span>Scroll progress</span>
                <span>{Math.round(((activeIdx + 1) / REEL_FRAMES.length) * 100)}%</span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-[#F0E4CC]/15">
                <motion.div
                  style={
                    reduce
                      ? {
                          width: `${((activeIdx + 1) / REEL_FRAMES.length) * 100}%`,
                        }
                      : { width: barWidth }
                  }
                  className="h-full rounded-full bg-[#F23D2A]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
