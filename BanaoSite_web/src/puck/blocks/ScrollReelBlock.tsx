"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Play } from "lucide-react";
import { getSectionStyle } from "../fields";

export interface ScrollReelFrame {
  label: string;
  headline: string;
  caption: string;
  imageUrl: string;
}

export function ScrollReelBlock({
  eyebrow = "Inside Our Work",
  heading = "Scroll to explore our craft",
  videoUrl = "",
  frames = [],
  background = "#11241B",
  textColor = "#FBF7EE",
  backgroundImage = "",
}: {
  eyebrow?: string;
  heading?: string;
  videoUrl?: string;
  frames?: ScrollReelFrame[];
  background?: string;
  textColor?: string;
  backgroundImage?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  const safeFrames =
    frames.length > 0
      ? frames
      : [
          {
            label: "01 · Experience",
            headline: "Thoughtful attention to every detail",
            caption: "Upload your own photos or link an MP4 video to scrub on scroll.",
            imageUrl:
              "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
          },
        ];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Scrub MP4 video currentTime directly with scroll progress when videoUrl is provided
    const vid = videoRef.current;
    if (vid && vid.duration && Number.isFinite(vid.duration) && !reduce) {
      const clamped = Math.min(0.98, Math.max(0.02, latest));
      vid.currentTime = clamped * vid.duration;
    }

    if (safeFrames.length > 1) {
      const normalized = Math.min(
        safeFrames.length - 1,
        Math.max(0, Math.floor(latest * safeFrames.length)),
      );
      setActiveIdx(normalized);
    }
  });

  useEffect(() => {
    const vid = videoRef.current;
    const container = containerRef.current;
    if (vid) {
      vid.pause();
    }
    if (!vid || !container || !videoUrl || reduce) return;

    // Detect modal overflow scroller so video scroll-scrub works inside live previews too
    let curr: HTMLElement | null = container.parentElement;
    let scroller: HTMLElement | undefined;
    while (curr && curr !== document.body) {
      const st = window.getComputedStyle(curr);
      if (
        (st.overflowY === "auto" || st.overflowY === "scroll") &&
        curr.scrollHeight > curr.clientHeight
      ) {
        scroller = curr;
        break;
      }
      curr = curr.parentElement;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        scroller,
        start: "top 80%",
        end: "bottom 20%",
        onUpdate: (self) => {
          if (vid.duration && Number.isFinite(vid.duration)) {
            const p = Math.min(0.98, Math.max(0.02, self.progress));
            vid.currentTime = p * vid.duration;
          }
        },
      });
    }, container);

    return () => ctx.revert();
  }, [videoUrl, reduce]);

  const progressW = useTransform(scrollYProgress, [0, 1], ["8%", "100%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.04, 1, 1.03]);
  const active = safeFrames[activeIdx] || safeFrames[0];

  return (
    <section
      ref={containerRef}
      style={getSectionStyle(background, backgroundImage, textColor)}
      className="relative w-full overflow-x-clip px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 border-b border-current/15 pb-6 md:flex-row md:items-end">
          <div>
            {eyebrow && (
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] opacity-75">
                <Play className="h-3.5 w-3.5 fill-current" />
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

          {!videoUrl && safeFrames.length > 1 && (
            <div className="flex flex-wrap gap-5 text-xs font-bold uppercase tracking-wider">
              {safeFrames.map((f, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`border-b-2 pb-1 transition ${
                    activeIdx === idx
                      ? "border-[var(--site-accent,#F23D2A)] opacity-100"
                      : "border-transparent opacity-55 hover:opacity-90"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
          <motion.div
            style={reduce ? undefined : { scale }}
            className="relative h-72 overflow-hidden rounded-2xl border border-current/15 sm:h-96 lg:col-span-7 lg:h-[440px]"
          >
            {videoUrl ? (
              <video
                ref={videoRef}
                src={videoUrl}
                muted
                playsInline
                preload="auto"
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={active.imageUrl}
                alt={active.headline}
                className="h-full w-full object-cover transition-all duration-500"
              />
            )}
          </motion.div>

          <div className="flex flex-col justify-between lg:col-span-5 lg:pl-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-70">
                {active.label}
              </p>
              <h3
                style={{ fontFamily: "var(--site-display-font)" }}
                className="mt-3 text-2xl font-bold leading-tight sm:text-4xl"
              >
                {active.headline}
              </h3>
              <p className="mt-4 text-base leading-relaxed opacity-85">
                {active.caption}
              </p>
            </div>

            <div className="mt-10">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold opacity-65">
                <span>{videoUrl ? "Scroll Video Scrub" : "Scroll Reel"}</span>
                <span>
                  {String(activeIdx + 1).padStart(2, "0")} /{" "}
                  {String(safeFrames.length).padStart(2, "0")}
                </span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-current/15">
                <motion.div
                  style={{
                    width: reduce ? "100%" : progressW,
                    backgroundColor: "var(--site-accent, #F23D2A)",
                  }}
                  className="h-full rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
