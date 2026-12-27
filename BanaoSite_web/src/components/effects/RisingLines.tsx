"use client";

import { motion, useReducedMotion } from "motion/react";

export function RisingLines({
  lines,
  className = "",
  as = "h2",
  accentLastLine = false,
}: {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  accentLastLine?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = as;
  const isHeroHeading = as === "h1";

  return (
    <Tag className={className}>
      {lines.map((line, idx) => {
        const isLast = idx === lines.length - 1;
        const lineColorClass =
          accentLastLine && isLast ? "text-[#C42B1B] dark:text-[#FF7868]" : "";

        return (
          <span key={idx} className="block overflow-hidden py-[0.04em]">
            <motion.span
              className={`block ${lineColorClass}`}
              initial={
                reduce || isHeroHeading ? false : { y: "100%", opacity: 0 }
              }
              animate={
                isHeroHeading
                  ? { y: "0%", opacity: 1 }
                  : undefined
              }
              whileInView={
                isHeroHeading ? undefined : { y: "0%", opacity: 1 }
              }
              viewport={
                isHeroHeading ? undefined : { once: true, amount: "some" }
              }
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {line}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
