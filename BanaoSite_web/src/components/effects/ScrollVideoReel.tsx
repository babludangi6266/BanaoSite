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

const REEL_FRAMES = [
  {
    frame: "01",
    label: "Pick a starting layout",
    headline: "Built for every kind of business",
    caption:
      "Whether you run a retail shop, local service, studio, consultancy, clinic, or cafe—start from a structured layout instead of a blank screen.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    frame: "02",
    label: "Fill one form",
    headline: "Enter your details once, fill the whole site",
    caption:
      "Name, phone, WhatsApp, opening hours, offerings, photos, and payment UPI ID flow automatically into every section.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  },
  {
    frame: "03",
    label: "Edit visually",
    headline: "Drag, reorder, and retheme in real time",
    caption:
      "Move sections on desktop or edit quickly from your phone. Drafts stay separate from your published site.",
    image: "/images/salon-hero.jpg",
  },
  {
    frame: "04",
    label: "Publish live",
    headline: "Go live and start receiving customer enquiries",
    caption:
      "Share one fast, mobile-ready link across Google Maps, WhatsApp, and social bios from day one.",
    image: "/images/cafe-hero.jpg",
  },
];

const GRAVITY_WORDS = [
  "One Form",
  "Any Business",
  "Drag & Drop",
  "Custom Theme",
  "Mobile Ready",
  "WhatsApp",
  "UPI QR",
  "Publish Live",
];

function GravityTextCanvas() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const shouldReduce = mounted && Boolean(reduce);

  useEffect(() => {
    if (reduce || !stageRef.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(stageRef.current);
    return () => io.disconnect();
  }, [reduce]);

  useEffect(() => {
    if (!inView || reduce || !stageRef.current) return;

    let cleanup: (() => void) | undefined;

    (async () => {
      const Matter = await import("matter-js");
      const container = stageRef.current;
      if (!container) return;

      const width = container.clientWidth || 460;
      const height = 164;

      const engine = Matter.Engine.create({
        gravity: { x: 0, y: 1.05, scale: 0.001 },
      });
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

      const floor = Matter.Bodies.rectangle(width / 2, height + 20, width, 40, {
        isStatic: true,
        render: { visible: false },
      });
      const leftWall = Matter.Bodies.rectangle(-20, height / 2, 40, height * 2, {
        isStatic: true,
        render: { visible: false },
      });
      const rightWall = Matter.Bodies.rectangle(
        width + 20,
        height / 2,
        40,
        height * 2,
        {
          isStatic: true,
          render: { visible: false },
        },
      );

      const palettes = [
        { fill: "#efe7d8", text: "#0e1526" },
        { fill: "#F23D2A", text: "#FFFFFF" },
        { fill: "#1A4433", text: "#F0E4CC" },
        { fill: "#ffd9a6", text: "#0e1526" },
      ];

      const bodies = GRAVITY_WORDS.map((word, idx) => {
        const pal = palettes[idx % palettes.length];
        const w = Math.max(82, word.length * 8.2 + 24);
        const col = idx % 4;
        const row = Math.floor(idx / 4);
        return Matter.Bodies.rectangle(
          65 + col * ((width - 130) / 3),
          -30 - row * 52 - (idx % 2) * 18,
          w,
          32,
          {
            restitution: 0.48,
            friction: 0.15,
            chamfer: { radius: 14 },
            label: word,
            render: { fillStyle: pal.fill },
          },
        );
      });

      const mouse = Matter.Mouse.create(render.canvas);
      const mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse,
        constraint: { stiffness: 0.22, render: { visible: false } },
      });

      Matter.Composite.add(engine.world, [
        floor,
        leftWall,
        rightWall,
        ...bodies,
        mouseConstraint,
      ]);

      Matter.Events.on(render, "afterRender", () => {
        const ctx = render.context;
        ctx.font = "700 12px Manrope, Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        bodies.forEach((body, idx) => {
          const pal = palettes[idx % palettes.length];
          ctx.fillStyle = pal.text;
          ctx.save();
          ctx.translate(body.position.x, body.position.y);
          ctx.rotate(body.angle);
          ctx.fillText(body.label, 0, 0);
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
  }, [inView, reduce]);

  if (shouldReduce) {
    return (
      <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-[#efe7d8]/80">
        {GRAVITY_WORDS.map((word) => (
          <span key={word}>{word}</span>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-6">
      <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#efe7d8]/55">
        Gravity blocks — grab &amp; toss
      </p>
      <div
        ref={stageRef}
        className="h-[164px] w-full cursor-grab overflow-hidden rounded-2xl border border-[#efe7d8]/15 bg-[#0a101d]/70 active:cursor-grabbing"
      />
    </div>
  );
}

export function ScrollVideoReel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      REEL_FRAMES.length - 1,
      Math.max(0, Math.floor(latest * REEL_FRAMES.length)),
    );
    setActiveIdx(idx);
  });

  const barWidth = useTransform(scrollYProgress, [0, 1], ["10%", "100%"]);
  const trackX = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
  const imageZoom = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1.01]);
  const active = REEL_FRAMES[activeIdx];

  return (
    <section
      ref={containerRef}
      style={{
        background: "linear-gradient(180deg, #0e1526 0%, #143527 100%)",
      }}
      className="relative border-y border-[#efe7d8]/10 text-[#efe7d8] lg:h-[220vh]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:sticky lg:top-16 lg:py-16">
        <div className="flex flex-col justify-between gap-6 border-b border-[#efe7d8]/15 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#efe7d8]/65">
              Scroll Film · {active.frame} / 04
            </p>
            <h2 className="section-heading mt-2 text-[#efe7d8]">
              From one form to a live website
            </h2>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-semibold">
            {REEL_FRAMES.map((item, idx) => (
              <button
                key={item.frame}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`border-b-2 pb-1 transition ${
                  activeIdx === idx
                    ? "border-[#ffd9a6] text-[#efe7d8]"
                    : "border-transparent text-[#efe7d8]/50 hover:text-[#efe7d8]/85"
                }`}
              >
                {item.frame}. {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
          <div className="relative h-72 overflow-hidden rounded-2xl border border-[#efe7d8]/15 sm:h-96 lg:col-span-7 lg:h-[440px]">
            <motion.div
              style={
                reduce
                  ? { transform: `translateX(-${activeIdx * 25}%)` }
                  : { x: trackX, scale: imageZoom }
              }
              className="flex h-full w-[400%]"
            >
              {REEL_FRAMES.map((scene) => (
                <div key={scene.frame} className="relative h-full w-1/4 shrink-0">
                  <img
                    src={scene.image}
                    alt={scene.label}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e1526]/70 via-transparent to-transparent" />
                </div>
              ))}
            </motion.div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-5 lg:pl-2">
            <div>
              <span className="font-display text-4xl font-extrabold text-[#ffd9a6]">
                {active.frame}
              </span>
              <h3 className="font-display mt-2 text-2xl font-bold leading-tight text-[#efe7d8] sm:text-3xl">
                {active.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#efe7d8]/80 sm:text-base">
                {active.caption}
              </p>

              <GravityTextCanvas />

              <div className="mt-6 flex items-center gap-5">
                <Link
                  href="/builder/new"
                  className="inline-flex items-center rounded-full bg-[#efe7d8] px-6 py-3 text-sm font-bold text-[#0e1526] transition hover:bg-[#ffd9a6]"
                >
                  Start free →
                </Link>
                <Link
                  href="/templates"
                  className="text-sm font-semibold text-[#efe7d8]/85 underline underline-offset-4 hover:text-[#ffd9a6]"
                >
                  See templates
                </Link>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#efe7d8]/60">
                <span>Scroll timeline</span>
                <span>{Math.round(((activeIdx + 1) / REEL_FRAMES.length) * 100)}%</span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-[#efe7d8]/15">
                <motion.div
                  style={
                    reduce
                      ? {
                          width: `${((activeIdx + 1) / REEL_FRAMES.length) * 100}%`,
                        }
                      : { width: barWidth }
                  }
                  className="h-full rounded-full bg-[#ffd9a6]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
