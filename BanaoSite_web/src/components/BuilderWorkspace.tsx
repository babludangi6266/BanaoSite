"use client";

import "@puckeditor/core/puck.css";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Puck } from "@puckeditor/core";
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  ExternalLink,
  Globe,
  Laptop,
  MoveDown,
  MoveUp,
  Palette,
  Save,
  Smartphone,
  Tablet,
} from "lucide-react";
import { api } from "@/lib/api";
import { createPuckConfig } from "@/puck/config";
import { SiteRendererClient } from "@/components/SiteRendererClient";
import type { PuckData, SiteRecord, SiteTheme } from "@/lib/types";

type ViewportMode = "desktop" | "tablet" | "mobile";

const FONT_OPTIONS: Array<{ value: SiteTheme["fontPair"]; label: string }> = [
  { value: "bricolage-inter", label: "Bricolage + Inter (Expressive)" },
  { value: "serif-sans", label: "Fraunces + Inter (Artisan Serif)" },
  { value: "luxury-editorial", label: "Cormorant + Jakarta (Editorial)" },
  { value: "swiss-grotesk", label: "Space Grotesk (Modernist)" },
  { value: "poppins-inter", label: "Plus Jakarta Sans (Clean)" },
  { value: "cyber-mono", label: "JetBrains Mono (Developer)" },
  { value: "devanagari-clean", label: "Hindi / Regional Friendly" },
];

