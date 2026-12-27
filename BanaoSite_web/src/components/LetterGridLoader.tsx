"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";

const WORD = "BANAOSITE";
const NOISE = "KQZXWMRPLDHGVCJYFU";
const COLS = WORD.length;
const ROWS = 5;
const MID = 2;

export function LetterGridLoader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(onDone, reduce ? 0 : 1850);
    return () => clearTimeout(t);
  }, [onDone, reduce]);

  return (
    <motion.div
      exit={{ y: "-100%" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 grid place-items-center bg-[#F0E4CC]"
      aria-label="Loading BanaoSite"
    >
      <div
        className="grid gap-2 sm:gap-3"
        style={{ gridTemplateColumns: `repeat(${COLS}, 2rem)` }}
      >
        {Array.from({ length: COLS * ROWS }, (_, i) => {
          const row = Math.floor(i / COLS);
          const col = i % COLS;
          const hit = row === MID;
          return (
            <motion.span
              key={i}
              className="font-display text-center text-2xl font-extrabold"
              style={{ color: hit && col >= 5 ? "#F23D2A" : "#1A4433" }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: hit ? [0, 0.4, 1] : [0, 0.4, 0], y: 0 }}
              transition={{ duration: 1.45, delay: ((i * 7) % 11) * 0.03 }}
            >
              {hit ? WORD[col] : NOISE[(i * 5) % NOISE.length]}
            </motion.span>
          );
        })}
      </div>
    </motion.div>
  );
}
