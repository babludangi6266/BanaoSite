"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export function LinkPreview({
  href,
  title,
  subtitle,
  image,
  children,
  className = "",
}: {
  href: string;
  title: string;
  subtitle: string;
  image: string;
  children: React.ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <Link href={href} className={className}>
        {children}
      </Link>

      <AnimatePresence>
        {open && (
          <motion.span
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-3 hidden w-64 -translate-x-1/2 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 text-left shadow-xl sm:block"
          >
            <img
              src={image}
              alt={title}
              className="h-32 w-full rounded-xl object-cover"
            />
            <span className="block px-2 pt-2 pb-1">
              <span className="font-display block text-sm font-bold text-[var(--primary)]">
                {title}
              </span>
              <span className="mt-0.5 block text-xs text-[var(--muted)]">
                {subtitle}
              </span>
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
