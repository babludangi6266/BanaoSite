"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Laptop, Pause, Play, RotateCcw, Smartphone } from "lucide-react";

const SCENES = [
  {
    id: "clinic",
    label: "Clinic",
    defaultName: "City Care Dental Clinic",
    tagline: "Gentle, transparent dental & family care with same-day OPD slots.",
    city: "Indiranagar, Bengaluru",
    hours: "Mon–Sat · 9:30 AM – 8:30 PM",
    cta: "Book Appointment",
    services: [
      { name: "General OPD Consultation", price: "₹400" },
      { name: "Dental Scaling & Polish", price: "₹800" },
      { name: "Root Canal Treatment", price: "₹3,500" },
    ],
    photo: "/images/clinic-hero.jpg",
    liveHref: "/site/citycare",
    time: "00:03",
  },
  {
    id: "cafe",
    label: "Cafe",
    defaultName: "Banyan Filter Cafe",
    tagline: "Fresh Chikmagalur filter coffee, warm bun maska & all-day tiffin.",
    city: "Koramangala, Bengaluru",
    hours: "Tue–Sun · 7:30 AM – 10:30 PM",
    cta: "Reserve a Table",
    services: [
      { name: "Madras Filter Coffee", price: "₹50" },
      { name: "Warm Irani Bun Maska", price: "₹75" },
      { name: "Ghee Podi Mini Idli", price: "₹110" },
    ],
    photo: "/images/cafe-hero.jpg",
    liveHref: "/site/banyancafe",
    time: "00:06",
  },
  {
    id: "medical",
    label: "Pharmacy",
    defaultName: "Seva Medical Store",
    tagline: "Genuine medicines, wellness essentials & surgical supplies near you.",
    city: "Station Road, Pune",
    hours: "Open Daily · 8:00 AM – 11:00 PM",
    cta: "Check Stock on WhatsApp",
    services: [
      { name: "Diabetes & BP Care", price: "In Stock" },
      { name: "Baby Care & Nutrition", price: "In Stock" },
      { name: "First Aid & Surgical", price: "In Stock" },
    ],
    photo: "/images/medical-hero.jpg",
    liveHref: "/templates",
    time: "00:09",
  },
  {
    id: "salon",
    label: "Salon",
    defaultName: "Glow & Trim Salon",
    tagline: "Precision haircuts, botanical hair spa & bridal styling studio.",
    city: "C-Scheme, Jaipur",
    hours: "Open Daily · 10:00 AM – 9:00 PM",
    cta: "Request Booking Slot",
    services: [
      { name: "Haircut & Blowdry", price: "₹499" },
      { name: "Global Hair Colour", price: "₹2,499" },
      { name: "Hydra Glow Facial", price: "₹1,499" },
    ],
    photo: "/images/salon-hero.jpg",
    liveHref: "/templates",
    time: "00:12",
  },
] as const;

const GRAVITY_WORDS = [
  { text: "BANAOSITE", bg: "#F23D2A", fg: "#FFFFFF" },
  { text: "ONE FORM", bg: "#F0E4CC", fg: "#1A4433" },
  { text: "WHATSAPP", bg: "#FBF7EE", fg: "#1A4433" },
  { text: "UPI QR", bg: "#C42B1B", fg: "#FFFFFF" },
  { text: "GOOGLE MAPS", bg: "#F0E4CC", fg: "#1A4433" },
  { text: "NO CODE", bg: "#FBF7EE", fg: "#1A4433" },
];