export function BuilderWorkspace({ siteId }: { siteId: string }) {
  const [site, setSite] = useState<SiteRecord | null>(null);
  const [draft, setDraft] = useState<PuckData | null>(null);
  const [theme, setTheme] = useState<SiteTheme | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savingState, setSavingState] = useState<"idle" | "saving" | "saved">("idle");
  const [publishing, setPublishing] = useState(false);
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [showThemePanel, setShowThemePanel] = useState(false);
  const [mobilePreview, setMobilePreview] = useState(false);
  const [isMobileScreen, setIsMobileScreen] = useState(false);
  const autosaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const check = () => setIsMobileScreen(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await api.getSite(siteId);
        if (!active) return;
        setSite(res.site);
        setDraft(res.site.draft);
        setTheme(res.site.theme);
      } catch (err) {
        if (active) setError((err as Error).message);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [siteId]);

  const config = useMemo(
    () =>
      createPuckConfig({
        subdomain: site?.subdomain,
        showBadge: false,
      }),
    [site?.subdomain],
  );

  const persistDraft = useCallback(
    async (nextDraft: PuckData, nextTheme?: SiteTheme) => {
      if (!site) return;
      setSavingState("saving");
      try {
        const res = await api.updateSite(site.id, {
          draft: nextDraft,
          theme: nextTheme || theme || site.theme,
        });
        setSite(res.site);
        setSavingState("saved");
      } catch {
        setSavingState("idle");
      }
    },
    [site, theme],
  );

  const handleDraftChange = useCallback(
    (nextData: PuckData) => {
      setDraft(nextData);
      if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
      autosaveTimer.current = setTimeout(() => {
        void persistDraft(nextData);
      }, 1200);
    },
    [persistDraft],
  );

  async function handlePublish() {
    if (!site || !draft) return;
    setPublishing(true);
    try {
      await persistDraft(draft, theme || site.theme);
      const res = await api.publishSite(site.id);
      setSite(res.site);
    } finally {
      setPublishing(false);
    }
  }

  function moveMobileBlock(index: number, dir: -1 | 1) {
    if (!draft) return;
    const target = index + dir;
    if (target < 0 || target >= draft.content.length) return;
    const next = [...draft.content];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    const updated = { ...draft, content: next };
    handleDraftChange(updated);
  }

  function toggleMobileBlockHidden(index: number) {
    if (!draft) return;
    const next = draft.content.map((b, i) =>
      i === index ? { ...b, props: { ...b.props, hidden: !b.props.hidden } } : b,
    );
    handleDraftChange({ ...draft, content: next });
  }

  function updateMobileBlockText(index: number, field: string, value: string) {
    if (!draft) return;
    const next = draft.content.map((b, i) =>
      i === index ? { ...b, props: { ...b.props, [field]: value } } : b,
    );
    handleDraftChange({ ...draft, content: next });
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F0E4CC] p-6 text-sm font-bold text-[#1A4433]">
        Loading editor...
      </div>
    );
  }

  if (error || !site || !draft || !theme) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F0E4CC] p-6 text-center">
        <p className="text-lg font-bold text-[#1A4433]">
          {error || "Could not load site"}
        </p>
        <Link
          href="/dashboard"
          className="rounded-xl bg-[#1A4433] px-5 py-2.5 text-sm font-bold text-white"
        >
          Go to Dashboard
        </Link>
      </div>
    );
  }

  const publishedUrl = `/site/${site.subdomain}`;

  return (
    <div className="flex min-h-screen flex-col bg-[#F0E4CC]">
      {/* Top Builder Toolbar */}
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[#1A4433] px-3 py-2.5 text-[#F0E4CC] sm:px-5">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Dashboard
          </Link>
          <div>
            <p className="text-sm font-bold leading-tight">
              {site.businessInfo.businessName}
            </p>
            <p className="text-[11px] text-[#F0E4CC]/75">
              /site/{site.subdomain}{" "}
              {savingState === "saving"
                ? "· Saving..."
                : savingState === "saved"
                  ? "· Autosaved"
                  : ""}
            </p>
          </div>
        </div>

        {/* Viewport Switcher (Desktop) */}
        <div className="hidden items-center gap-1 rounded-xl bg-white/10 p-1 md:flex">
          <button
            type="button"
            onClick={() => setViewport("mobile")}
            title="Mobile 360px"
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
              viewport === "mobile" ? "bg-[#F0E4CC] text-[#1A4433]" : ""
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setViewport("tablet")}
            title="Tablet 768px"
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
              viewport === "tablet" ? "bg-[#F0E4CC] text-[#1A4433]" : ""
            }`}
          >
            <Tablet className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setViewport("desktop")}
            title="Desktop"
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
              viewport === "desktop" ? "bg-[#F0E4CC] text-[#1A4433]" : ""
            }`}
          >
            <Laptop className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isMobileScreen && (
            <button
              type="button"
              onClick={() => setMobilePreview((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold"
            >
              <Eye className="h-3.5 w-3.5" />
              {mobilePreview ? "Edit Form" : "Preview"}
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowThemePanel((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold hover:bg-white/25"
          >
            <Palette className="h-3.5 w-3.5" />
            Theme
          </button>
          <button
            type="button"
            onClick={() => persistDraft(draft, theme)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold hover:bg-white/25"
          >
            <Save className="h-3.5 w-3.5" />
            Save
          </button>
          <button
            type="button"
            onClick={handlePublish}
            disabled={publishing}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F23D2A] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#d93322]"
          >
            <Globe className="h-3.5 w-3.5" />
            {publishing ? "Publishing..." : "Publish"}
          </button>
          {site.published && (
            <Link
              href={publishedUrl}
              target="_blank"
              className="inline-flex items-center gap-1 rounded-xl border border-white/25 px-3 py-1.5 text-xs font-bold hover:bg-white/10"
            >
              Live
              <ExternalLink className="h-3 w-3" />
            </Link>
          )}
        </div>
      </header>

      {/* Site-wide Theme Panel */}
      {showThemePanel && (
        <div className="border-b border-[var(--border)] bg-[#FBF7EE] px-4 py-4 shadow-sm sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-wrap items-end gap-4">
            <div>
              <label className="mb-1 block text-xs font-bold">Primary Colour</label>
              <input
                type="color"
                value={theme.primaryColor}
                onChange={(e) => {
                  const next = { ...theme, primaryColor: e.target.value };
                  setTheme(next);
                  void persistDraft(draft, next);
                }}
                className="h-9 w-14 cursor-pointer rounded border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">Button Accent</label>
              <input
                type="color"
                value={theme.accentColor}
                onChange={(e) => {
                  const next = { ...theme, accentColor: e.target.value };
                  setTheme(next);
                  void persistDraft(draft, next);
                }}
                className="h-9 w-14 cursor-pointer rounded border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">Page Background</label>
              <input
                type="color"
                value={theme.bgColor}
                onChange={(e) => {
                  const next = { ...theme, bgColor: e.target.value };
                  setTheme(next);
                  void persistDraft(draft, next);
                }}
                className="h-9 w-14 cursor-pointer rounded border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold">Font Pair</label>
              <select
                value={theme.fontPair}
                onChange={(e) => {
                  const next = {
                    ...theme,
                    fontPair: e.target.value as SiteTheme["fontPair"],
                  };
                  setTheme(next);
                  void persistDraft(draft, next);
                }}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
              >
                {FONT_OPTIONS.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => setShowThemePanel(false)}
              className="ml-auto inline-flex items-center gap-1 rounded-xl bg-[#1A4433] px-4 py-2 text-xs font-bold text-white"
            >
              <Check className="h-3.5 w-3.5" />
              Done
            </button>
          </div>
        </div>
      )}

      {/* Responsive Editing Rule: Simple form editor on phones, Full Puck drag-and-drop on desktop */}
      {isMobileScreen ? (
        mobilePreview ? (
          <div className="flex-1 bg-white">
            <SiteRendererClient
              subdomain={site.subdomain}
              data={draft}
              theme={theme}
              enableReport={false}
            />
          </div>
        ) : (
          <main className="mx-auto w-full max-w-xl space-y-4 p-4">
            <div className="rounded-2xl border border-[var(--border)] bg-[#FBF7EE] p-4">
              <p className="text-sm font-bold text-[#1A4433]">
                Phone Quick Editor
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Edit section headings, hide or reorder sections, and tap Preview anytime.
              </p>
            </div>

            {draft.content.map((block, idx) => {
              const titleProp =
                typeof block.props.title === "string"
                  ? "title"
                  : typeof block.props.heading === "string"
                    ? "heading"
                    : typeof block.props.brandName === "string"
                      ? "brandName"
                      : typeof block.props.businessName === "string"
                        ? "businessName"
                        : null;
              const subProp =
                typeof block.props.subtitle === "string"
                  ? "subtitle"
                  : typeof block.props.body === "string"
                    ? "body"
                    : typeof block.props.subheading === "string"
                      ? "subheading"
                      : null;

              return (
                <div
                  key={`${block.type}-${idx}`}
                  className="rounded-2xl border border-[var(--border)] bg-[#FBF7EE] p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#1A4433]">
                      {block.type}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveMobileBlock(idx, -1)}
                        className="rounded-lg border border-slate-300 bg-white p-1.5"
                        aria-label="Move up"
                      >
                        <MoveUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveMobileBlock(idx, 1)}
                        className="rounded-lg border border-slate-300 bg-white p-1.5"
                        aria-label="Move down"
                      >
                        <MoveDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleMobileBlockHidden(idx)}
                        className="rounded-lg border border-slate-300 bg-white p-1.5"
                        aria-label="Toggle visibility"
                      >
                        {block.props.hidden ? (
                          <EyeOff className="h-3.5 w-3.5 text-amber-700" />
                        ) : (
                          <Eye className="h-3.5 w-3.5 text-emerald-800" />
                        )}
                      </button>
                    </div>
                  </div>

                  {titleProp && (
                    <div className="mt-3">
                      <label className="mb-1 block text-xs font-semibold text-slate-600">
                        Heading
                      </label>
                      <input
                        type="text"
                        value={String(block.props[titleProp] || "")}
                        onChange={(e) =>
                          updateMobileBlockText(idx, titleProp, e.target.value)
                        }
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                  )}

                  {subProp && (
                    <div className="mt-2.5">
                      <label className="mb-1 block text-xs font-semibold text-slate-600">
                        Text
                      </label>
                      <textarea
                        rows={2}
                        value={String(block.props[subProp] || "")}
                        onChange={(e) =>
                          updateMobileBlockText(idx, subProp, e.target.value)
                        }
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </main>
        )
      ) : (
        <div
          className="flex-1"
          style={
            viewport === "mobile"
              ? { maxWidth: 420, margin: "0 auto", width: "100%" }
              : viewport === "tablet"
                ? { maxWidth: 820, margin: "0 auto", width: "100%" }
                : undefined
          }
        >
          <Puck
            config={config}
            data={draft}
            onChange={(nextData) => handleDraftChange(nextData as PuckData)}
            onPublish={async (nextData) => {
              setDraft(nextData as PuckData);
              await persistDraft(nextData as PuckData, theme);
              const res = await api.publishSite(site.id);
              setSite(res.site);
            }}
          />
        </div>
      )}
    </div>
  );
}
