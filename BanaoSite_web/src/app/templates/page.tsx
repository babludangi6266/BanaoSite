"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Laptop, Palette, Search, Smartphone, X } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { SiteRendererClient } from "@/components/SiteRendererClient";
import { FilmGrain } from "@/components/effects/FilmGrain";
import { RisingLines } from "@/components/effects/RisingLines";
import { api } from "@/lib/api";
import type { PuckData, SiteTheme, TemplateRecord } from "@/lib/types";

const CATEGORIES = [
  { id: "all", label: "All Templates" },
  { id: "portfolio", label: "Portfolios" },
  { id: "salon", label: "Studios & Salons" },
  { id: "cafe", label: "Cafes & Dining" },
  { id: "clinic", label: "Clinics & Practices" },
  { id: "medical-store", label: "Retail & Stores" },
];

const HERO_STYLE_LABELS: Record<string, string> = {
  fullbleed: "Cinema Hero",
  split: "Editorial Split",
  center: "Centered Showcase",
  "minimal-type": "Swiss Typography",
  "bento-grid": "Bento Grid",
  "aurora-kinetic": "Aurora Kinetic",
  "terminal-grid": "Unsloth Terminal",
  "three-cards": "Three.js 3D Cards",
  "cinema-dof": "Low-Key 3D Cinema",
  "text-mask": "Video Text Mask",
};

