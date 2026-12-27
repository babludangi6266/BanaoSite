"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export interface ParallaxPhotoItem {
  src: string;
  alt: string;
  label: string;
  location: string;
  href: string;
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

  const yLeft = useTransform(scrollYProgress, [0, 1], [56, -64]);
  const yCenter = useTransform(scrollYProgress, [0, 1], [-12, 20]);
  const yRight = useTransform(scrollYProgress, [0, 1], [88, -88]);

  return (
    <div ref={ref} className="relative py-8 md:py-14">
      <div className="grid items-center gap-8 md:grid-cols-12">
        <motion.div
          style={reduce ? undefined : { y: yLeft }}
          className="md:col-span-4 md:mt-12"
        >
          <Link href={items[0].href} className="group block">
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
              <img
                src={items[0].src}
                alt={items[0].alt}
                className="h-72 w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-3.5 flex items-baseline justify-between border-t border-[var(--border)] pt-2.5">
              <span className="font-display text-lg font-bold text-[var(--primary)]">
                {items[0].label}
              </span>
              <span className="text-xs font-medium text-[var(--muted)]">
                {items[0].location}
              </span>
            </div>
          </Link>
        </motion.div>

        <motion.div
          style={reduce ? undefined : { y: yCenter }}
          className="md:col-span-4"
        >
          <Link href={items[1].href} className="group block">
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-lg">
              <img
                src={items[1].src}
                alt={items[1].alt}
                className="h-96 w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-3.5 flex items-baseline justify-between border-t border-[var(--border)] pt-2.5">
              <span className="font-display text-xl font-bold text-[var(--primary)]">
                {items[1].label}
              </span>
              <span className="text-xs font-medium text-[var(--muted)]">
                {items[1].location}
              </span>
            </div>
          </Link>
        </motion.div>

        <motion.div
          style={reduce ? undefined : { y: yRight }}
          className="md:col-span-4 md:-mt-10"
        >
          <Link href={items[2].href} className="group block">
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
              <img
                src={items[2].src}
                alt={items[2].alt}
                className="h-72 w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-3.5 flex items-baseline justify-between border-t border-[var(--border)] pt-2.5">
              <span className="font-display text-lg font-bold text-[var(--primary)]">
                {items[2].label}
              </span>
              <span className="text-xs font-medium text-[var(--muted)]">
                {items[2].location}
              </span>
            </div>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
