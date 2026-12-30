"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function CurvedTextBadge({
  text = "APNA BUSINESS • APNI WEBSITE • BANAOSITE • ",
  size = 116,
  className = "",
}: {
  text?: string;
  size?: number;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 220]);

  return (
    <div
      ref={ref}
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
    >
      <motion.svg
        viewBox="0 0 140 140"
        style={mounted && !reduce ? { rotate } : undefined}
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
          className="font-display text-[10px] font-bold uppercase tracking-[0.22em]"
        >
          <textPath href={`#circle-${id}`}>{text}</textPath>
        </text>
      </motion.svg>
      <span className="font-display absolute text-xs font-extrabold tracking-widest text-[var(--accent-strong)]">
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="w-full overflow-hidden border-y border-[var(--border)] bg-[var(--surface)] py-2 text-[var(--primary)]/75 select-none">
      <svg viewBox="0 0 1200 90" className="h-14 w-full sm:h-16" aria-hidden="true">
        <defs>
          <path
            id={`wave-${id}`}
            d="M -100 48 Q 150 14, 400 48 T 900 48 T 1400 48"
            fill="none"
          />
        </defs>
        <text
          fill="currentColor"
          className="font-display text-[16px] font-bold uppercase tracking-[0.24em]"
        >
          <textPath href={`#wave-${id}`} startOffset="0%">
            {text.repeat(2)}
            {mounted && !reduce && (
              <animate
                attributeName="startOffset"
                from="0%"
                to="-50%"
                dur="20s"
                repeatCount="indefinite"
              />
            )}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
