"use client";

import { useId, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function CurvedTextBadge({
  text = "APNA BUSINESS • APNI WEBSITE • BANAOSITE • ",
  size = 124,
  className = "",
}: {
  text?: string;
  size?: number;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 240]);

  return (
    <div
      ref={ref}
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center rounded-full bg-[var(--surface)]/95 p-1 shadow-md ring-1 ring-[var(--border)] backdrop-blur-sm select-none ${className}`}
    >
      <motion.svg
        viewBox="0 0 140 140"
        style={reduce ? undefined : { rotate }}
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <path
            id={`circle-${id}`}
            d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
          />
        </defs>
        <text
          fill="currentColor"
          className="font-display text-[10.5px] font-extrabold uppercase tracking-[0.2em]"
        >
          <textPath href={`#circle-${id}`}>{text}</textPath>
        </text>
      </motion.svg>
      <span className="font-display absolute flex h-10 w-10 items-center justify-center rounded-full bg-[#C42B1B] text-xs font-extrabold text-white shadow">
        IN
      </span>
    </div>
  );
}

export function CurvedWaveText({
  text = "ONE FORM • LIVE IN 5 MINUTES • WHATSAPP READY • UPI QR • GOOGLE MAPS • ",
}: {
  text?: string;
}) {
  const id = useId().replace(/:/g, "");
  const reduce = useReducedMotion();

  return (
    <div className="w-full overflow-hidden border-y border-[#F0E4CC]/15 bg-[#1A4433] py-2.5 text-[#F0E4CC] select-none">
      <svg viewBox="0 0 1200 100" className="h-16 w-full sm:h-20" aria-hidden="true">
        <defs>
          <path
            id={`wave-${id}`}
            d="M -100 54 Q 150 14, 400 54 T 900 54 T 1400 54"
            fill="none"
          />
        </defs>
        <text
          fill="currentColor"
          className="font-display text-[18px] font-extrabold uppercase tracking-[0.22em]"
        >
          <textPath href={`#wave-${id}`} startOffset="0%">
            {text.repeat(2)}
            {!reduce && (
              <animate
                attributeName="startOffset"
                from="0%"
                to="-50%"
                dur="16s"
                repeatCount="indefinite"
              />
            )}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