const FONT_OPTIONS: Array<{ value: SiteTheme["fontPair"]; label: string }> = [
  { value: "bricolage-inter", label: "Bold Expressive (Bricolage)" },
  { value: "serif-sans", label: "Artisan Editorial (Fraunces)" },
  { value: "luxury-editorial", label: "High-Fashion Serif (Cormorant)" },
  { value: "swiss-grotesk", label: "Modernist Grotesk (Space)" },
  { value: "poppins-inter", label: "Humanist Clean (Plus Jakarta)" },
  { value: "cyber-mono", label: "Developer Mono (JetBrains)" },
  { value: "devanagari-clean", label: "Hindi / Regional (Noto Sans)" },
];

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<TemplateRecord[]>([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [previewTpl, setPreviewTpl] = useState<TemplateRecord | null>(null);
  const [previewSize, setPreviewSize] = useState<"desktop" | "mobile">("desktop");
  const [showCustomizer, setShowCustomizer] = useState(true);
  const [customTheme, setCustomTheme] = useState<SiteTheme | null>(null);
  const [customTitle, setCustomTitle] = useState("");

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      try {
        const res = await api.listTemplates(filter);
        if (active) setTemplates(res.templates);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [filter]);

  const filteredTemplates = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return templates;
    return templates.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q),
    );
  }, [templates, search]);

  function openPreview(tpl: TemplateRecord) {
    setPreviewTpl(tpl);
    setPreviewSize("desktop");
    setCustomTheme({ ...tpl.theme });
    setCustomTitle(tpl.defaultBusinessInfo.businessName);
  }

  const livePreviewData: PuckData | null = useMemo(() => {
    if (!previewTpl) return null;
    const cloned: PuckData = JSON.parse(JSON.stringify(previewTpl.data));
    const primaryChanged =
      customTheme && customTheme.primaryColor !== previewTpl.theme.primaryColor;

    if (customTitle.trim() || primaryChanged) {
      cloned.content = cloned.content.map((block) => {
        if (block.type === "Hero") {
          return {
            ...block,
            props: {
              ...block.props,
              title: customTitle.trim() || block.props.title,
              ...(primaryChanged
                ? { background: customTheme.primaryColor }
                : {}),
            },
          };
        }
        if (block.type === "Navbar" && customTitle.trim()) {
          return {
            ...block,
            props: { ...block.props, brandName: customTitle.trim() },
          };
        }
        if (block.type === "Footer") {
          return {
            ...block,
            props: {
              ...block.props,
              businessName: customTitle.trim() || block.props.businessName,
              ...(primaryChanged
                ? { background: customTheme.primaryColor }
                : {}),
            },
          };
        }
        return block;
      });
    }
    return cloned;
  }, [previewTpl, customTitle, customTheme]);

  return (
    <div className="min-h-screen flex flex-col">
      <FilmGrain />
      <PublicHeader />

      <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-14 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--border)] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent-strong)]">
              Customizable Templates
            </p>
            <RisingLines
              as="h1"
              lines={["Full-width websites,", "tailored to your brand"]}
              className="section-heading mt-2 text-[var(--primary)]"
            />
            <p className="mt-3 text-base text-[var(--muted)]">
              Every template spans full width with scroll animations, scroll-scrubbed reels, and 100% customizable colours, fonts, photos, and sections.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search layouts..."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2.5 pr-4 pl-10 text-sm outline-none focus:border-[var(--primary)]"
            />
          </div>
        </div>

        {/* Underline Category Tabs (No Chips) */}
        <div className="mt-6 flex flex-wrap gap-6 border-b border-[var(--border)] text-sm font-bold">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`border-b-2 pb-3 transition ${
                filter === cat.id
                  ? "border-[#C42B1B] text-[var(--primary)]"
                  : "border-transparent text-[var(--muted)] hover:text-[var(--primary)]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="mt-12 py-16 text-center text-sm font-semibold text-[var(--muted)]">
            Loading templates...
          </div>
        ) : filteredTemplates.length === 0 ? (
          <div className="mt-12 py-16 text-center text-sm font-semibold text-[var(--muted)]">
            No templates matched &ldquo;{search}&rdquo;.
          </div>
        ) : (
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            {filteredTemplates.map((tpl, idx) => {
              const heroBlock = tpl.data.content.find((b) => b.type === "Hero");
              const heroLayout = String(heroBlock?.props?.layout || "split");
              const styleLabel = HERO_STYLE_LABELS[heroLayout] || "Editorial";
              return (
                <motion.article
                  key={tpl.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition hover:shadow-xl"
                >
                  <div>
                    <div className="relative h-64 overflow-hidden sm:h-72">
                      <img
                        src={tpl.thumbnail}
                        alt={tpl.name}
                        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                      <div className="absolute top-4 right-4 rounded-full bg-black/55 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                        {styleLabel}
                      </div>
                      <div className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-4 text-white">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/80">
                            {tpl.category.replace("-", " ")} · {tpl.data.content.length} sections
                          </p>
                          <h2 className="font-display mt-1 text-2xl font-extrabold sm:text-3xl">
                            {tpl.name}
                          </h2>
                        </div>
                        <div className="flex items-center gap-1.5" aria-label="Theme palette">
                          <span
                            className="h-4 w-4 rounded-full border border-white/60"
                            style={{ backgroundColor: tpl.theme.primaryColor }}
                          />
                          <span
                            className="h-4 w-4 rounded-full border border-white/60"
                            style={{ backgroundColor: tpl.theme.accentColor }}
                          />
                          <span
                            className="h-4 w-4 rounded-full border border-white/60"
                            style={{ backgroundColor: tpl.theme.bgColor }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="p-7">
                      <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                        {tpl.description}
                      </p>
                      <p className="mt-4 text-xs font-semibold text-[var(--primary)]">
                        Includes: {tpl.specialSections.join(" · ")}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] px-7 py-5">
                    <button
                      type="button"
                      onClick={() => openPreview(tpl)}
                      className="text-sm font-bold text-[var(--primary)] underline underline-offset-4 hover:text-[var(--accent-strong)]"
                    >
                      Live preview &amp; customize
                    </button>
                    <Link
                      href={`/builder/new?template=${tpl.slug}`}
                      className="rounded-xl bg-[#C42B1B] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#a82214]"
                    >
                      Use this template →
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </main>

      {/* Full-Width Interactive Preview & Live Customizer Modal */}
      {previewTpl && customTheme && livePreviewData && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/80">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1A4433] px-4 py-3 text-[#F0E4CC] sm:px-6">
            <div className="flex items-center gap-4">
              <span className="font-display text-base font-bold">
                {previewTpl.name}
              </span>
              <button
                type="button"
                onClick={() => setShowCustomizer((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  showCustomizer ? "bg-[#F0E4CC] text-[#1A4433]" : "bg-white/10"
                }`}
              >
                <Palette className="h-3.5 w-3.5" />
                {showCustomizer ? "Hide Customizer" : "Customize Live"}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPreviewSize("mobile")}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold ${
                  previewSize === "mobile" ? "bg-[#F0E4CC] text-[#1A4433]" : "bg-white/10"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                Mobile
              </button>
              <button
                type="button"
                onClick={() => setPreviewSize("desktop")}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold ${
                  previewSize === "desktop" ? "bg-[#F0E4CC] text-[#1A4433]" : "bg-white/10"
                }`}
              >
                <Laptop className="h-3.5 w-3.5" />
                Desktop
              </button>
              <Link
                href={`/builder/new?template=${previewTpl.slug}`}
                className="rounded-lg bg-[#F23D2A] px-4 py-1.5 text-xs font-bold text-white"
              >
                Use this template →
              </Link>
              <button
                type="button"
                onClick={() => setPreviewTpl(null)}
                aria-label="Close preview"
                className="rounded-lg bg-white/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {showCustomizer && (
            <div className="flex flex-wrap items-end gap-4 border-b border-black/15 bg-[#FBF7EE] px-4 py-3 text-[#1C1F1D] sm:px-6">
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider">
                  Your Business Name
                </label>
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  className="w-52 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider">
                  Primary
                </label>
                <input
                  type="color"
                  value={customTheme.primaryColor}
                  onChange={(e) =>
                    setCustomTheme({ ...customTheme, primaryColor: e.target.value })
                  }
                  className="h-8 w-12 cursor-pointer rounded border border-slate-300 bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider">
                  Accent
                </label>
                <input
                  type="color"
                  value={customTheme.accentColor}
                  onChange={(e) =>
                    setCustomTheme({ ...customTheme, accentColor: e.target.value })
                  }
                  className="h-8 w-12 cursor-pointer rounded border border-slate-300 bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider">
                  Background
                </label>
                <input
                  type="color"
                  value={customTheme.bgColor}
                  onChange={(e) =>
                    setCustomTheme({ ...customTheme, bgColor: e.target.value })
                  }
                  className="h-8 w-12 cursor-pointer rounded border border-slate-300 bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider">
                  Font Pair
                </label>
                <select
                  value={customTheme.fontPair}
                  onChange={(e) =>
                    setCustomTheme({
                      ...customTheme,
                      fontPair: e.target.value as SiteTheme["fontPair"],
                    })
                  }
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
                >
                  {FONT_OPTIONS.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div className="flex flex-1 justify-center overflow-auto bg-neutral-900">
            <div
              className="h-fit min-h-full w-full overflow-x-hidden bg-white shadow-2xl transition-all duration-300"
              style={{ maxWidth: previewSize === "mobile" ? 375 : "100%" }}
            >
              <SiteRendererClient
                data={livePreviewData}
                theme={customTheme}
                enableReport={false}
              />
            </div>
          </div>
        </div>
      )}

      <PublicFooter />
    </div>
  );
}