export function HeroScrollVideoGravity({
  sampleName,
  onSampleNameChange,
  onPresetCityChange,
}: {
  sampleName: string;
  onSampleNameChange: (val: string) => void;
  onPresetCityChange?: (city: string) => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const gravityContainerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const [activeIdx, setActiveIdx] = useState(0);
  const [heroViewport, setHeroViewport] = useState<"desktop" | "mobile">("desktop");
  const [autoPlay, setAutoPlay] = useState(false);
  const [gravityResetKey, setGravityResetKey] = useState(0);
  const [desktopPhysics, setDesktopPhysics] = useState(false);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start 85%", "end 35%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (autoPlay) return;
    const idx = Math.min(
      SCENES.length - 1,
      Math.max(0, Math.floor(latest * SCENES.length)),
    );
    if (idx !== activeIdx) {
      setActiveIdx(idx);
      onPresetCityChange?.(SCENES[idx].city);
    }
  });

  // Optional continuous autoplay toggle
  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => {
        const next = (prev + 1) % SCENES.length;
        onPresetCityChange?.(SCENES[next].city);
        return next;
      });
    }, 2600);
    return () => clearInterval(timer);
  }, [autoPlay, onPresetCityChange]);

  useEffect(() => {
    if (reduce) return;
    if (typeof window === "undefined") return;
    if (window.innerWidth < 768) return;
    setDesktopPhysics(true);
  }, [reduce]);

  // Matter.js Gravity Text engine
  useEffect(() => {
    if (!desktopPhysics || !gravityContainerRef.current) return;

    let cleanup: (() => void) | undefined;

    (async () => {
      const Matter = await import("matter-js");
      const container = gravityContainerRef.current;
      if (!container) return;

      const width = container.clientWidth || 920;
      const height = 148;

      const engine = Matter.Engine.create();
      engine.gravity.y = 1.05;

      const render = Matter.Render.create({
        element: container,
        engine,
        options: {
          width,
          height,
          wireframes: false,
          background: "transparent",
        },
      });

      const ground = Matter.Bodies.rectangle(width / 2, height + 22, width + 40, 44, {
        isStatic: true,
        render: { visible: false },
      });
      const leftWall = Matter.Bodies.rectangle(-22, height / 2, 44, height * 2, {
        isStatic: true,
        render: { visible: false },
      });
      const rightWall = Matter.Bodies.rectangle(width + 22, height / 2, 44, height * 2, {
        isStatic: true,
        render: { visible: false },
      });

      const spacing = (width - 140) / GRAVITY_WORDS.length;
      const bodies = GRAVITY_WORDS.map((item, idx) => {
        const boxWidth = Math.max(98, item.text.length * 10 + 34);
        return Matter.Bodies.rectangle(
          85 + idx * spacing,
          -25 - idx * 30,
          boxWidth,
          38,
          {
            restitution: 0.52,
            friction: 0.25,
            chamfer: { radius: 8 },
            label: item.text,
            render: { fillStyle: item.bg },
          },
        );
      });

      const mouse = Matter.Mouse.create(render.canvas);
      const mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse,
        constraint: { stiffness: 0.22, render: { visible: false } },
      });

      // Allow page scrolling smoothly while hovering canvas unless actively dragging a block
      render.canvas.addEventListener(
        "wheel",
        (e) => {
          e.stopPropagation();
        },
        { passive: true },
      );

      Matter.Composite.add(engine.world, [
        ground,
        leftWall,
        rightWall,
        ...bodies,
        mouseConstraint,
      ]);

      Matter.Events.on(render, "afterRender", () => {
        const ctx = render.context;
        ctx.font = "800 13px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        bodies.forEach((body, idx) => {
          const item = GRAVITY_WORDS[idx];
          ctx.fillStyle = item.fg;
          ctx.save();
          ctx.translate(body.position.x, body.position.y);
          ctx.rotate(body.angle);
          ctx.fillText(item.text, 0, 0);
          ctx.restore();
        });
      });

      const runner = Matter.Runner.create();
      Matter.Runner.run(runner, engine);
      Matter.Render.run(render);

      cleanup = () => {
        Matter.Render.stop(render);
        Matter.Runner.stop(runner);
        Matter.World.clear(engine.world, false);
        Matter.Engine.clear(engine);
        render.canvas.remove();
      };
    })();

    return () => cleanup?.();
  }, [desktopPhysics, gravityResetKey]);

  const activeScene = SCENES[activeIdx];
  const displayTitle = sampleName.trim() || activeScene.defaultName;
  const previewSlug =
    displayTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 22) || "yourshop";

  const trackX = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
  const photoScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.07, 1.02]);
  const scrubProgressWidth = useTransform(scrollYProgress, [0, 1], ["12%", "100%"]);

  function handleSelectScene(idx: number) {
    setAutoPlay(false);
    setActiveIdx(idx);
    onSampleNameChange(SCENES[idx].defaultName);
    onPresetCityChange?.(SCENES[idx].city);
  }

  return (
    <div ref={stageRef} className="relative mx-auto mt-10 max-w-5xl lg:min-h-[145vh]">
      <div className="lg:sticky lg:top-20">
        <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_28px_70px_-18px_rgba(26,68,51,0.22)]">
          {/* Top Interactive Video + Site Bar */}
          <div className="flex flex-col gap-3 border-b border-[var(--border)] px-5 py-3.5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-6 overflow-x-auto text-xs font-bold">
              {SCENES.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => handleSelectScene(idx)}
                  className={`whitespace-nowrap border-b-2 pb-1 transition ${
                    activeIdx === idx
                      ? "border-[#C42B1B] text-[var(--primary)]"
                      : "border-transparent text-[var(--muted)] hover:text-[var(--primary)]"
                  }`}
                >
                  0{idx + 1}. {scene.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="hero-sample-name" className="sr-only">
                Business name
              </label>
              <input
                id="hero-sample-name"
                type="text"
                value={sampleName}
                onChange={(e) => onSampleNameChange(e.target.value)}
                placeholder="Type your shop name..."
                className="min-w-[170px] flex-1 rounded-lg border border-[var(--border)] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1F1D] outline-none focus:border-[#1A4433] md:w-48 md:flex-none"
              />

              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-xs font-bold text-[var(--primary)]"
              >
                {autoPlay ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Play
                  </>
                )}
              </button>

              <div className="flex items-center gap-1 border-l border-[var(--border)] pl-3 text-[var(--muted)]">
                <button
                  type="button"
                  onClick={() => setHeroViewport("desktop")}
                  aria-label="Desktop preview"
                  className={`rounded-md p-1.5 transition ${
                    heroViewport === "desktop"
                      ? "bg-[#1A4433] text-[#F0E4CC]"
                      : "hover:text-[var(--primary)]"
                  }`}
                >
                  <Laptop className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setHeroViewport("mobile")}
                  aria-label="Mobile preview"
                  className={`rounded-md p-1.5 transition ${
                    heroViewport === "mobile"
                      ? "bg-[#1A4433] text-[#F0E4CC]"
                      : "hover:text-[var(--primary)]"
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Scroll-Scrubbed Website Video Frame */}
          <div className="bg-[var(--bg)]/55 p-4 sm:p-5">
            <motion.div
              layout
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className={`mx-auto overflow-hidden rounded-2xl border border-black/10 bg-[#FBF7EE] text-[#1C1F1D] shadow-xl ${
                heroViewport === "mobile" ? "max-w-[340px]" : "w-full"
              }`}
            >
              {/* Browser Address + Video Timecode */}
              <div className="flex items-center justify-between border-b border-black/10 bg-[#F0E4CC]/90 px-4 py-2 text-[11px] text-[#1A4433]">
                <span className="truncate font-mono font-semibold">
                  {previewSlug}.banaosite.in
                </span>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="hidden font-mono text-[10px] font-bold opacity-75 sm:inline">
                    {activeScene.time} / 00:12
                  </span>
                  <Link
                    href={activeScene.liveHref}
                    className="font-bold text-[#C42B1B] hover:underline"
                  >
                    Open live example →
                  </Link>
                </div>
              </div>

              {/* Scroll-Scrubbed Split Preview */}
              <div
                className={`grid items-stretch bg-[#1A4433] text-[#F0E4CC] ${
                  heroViewport === "mobile" ? "grid-cols-1" : "md:grid-cols-12"
                }`}
              >
                <div
                  className={`flex flex-col justify-between p-6 ${
                    heroViewport === "mobile" ? "" : "md:col-span-6"
                  }`}
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F0E4CC]/75">
                      {activeScene.city} · {activeScene.hours}
                    </p>
                    <h2 className="font-display mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">
                      {displayTitle}
                    </h2>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#F0E4CC]/85 sm:text-sm">
                      {activeScene.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <span className="rounded-lg bg-[#F23D2A] px-4 py-2 text-xs font-bold text-white">
                      {activeScene.cta}
                    </span>
                    <span className="text-xs font-bold text-[#F0E4CC] underline underline-offset-4">
                      Call or Directions
                    </span>
                  </div>
                </div>

                {/* Scrubbed Continuous Filmstrip */}
                <div
                  className={`relative h-56 overflow-hidden sm:h-64 ${
                    heroViewport === "mobile" ? "" : "md:col-span-6"
                  }`}
                >
                  <motion.div
                    style={
                      reduce || autoPlay
                        ? { transform: `translateX(-${activeIdx * 25}%)` }
                        : { x: trackX, scale: photoScale }
                    }
                    className="flex h-full w-[400%] transition-transform duration-500 ease-out"
                  >
                    {SCENES.map((scene) => (
                      <div key={scene.id} className="relative h-full w-1/4 shrink-0">
                        <img
                          src={scene.photo}
                          alt={scene.label}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#10241B]/45 via-transparent to-transparent" />
                      </div>
                    ))}
                  </motion.div>
                </div>
              </div>

              {/* Services Strip */}
              <div
                className={`grid divide-y divide-black/10 bg-white text-xs sm:divide-y-0 ${
                  heroViewport === "mobile"
                    ? "grid-cols-1"
                    : "sm:grid-cols-3 sm:divide-x"
                }`}
              >
                {activeScene.services.map((svc) => (
                  <div
                    key={svc.name}
                    className="flex items-center justify-between px-4 py-3"
                  >
                    <span className="font-semibold text-[#1C1F1D]">{svc.name}</span>
                    <span className="font-bold text-[#1A4433]">{svc.price}</span>
                  </div>
                ))}
              </div>

              {/* Video Scrub Progress Bar */}
              <div className="h-1 w-full bg-black/10">
                <motion.div
                  style={
                    reduce || autoPlay
                      ? { width: `${((activeIdx + 1) / SCENES.length) * 100}%` }
                      : { width: scrubProgressWidth }
                  }
                  className="h-full bg-[#C42B1B]"
                />
              </div>
            </motion.div>
          </div>

          {/* Integrated Gravity Text Floor (Matter.js) */}
          <div className="border-t border-[#F0E4CC]/15 bg-[#1A4433] text-[#F0E4CC]">
            <div className="flex items-center justify-between px-5 pt-3 text-[11px] font-semibold text-[#F0E4CC]/75">
              <span>Interactive Gravity Text — drag &amp; toss the blocks</span>
              {desktopPhysics && (
                <button
                  type="button"
                  onClick={() => setGravityResetKey((k) => k + 1)}
                  className="inline-flex items-center gap-1 font-bold text-[#F0E4CC] hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  Drop again
                </button>
              )}
            </div>

            {desktopPhysics ? (
              <div
                ref={gravityContainerRef}
                className="h-[148px] w-full cursor-grab overflow-hidden active:cursor-grabbing"
              />
            ) : (
              <div className="grid grid-cols-3 gap-2 px-4 py-4 text-center text-xs font-extrabold">
                {GRAVITY_WORDS.map((w) => (
                  <div
                    key={w.text}
                    style={{ backgroundColor: w.bg, color: w.fg }}
                    className="rounded-lg py-2"
                  >
                    {w.text}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
