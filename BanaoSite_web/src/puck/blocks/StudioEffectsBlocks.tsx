"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowRight, Layers, MessageCircle, MousePointer2, Sparkles } from "lucide-react";

const SAMPLE_VIDEO_URL =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4";

function findScrollParent(el: HTMLElement | null): HTMLElement | Window {
  let curr = el?.parentElement || null;
  while (curr && curr !== document.body) {
    const style = window.getComputedStyle(curr);
    if (
      (style.overflowY === "auto" || style.overflowY === "scroll") &&
      curr.scrollHeight > curr.clientHeight
    ) {
      return curr;
    }
    curr = curr.parentElement;
  }
  return window;
}

/** 1. Text Mask Hero: Giant headline acts as a window with video playing inside the letters */
export function TextMaskHeroView({
  badge,
  maskWord = "STUDIO",
  title = "",
  subtitle = "",
  buttonText,
  buttonHref = "#contact",
  secondaryText,
  secondaryHref = "#services",
  videoUrl,
  imageUrl,
  background = "#111315",
}: {
  badge?: string;
  maskWord?: string;
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
  secondaryText?: string;
  secondaryHref?: string;
  videoUrl?: string;
  imageUrl?: string;
  background?: string;
}) {
  const reduce = useReducedMotion();
  const activeVideo = videoUrl?.trim() || SAMPLE_VIDEO_URL;
  const displayWord = (maskWord || title || "STUDIO").split(/\s+/)[0].toUpperCase();

  return (
    <section
      style={{ backgroundColor: background }}
      className="relative isolate flex min-h-[88svh] w-full flex-col justify-between overflow-hidden px-6 py-12 text-white sm:px-8 lg:px-12 lg:py-16"
    >
      {/* Top editorial bar */}
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 text-xs font-bold uppercase tracking-[0.22em] text-white/70">
        <span>{badge || "Interactive Motion · Video Text Mask"}</span>
        <span>01 · Editorial Window</span>
      </div>

      {/* Giant Video-Inside-Letters Cutout Window */}
      <div className="mx-auto my-auto w-full max-w-7xl py-8">
        <div
          className="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl"
          style={{ backgroundColor: "#000000" }}
        >
          {/* Underlying looping video (or fallback photo motion) */}
          <video
            src={activeVideo}
            poster={imageUrl || undefined}
            autoPlay={!reduce}
            muted
            loop
            playsInline
            className="h-[34vw] min-h-[200px] max-h-[420px] w-full object-cover brightness-125 contrast-125 saturate-150"
          />

          {/* Solid black mask with pure white knockout word via mix-blend-multiply */}
          <div
            className="absolute inset-0 flex items-center justify-center bg-black px-4 mix-blend-multiply select-none"
            aria-label={displayWord}
          >
            <span
              style={{ fontFamily: "var(--site-display-font)" }}
              className="w-full text-center text-[17vw] font-extrabold leading-[0.88] tracking-tighter text-white sm:text-[15vw]"
            >
              {displayWord}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
          />
        </div>

        {/* Clean editorial intro below the video-letter window */}
        <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1
              style={{ fontFamily: "var(--site-display-font)" }}
              className="text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl"
            >
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            {buttonText && (
              <motion.a
                whileHover={reduce ? undefined : { scale: 1.03, y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.96 }}
                href={buttonHref}
                style={{ backgroundColor: "var(--site-accent, #A3E635)" }}
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg transition hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" />
                {buttonText}
              </motion.a>
            )}
            {secondaryText && (
              <a
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                {secondaryText}
                <ArrowRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export interface SidewaysSlide {
  tag: string;
  title: string;
  caption: string;
  imageUrl: string;
}

/** 2. Sideways Scroll: Scroll vertically downward while the showcase glides across horizontally */
export function SidewaysScrollView({
  eyebrow = "Sideways Gallery",
  heading = "Scroll down to glide across",
  slides = [],
}: {
  eyebrow?: string;
  heading?: string;
  slides: SidewaysSlide[];
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track || reduce || slides.length < 2) return;

    gsap.registerPlugin(ScrollTrigger);
    const scroller = findScrollParent(wrap);
    const ctx = gsap.context(() => {
      gsap.to(track, {
        xPercent: -48,
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          scroller: scroller === window ? undefined : scroller,
          start: "top 65%",
          end: "bottom 75%",
          scrub: 0.9,
        },
      });
    }, wrap);

    return () => ctx.revert();
  }, [reduce, slides.length]);

  return (
    <div ref={wrapRef} className="min-h-[145vh] w-full">
      <div className="sticky top-16 overflow-hidden py-16">
        <div className="mx-auto mb-8 max-w-7xl px-6 sm:px-8 lg:px-12">
          <p
            style={{ color: "var(--site-accent, #A3E635)" }}
            className="text-xs font-bold uppercase tracking-[0.22em]"
          >
            {eyebrow} · Vertical Scroll → Horizontal Glide
          </p>
          <h2
            style={{ fontFamily: "var(--site-display-font)" }}
            className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl"
          >
            {heading}
          </h2>
        </div>

        <div
          ref={trackRef}
          className="flex w-max gap-6 px-6 sm:px-8 lg:px-12"
        >
          {slides.map((slide, idx) => (
            <article
              key={idx}
              className="w-[82vw] shrink-0 overflow-hidden rounded-3xl border border-current/15 bg-current/[0.04] shadow-xl sm:w-[440px]"
            >
              <div className="relative h-64 overflow-hidden sm:h-72">
                <img
                  src={slide.imageUrl}
                  alt={slide.title}
                  className="h-full w-full object-cover transition duration-700 hover:scale-[1.04]"
                />
                <span className="absolute top-4 left-4 rounded-full bg-black/65 px-3 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-xs">
                  {String(idx + 1).padStart(2, "0")} · {slide.tag}
                </span>
              </div>
              <div className="p-6">
                <h3
                  style={{ fontFamily: "var(--site-display-font)" }}
                  className="text-xl font-bold"
                >
                  {slide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed opacity-80">
                  {slide.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export interface StickyStackItem {
  tag: string;
  title: string;
  price?: string;
  description: string;
}

/** 3. Sticky Stack: Cards stack/pile up cleanly as you scroll down */
export function StickyStackView({
  eyebrow = "Sticky Stack",
  heading = "Services built layer by layer",
  cards = [],
}: {
  eyebrow?: string;
  heading?: string;
  cards: StickyStackItem[];
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
        <p
          style={{ color: "var(--site-accent, #B91C1C)" }}
          className="text-xs font-bold uppercase tracking-[0.22em]"
        >
          {eyebrow}
        </p>
        <h2
          style={{ fontFamily: "var(--site-display-font)" }}
          className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl"
        >
          {heading}
        </h2>
        <p className="mt-4 text-sm leading-relaxed opacity-75 sm:text-base">
          Scroll down to watch each card stack cleanly in place.
        </p>
      </div>

      <div className="space-y-6 pb-8 lg:col-span-7">
        {cards.map((card, idx) => (
          <div
            key={idx}
            style={{ top: `${88 + idx * 18}px` }}
            className="sticky rounded-3xl border border-current/20 bg-[var(--site-surface,#FFFFFF)] p-7 text-current shadow-lg sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-current/12 pb-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider opacity-75">
                <Layers className="h-3.5 w-3.5" />
                {String(idx + 1).padStart(2, "0")} · {card.tag}
              </span>
              {card.price && (
                <span
                  style={{ color: "var(--site-accent, #B91C1C)" }}
                  className="font-mono text-base font-extrabold"
                >
                  {card.price}
                </span>
              )}
            </div>
            <h3
              style={{ fontFamily: "var(--site-display-font)" }}
              className="mt-4 text-2xl font-extrabold sm:text-3xl"
            >
              {card.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed opacity-80 sm:text-base">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

interface TrailStamp {
  id: number;
  x: number;
  y: number;
  rot: number;
  src: string;
}

/** 4. Image Trail: Pictures follow your mouse cursor cleanly, then fade away */
export function ImageTrailView({
  eyebrow = "Interactive Trail Canvas",
  heading = "Move your cursor across the canvas",
  subheading = "Every gesture leaves a fading snapshot from our archive.",
  images = [],
}: {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  images: Array<{ url: string }>;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const lastPos = useRef({ x: -999, y: -999, idx: 0, seq: 0 });
  const [stamps, setStamps] = useState<TrailStamp[]>([]);
  const reduce = useReducedMotion();

  const pool =
    images.length > 0
      ? images.map((i) => i.url)
      : [
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=600&q=80",
        ];

  function spawnStamp(clientX: number, clientY: number) {
    if (reduce || !hostRef.current) return;
    const rect = hostRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const dist = Math.hypot(x - lastPos.current.x, y - lastPos.current.y);
    if (dist < 72) return;

    const id = ++lastPos.current.seq;
    const src = pool[lastPos.current.idx % pool.length];
    const rot = ((id % 5) - 2) * 5;
    lastPos.current.x = x;
    lastPos.current.y = y;
    lastPos.current.idx += 1;

    setStamps((prev) => [...prev.slice(-7), { id, x, y, rot, src }]);
    window.setTimeout(() => {
      setStamps((prev) => prev.filter((s) => s.id !== id));
    }, 850);
  }

  return (
    <div
      ref={hostRef}
      onPointerMove={(e) => spawnStamp(e.clientX, e.clientY)}
      onClick={(e) => spawnStamp(e.clientX, e.clientY)}
      className="relative isolate flex min-h-[380px] cursor-crosshair flex-col items-center justify-center overflow-hidden rounded-3xl border border-current/20 bg-current/[0.04] p-8 text-center select-none sm:min-h-[460px]"
    >
      <AnimatePresence>
        {stamps.map((s) => (
          <motion.img
            key={s.id}
            src={s.src}
            alt=""
            initial={{ opacity: 0, scale: 0.65, rotate: s.rot }}
            animate={{ opacity: 0.92, scale: 1, rotate: s.rot }}
            exit={{ opacity: 0, scale: 0.85, y: 18 }}
            transition={{ duration: 0.4 }}
            style={{
              left: s.x - 72,
              top: s.y - 92,
            }}
            className="pointer-events-none absolute z-10 h-44 w-36 rounded-2xl border border-white/25 object-cover shadow-2xl"
          />
        ))}
      </AnimatePresence>

      <div className="relative z-20 max-w-2xl space-y-3 rounded-2xl bg-black/25 px-6 py-5 backdrop-blur-xs">
        <p
          style={{ color: "var(--site-accent, #A3E635)" }}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {eyebrow}
        </p>
        <h2
          style={{ fontFamily: "var(--site-display-font)" }}
          className="text-3xl font-extrabold tracking-tight sm:text-5xl"
        >
          {heading}
        </h2>
        <p className="text-sm opacity-85 sm:text-base">{subheading}</p>
      </div>
    </div>
  );
}

export interface TiltCursorCard {
  tag: string;
  title: string;
  caption: string;
  imageUrl: string;
  href?: string;
}

function InteractiveTiltCard({
  card,
  onEnter,
  onLeave,
}: {
  card: TiltCursorCard;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const glare = useMotionTemplate`radial-gradient(240px circle at ${mx}px ${my}px, rgba(255,255,255,0.22), transparent 80%)`;

  return (
    <motion.a
      ref={ref}
      href={card.href || "#contact"}
      onMouseEnter={onEnter}
      onMouseLeave={() => {
        onLeave();
        setTilt({ rx: 0, ry: 0 });
      }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType === "touch" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        setTilt({ rx: -py * 10, ry: px * 10 });
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{ transformStyle: "preserve-3d" }}
      className="group relative block overflow-hidden rounded-3xl border border-current/20 bg-current/[0.04] p-4 shadow-xl"
    >
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      <div className="overflow-hidden rounded-2xl">
        <img
          src={card.imageUrl}
          alt={card.title}
          className="h-64 w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="pt-4">
        <p
          style={{ color: "var(--site-accent, #A3E635)" }}
          className="font-mono text-[11px] font-extrabold uppercase tracking-wider"
        >
          {card.tag}
        </p>
        <h3
          style={{ fontFamily: "var(--site-display-font)" }}
          className="mt-1.5 text-xl font-bold"
        >
          {card.title}
        </h3>
        <p className="mt-1.5 text-sm opacity-80">{card.caption}</p>
      </div>
    </motion.a>
  );
}

/** 7 + 10. Tilt Cards + Custom Cursor Label ("View") */
export function TiltCursorGridView({
  eyebrow = "Interactive Showcase",
  heading = "Hover cards for 3D tilt & cursor badge",
  cursorLabel = "View",
  cards = [],
}: {
  eyebrow?: string;
  heading?: string;
  cursorLabel?: string;
  cards: TiltCursorCard[];
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const reduce = useReducedMotion();
  const cx = useSpring(useMotionValue(-100), { stiffness: 420, damping: 32 });
  const cy = useSpring(useMotionValue(-100), { stiffness: 420, damping: 32 });

  return (
    <div
      ref={wrapRef}
      onPointerMove={(e) => {
        if (e.pointerType === "touch" || !wrapRef.current) return;
        const r = wrapRef.current.getBoundingClientRect();
        cx.set(e.clientX - r.left);
        cy.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setHovering(false)}
      className="relative"
    >
      {/* Floating "View" Cursor Label Pill */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{
            left: cx,
            top: cy,
            backgroundColor: "var(--site-accent, #A3E635)",
          }}
          animate={{
            opacity: hovering ? 1 : 0,
            scale: hovering ? 1 : 0.6,
          }}
          transition={{ duration: 0.18 }}
          className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 rounded-full px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-slate-950 shadow-xl"
        >
          {cursorLabel || "View"}
        </motion.div>
      )}

      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-current/15 pb-6">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] opacity-65">
            <MousePointer2 className="h-3.5 w-3.5" />
            {eyebrow}
          </p>
          <h2
            style={{ fontFamily: "var(--site-display-font)" }}
            className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl"
          >
            {heading}
          </h2>
        </div>
      </div>

      <div
        className={`mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 ${
          hovering ? "cursor-none" : ""
        }`}
        style={{ perspective: 1100 }}
      >
        {cards.map((card, idx) => (
          <InteractiveTiltCard
            key={idx}
            card={card}
            onEnter={() => setHovering(true)}
            onLeave={() => setHovering(false)}
          />
        ))}
      </div>
    </div>
  );
}

export interface ColourShiftStage {
  label: string;
  heading: string;
  body: string;
  bgColor: string;
  textColor: string;
}

/** 9. Colour Shift: Background & ink transition smoothly as each chapter enters view */
export function ColourShiftView({
  eyebrow = "Scroll Colour Shift",
  stages = [],
}: {
  eyebrow?: string;
  stages: ColourShiftStage[];
}) {
  const safeStages =
    stages.length > 0
      ? stages
      : [
          {
            label: "01 · Calm Start",
            heading: "Warm tone at first glance",
            body: "Each section transitions the full backdrop colour as visitors scroll.",
            bgColor: "#F6EBE8",
            textColor: "#2D1117",
          },
        ];
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const els = itemRefs.current.filter(Boolean) as HTMLDivElement[];
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-idx") || 0);
            setActiveIdx(idx);
          }
        });
      },
      { threshold: 0.55 },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [safeStages.length]);

  const current = safeStages[activeIdx] || safeStages[0];

  return (
    <section
      style={{
        backgroundColor: current.bgColor,
        color: current.textColor,
      }}
      className="w-full px-6 py-20 transition-colors duration-700 sm:px-8 lg:px-12"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <p className="text-xs font-bold uppercase tracking-[0.22em] opacity-70">
            {eyebrow}
          </p>
          <p
            style={{ fontFamily: "var(--site-display-font)" }}
            className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl"
          >
            {current.heading}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {safeStages.map((st, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-full border px-3.5 py-1 text-xs font-bold transition ${
                  idx === activeIdx
                    ? "border-current bg-current/15"
                    : "border-current/25 opacity-60 hover:opacity-100"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-24 lg:col-span-7">
          {safeStages.map((st, idx) => (
            <div
              key={idx}
              data-idx={idx}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="rounded-3xl border border-current/20 bg-current/[0.05] p-8 sm:p-10"
            >
              <span className="font-mono text-xs font-extrabold uppercase tracking-wider opacity-70">
                {st.label}
              </span>
              <h3
                style={{ fontFamily: "var(--site-display-font)" }}
                className="mt-3 text-2xl font-extrabold sm:text-4xl"
              >
                {st.heading}
              </h3>
              <p className="mt-4 text-base leading-relaxed opacity-85">
                {st.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
