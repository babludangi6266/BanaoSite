"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export interface ParallaxPhotoItem {
  src: string;
  alt: string;
  label: string;
  tag: string;
  metric?: string;
}

export function ParallaxLayers({
  items,
}: {
  items: [ParallaxPhotoItem, ParallaxPhotoItem, ParallaxPhotoItem];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yLeft = useTransform(scrollYProgress, [0, 1], [65, -75]);
  const yCenter = useTransform(scrollYProgress, [0, 1], [-15, 25]);
  const yRight = useTransform(scrollYProgress, [0, 1], [105, -110]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [40, -55]);

  return (
    <div ref={ref} className="relative py-10 md:py-16">
      {/* Subtle architectural backdrop plate */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-14 bottom-10 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/65"
      />

      <div className="relative grid items-center gap-6 px-2 md:grid-cols-12 md:gap-7">
        {/* Left foreground layer */}
        <motion.div
          style={reduce ? undefined : { y: yLeft }}
          className="md:col-span-4 md:mt-10"
        >
          <div className="bs-card group overflow-hidden p-3 shadow-md transition hover:shadow-xl">
            <div className="relative overflow-hidden rounded-[10px]">
              <img
                src={items[0].src}
                alt={items[0].alt}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-lg bg-[#1A4433]/90 px-2.5 py-1 text-[11px] font-bold text-[#F0E4CC] backdrop-blur-sm">
                {items[0].metric || "WhatsApp Ready"}
              </span>
            </div>
            <div className="flex items-center justify-between px-1 pt-3 pb-1">
              <span className="font-display text-base font-bold text-[var(--primary)]">
                {items[0].label}
              </span>
              <span className="rounded-md bg-[var(--bg)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent-strong)]">
                {items[0].tag}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Center anchor layer */}
        <motion.div
          style={reduce ? undefined : { y: yCenter }}
          className="relative md:col-span-4"
        >
          <div className="bs-card group overflow-hidden p-3 shadow-xl ring-2 ring-[#1A4433]/15">
            <div className="relative overflow-hidden rounded-[10px]">
              <img
                src={items[1].src}
                alt={items[1].alt}
                className="h-84 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A4433]/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-[#F0E4CC]">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#F23D2A]">
                  {items[1].tag}
                </p>
                <p className="font-display text-xl font-extrabold">{items[1].label}</p>
              </div>
            </div>
          </div>

          {/* Floating notification chip */}
          <motion.div
            style={reduce ? undefined : { y: badgeY }}
            className="absolute -right-2 -bottom-5 z-20 hidden rounded-2xl border border-[#1A4433]/15 bg-[#1A4433] px-4 py-2.5 text-xs font-bold text-[#F0E4CC] shadow-lg sm:block"
          >
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#F23D2A]" />
            {items[1].metric || "New Table Enquiry Received"}
          </motion.div>
        </motion.div>

        {/* Right fast parallax layer */}
        <motion.div
          style={reduce ? undefined : { y: yRight }}
          className="md:col-span-4 md:-mt-8"
        >
          <div className="bs-card group overflow-hidden p-3 shadow-md transition hover:shadow-xl">
            <div className="relative overflow-hidden rounded-[10px]">
              <img
                src={items[2].src}
                alt={items[2].alt}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 right-3 rounded-lg bg-[#C42B1B] px-2.5 py-1 text-[11px] font-bold text-white shadow">
                {items[2].metric || "UPI QR Live"}
              </span>
            </div>
            <div className="flex items-center justify-between px-1 pt-3 pb-1">
              <span className="font-display text-base font-bold text-[var(--primary)]">
                {items[2].label}
              </span>
              <span className="rounded-md bg-[var(--bg)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent-strong)]">
                {items[2].tag}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
