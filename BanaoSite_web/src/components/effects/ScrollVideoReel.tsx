"use client";

import { useRef, useState } from "react";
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
    label: "Choose Template",
    headline: "Pick Clinic, Medical Store, Cafe, Portfolio or Salon",
    caption: "Industry-ready sections built specifically for Indian shops.",
    image: "/images/clinic-hero.jpg",
  },
  {
    frame: "02",
    label: "Fill One Form",
    headline: "Name, phone, WhatsApp, timings, services & UPI ID",
    caption: "Enter details once—every block updates automatically.",
    image: "/images/cafe-hero.jpg",
  },
  {
    frame: "03",
    label: "Edit & Preview",
    headline: "Drag sections, tweak colours, check 360px mobile view",
    caption: "Draft stays separate from your published website.",
    image: "/images/salon-hero.jpg",
  },
  {
    frame: "04",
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

  const barWidth = useTransform(scrollYProgress, [0, 1], ["12%", "100%"]);
  const active = REEL_FRAMES[activeIdx];

  return (
    <section
      ref={containerRef}
      className="relative border-y border-[var(--border)] bg-[var(--surface)] lg:h-[190vh]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:sticky lg:top-20 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
              <Play className="h-3.5 w-3.5 fill-current" />
              Scroll Reel
            </p>
            <h2 className="section-heading mt-1 text-[var(--primary)]">
              Scroll to scrub the full launch flow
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
                    ? "bg-[#1A4433] text-[#F0E4CC]"
                    : "border border-[var(--border)] bg-[var(--bg)] text-[var(--primary)]"
                }`}
              >
                {item.frame} · {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Video-style Scrubbed Player */}
        <div className="mt-7 overflow-hidden rounded-2xl border border-[var(--border)] bg-[#1A4433] text-[#F0E4CC] shadow-lg">
          <div className="grid items-center md:grid-cols-12">
            <div className="relative h-64 overflow-hidden sm:h-80 md:col-span-7 md:h-[400px]">
              {REEL_FRAMES.map((scene, idx) => (
                <motion.img
                  key={scene.frame}
                  src={scene.image}
                  alt={scene.label}
                  initial={false}
                  animate={{
                    opacity: activeIdx === idx ? 1 : 0,
                    scale: activeIdx === idx && !reduce ? 1.02 : 1.06,
                  }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#10241B]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 rounded-lg bg-black/55 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                Scene {active.frame} / 04 · {active.label}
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
              </div>

              <div className="mt-8">
                <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#F0E4CC]/70">
                  <span>Timeline Progress</span>
                  <span>{Math.round(((activeIdx + 1) / REEL_FRAMES.length) * 100)}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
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
