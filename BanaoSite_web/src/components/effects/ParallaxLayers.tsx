"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export interface ParallaxPhotoItem {
  src: string;
  alt: string;
  label: string;
  tag: string;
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

  const ySlow = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const yMid = useTransform(scrollYProgress, [0, 1], [-18, 24]);
  const yFast = useTransform(scrollYProgress, [0, 1], [60, -65]);

  return (
    <div ref={ref} className="relative py-8">
      <div className="grid items-center gap-6 md:grid-cols-12">
        <motion.div
          style={reduce ? undefined : { y: ySlow }}
          className="md:col-span-4"
        >
          <div className="bs-card overflow-hidden p-2.5 shadow-sm">
            <img
              src={items[0].src}
              alt={items[0].alt}
              className="h-64 w-full rounded-[10px] object-cover"
            />
            <div className="flex items-center justify-between px-2 pt-3 pb-1">
              <span className="font-display text-sm font-bold text-[var(--primary)]">
                {items[0].label}
              </span>
              <span className="rounded-md bg-[var(--bg)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent-strong)]">
                {items[0].tag}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          style={reduce ? undefined : { y: yMid }}
          className="md:col-span-4"
        >
          <div className="bs-card overflow-hidden p-2.5 shadow-md ring-1 ring-[var(--primary)]/10">
            <img
              src={items[1].src}
              alt={items[1].alt}
              className="h-80 w-full rounded-[10px] object-cover"
            />
            <div className="flex items-center justify-between px-2 pt-3 pb-1">
              <span className="font-display text-base font-bold text-[var(--primary)]">
                {items[1].label}
              </span>
              <span className="rounded-md bg-[#1A4433] px-2.5 py-0.5 text-[11px] font-bold text-[#F0E4CC]">
                {items[1].tag}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          style={reduce ? undefined : { y: yFast }}
          className="md:col-span-4"
        >
          <div className="bs-card overflow-hidden p-2.5 shadow-sm">
            <img
              src={items[2].src}
              alt={items[2].alt}
              className="h-64 w-full rounded-[10px] object-cover"
            />
            <div className="flex items-center justify-between px-2 pt-3 pb-1">
              <span className="font-display text-sm font-bold text-[var(--primary)]">
                {items[2].label}
              </span>
              <span className="rounded-md bg-[var(--bg)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent-strong)]">
                {items[2].tag}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
