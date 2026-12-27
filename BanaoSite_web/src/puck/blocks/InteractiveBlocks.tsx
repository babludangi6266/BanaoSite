"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ChevronDown, MessageCircle } from "lucide-react";

export interface CatalogueItem {
  category?: string;
  name: string;
  description: string;
  price: string;
  imageUrl?: string;
}

export function MenuCatalogueView({
  heading,
  subheading,
  mode = "menu",
  whatsapp,
  items = [],
}: {
  heading: string;
  subheading?: string;
  mode?: "menu" | "catalogue";
  whatsapp?: string;
  items: CatalogueItem[];
}) {
  const categories = Array.from(
    new Set(items.map((i) => i.category?.trim()).filter(Boolean) as string[]),
  );
  const [selectedCat, setSelectedCat] = useState<string>("All");
  const cleanWa = (whatsapp || "").replace(/[^0-9]/g, "");

  const visibleItems =
    selectedCat === "All"
      ? items
      : items.filter((i) => (i.category || "").trim() === selectedCat);

  return (
    <div>
      <div className="flex flex-col justify-between gap-6 border-b border-current/15 pb-6 md:flex-row md:items-end">
        <div>
          <h2
            style={{ fontFamily: "var(--site-display-font)" }}
            className="text-3xl font-extrabold tracking-tight sm:text-5xl"
          >
            {heading}
          </h2>
          {subheading && (
            <p className="mt-2 max-w-2xl text-sm opacity-80 sm:text-base">
              {subheading}
            </p>
          )}
        </div>

        {categories.length > 1 && (
          <div className="flex flex-wrap gap-5 text-xs font-bold uppercase tracking-wider">
            {["All", ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`border-b-2 pb-1 transition ${
                  selectedCat === cat
                    ? "border-[var(--site-accent,#C42B1B)] opacity-100"
                    : "border-transparent opacity-55 hover:opacity-90"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
        {visibleItems.map((item, idx) => (
          <motion.div
            key={`${item.name}-${idx}`}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start justify-between gap-4 border-b border-current/12 pb-5"
          >
            <div className="flex items-start gap-4">
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                />
              )}
              <div>
                {item.category && (
                  <p className="text-[11px] font-bold uppercase tracking-widest opacity-60">
                    {item.category}
                  </p>
                )}
                <h3 className="mt-0.5 text-lg font-bold">{item.name}</h3>
                <p className="mt-1 text-sm opacity-75">{item.description}</p>
                {mode === "catalogue" && cleanWa && (
                  <a
                    href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(`Hi, is ${item.name} available?`)}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: "var(--site-accent, #C42B1B)" }}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Enquire on WhatsApp
                  </a>
                )}
              </div>
            </div>
            <span className="shrink-0 font-mono text-sm font-extrabold">
              {item.price}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function FaqAccordionView({
  heading,
  items = [],
}: {
  heading: string;
  items: Array<{ question: string; answer: string }>;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-65">
          Answers
        </p>
        <h2
          style={{ fontFamily: "var(--site-display-font)" }}
          className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
        >
          {heading}
        </h2>
      </div>

      <div className="divide-y divide-current/15 border-y border-current/15 lg:col-span-8">
        {items.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className="py-5">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <span className="text-base font-bold sm:text-lg">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="pt-3 text-sm leading-relaxed opacity-80">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ParallaxGalleryView({
  heading,
  subheading,
  images = [],
  layout = "parallax",
}: {
  heading: string;
  subheading?: string;
  images: Array<{ url: string; caption?: string }>;
  layout?: "parallax" | "grid";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yOffset = useTransform(scrollYProgress, [0, 1], [35, -35]);

  return (
    <div ref={ref}>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-current/15 pb-6">
        <div>
          <h2
            style={{ fontFamily: "var(--site-display-font)" }}
            className="text-3xl font-extrabold tracking-tight sm:text-5xl"
          >
            {heading}
          </h2>
          {subheading && <p className="mt-2 text-sm opacity-75">{subheading}</p>}
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img, idx) => {
          const isMiddle = layout === "parallax" && idx % 3 === 1 && !reduce;
          return (
            <motion.figure
              key={idx}
              style={isMiddle ? { y: yOffset } : undefined}
              className="group overflow-hidden"
            >
              <div className="overflow-hidden rounded-2xl border border-current/15">
                <img
                  src={img.url}
                  alt={img.caption || `Gallery photo ${idx + 1}`}
                  className="h-72 w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              {img.caption && (
                <figcaption className="mt-3 flex items-center justify-between text-sm font-semibold">
                  <span>{img.caption}</span>
                  <span className="text-xs opacity-50">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              )}
            </motion.figure>
          );
        })}
      </div>
    </div>
  );
}
