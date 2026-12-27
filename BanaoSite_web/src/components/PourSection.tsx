"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function PourSection({
  children,
  color = "#1A4433",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "start 25%"],
  });

  const clipPath = useTransform(scrollYProgress, (p) => {
    const y = Math.min(130, Math.max(20, p * 130));
    return `polygon(0 0, 100% 0, 100% ${Math.min(100, y - 30)}%, 75% ${Math.min(100, y - 18)}%, 50% ${Math.min(100, y)}%, 25% ${Math.min(100, y - 18)}%, 0 ${Math.min(100, y - 30)}%)`;
  });

  return (
    <section ref={ref} className="relative bg-[var(--bg)]">
      <motion.div
        style={{
          clipPath: reduce ? "none" : clipPath,
          backgroundColor: color,
        }}
        className="px-4 py-20 text-[#F0E4CC] sm:px-6 md:py-24"
      >
        {children}
      </motion.div>
    </section>
  );
}
