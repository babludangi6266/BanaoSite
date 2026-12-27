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
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <div
      ref={ref}
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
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
      <span className="font-display absolute flex h-9 w-9 items-center justify-center rounded-full bg-[#C42B1B] text-xs font-extrabold text-white shadow-sm">
        IN
      </span>
    </div>
  );
}

export function CurvedWaveText({
  text = "ONE FORM • LIVE IN MINUTES • WHATSAPP READY • UPI QR • GOOGLE MAPS • ",
}: {
  text?: string;
}) {
  const id = useId().replace(/:/g, "");
  const reduce = useReducedMotion();

  return (
    <div className="w-full overflow-hidden py-3 text-[var(--primary)]/80 select-none">
      <svg viewBox="0 0 1200 110" className="h-20 w-full" aria-hidden="true">
        <defs>
          <path
            id={`wave-${id}`}
            d="M -100 58 Q 150 12, 400 58 T 900 58 T 1400 58"
            fill="none"
          />
        </defs>
        <text
          fill="currentColor"
          className="font-display text-[18px] font-bold uppercase tracking-[0.22em]"
        >
          <textPath href={`#wave-${id}`} startOffset="0%">
            {text.repeat(2)}
            {!reduce && (
              <animate
                attributeName="startOffset"
                from="0%"
                to="-50%"
                dur="18s"
                repeatCount="indefinite"
              />
            )}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
