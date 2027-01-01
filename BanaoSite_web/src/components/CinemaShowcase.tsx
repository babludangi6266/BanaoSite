"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Layers,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const EXPLODED_LAYERS = [
  {
    id: "domain",
    step: "01",
    label: "Custom Domain & SSL",
    title: "Your Brand Address at Edge Speed",
    detail: "Automatic DNS checks, clean subdomains, and instant edge caching.",
    accent: "#10B981",
  },
  {
    id: "motion",
    step: "02",
    label: "Three.js + GSAP Motion",
    title: "Depth of Field & Scroll Choreography",
    detail: "Cursor-reactive 3D geometry paired with GPU-composited scroll timelines.",
    accent: "#F59E0B",
  },
  {
    id: "design",
    step: "03",
    label: "60-30-10 & 8pt Grid",
    title: "Locked Design System Tokens",
    detail: "Harmonized typography scale, balanced spacing, and 19 switchable presets.",
    accent: "#EC4899",
  },
  {
    id: "leads",
    step: "04",
    label: "WhatsApp, Maps & UPI QR",
    title: "Built to Convert Local Visitors",
    detail: "Direct customer enquiries, instant call CTAs, and scannable UPI payments.",
    accent: "#F23D2A",
  },
];

export function FullBleedCinemaHero() {
  const rootRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const sceneWordRef = useRef<HTMLDivElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const host = canvasHostRef.current;
    if (!root || !host || reduce) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let raf = 0;

    try {
      const width = host.clientWidth || window.innerWidth;
      const height = host.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(0, 0, 8.5);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      host.innerHTML = "";
      host.appendChild(renderer.domElement);

      // Low-key lighting rig: tiny ambient + warm rim + cool emerald fill
      const ambient = new THREE.AmbientLight(0x16221e, 0.65);
      scene.add(ambient);

      const warmKey = new THREE.PointLight(0xffb86c, 4.5, 22);
      warmKey.position.set(-4, 2.5, 5);
      scene.add(warmKey);

      const emberRim = new THREE.PointLight(0xf23d2a, 3.2, 20);
      emberRim.position.set(4.5, -2.2, 4);
      scene.add(emberRim);

      const coolBack = new THREE.PointLight(0x10b981, 2.4, 20);
      coolBack.position.set(0, 3, -3);
      scene.add(coolBack);

      const group = new THREE.Group();
      scene.add(group);

      // Floating glass & architectural monoliths in Z-depth layers
      const glassGeo = new THREE.BoxGeometry(2.8, 3.7, 0.08);
      const pillGeo = new THREE.BoxGeometry(2.1, 0.72, 0.08);
      const meshes: THREE.Mesh[] = [];

      const cards = [
        { geo: glassGeo, pos: [-2.85, 0.45, -1.6], rot: [0.12, 0.34, -0.08], col: 0x162520, op: 0.55 },
        { geo: glassGeo, pos: [2.95, -0.35, -0.9], rot: [-0.08, -0.38, 0.09], col: 0x261714, op: 0.58 },
        { geo: glassGeo, pos: [0.15, -0.15, 0.35], rot: [0.05, -0.14, 0.03], col: 0x1d2b25, op: 0.42 },
        { geo: pillGeo, pos: [-1.75, -1.65, 1.3], rot: [0.18, 0.25, 0.05], col: 0xf23d2a, op: 0.35 },
      ];

      for (const c of cards) {
        const mat = new THREE.MeshPhysicalMaterial({
          color: c.col,
          transparent: true,
          opacity: c.op,
          roughness: 0.22,
          metalness: 0.35,
          clearcoat: 0.9,
        });
        const mesh = new THREE.Mesh(c.geo, mat);
        mesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
        mesh.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
        group.add(mesh);
        meshes.push(mesh);
      }

      const ringGeo = new THREE.TorusGeometry(2.75, 0.018, 16, 96);
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0xf0e4cc,
        roughness: 0.35,
        metalness: 0.8,
        transparent: true,
        opacity: 0.24,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.set(1.22, 0.28, 0);
      group.add(ring);

      const clock = new THREE.Clock();
      const tick = () => {
        raf = requestAnimationFrame(tick);
        const t = clock.getElapsedTime();
        const px = pointer.current.x;
        const py = pointer.current.y;

        group.rotation.y += (px * 0.28 - group.rotation.y) * 0.05;
        group.rotation.x += (-py * 0.18 - group.rotation.x) * 0.05;
        warmKey.position.x = -3 + px * 2.5;
        warmKey.position.y = 2 - py * 1.8;

        meshes.forEach((m, idx) => {
          m.position.y += Math.sin(t * 0.85 + idx * 1.4) * 0.0014;
        });
        ring.rotation.z = t * 0.08;

        renderer?.render(scene, camera);
      };
      tick();

      // Scroll camera push-in via GSAP ScrollTrigger
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.to(camera.position, {
          z: 5.8,
          y: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
        if (sceneWordRef.current) {
          gsap.to(sceneWordRef.current, {
            scale: 1.14,
            y: -48,
            opacity: 0.12,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        }
        if (foregroundRef.current) {
          gsap.to(foregroundRef.current, {
            y: -36,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        }
      }, root);

      const ro = new ResizeObserver(() => {
        if (!host || !renderer) return;
        const w = host.clientWidth || window.innerWidth;
        const h = host.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      ro.observe(host);

      return () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        ctx.revert();
        glassGeo.dispose();
        pillGeo.dispose();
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

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    pointer.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    };
  }

  return (
    <section
      ref={rootRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
      className="relative isolate flex min-h-[94svh] w-full flex-col justify-between overflow-hidden bg-[#060908] px-6 py-12 text-[#F0E4CC] sm:px-8 lg:px-12 lg:py-16"
    >
      {/* Low-key Depth of Field Far Background Bokeh */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        <div
          className="absolute -top-24 left-[12%] h-[420px] w-[420px] rounded-full opacity-25 blur-[110px]"
          style={{
            background: "radial-gradient(closest-side, #F59E0B, transparent)",
          }}
        />
        <div
          className="absolute right-[8%] bottom-[-80px] h-[460px] w-[460px] rounded-full opacity-25 blur-[120px]"
          style={{
            background: "radial-gradient(closest-side, #10B981, transparent)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, transparent 25%, rgba(4,6,5,0.88) 88%)",
          }}
        />
      </div>

      {/* Real Three.js 3D Monoliths & Scroll Camera Layer */}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      />

      {/* Mid-Plane: Monumental "Type in the Scene" layered behind focal card */}
      <div
        ref={sceneWordRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 select-none overflow-hidden text-center"
      >
        <p
          className="font-display whitespace-nowrap text-[20vw] font-extrabold leading-none tracking-tighter text-[#F0E4CC]/[0.075] sm:text-[18vw]"
          style={{ textShadow: "0 0 80px rgba(245, 158, 11, 0.08)" }}
        >
          crafted.
        </p>
      </div>

      {/* Near-Foreground Shallow Depth-of-Field Bokeh Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 z-20 h-56 w-56 rounded-full bg-[#F23D2A]/15 blur-[64px]"
      />

      {/* Top Metadata Strip (8pt aligned) */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-b border-[#F0E4CC]/12 pb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#F0E4CC]/70">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#10B981]" />
          BanaoSite Studio Engine
        </span>
        <span>Three.js 3D · GSAP Scroll Camera · Live in Minutes</span>
      </div>

      {/* Focal Sharp Centerpiece */}
      <div
        ref={foregroundRef}
        className="relative z-10 mx-auto my-auto grid w-full max-w-7xl items-center gap-12 py-12 lg:grid-cols-12"
      >
        <div className="space-y-6 lg:col-span-7">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#F0E4CC]/20 bg-[#F0E4CC]/[0.05] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
            <span>Every Business · 19 Studio Presets</span>
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-extrabold leading-[1.01] tracking-tight text-[#FBF7EE] sm:text-6xl lg:text-7xl"
          >
            Websites built with{" "}
            <span className="text-[#F23D2A]">cinema depth</span>, published in 5
            minutes.
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="max-w-xl text-base leading-relaxed text-[#F0E4CC]/80 sm:text-lg"
          >
            Pick from 19 distinct designs—Portfolios, Studios, Clinics, Cafes, and Stores—customize every layer visually, connect your own domain, and collect WhatsApp leads.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/builder/new"
                className="inline-flex items-center gap-2 rounded-full bg-[#F23D2A] px-8 py-4 text-sm font-extrabold text-white shadow-xl shadow-[#F23D2A]/25 transition hover:bg-[#d93322]"
              >
                Start free
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/templates"
                className="inline-flex items-center gap-2 rounded-full border border-[#F0E4CC]/25 bg-[#F0E4CC]/[0.05] px-7 py-4 text-sm font-bold text-[#F0E4CC] backdrop-blur-md transition hover:bg-[#F0E4CC]/15"
              >
                Explore 19 templates
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Sharp Low-Key Focus Card with Shallow DOF Backdrop Separation */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-3xl border border-[#F0E4CC]/20 bg-[#101715]/85 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#F0E4CC]/12 pb-4 text-xs">
              <span className="font-mono font-bold text-[#10B981]">
                LIVE SITE STACK
              </span>
              <span className="text-[#F0E4CC]/60">Move cursor to orbit 3D</span>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-[#F0E4CC]/15">
              <img
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80"
                alt="Interactive 3D Website Preview"
                className="h-52 w-full object-cover"
              />
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              {[
                { val: "19", lbl: "Themes" },
                { val: "8pt", lbl: "Grid System" },
                { val: "SSL", lbl: "Custom Domain" },
              ].map((stat) => (
                <div
                  key={stat.lbl}
                  className="rounded-2xl border border-[#F0E4CC]/12 bg-[#F0E4CC]/[0.04] p-3"
                >
                  <p className="font-display text-xl font-extrabold text-[#F59E0B]">
                    {stat.val}
                  </p>
                  <p className="text-[11px] font-semibold text-[#F0E4CC]/70">
                    {stat.lbl}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Hint */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-[#F0E4CC]/12 pt-4 text-xs text-[#F0E4CC]/60">
        <span>Move cursor to tilt 3D studio layers</span>
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#F0E4CC]">
          Scroll to explode architecture
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </span>
      </div>
    </section>
  );
}

export function ScrollCameraExplodedView() {
  const wrapRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [explodedManual, setExplodedManual] = useState(true);
  const [activeLayer, setActiveLayer] = useState(1);
  const reduce = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const stack = stackRef.current;
    if (!wrap || !stack || reduce) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: "top 75%",
          end: "bottom 75%",
          scrub: 0.9,
        },
      });

      // Scroll Camera rotation & zoom
      tl.fromTo(
        stack,
        { rotateX: 8, rotateY: -6, scale: 0.94 },
        { rotateX: 22, rotateY: -16, scale: 1.02, ease: "none" },
        0,
      );

      // Explode layers outward along Z/Y axis
      layerRefs.current.forEach((el, idx) => {
        if (!el) return;
        const spreadY = (idx - 1.5) * 44;
        const spreadZ = (3 - idx) * 28;
        tl.fromTo(
          el,
          { y: 0, z: 0 },
          { y: spreadY, z: spreadZ, ease: "none" },
          0,
        );
      });
    }, wrap);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={wrapRef}
      className="relative overflow-hidden border-t border-[#F0E4CC]/10 bg-[#0B110F] px-6 py-24 text-[#F0E4CC] sm:px-8 lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12">
        {/* Left: Exploded Architecture Narrative & Interactive Controls */}
        <div className="space-y-6 lg:col-span-5">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#10B981]">
            <Layers className="h-4 w-4" />
            <span>Exploded Architecture · Scroll Camera</span>
          </div>

          <h2 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#FBF7EE] sm:text-5xl">
            Four layers working together in every site.
          </h2>

          <p className="text-base leading-relaxed text-[#F0E4CC]/75">
            Scroll to watch BanaoSite separate into its core layers—from edge domain routing to Three.js/GSAP motion and direct WhatsApp lead capture.
          </p>

          <div className="flex items-center gap-3 pt-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setExplodedManual((v) => !v)}
              className="rounded-full border border-[#F0E4CC]/25 bg-[#F0E4CC]/[0.06] px-5 py-2.5 text-xs font-bold text-[#F0E4CC] hover:bg-[#F0E4CC]/15"
            >
              {explodedManual ? "Collapse View" : "Explode Layers"}
            </motion.button>
            <Link
              href="/builder/new"
              className="rounded-full bg-[#F23D2A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#d93322]"
            >
              Build yours →
            </Link>
          </div>

          <div className="space-y-3 pt-4">
            {EXPLODED_LAYERS.map((layer, idx) => {
              const isSelected = activeLayer === idx;
              return (
                <motion.button
                  key={layer.id}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveLayer(idx)}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? "border-[#F0E4CC]/40 bg-[#F0E4CC]/[0.09]"
                      : "border-[#F0E4CC]/12 bg-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <span
                    style={{ color: layer.accent }}
                    className="font-mono text-xs font-extrabold pt-0.5"
                  >
                    {layer.step}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#FBF7EE]">
                      {layer.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#F0E4CC]/75">
                      {layer.detail}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right: 3D Isometric Exploded View Stack */}
        <div
          className="flex min-h-[460px] items-center justify-center py-12 lg:col-span-7"
          style={{ perspective: 1300 }}
        >
          <div
            ref={stackRef}
            className="relative flex w-full max-w-md flex-col gap-4"
            style={{ transformStyle: "preserve-3d" }}
          >
            {EXPLODED_LAYERS.map((layer, idx) => {
              const isSelected = activeLayer === idx;
              return (
                <div
                  key={layer.id}
                  ref={(el) => {
                    layerRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveLayer(idx)}
                  style={{
                    transform: !explodedManual
                      ? `translateY(${(idx - 1.5) * -14}px)`
                      : undefined,
                  }}
                  className={`cursor-pointer rounded-2xl border p-5 shadow-2xl backdrop-blur-xl transition-all duration-300 ${
                    isSelected
                      ? "border-[#F0E4CC]/55 bg-[#172520]/95 ring-1 ring-[#F0E4CC]/30"
                      : "border-[#F0E4CC]/18 bg-[#101815]/85 hover:border-[#F0E4CC]/35"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        style={{ backgroundColor: layer.accent }}
                        className="h-2.5 w-2.5 rounded-full"
                      />
                      <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#F0E4CC]/85">
                        Layer {layer.step} · {layer.label}
                      </span>
                    </div>
                    {idx === 0 ? (
                      <Globe className="h-4 w-4 text-[#10B981]" />
                    ) : idx === 3 ? (
                      <MessageCircle className="h-4 w-4 text-[#F23D2A]" />
                    ) : (
                      <Layers className="h-4 w-4 text-[#F0E4CC]/60" />
                    )}
                  </div>
                  <p className="mt-2 text-sm font-bold text-[#FBF7EE]">
                    {layer.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
