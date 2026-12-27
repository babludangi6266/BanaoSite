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
import { Play } from "lucide-react";

const REEL_FRAMES = [
  {
    frame: "01",
    time: "00:02",
    label: "Choose Template",
    headline: "Pick Clinic, Medical Store, Cafe, Portfolio or Salon",
    caption: "Industry-ready sections built specifically for Indian shops.",
    image: "/images/clinic-hero.jpg",
  },
  {
    frame: "02",
    time: "00:06",
    label: "Fill One Form",
    headline: "Name, phone, WhatsApp, timings, services & UPI ID",
    caption: "Enter details once—every block updates automatically.",
    image: "/images/cafe-hero.jpg",
  },
  {
    frame: "03",
    time: "00:11",
    label: "Edit & Preview",
    headline: "Drag sections, tweak colours, check 360px mobile view",
    caption: "Draft stays separate from your published website.",
    image: "/images/salon-hero.jpg",
  },
  {
    frame: "04",
    time: "00:15",
    label: "Publish Live",
    headline: "Share your link & receive enquiries in your dashboard",
    caption: "Customers tap WhatsApp, Google Maps, or scan your UPI QR.",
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

  const barWidth = useTransform(scrollYProgress, [0, 1], ["8%", "100%"]);
  const trackX = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
  const imageZoom = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.06, 1.02]);
  const active = REEL_FRAMES[activeIdx];

  return (
    <section
      ref={containerRef}
      className="relative border-y border-[var(--border)] bg-[var(--surface)] lg:h-[220vh]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:sticky lg:top-20 lg:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
              <Play className="h-3.5 w-3.5 fill-current" />
              Scroll Video Reel · {active.time} / 00:15
            </p>
            <h2 className="section-heading mt-1 text-[var(--primary)]">
              Scroll to scrub the launch film
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {REEL_FRAMES.map((item, idx) => (
              <button
                key={item.frame}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  activeIdx === idx
                    ? "bg-[#C42B1B] text-white shadow-sm"
                    : "border border-[var(--border)] bg-[var(--bg)] text-[var(--primary)]"
                }`}
              >
                {item.frame} · {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Continuous horizontal filmstrip scrubbed by scroll */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[#1A4433] text-[#F0E4CC] shadow-xl">
          <div className="grid items-stretch md:grid-cols-12">
            <div className="relative h-72 overflow-hidden sm:h-88 md:col-span-7 md:h-[420px]">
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
                    <div className="absolute inset-0 bg-gradient-to-t from-[#10241B]/80 via-transparent to-transparent" />
                  </div>
                ))}
              </motion.div>

              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#F23D2A]" />
                REC · {active.time}
              </div>
              <div className="absolute bottom-4 left-4 rounded-xl bg-black/60 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
                Frame {active.frame} / 04 — {active.label}
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
              <div>
                <span className="inline-block rounded-full bg-[#F23D2A] px-3 py-1 text-xs font-bold text-white">
                  Step {active.frame}
                </span>
                <h3 className="font-display mt-4 text-2xl font-extrabold leading-snug sm:text-3xl">
                  {active.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F0E4CC]/85">
                  {active.caption}
                </p>

                <div className="mt-6">
                  <Link
                    href="/builder/new"
                    className="inline-flex items-center rounded-xl bg-[#F0E4CC] px-4 py-2.5 text-xs font-extrabold text-[#1A4433] transition hover:bg-white"
                  >
                    Try this flow free →
                  </Link>
                </div>
              </div>

              <div className="mt-8">
                <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#F0E4CC]/75">
                  <span>Scroll Playhead</span>
                  <span>{active.time} / 00:15</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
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
      </div>
    </section>
  );
}
