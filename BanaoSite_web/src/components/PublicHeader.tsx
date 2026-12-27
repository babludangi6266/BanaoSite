"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useSiteThemeMode } from "./ThemeProvider";

export function PublicHeader() {
  const { dark, toggleDark } = useSiteThemeMode();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="font-display flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[var(--primary)]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A4433] text-sm font-extrabold text-[#F0E4CC]">
            B
          </span>
          <span>BanaoSite</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-[var(--text)] md:flex">
          <Link href="/features" className="hover:text-[var(--accent-strong)]">
            Features
          </Link>
          <Link href="/templates" className="hover:text-[var(--accent-strong)]">
            Templates
          </Link>
          <Link href="/pricing" className="hover:text-[var(--accent-strong)]">
            Pricing
          </Link>
          <Link href="/about" className="hover:text-[var(--accent-strong)]">
            About
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleDark}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--primary)] transition hover:opacity-85"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            href="/dashboard"
            className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--primary)] transition hover:bg-[var(--bg)]"
          >
            Dashboard
          </Link>
          <Link
            href="/builder/new"
            className="rounded-xl bg-[#C42B1B] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#a82214]"
          >
            Start free
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleDark}
            aria-label="Toggle theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--primary)]"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--primary)]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-base font-semibold">
            <Link href="/features" onClick={() => setOpen(false)}>
              Features
            </Link>
            <Link href="/templates" onClick={() => setOpen(false)}>
              Templates
            </Link>
            <Link href="/pricing" onClick={() => setOpen(false)}>
              Pricing
            </Link>
            <Link href="/about" onClick={() => setOpen(false)}>
              About
            </Link>
            <Link href="/dashboard" onClick={() => setOpen(false)}>
              Login / Dashboard
            </Link>
            <Link
              href="/builder/new"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-xl bg-[#C42B1B] px-4 py-2.5 text-center text-white"
            >
              Start free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
