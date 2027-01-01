"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  ArrowUpRight,
  Check,
  Layers,
  MessageCircle,
  Moon,
  Phone,
  Sparkles,
  Sun,
  Sunrise,
} from "lucide-react";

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

export function ThreeCardsHeroView({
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
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const [clickedPulse, setClickedPulse] = useState(false);

  // Foreground 3D card spring values synchronized with cursor
  const rotX = useSpring(useMotionValue(0), { stiffness: 160, damping: 20 });
  const rotY = useSpring(useMotionValue(0), { stiffness: 160, damping: 20 });

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host || reduce) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let raf = 0;

    try {
      const width = host.clientWidth || 640;
      const height = host.clientHeight || 480;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0, 7.2);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      host.innerHTML = "";
      host.appendChild(renderer.domElement);

      const accentRaw = getComputedStyle(host)
        .getPropertyValue("--site-accent")
        .trim();
      const accentColor = new THREE.Color(accentRaw || "#C42B1B");
      const primaryRaw = getComputedStyle(host)
        .getPropertyValue("--site-primary")
        .trim();
      const primaryColor = new THREE.Color(primaryRaw || "#1A4433");

      const ambient = new THREE.AmbientLight(0xffffff, 0.75);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
      keyLight.position.set(4, 6, 6);
      scene.add(keyLight);

      const accentLight = new THREE.PointLight(accentColor, 3.2, 18);
      accentLight.position.set(-3, -2, 4);
      scene.add(accentLight);

      const cluster = new THREE.Group();
      scene.add(cluster);

      // Build 3 staggered 3D glass/metallic cards in Three.js space
      const cardGeo = new THREE.BoxGeometry(2.6, 3.3, 0.09);
      const specs = [
        {
          pos: [-1.15, 0.35, -0.45],
          rot: [0.08, 0.24, -0.1],
          color: primaryColor,
          opacity: 0.48,
        },
        {
          pos: [0.15, 0.0, 0.2],
          rot: [-0.04, -0.14, 0.04],
          color: new THREE.Color("#ffffff"),
          opacity: 0.26,
        },
        {
          pos: [1.3, -0.35, -0.2],
          rot: [0.06, -0.28, 0.12],
          color: accentColor,
          opacity: 0.44,
        },
      ] as const;

      const cardMeshes: THREE.Mesh[] = [];
      for (const spec of specs) {
        const mat = new THREE.MeshPhysicalMaterial({
          color: spec.color,
          transparent: true,
          opacity: spec.opacity,
          roughness: 0.25,
          metalness: 0.2,
          clearcoat: 0.8,
        });
        const mesh = new THREE.Mesh(cardGeo, mat);
        mesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
        mesh.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
        cluster.add(mesh);
        cardMeshes.push(mesh);
      }

      // Orbiting 3D torus ring for depth
      const ringGeo = new THREE.TorusGeometry(2.35, 0.025, 16, 80);
      const ringMat = new THREE.MeshStandardMaterial({
        color: accentColor,
        roughness: 0.3,
        metalness: 0.7,
        transparent: true,
        opacity: 0.55,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.set(1.15, 0.35, 0);
      cluster.add(ring);

      const clock = new THREE.Clock();
      const renderLoop = () => {
        raf = requestAnimationFrame(renderLoop);
        const t = clock.getElapsedTime();
        const tx = pointerTarget.current.x;
        const ty = pointerTarget.current.y;

        cluster.rotation.y += (tx * 0.45 - cluster.rotation.y) * 0.06;
        cluster.rotation.x += (-ty * 0.3 - cluster.rotation.x) * 0.06;

        cardMeshes.forEach((m, idx) => {
          m.position.y += Math.sin(t * 1.1 + idx * 1.6) * 0.0018;
        });
        ring.rotation.z = t * 0.14;

        renderer?.render(scene, camera);
      };
      renderLoop();

      const ro = new ResizeObserver(() => {
        if (!host || !renderer) return;
        const w = host.clientWidth || 640;
        const h = host.clientHeight || 480;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      ro.observe(host);

      return () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        cardGeo.dispose();
        ringGeo.dispose();
        ringMat.dispose();
        cardMeshes.forEach((m) => {
          (m.material as THREE.Material).dispose();
        });
        renderer?.dispose();
        host.innerHTML = "";
      };
    } catch {
      return undefined;
    }
  }, [reduce]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerTarget.current = { x: nx, y: ny };
    rotX.set(-ny * 9);
    rotY.set(nx * 11);
  }

  function handlePointerLeave() {
    pointerTarget.current = { x: 0, y: 0 };
    rotX.set(0);
    rotY.set(0);
  }

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate overflow-hidden rounded-3xl border border-current/15 bg-current/[0.03] p-6 sm:p-10 lg:p-12"
    >
      {/* Real Three.js Interactive 3D Card Layer */}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-90"
      />

      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          {badge && (
            <span className="inline-flex items-center gap-2 rounded-full border border-current/20 bg-current/[0.06] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur-sm">
              <Sparkles
                style={{ color: "var(--site-accent, #C42B1B)" }}
                className="h-3.5 w-3.5"
              />
              {badge}
            </span>
          )}

          <h1
            style={{ fontFamily: "var(--site-display-font)" }}
            className="text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {title}
          </h1>

          <p className="max-w-xl text-base leading-relaxed opacity-85 sm:text-lg">
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {buttonText && (
              <motion.a
                whileHover={reduce ? undefined : { scale: 1.03, y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.95 }}
                onClick={() => {
                  setClickedPulse(true);
                  setTimeout(() => setClickedPulse(false), 1200);
                }}
                href={buttonHref}
                style={{ backgroundColor: "var(--site-accent, #C42B1B)" }}
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
              >
                {clickedPulse ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <MessageCircle className="h-4 w-4" />
                )}
                {clickedPulse ? "Opening..." : buttonText}
              </motion.a>
            )}

            {secondaryText && (
              <motion.a
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.96 }}
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-full border border-current/25 bg-current/[0.04] px-6 py-3.5 text-sm font-bold backdrop-blur-sm transition hover:bg-current/10"
              >
                <Phone className="h-4 w-4" />
                {secondaryText}
              </motion.a>
            )}
          </div>
        </div>

        {/* Cursor-Tracking Interactive 3D Foreground Cards */}
        <div
          className="flex flex-col gap-4 lg:col-span-6"
          style={{ perspective: 1100 }}
        >
          <motion.div
            style={reduce ? undefined : { rotateX: rotX, rotateY: rotY }}
            className="relative overflow-hidden rounded-3xl border border-current/20 bg-white/10 p-3 shadow-2xl backdrop-blur-md"
          >
            {(videoUrl || imageUrl) && (
              <div className="overflow-hidden rounded-2xl">
                {videoUrl ? (
                  <video
                    src={videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-64 w-full object-cover sm:h-80"
                  />
                ) : (
                  <img
                    src={imageUrl}
                    alt={title}
                    className="h-64 w-full object-cover sm:h-80"
                  />
                )}
              </div>
            )}

            {stats.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                {stats.slice(0, 3).map((st, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={reduce ? undefined : { y: -3, scale: 1.02 }}
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                    className="cursor-default rounded-2xl border border-current/15 bg-current/[0.06] p-3 text-center backdrop-blur-sm"
                  >
                    <p
                      style={{
                        fontFamily: "var(--site-display-font)",
                        color: "var(--site-accent, #C42B1B)",
                      }}
                      className="text-lg font-extrabold sm:text-2xl"
                    >
                      {st.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold opacity-75">
                      {st.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function DaybreakScrollView({
  eyebrow = "24x7 Care · Night to Morning",
  nightTitle = "Built for quiet 2 AM emergencies",
  nightCaption = "Even late at night, your neighbourhood store & team stay easy to reach.",
  dawnTitle = "Dawn preparation & fresh dispatch",
  dawnCaption = "Orders queued overnight get packed cleanly before sunrise.",
  morningTitle = "Bright morning service, ready for walk-ins",
  morningCaption = "Clear timings, live WhatsApp confirmation, and doorstep delivery.",
  ctaText = "Connect on WhatsApp",
  ctaHref = "#contact",
}: {
  eyebrow?: string;
  nightTitle?: string;
  nightCaption?: string;
  dawnTitle?: string;
  dawnCaption?: string;
  morningTitle?: string;
  morningCaption?: string;
  ctaText?: string;
  ctaHref?: string;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const [phaseIdx, setPhaseIdx] = useState(0); // 0 = Night, 1 = Dawn, 2 = Morning
  const reduce = useReducedMotion();

  useEffect(() => {
    const triggerEl = sectionRef.current;
    const skyEl = skyRef.current;
    const starsEl = starsRef.current;
    const orbEl = orbRef.current;
    if (!triggerEl || !skyEl || !orbEl || reduce) return;

    gsap.registerPlugin(ScrollTrigger);
    const scroller = findScrollParent(triggerEl);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          scroller: scroller === window ? undefined : scroller,
          start: "top 65%",
          end: "bottom 75%",
          scrub: 0.8,
          onUpdate: (self) => {
            const p = self.progress;
            setPhaseIdx(p < 0.34 ? 0 : p < 0.68 ? 1 : 2);
          },
        },
      });

      // Night -> Dawn -> Morning sky gradient interpolation
      tl.fromTo(
        skyEl,
        {
          background:
            "linear-gradient(180deg, #070B18 0%, #111827 65%, #1E293B 100%)",
          color: "#F8FAFC",
        },
        {
          background:
            "linear-gradient(180deg, #3B1D4A 0%, #9A3412 60%, #F59E0B 100%)",
          color: "#FFFBEB",
          duration: 0.5,
          ease: "none",
        },
      ).to(skyEl, {
        background:
          "linear-gradient(180deg, #BAE6FD 0%, #FEF3C7 55%, #FBF7EE 100%)",
        color: "#1C1F1D",
        duration: 0.5,
        ease: "none",
      });

      if (starsEl) {
        tl.fromTo(
          starsEl,
          { opacity: 0.9 },
          { opacity: 0, duration: 0.5, ease: "none" },
          0,
        );
      }

      // Moon transforms into rising golden sun along an arc
      tl.fromTo(
        orbEl,
        {
          y: 120,
          x: -40,
          scale: 0.85,
          backgroundColor: "#E2E8F0",
          boxShadow: "0 0 40px 8px rgba(226, 232, 240, 0.45)",
        },
        {
          y: 32,
          x: 20,
          scale: 1.05,
          backgroundColor: "#FB923C",
          boxShadow: "0 0 70px 24px rgba(251, 146, 60, 0.65)",
          duration: 0.5,
          ease: "none",
        },
        0,
      ).to(
        orbEl,
        {
          y: -16,
          x: 72,
          scale: 1.15,
          backgroundColor: "#FACC15",
          boxShadow: "0 0 90px 30px rgba(250, 204, 21, 0.55)",
          duration: 0.5,
          ease: "none",
        },
        0.5,
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reduce]);

  const phases = [
    { label: "Night", icon: Moon, title: nightTitle, caption: nightCaption },
    { label: "Dawn", icon: Sunrise, title: dawnTitle, caption: dawnCaption },
    { label: "Morning", icon: Sun, title: morningTitle, caption: morningCaption },
  ];
  const current = phases[phaseIdx];

  const manualColors = [
    "linear-gradient(180deg, #070B18 0%, #111827 65%, #1E293B 100%)",
    "linear-gradient(180deg, #3B1D4A 0%, #9A3412 60%, #F59E0B 100%)",
    "linear-gradient(180deg, #BAE6FD 0%, #FEF3C7 55%, #FBF7EE 100%)",
  ];

  return (
    <div ref={sectionRef} className="relative min-h-[145vh] w-full">
      <div
        ref={skyRef}
        style={{
          background: manualColors[phaseIdx],
          color: phaseIdx === 2 ? "#1C1F1D" : "#F8FAFC",
        }}
        className="sticky top-16 flex min-h-[76vh] w-full items-center overflow-hidden px-6 py-16 transition-colors duration-300 sm:px-8 lg:px-12"
      >
        {/* Starfield layer visible during Night phase */}
        <div
          ref={starsRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(1.5px 1.5px at 15% 22%, #fff 90%, transparent), radial-gradient(1.5px 1.5px at 38% 15%, #fff 90%, transparent), radial-gradient(2px 2px at 64% 28%, #fff 90%, transparent), radial-gradient(1.5px 1.5px at 82% 18%, #fff 90%, transparent), radial-gradient(1.5px 1.5px at 28% 48%, #fff 90%, transparent), radial-gradient(2px 2px at 74% 52%, #fff 90%, transparent)",
            opacity: phaseIdx === 0 ? 0.85 : 0,
          }}
        />

        {/* Celestial Moon -> Sun Orb */}
        <div
          ref={orbRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-20 right-[12%] h-24 w-24 rounded-full sm:h-32 sm:w-32"
          style={{
            backgroundColor:
              phaseIdx === 0 ? "#E2E8F0" : phaseIdx === 1 ? "#FB923C" : "#FACC15",
            boxShadow:
              phaseIdx === 0
                ? "0 0 40px 8px rgba(226, 232, 240, 0.45)"
                : phaseIdx === 1
                  ? "0 0 70px 24px rgba(251, 146, 60, 0.65)"
                  : "0 0 90px 30px rgba(250, 204, 21, 0.55)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-bold uppercase tracking-[0.22em] opacity-80">
              {eyebrow} · Scroll to reveal
            </p>

            {/* Interactive Phase Toggle Micro-Controls */}
            <div className="flex items-center gap-2 rounded-full border border-current/25 bg-black/15 p-1 backdrop-blur-md">
              {phases.map((p, idx) => {
                const Icon = p.icon;
                const active = phaseIdx === idx;
                return (
                  <motion.button
                    key={p.label}
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setPhaseIdx(idx)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? "bg-white text-slate-950 shadow-sm"
                        : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {p.label}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="max-w-3xl space-y-4">
            <h2
              style={{ fontFamily: "var(--site-display-font)" }}
              className="text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-6xl"
            >
              {current.title}
            </h2>
            <p className="text-base leading-relaxed opacity-85 sm:text-xl">
              {current.caption}
            </p>
          </div>

          <div className="grid gap-4 pt-4 sm:grid-cols-3">
            {phases.map((p, idx) => {
              const Icon = p.icon;
              const isCurr = idx === phaseIdx;
              return (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setPhaseIdx(idx)}
                  className={`rounded-2xl border p-6 text-left transition ${
                    isCurr
                      ? "border-current/45 bg-current/[0.12] shadow-lg"
                      : "border-current/15 bg-current/[0.04] opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold uppercase tracking-wider">
                      0{idx + 1} · {p.label}
                    </span>
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="mt-3 text-base font-bold">{p.title}</p>
                </button>
              );
            })}
          </div>

          {ctaText && (
            <div className="pt-2">
              <motion.a
                whileHover={reduce ? undefined : { scale: 1.03, y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.96 }}
                href={ctaHref}
                style={{ backgroundColor: "var(--site-accent, #C42B1B)" }}
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-lg"
              >
                <MessageCircle className="h-4 w-4" />
                {ctaText}
              </motion.a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export interface MicroActionItem {
  category: string;
  title: string;
  price: string;
  details: string;
}

export function MicroDeckView({
  eyebrow = "Interactive Menu",
  heading = "Tap any item for instant action",
  subheading = "Every click responds immediately with confirmation & WhatsApp pre-fill.",
  whatsapp,
  items = [],
}: {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  whatsapp?: string;
  items: MicroActionItem[];
}) {
  const categories = [
    "All",
    ...Array.from(
      new Set(items.map((i) => i.category?.trim()).filter(Boolean) as string[]),
    ),
  ];
  const [activeCat, setActiveCat] = useState("All");
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const visible =
    activeCat === "All"
      ? items
      : items.filter((i) => (i.category || "").trim() === activeCat);

  const cleanWa = (whatsapp || "").replace(/[^0-9]/g, "");

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-6 border-b border-current/15 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-65">
            {eyebrow}
          </p>
          <h2
            style={{ fontFamily: "var(--site-display-font)" }}
            className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl"
          >
            {heading}
          </h2>
          {subheading && (
            <p className="mt-2 max-w-xl text-sm opacity-80 sm:text-base">
              {subheading}
            </p>
          )}
        </div>

        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2 rounded-2xl border border-current/15 bg-current/[0.04] p-1.5">
            {categories.map((cat) => {
              const active = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className="relative rounded-xl px-4 py-2 text-xs font-bold transition"
                >
                  {active && (
                    <motion.span
                      layoutId="micro-cat-pill"
                      style={{ backgroundColor: "var(--site-accent, #C42B1B)" }}
                      className="absolute inset-0 rounded-xl"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className={`relative z-10 ${active ? "text-white" : "opacity-75"}`}>
                    {cat}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 8pt-aligned 24px gap grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, idx) => {
          const isPicked = selectedTitle === item.title;
          return (
            <motion.button
              key={`${item.title}-${idx}`}
              type="button"
              whileHover={reduce ? undefined : { y: -4 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              onClick={() => setSelectedTitle(isPicked ? null : item.title)}
              className={`group flex flex-col justify-between rounded-3xl border p-6 text-left transition ${
                isPicked
                  ? "border-current/45 bg-current/[0.08] shadow-lg"
                  : "border-current/15 bg-current/[0.02] hover:border-current/30"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-65">
                    {item.category}
                  </span>
                  <span
                    style={{ color: "var(--site-accent, #C42B1B)" }}
                    className="font-mono text-sm font-extrabold"
                  >
                    {item.price}
                  </span>
                </div>
                <h3
                  style={{ fontFamily: "var(--site-display-font)" }}
                  className="mt-3 text-xl font-bold"
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed opacity-80">
                  {item.details}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-current/10 pt-4 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5">
                  {isPicked ? (
                    <>
                      <Check
                        style={{ color: "var(--site-accent, #C42B1B)" }}
                        className="h-4 w-4"
                      />
                      Selected
                    </>
                  ) : (
                    "Tap to select"
                  )}
                </span>
                {isPicked && cleanWa && (
                  <a
                    href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                      `Hi! I would like to enquire about ${item.title} (${item.price}).`,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ backgroundColor: "var(--site-accent, #C42B1B)" }}
                    className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-bold text-white"
                  >
                    <MessageCircle className="h-3 w-3" />
                    Order on WhatsApp
                  </a>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export function CinemaDofHeroView({
  badge,
  sceneWord = "crafted.",
  title = "",
  subtitle = "",
  buttonText,
  buttonHref = "#contact",
  secondaryText,
  secondaryHref = "#gallery",
  imageUrl,
  videoUrl,
  stats = [],
}: {
  badge?: string;
  sceneWord?: string;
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
  const rootRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const sceneWordRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const host = canvasHostRef.current;
    if (!root || !host || reduce) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let raf = 0;

    try {
      const width = host.clientWidth || 1200;
      const height = host.clientHeight || 820;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(0, 0, 8.6);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      host.innerHTML = "";
      host.appendChild(renderer.domElement);

      const accentRaw = getComputedStyle(host)
        .getPropertyValue("--site-accent")
        .trim();
      const accentHex = new THREE.Color(accentRaw || "#D97706");

      scene.add(new THREE.AmbientLight(0x14171a, 0.7));

      const keyLight = new THREE.PointLight(0xffb86c, 4.2, 22);
      keyLight.position.set(-4, 2.5, 5);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(accentHex, 3.8, 22);
      rimLight.position.set(4.5, -2.0, 4);
      scene.add(rimLight);

      const group = new THREE.Group();
      scene.add(group);

      const slabGeo = new THREE.BoxGeometry(2.7, 3.6, 0.08);
      const specs = [
        { pos: [-2.75, 0.4, -1.5], rot: [0.1, 0.34, -0.08], col: 0x181c20, op: 0.56 },
        { pos: [2.85, -0.35, -0.8], rot: [-0.08, -0.36, 0.09], col: 0x261a14, op: 0.6 },
        { pos: [0.1, -0.1, 0.35], rot: [0.05, -0.15, 0.03], col: 0x22262b, op: 0.45 },
      ];
      const meshes: THREE.Mesh[] = specs.map((s) => {
        const mat = new THREE.MeshPhysicalMaterial({
          color: s.col,
          transparent: true,
          opacity: s.op,
          roughness: 0.24,
          metalness: 0.35,
          clearcoat: 0.85,
        });
        const m = new THREE.Mesh(slabGeo, mat);
        m.position.set(s.pos[0], s.pos[1], s.pos[2]);
        m.rotation.set(s.rot[0], s.rot[1], s.rot[2]);
        group.add(m);
        return m;
      });

      const ringGeo = new THREE.TorusGeometry(2.7, 0.02, 16, 96);
      const ringMat = new THREE.MeshStandardMaterial({
        color: accentHex,
        roughness: 0.3,
        metalness: 0.75,
        transparent: true,
        opacity: 0.32,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.set(1.2, 0.3, 0);
      group.add(ring);

      const clock = new THREE.Clock();
      const loop = () => {
        raf = requestAnimationFrame(loop);
        const t = clock.getElapsedTime();
        const px = pointer.current.x;
        const py = pointer.current.y;

        group.rotation.y += (px * 0.32 - group.rotation.y) * 0.055;
        group.rotation.x += (-py * 0.2 - group.rotation.x) * 0.055;
        keyLight.position.x = -3 + px * 2.4;
        keyLight.position.y = 2 - py * 1.8;

        meshes.forEach((m, idx) => {
          m.position.y += Math.sin(t * 0.9 + idx * 1.5) * 0.0014;
        });
        ring.rotation.z = t * 0.09;
        renderer?.render(scene, camera);
      };
      loop();

      gsap.registerPlugin(ScrollTrigger);
      const scroller = findScrollParent(root);
      const ctx = gsap.context(() => {
        gsap.to(camera.position, {
          z: 5.8,
          y: 0.4,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            scroller: scroller === window ? undefined : scroller,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
        if (sceneWordRef.current) {
          gsap.to(sceneWordRef.current, {
            scale: 1.15,
            y: -44,
            opacity: 0.14,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              scroller: scroller === window ? undefined : scroller,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        }
        if (fgRef.current) {
          gsap.to(fgRef.current, {
            y: -30,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              scroller: scroller === window ? undefined : scroller,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        }
      }, root);

      const ro = new ResizeObserver(() => {
        if (!host || !renderer) return;
        const w = host.clientWidth || 1200;
        const h = host.clientHeight || 820;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      ro.observe(host);

      return () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        ctx.revert();
        slabGeo.dispose();
        ringGeo.dispose();
        ringMat.dispose();
        meshes.forEach((m) => (m.material as THREE.Material).dispose());
        renderer?.dispose();
        host.innerHTML = "";
      };
    } catch {
      return undefined;
    }
  }, [reduce]);

  return (
    <section
      ref={rootRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
          y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
        };
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
      className="relative isolate flex min-h-[90svh] w-full flex-col justify-between overflow-hidden bg-[#060908] px-6 py-16 text-[#F5F2EB] sm:px-8 lg:px-12"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        <div
          className="absolute -top-24 left-[12%] h-[420px] w-[420px] rounded-full opacity-25 blur-[110px]"
          style={{
            background:
              "radial-gradient(closest-side, var(--site-accent, #D97706), transparent)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, transparent 25%, rgba(4,6,5,0.9) 88%)",
          }}
        />
      </div>

      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      />

      <div
        ref={sceneWordRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 select-none overflow-hidden text-center"
      >
        <p
          style={{ fontFamily: "var(--site-display-font)" }}
          className="whitespace-nowrap text-[19vw] font-extrabold leading-none tracking-tighter text-white/[0.08]"
        >
          {sceneWord}
        </p>
      </div>

      <div
        aria-hidden="true"
        style={{ backgroundColor: "var(--site-accent, #D97706)" }}
        className="pointer-events-none absolute -bottom-20 -left-20 z-20 h-56 w-56 rounded-full opacity-15 blur-[64px]"
      />

      <div
        ref={fgRef}
        className="relative z-10 mx-auto my-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12"
      >
        <div className="space-y-6 lg:col-span-7">
          {badge && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur-md">
              <Sparkles
                style={{ color: "var(--site-accent, #D97706)" }}
                className="h-3.5 w-3.5"
              />
              {badge}
            </span>
          )}

          <h1
            style={{ fontFamily: "var(--site-display-font)" }}
            className="text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {title}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {buttonText && (
              <motion.a
                whileHover={reduce ? undefined : { scale: 1.03, y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.96 }}
                href={buttonHref}
                style={{ backgroundColor: "var(--site-accent, #D97706)" }}
                className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-extrabold text-white shadow-xl transition hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" />
                {buttonText}
              </motion.a>
            )}
            {secondaryText && (
              <a
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] px-6 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/15"
              >
                {secondaryText}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {(videoUrl || imageUrl) && (
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-black/65 p-5 shadow-2xl backdrop-blur-xl">
              <div className="overflow-hidden rounded-2xl border border-white/15">
                {videoUrl ? (
                  <video
                    src={videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-60 w-full object-cover"
                  />
                ) : (
                  <img
                    src={imageUrl}
                    alt={title}
                    className="h-60 w-full object-cover"
                  />
                )}
              </div>

              {stats.length > 0 && (
                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  {stats.slice(0, 3).map((st, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/12 bg-white/[0.04] p-3"
                    >
                      <p
                        style={{
                          fontFamily: "var(--site-display-font)",
                          color: "var(--site-accent, #D97706)",
                        }}
                        className="text-xl font-extrabold"
                      >
                        {st.value}
                      </p>
                      <p className="text-[11px] font-semibold text-white/70">
                        {st.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export interface ExplodedLayerItem {
  tag: string;
  title: string;
  detail: string;
}

export function ExplodedStackView({
  eyebrow = "Exploded Architecture · Scroll Camera",
  heading = "Inside every deliverable",
  subheading = "Scroll to explode each craft layer in 3D perspective, or tap any plate to inspect.",
  layers = [],
  ctaText = "Book Discovery",
  ctaHref = "#contact",
}: {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  layers: ExplodedLayerItem[];
  ctaText?: string;
  ctaHref?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [exploded, setExploded] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const stack = stackRef.current;
    if (!wrap || !stack || reduce) return;

    gsap.registerPlugin(ScrollTrigger);
    const scroller = findScrollParent(wrap);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          scroller: scroller === window ? undefined : scroller,
          start: "top 75%",
          end: "bottom 75%",
          scrub: 0.9,
        },
      });

      tl.fromTo(
        stack,
        { rotateX: 8, rotateY: -6, scale: 0.94 },
        { rotateX: 20, rotateY: -15, scale: 1.02, ease: "none" },
        0,
      );

      layerRefs.current.forEach((el, idx) => {
        if (!el) return;
        const spreadY = (idx - (layers.length - 1) / 2) * 38;
        const spreadZ = (layers.length - 1 - idx) * 24;
        tl.fromTo(el, { y: 0, z: 0 }, { y: spreadY, z: spreadZ, ease: "none" }, 0);
      });
    }, wrap);

    return () => ctx.revert();
  }, [reduce, layers.length]);

  return (
    <div ref={wrapRef} className="grid items-center gap-12 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-5">
        <div
          style={{ color: "var(--site-accent, #D97706)" }}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]"
        >
          <Layers className="h-4 w-4" />
          <span>{eyebrow}</span>
        </div>

        <h2
          style={{ fontFamily: "var(--site-display-font)" }}
          className="text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl"
        >
          {heading}
        </h2>

        {subheading && (
          <p className="text-base leading-relaxed opacity-80">{subheading}</p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setExploded((v) => !v)}
            className="rounded-full border border-current/25 bg-current/[0.05] px-5 py-2.5 text-xs font-bold hover:bg-current/15"
          >
            {exploded ? "Collapse Layers" : "Explode Layers"}
          </motion.button>
          {ctaText && (
            <a
              href={ctaHref}
              style={{ backgroundColor: "var(--site-accent, #D97706)" }}
              className="rounded-full px-5 py-2.5 text-xs font-bold text-white transition hover:brightness-110"
            >
              {ctaText} →
            </a>
          )}
        </div>

        <div className="space-y-3 pt-3">
          {layers.map((layer, idx) => {
            const isSel = activeIdx === idx;
            return (
              <motion.button
                key={idx}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveIdx(idx)}
                className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition ${
                  isSel
                    ? "border-current/45 bg-current/[0.08]"
                    : "border-current/15 opacity-70 hover:opacity-100"
                }`}
              >
                <span
                  style={{ color: "var(--site-accent, #D97706)" }}
                  className="pt-0.5 font-mono text-xs font-extrabold"
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-sm font-bold">{layer.title}</p>
                  <p className="mt-1 text-xs leading-relaxed opacity-75">
                    {layer.detail}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div
        className="flex min-h-[420px] items-center justify-center py-8 lg:col-span-7"
        style={{ perspective: 1300 }}
      >
        <div
          ref={stackRef}
          className="relative flex w-full max-w-md flex-col gap-4"
          style={{ transformStyle: "preserve-3d" }}
        >
          {layers.map((layer, idx) => {
            const isSel = activeIdx === idx;
            return (
              <div
                key={idx}
                ref={(el) => {
                  layerRefs.current[idx] = el;
                }}
                onClick={() => setActiveIdx(idx)}
                style={{
                  transform: !exploded
                    ? `translateY(${(idx - (layers.length - 1) / 2) * -12}px)`
                    : undefined,
                }}
                className={`cursor-pointer rounded-2xl border p-5 shadow-2xl backdrop-blur-xl transition-all duration-300 ${
                  isSel
                    ? "border-current/55 bg-current/[0.12] ring-1 ring-current/30"
                    : "border-current/20 bg-current/[0.04] hover:border-current/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-extrabold uppercase tracking-wider opacity-85">
                    Layer {String(idx + 1).padStart(2, "0")} · {layer.tag}
                  </span>
                  <Layers className="h-4 w-4 opacity-60" />
                </div>
                <p
                  style={{ fontFamily: "var(--site-display-font)" }}
                  className="mt-2 text-base font-bold"
                >
                  {layer.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
