"use client";

import * as React from "react";
import { ArrowRight, Globe as GlobeIcon } from "lucide-react";
import "./cloud-ledge-hero.css";

export interface CloudLedgeHeroProps {
  /** Small line above the word. */
  eyebrow?: string;
  /** The huge italic word. One word reads best. */
  word?: string;
  /** Supporting line next to the button. */
  blurb?: string;
  ctaLabel?: string;
  ctaHref?: string;
  /** Wordmark in the footer row, beside the globe. */
  name?: string;
  /** Single monogram letter inside the top-right badge. */
  logoLetter?: string;
  /** Faint centre note in the footer row (hidden on small cards). */
  note?: string;
  /** Footer row, right side. */
  services?: string[];
  /** Must be a definite length: percentages collapse on a page with no height chain. */
  height?: string;
  /** Where sky.webp and cliff.webp live. */
  imageBase?: string;
  /** Google Fonts stylesheet, or null to bring your own Fraunces and Manrope. */
  fontHref?: string | null;
  className?: string;
}

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT,WONK@1,9..144,300..500,0..100,0..1&family=Manrope:wght@400;500;600&display=swap";

const IMG_BASE = "https://kedhar-components.pages.dev/cloud-ledge-hero/";

/** Fixed palette: the piece never inherits colour from the host page. */
const PAL = {
  card: "#0e1526",
  ink: "#efe7d8",
  soft: "rgba(239,231,216,0.74)",
  bright: "rgba(239,231,216,0.88)",
};
const INK_RGB = [239, 231, 216];
const WARM_RGB = [255, 196, 128];

export const ART_W = 1536;
export const ART_H = 1024;
export const BLEED = 28;
export const LAND = [
  611, 602, 584, 575, 566, 558, 521, 505, 490, 477, 476, 475, 355, 333, 340, 533,
  549, 557, 578, 589, 589, 585, 573, 572, 582, 605, 607, 625, 633, 639, 643, 638,
  644, 653, 673, 743, 823, 839, 869, 958, 978, 1008, 1024, 1024, 1024, 1024, 1024,
  1024,
];
export const LAPTOP = { x: 634, y: 686 };
export const WIRES = [
  [417, 357, -40, 402, 34],
  [471, 344, -40, 380, 30],
];

export function mode(w: number) {
  return w < 600 ? "phone" : w < 760 ? "compact" : "wide";
}

export const POLE_COLS = [12, 13, 14];
export const TEXT_GAP = 14;

export interface TextRect {
  l: number;
  r: number;
  t: number;
  b: number;
}

export function artBox(
  w: number,
  h: number,
  text: TextRect[] = [],
  footLine = h,
) {
  const cover = Math.max((w + 2 * BLEED) / ART_W, (h + 2 * BLEED) / ART_H);
  const col = ART_W / LAND.length;
  let drop = 0;
  let s = cover;
  let x = 0;
  let y = 0;
  const place = () => {
    s = Math.max(cover, (h + 2 * BLEED + drop) / ART_H);
    y = h + BLEED + drop - ART_H * s;
    x = mode(w) === "phone" ? w * 0.6 - LAPTOP.x * s : (w - ART_W * s) / 2;
    x = Math.min(-BLEED, Math.max(w + BLEED - ART_W * s, x));
  };
  place();
  for (let pass = 0; pass < 60; pass++) {
    let need = 0;
    text.forEach((t, k) => {
      const i0 = Math.max(0, Math.floor((t.l - x) / s / col));
      const i1 = Math.min(LAND.length - 1, Math.floor((t.r - x) / s / col));
      for (let i = i0; i <= i1; i++) {
        const floor =
          k === 0 && POLE_COLS.indexOf(i) >= 0
            ? t.t + (t.b - t.t) * 0.5
            : t.b + TEXT_GAP;
        need = Math.max(need, floor - (y + LAND[i] * s));
      }
    });
    if (need < 0.5) break;
    drop += need;
    place();
  }
  const maxDrop = drop - Math.max(0, y + LAPTOP.y * s - footLine);
  if (maxDrop < drop) {
    drop = Math.max(0, maxDrop);
    place();
  }
  return { s, x, y, w: ART_W * s, h: ART_H * s, drop };
}

