"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight, MessageCircle, Phone, Sparkles, Terminal } from "lucide-react";

export function KineticHeadline({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const words = text.split(/\s+/).filter(Boolean);

  if (reduce) {
    return (
      <h1 style={{ fontFamily: "var(--site-display-font)" }} className={className}>
        {text}
      </h1>
    );
  }

  return (
    <h1 style={{ fontFamily: "var(--site-display-font)" }} className={className}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.55,
            delay: Math.min(i * 0.055, 0.55),
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mr-[0.26em] inline-block"
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
}

export function AuroraKineticHeroView({
  badge,
  title = "",
  subtitle = "",
  buttonText,
  buttonHref = "#contact",
  secondaryText,
  secondaryHref = "#contact",
  imageUrl,
  videoUrl,
  stats = [],
}: {
  badge?: string;
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
  secondaryText?: string;
  secondaryHref?: string;
  imageUrl?: string;
  videoUrl?: string;
  stats?: Array<{ value: string; label: string }>;
}) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType === "touch" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  }

  return (
    <div className="relative isolate">
      {/* React Bits inspired Aurora mesh glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-24 -top-28 bottom-0 -z-10 overflow-hidden opacity-75"
      >
        <motion.div
          animate={
            reduce
              ? undefined
              : {
                  x: [0, 35, -20, 0],
                  y: [0, -24, 18, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(closest-side, var(--site-accent, #EC4899) 0%, transparent 72%)",
          }}
          className="absolute -top-12 left-[8%] h-80 w-80 rounded-full opacity-35 blur-3xl sm:h-[420px] sm:w-[420px]"
        />
        <motion.div
          animate={
            reduce
              ? undefined
              : {
                  x: [0, -30, 22, 0],
                  y: [0, 20, -18, 0],
                }
          }
          transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-16 right-[5%] h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl sm:h-96 sm:w-96"
        />
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {badge && (
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-current/20 bg-current/[0.05] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur-sm"
            >
              <Sparkles
                style={{ color: "var(--site-accent, #EC4899)" }}
                className="h-3.5 w-3.5"
              />
              <span>{badge}</span>
            </motion.span>
          )}

          <KineticHeadline
            text={title}
            className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl"
          />

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 max-w-2xl text-base leading-relaxed opacity-85 sm:text-xl"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            {buttonText && (
              <motion.a
                whileHover={reduce ? undefined : { scale: 1.03, y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
                href={buttonHref}
                style={{ backgroundColor: "var(--site-accent, #EC4899)" }}
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" />
                {buttonText}
              </motion.a>
            )}
            {secondaryText && (
              <motion.a
                whileHover={reduce ? undefined : { x: 3 }}
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-full border border-current/25 px-6 py-3.5 text-sm font-bold transition hover:bg-current/5"
              >
                <Phone className="h-4 w-4" />
                {secondaryText}
              </motion.a>
            )}
          </motion.div>

          {stats.length > 0 && (
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-current/15 pt-7 sm:grid-cols-3">
              {stats.map((st, idx) => (
                <motion.div
                  key={idx}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.35 + idx * 0.08 }}
                >
                  <p
                    style={{
                      fontFamily: "var(--site-display-font)",
                      color: "var(--site-accent, #EC4899)",
                    }}
                    className="text-2xl font-extrabold sm:text-3xl"
                  >
                    {st.value}
                  </p>
                  <p className="mt-0.5 text-xs opacity-75">{st.label}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {(videoUrl || imageUrl) && (
          <div className="lg:col-span-5" style={{ perspective: 1000 }}>
            <motion.div
              ref={cardRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
              animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="group relative overflow-hidden rounded-3xl border border-current/20 bg-current/[0.04] p-2.5 shadow-2xl backdrop-blur-md"
            >
              <div className="overflow-hidden rounded-2xl">
                {videoUrl ? (
                  <video
                    src={videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-72 w-full object-cover sm:h-[430px]"
                  />
                ) : (
                  <img
                    src={imageUrl}
                    alt={title}
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-[1.03] sm:h-[430px]"
                  />
                )}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

export function TerminalGridHeroView({
  badge,
  title = "",
  subtitle = "",
  buttonText,
  buttonHref = "#contact",
  secondaryText,
  secondaryHref = "#services",
  imageUrl,
  videoUrl,
  stats = [],
}: {
  badge?: string;
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
  secondaryText?: string;
  secondaryHref?: string;
  imageUrl?: string;
  videoUrl?: string;
  stats?: Array<{ value: string; label: string }>;
}) {
  const reduce = useReducedMotion();

  return (
    <div className="relative isolate">
      {/* Unsloth-inspired emerald grid & radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-12 -z-10 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 35%, black 35%, transparent 100%)",
        }}
      />

      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {badge && (
            <div className="inline-flex items-center gap-2 rounded-lg border border-current/20 bg-current/[0.06] px-3.5 py-1.5 font-mono text-xs font-bold">
              <span
                style={{ backgroundColor: "var(--site-accent, #10B981)" }}
                className="h-2 w-2 animate-pulse rounded-full"
              />
              <span>{badge}</span>
            </div>
          )}

          <KineticHeadline
            text={title}
            className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-tight sm:text-6xl"
          />

          <p className="mt-5 max-w-2xl text-base leading-relaxed opacity-85 sm:text-lg">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {buttonText && (
              <motion.a
                whileHover={reduce ? undefined : { scale: 1.02, y: -1 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
                href={buttonHref}
                style={{ backgroundColor: "var(--site-accent, #10B981)" }}
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg transition hover:brightness-110"
              >
                <Terminal className="h-4 w-4" />
                {buttonText}
              </motion.a>
            )}
            {secondaryText && (
              <a
                href={secondaryHref}
                className="inline-flex items-center gap-1.5 rounded-xl border border-current/25 px-5 py-3.5 font-mono text-xs font-bold transition hover:bg-current/5"
              >
                {secondaryText}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>

          {stats.length > 0 && (
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {stats.map((st, idx) => (
                <motion.div
                  key={idx}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 + idx * 0.08 }}
                  className="rounded-xl border border-current/15 bg-current/[0.04] p-4"
                >
                  <p
                    style={{
                      fontFamily: "var(--site-display-font)",
                      color: "var(--site-accent, #10B981)",
                    }}
                    className="font-mono text-2xl font-extrabold"
                  >
                    {st.value}
                  </p>
                  <p className="mt-1 text-xs opacity-75">{st.label}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Cyber Terminal + Preview Window */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-current/20 bg-black/70 text-emerald-100 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-[11px] text-white/60">
                benchmark.runtime
              </span>
            </div>

            {(videoUrl || imageUrl) && (
              <div className="relative h-52 overflow-hidden sm:h-60">
                {videoUrl ? (
                  <video
                    src={videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={imageUrl}
                    alt={title}
                    className="h-full w-full object-cover opacity-90"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              </div>
            )}

            <div className="space-y-1.5 px-5 py-4 font-mono text-xs">
              <p className="text-emerald-400">$ deploy --edge --zero-coldstart</p>
              <p className="text-white/80">
                ✓ Kernel optimization &amp; live telemetry active
              </p>
              <p className="text-white/60">
                ✓ Ready for custom domain + instant WhatsApp brief
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function VelocityMarqueeView({
  eyebrow,
  items = [],
  speed = 26,
}: {
  eyebrow?: string;
  items: Array<{ text: string }>;
  speed?: number;
}) {
  const reduce = useReducedMotion();
  const cleanItems = items.map((i) => i.text).filter(Boolean);
  if (cleanItems.length === 0) return null;

  const track = [...cleanItems, ...cleanItems, ...cleanItems];

  return (
    <div className="w-full overflow-hidden border-y border-current/15 py-5">
      {eyebrow && (
        <p className="mx-auto mb-3 max-w-7xl px-5 text-center text-[11px] font-bold uppercase tracking-[0.24em] opacity-60 sm:px-8">
          {eyebrow}
        </p>
      )}
      <div className="flex w-full overflow-hidden">
        <motion.div
          animate={reduce ? undefined : { x: ["0%", "-33.333%"] }}
          transition={{
            duration: Math.max(8, speed),
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex shrink-0 items-center gap-8 whitespace-nowrap will-change-transform"
        >
          {track.map((label, idx) => (
            <div key={idx} className="flex items-center gap-8">
              <span
                style={{ fontFamily: "var(--site-display-font)" }}
                className="text-lg font-extrabold tracking-tight opacity-85 sm:text-2xl"
              >
                {label}
              </span>
              <span
                style={{ color: "var(--site-accent, #C42B1B)" }}
                className="text-lg font-bold"
                aria-hidden="true"
              >
                ✦
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function SpotlightCard({
  tag,
  title,
  metric,
  description,
  featured,
}: {
  tag?: string;
  title: string;
  metric?: string;
  description: string;
  featured: boolean;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const reduce = useReducedMotion();

  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, color-mix(in srgb, var(--site-accent, #4F46E5) 22%, transparent), transparent 80%)`;

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <motion.div
      onMouseMove={handleMove}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className={`group relative overflow-hidden rounded-3xl border border-current/15 bg-current/[0.03] p-7 transition hover:border-current/35 ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      <div className="relative z-10 flex h-full flex-col justify-between gap-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            {tag && (
              <span className="rounded-full border border-current/20 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider opacity-80">
                {tag}
              </span>
            )}
            {metric && (
              <span
                style={{ color: "var(--site-accent, #4F46E5)" }}
                className="font-mono text-sm font-extrabold"
              >
                {metric}
              </span>
            )}
          </div>
          <h3
            style={{ fontFamily: "var(--site-display-font)" }}
            className={`mt-4 font-extrabold tracking-tight ${
              featured ? "text-2xl sm:text-3xl" : "text-xl"
            }`}
          >
            {title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed opacity-80">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function SpotlightBentoView({
  eyebrow,
  heading = "Featured Highlights",
  subheading,
  cards = [],
}: {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  cards: Array<{ tag?: string; title: string; metric?: string; description: string }>;
}) {
  return (
    <div>
      <div className="flex flex-col justify-between gap-4 border-b border-current/15 pb-6 md:flex-row md:items-end">
        <div>
          {eyebrow && (
            <p className="text-xs font-bold uppercase tracking-[0.22em] opacity-65">
              {eyebrow}
            </p>
          )}
          <h2
            style={{ fontFamily: "var(--site-display-font)" }}
            className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl"
          >
            {heading}
          </h2>
        </div>
        {subheading && (
          <p className="max-w-md text-sm opacity-80">{subheading}</p>
        )}
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, idx) => (
          <SpotlightCard
            key={idx}
            tag={card.tag}
            title={card.title}
            metric={card.metric}
            description={card.description}
            featured={idx === 0 && cards.length >= 3}
          />
        ))}
      </div>
    </div>
  );
}

export function TimelineJourneyView({
  eyebrow,
  heading = "How We Deliver",
  steps = [],
}: {
  eyebrow?: string;
  heading?: string;
  steps: Array<{ phase: string; title: string; description: string }>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
  });
  const lineScale = useTransform(smoothProgress, [0, 1], [0.05, 1]);

  return (
    <div ref={containerRef} className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-[0.22em] opacity-65">
            {eyebrow}
          </p>
        )}
        <h2
          style={{ fontFamily: "var(--site-display-font)" }}
          className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl"
        >
          {heading}
        </h2>
      </div>

      <div className="relative space-y-8 pl-8 lg:col-span-7">
        {/* Scroll-linked animated progress line */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2.5 w-0.5 bg-current/15"
        />
        {!reduce && (
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: lineScale,
              transformOrigin: "top",
              backgroundColor: "var(--site-accent, #10B981)",
            }}
            className="absolute top-2 bottom-2 left-2.5 w-0.5"
          />
        )}

        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={reduce ? false : { opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="relative rounded-2xl border border-current/15 bg-current/[0.03] p-6"
          >
            <span
              style={{ backgroundColor: "var(--site-accent, #10B981)" }}
              className="absolute top-7 -left-[29px] h-3.5 w-3.5 rounded-full ring-4 ring-black/15"
            />
            <p
              style={{ color: "var(--site-accent, #10B981)" }}
              className="font-mono text-xs font-extrabold uppercase tracking-wider"
            >
              {step.phase}
            </p>
            <h3
              style={{ fontFamily: "var(--site-display-font)" }}
              className="mt-1.5 text-xl font-bold"
            >
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed opacity-80">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