export function landTop(b: { s: number; x: number; y: number }, cx: number) {
  const col = Math.floor((cx - b.x) / b.s / (ART_W / LAND.length));
  const i = Math.max(0, Math.min(LAND.length - 1, col));
  return b.y + LAND[i] * b.s;
}

export function wordSize(w: number, h: number) {
  const m = mode(w);
  if (m === "phone") return Math.min(0.195 * w, 0.3 * h);
  if (m === "compact") return Math.min(0.146 * w, 0.3 * h);
  return Math.min(0.176 * w, 0.34 * h, (0.34 * h * 2.1 * h) / w);
}

export function lift(d: number) {
  return Math.exp(-d * d * 1.6);
}

export function easeFor(dt: number, k: number) {
  return 1 - Math.pow(1 - k, Math.min(dt, 64) / 16.67);
}

const BEAT = {
  sky: 0,
  land: 0.35,
  eyebrow: 0.7,
  word: 1.0,
  glow: 1.35,
  blurb: 1.7,
  cta: 2.05,
  chrome: 2.4,
};
const LETTER_STEP = 0.06;

function delay(s: number, rise?: string): React.CSSProperties {
  const st: Record<string, string> = { "--d": s.toFixed(2) + "s" };
  if (rise) st["--rise"] = rise;
  return st as React.CSSProperties;
}

function mix(t: number) {
  const c = INK_RGB.map((v, i) => Math.round(v + (WARM_RGB[i] - v) * t));
  return "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")";
}

function LogoMark({ letter = "B" }: { letter?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle
        cx="24"
        cy="24"
        r="22.5"
        stroke="currentColor"
        strokeOpacity=".7"
        strokeWidth="1.2"
      />
      <path
        d="M9 34.5h30"
        stroke="currentColor"
        strokeOpacity=".4"
        strokeWidth="1"
      />
      <path
        d="M19.6 34.5a4.4 4.4 0 0 1 8.8 0"
        stroke="#ffc98a"
        strokeWidth="1.3"
      />
      <text
        x="24.6"
        y="28.2"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "Fraunces, Georgia, serif",
          fontStyle: "italic",
          fontSize: "21px",
          fontWeight: 400,
        }}
      >
        {letter}
      </text>
    </svg>
  );
}

export default function CloudLedgeHero({
  eyebrow = "Your business website, built with",
  word = "banaosite",
  blurb = "Fill one simple form and publish a complete, mobile-ready website in minutes—built for every kind of business.",
  ctaLabel = "Start free",
  ctaHref = "/builder/new",
  name = "BanaoSite",
  logoLetter = "B",
  note = "One form · Drag & drop · Publish live",
  services = ["one-form", "templates", "publish"],
  height = "min(92svh, 860px)",
  imageBase = IMG_BASE,
  fontHref = FONT_HREF,
  className = "",
}: CloudLedgeHeroProps) {
  const cardRef = React.useRef<HTMLDivElement | null>(null);
  const skyRef = React.useRef<HTMLDivElement | null>(null);
  const wordRef = React.useRef<HTMLDivElement | null>(null);
  const landRef = React.useRef<HTMLDivElement | null>(null);
  const lettersRef = React.useRef<(HTMLSpanElement | null)[]>([]);
  const pointer = React.useRef({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    inside: false,
    last: -1e9,
    cx: -1e9,
  });

  const ghostRef = React.useRef<HTMLDivElement | null>(null);
  const sideRef = React.useRef<HTMLDivElement | null>(null);
  const footRef = React.useRef<HTMLDivElement | null>(null);

  const [size, setSize] = React.useState({
    w: 0,
    h: 0,
    text: [] as TextRect[],
    foot: 0,
  });
  const [fontsReady, setFontsReady] = React.useState(false);
  const [loaded, setLoaded] = React.useState(0);
  const [imgTimeout, setImgTimeout] = React.useState(false);

  const letters = React.useMemo(() => Array.from(word), [word]);
  const box =
    size.w > 0 && size.text.length
      ? artBox(size.w, size.h, size.text, size.foot)
      : null;
  const ready = fontsReady && (loaded >= 2 || imgTimeout) && box !== null;

  React.useEffect(() => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        setFontsReady(true);
      }
    };
    const timer = window.setTimeout(finish, 2600);
    const waitFaces = () => {
      if (!document.fonts || !document.fonts.load) return finish();
      Promise.all([
        document.fonts.load("italic 340 80px Fraunces", word),
        document.fonts.load("500 16px Manrope", eyebrow),
      ]).then(finish, finish);
    };
    if (fontHref) {
      let link = document.querySelector(
        'link[data-cle-font="' + fontHref + '"]',
      ) as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = fontHref;
        link.setAttribute("data-cle-font", fontHref);
        link.addEventListener("load", waitFaces, { once: true });
        document.head.appendChild(link);
      } else if (link.sheet) waitFaces();
      else link.addEventListener("load", waitFaces, { once: true });
    } else waitFaces();
    return () => {
      done = true;
      window.clearTimeout(timer);
    };
  }, [fontHref, word, eyebrow]);

  React.useEffect(() => {
    const t = window.setTimeout(() => setImgTimeout(true), 4500);
    return () => window.clearTimeout(t);
  }, []);

  React.useEffect(() => {
    const el = cardRef.current;
    if (!el || !fontsReady) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      el.style.setProperty(
        "--cle-ws",
        wordSize(r.width, r.height).toFixed(2) + "px",
      );
      const rel = (n: Element | null | undefined): TextRect => {
        const b = n ? n.getBoundingClientRect() : r;
        return {
          l: b.left - r.left,
          r: b.right - r.left,
          t: b.top - r.top,
          b: b.bottom - r.top,
        };
      };
      const g = ghostRef.current;
      const text = [
        rel(g && g.querySelector(".cle-word")),
        rel(g && g.querySelector(".cle-eyebrow")),
        rel(sideRef.current),
      ];
      const fb = footRef.current ? footRef.current.getBoundingClientRect() : null;
      const foot = fb ? (fb.top + fb.bottom) / 2 - r.top : r.height;
      setSize((s) => {
        const same =
          Math.abs(s.w - r.width) < 0.5 &&
          Math.abs(s.h - r.height) < 0.5 &&
          Math.abs(s.foot - foot) < 0.5 &&
          s.text.length === text.length &&
          s.text.every(
            (t, i) =>
              Math.abs(t.b - text[i].b) < 0.5 &&
              Math.abs(t.l - text[i].l) < 0.5 &&
              Math.abs(t.r - text[i].r) < 0.5,
          );
        return same ? s : { w: r.width, h: r.height, text, foot };
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (sideRef.current) ro.observe(sideRef.current);
    return () => ro.disconnect();
  }, [fontsReady]);

  React.useEffect(() => {
    const card = cardRef.current;
    if (!card || !ready) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const p = pointer.current;
    let visible = true;
    const io = new IntersectionObserver((e) => (visible = e[0].isIntersecting));
    io.observe(card);
    const k = lettersRef.current.map(() => 0);
    let centres: number[] = [];
    let wordBox = { l: 0, r: 0, cy: 0, h: 1 };
    let measuredAt = -1;
    const measureLetters = () => {
      const cr = card.getBoundingClientRect();
      const ls = lettersRef.current;
      centres = ls.map((el) => {
        if (!el) return -1e9;
        const r = el.getBoundingClientRect();
        return r.left + r.width / 2 - cr.left;
      });
      const first = ls[0];
      const last = ls[ls.length - 1];
      if (first && last) {
        const a = first.getBoundingClientRect();
        const b = last.getBoundingClientRect();
        wordBox = {
          l: a.left - cr.left,
          r: b.right - cr.left,
          cy: (a.top + a.bottom) / 2 - cr.top,
          h: a.height,
        };
      }
    };
    const start = performance.now();
    let prev = start;
    let raf = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = now - prev;
      prev = now;
      if (!visible || document.hidden) return;
      if (now - start > 2800 && measuredAt < 0) {
        measureLetters();
        measuredAt = now;
      }
      const e = easeFor(dt, 0.07);
      p.x += (p.tx - p.x) * e;
      p.y += (p.ty - p.y) * e;
      const w = card.clientWidth || 1;
      const h = card.clientHeight || 1;
      const nx = (p.x / w) * 2 - 1;
      const ny = (p.y / h) * 2 - 1;
      const ax = p.inside ? nx : 0;
      const ay = p.inside ? ny : 0;
      if (skyRef.current)
        skyRef.current.style.transform =
          "translate3d(" +
          (-ax * 6).toFixed(2) +
          "px," +
          (-ay * 4).toFixed(2) +
          "px,0)";
      if (wordRef.current)
        wordRef.current.style.transform =
          "translate3d(" +
          (-ax * 11).toFixed(2) +
          "px," +
          (-ay * 6).toFixed(2) +
          "px,0)";
      if (landRef.current)
        landRef.current.style.transform =
          "translate3d(" +
          (-ax * 20).toFixed(2) +
          "px," +
          (-ay * 11).toFixed(2) +
          "px,0)";
      if (measuredAt < 0) return;
      let lx = -1e9;
      let strength = 0;
      if (p.inside && now - p.last < 3000) {
        lx = p.x;
        const dy = Math.abs(p.y - wordBox.cy) / (wordBox.h * 1.6);
        strength = Math.max(0, 1 - dy * dy);
      } else {
        const period = 9000;
        const t = ((now - start - 2800) % period) / 3600;
        if (t >= 0 && t <= 1) {
          const s = t * t * (3 - 2 * t);
          const span = wordBox.r - wordBox.l;
          lx = wordBox.l - span * 0.15 + s * span * 1.3;
          strength = 0.85 * Math.sin(Math.PI * t);
        }
      }
      const ls = lettersRef.current;
      const ke = easeFor(dt, 0.09);
      for (let i = 0; i < ls.length; i++) {
        const el = ls[i];
        if (!el) continue;
        const d = (centres[i] - lx) / (wordBox.h * 0.9);
        const target = lx < -1e8 ? 0 : lift(d) * strength;
        k[i] += (target - k[i]) * ke;
        const v = k[i] < 0.002 ? 0 : k[i];
        const dir = d > 0 ? 1 : -1;
        el.style.transform = v
          ? "translateY(" +
            (-v * 0.075).toFixed(4) +
            "em) rotate(" +
            (dir * v * 3.2).toFixed(3) +
            "deg)"
          : "";
        el.style.color = v ? mix(v * 0.9) : "";
        el.style.fontVariationSettings = v
          ? "'opsz' 144,'SOFT' " + (v * 100).toFixed(1) + ",'WONK' 1"
          : "";
      }
    };
    raf = requestAnimationFrame(tick);
    const onResize = () => {
      if (measuredAt > 0) measureLetters();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [ready, size.w, size.h]);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    const p = pointer.current;
    if (!p.inside) {
      p.x = r.width / 2;
      p.y = r.height / 2;
    }
    p.tx = e.clientX - r.left;
    p.ty = e.clientY - r.top;
    p.inside = true;
    p.last = performance.now();
  };
  const onLeave = () => {
    const p = pointer.current;
    p.inside = false;
    p.tx = p.x;
    p.ty = p.y;
  };

  const onImg = () => setLoaded((n) => n + 1);

  const boxStyle: React.CSSProperties | undefined = box
    ? { left: box.x, top: box.y, width: box.w, height: box.h }
    : { visibility: "hidden" };
  const imgW = box ? Math.round(box.w) : ART_W;
  const imgH = box ? Math.round(box.h) : ART_H;
  const glowD = box ? 520 * box.s : 0;

  const head = (real: boolean) => (
    <div
      ref={real ? undefined : ghostRef}
      className={"cle-head" + (real ? "" : " cle-ghost")}
      aria-hidden={real ? undefined : true}
    >
      <p className="cle-eyebrow cle-in" style={delay(BEAT.eyebrow)}>
        {eyebrow}
      </p>
      {real ? (
        <h1 className="cle-word" aria-label={eyebrow + " " + word}>
          {letters.map((ch, i) => (
            <span
              key={i}
              className="cle-ch cle-in"
              aria-hidden="true"
              style={delay(BEAT.word + i * LETTER_STEP, "0.32em")}
            >
              <span
                className="cle-ci"
                ref={(el) => {
                  lettersRef.current[i] = el;
                }}
              >
                {ch === " " ? "\u00a0" : ch}
              </span>
            </span>
          ))}
        </h1>
      ) : (
        <p className="cle-word">{word}</p>
      )}
    </div>
  );

  return (
    <section
      className={"cle-root " + className}
      data-ready={ready ? "true" : "false"}
      style={{ height, width: "100%", background: PAL.card, color: PAL.ink }}
    >
      <div
        ref={cardRef}
        className="cle-card"
        style={{ background: PAL.card }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div ref={skyRef} className="cle-l" style={boxStyle} aria-hidden="true">
          <div className="cle-drift">
            <img
              className="cle-in cle-fade"
              style={{
                ...delay(BEAT.sky),
                width: imgW,
                height: imgH,
                maxWidth: "none",
              }}
              src={imageBase + "sky.webp"}
              width={imgW}
              height={imgH}
              alt=""
              draggable={false}
              decoding="async"
              onLoad={onImg}
              onError={onImg}
            />
          </div>
        </div>
        <div
          className="cle-mist cle-in cle-fade"
          aria-hidden="true"
          style={delay(BEAT.sky + 0.5)}
        >
          <i />
          <i />
        </div>

        <div ref={wordRef} className="cle-grid cle-wordlayer">
          {head(true)}
        </div>

        <div ref={landRef} className="cle-l" style={boxStyle} aria-hidden="true">
          <div
            className="cle-in"
            style={{
              ...delay(BEAT.land, "44px"),
              position: "absolute",
              inset: 0,
            }}
          >
            <img
              style={{ width: imgW, height: imgH, maxWidth: "none" }}
              src={imageBase + "cliff.webp"}
              width={imgW}
              height={imgH}
              alt=""
              draggable={false}
              decoding="async"
              onLoad={onImg}
              onError={onImg}
            />
            <svg
              className="cle-wires"
              viewBox={"0 0 " + ART_W + " " + ART_H}
              preserveAspectRatio="none"
            >
              <g className="cle-sway">
                {WIRES.map(([x1, y1, x2, y2, sag], i) => (
                  <path
                    key={i}
                    pathLength={1}
                    d={
                      "M" +
                      x1 +
                      " " +
                      y1 +
                      " Q" +
                      (x1 + x2) / 2 +
                      " " +
                      ((y1 + y2) / 2 + sag * 2) +
                      " " +
                      x2 +
                      " " +
                      y2
                    }
                  />
                ))}
              </g>
            </svg>
            {box ? (
              <div
                className="cle-glow cle-in cle-fade"
                style={{
                  ...delay(BEAT.glow),
                  left: LAPTOP.x * box.s - glowD / 2,
                  top: LAPTOP.y * box.s - glowD / 2,
                  width: glowD,
                  height: glowD,
                }}
              >
                <i />
                <b />
              </div>
            ) : null}
          </div>
        </div>

        <div className="cle-grain" aria-hidden="true" />
        <div className="cle-vig" aria-hidden="true" />

        <div className="cle-grid cle-ui">
          {head(false)}
          <span
            className="cle-logo cle-in"
            role="img"
            aria-label={name}
            style={delay(BEAT.chrome)}
          >
            <LogoMark letter={logoLetter} />
          </span>
          <div ref={sideRef} className="cle-side">
            <p className="cle-blurb cle-in" style={delay(BEAT.blurb)}>
              {blurb}
            </p>
            <a className="cle-cta cle-in" href={ctaHref} style={delay(BEAT.cta)}>
              {ctaLabel}
              <ArrowRight />
            </a>
          </div>
          <div ref={footRef} className="cle-foot">
            <span
              className="cle-brand cle-in"
              style={delay(BEAT.chrome + 0.1)}
            >
              <GlobeIcon className="cle-globe" aria-hidden="true" />
              {name}
            </span>
            <span className="cle-note cle-in" style={delay(BEAT.chrome + 0.2)}>
              {note}
            </span>
            <span className="cle-svc cle-in" style={delay(BEAT.chrome + 0.3)}>
              {services.map((s, i) => (
                <React.Fragment key={s}>
                  {i ? <i aria-hidden="true" /> : null}
                  {s}
                </React.Fragment>
              ))}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
