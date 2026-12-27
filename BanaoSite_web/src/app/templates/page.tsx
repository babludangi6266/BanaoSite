"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Laptop, Smartphone, X } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { SiteRendererClient } from "@/components/SiteRendererClient";
import { FilmGrain } from "@/components/effects/FilmGrain";
import { RisingLines } from "@/components/effects/RisingLines";
import { api } from "@/lib/api";
import type { TemplateRecord } from "@/lib/types";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "clinic", label: "Clinic" },
  { id: "medical-store", label: "Medical store" },
  { id: "cafe", label: "Cafe" },
  { id: "portfolio", label: "Portfolio" },
  { id: "salon", label: "Salon" },
];

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<TemplateRecord[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [previewTpl, setPreviewTpl] = useState<TemplateRecord | null>(null);
  const [previewSize, setPreviewSize] = useState<"desktop" | "mobile">("desktop");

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

  return (
    <div className="min-h-screen flex flex-col">
      <FilmGrain />
      <PublicHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)]">
              First 5 Templates
            </p>
            <RisingLines
              as="h1"
              lines={["Made for your kind of business"]}
              className="section-heading mt-1 text-[var(--primary)]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  filter === cat.id
                    ? "bg-[#1A4433] text-[#F0E4CC]"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="mt-10 bs-card p-10 text-center text-sm font-semibold">
            Loading templates...
          </div>
        ) : (
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((tpl) => (
              <motion.div
                key={tpl.id}
                whileHover={{ y: -4 }}
                className="bs-card flex flex-col overflow-hidden"
              >
                <img
                  src={tpl.thumbnail}
                  alt={tpl.name}
                  className="h-48 w-full object-cover"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="rounded-lg bg-[var(--bg)] px-2.5 py-1 text-xs font-bold capitalize text-[var(--primary)]">
                      {tpl.category.replace("-", " ")}
                    </span>
                    <h2 className="font-display mt-3 text-2xl font-bold text-[var(--primary)]">
                      {tpl.name}
                    </h2>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                      {tpl.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {tpl.specialSections.map((sec) => (
                        <span
                          key={sec}
                          className="rounded-md border border-[var(--border)] px-2 py-0.5 text-[11px] font-semibold"
                        >
                          {sec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-2.5">
                    <Link
                      href={`/builder/new?template=${tpl.slug}`}
                      className="flex-1 rounded-xl bg-[#C42B1B] px-4 py-2.5 text-center text-xs font-bold text-white hover:bg-[#a82214]"
                    >
                      Use this
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewTpl(tpl);
                        setPreviewSize("desktop");
                      }}
                      className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-xs font-bold text-[var(--primary)] hover:bg-[var(--bg)]"
                    >
                      Preview
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {previewTpl && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/75 p-3 sm:p-6">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between rounded-t-2xl bg-[#1A4433] px-4 py-3 text-[#F0E4CC]">
            <span className="font-display text-base font-bold">
              {previewTpl.name} Preview
            </span>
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
                className="rounded-lg bg-[#F23D2A] px-3 py-1.5 text-xs font-bold text-white"
              >
                Use this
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
          <div className="mx-auto flex w-full max-w-6xl flex-1 justify-center overflow-auto rounded-b-2xl bg-slate-200 p-4">
            <div
              className="overflow-auto rounded-xl bg-white shadow-xl transition-all"
              style={{ width: previewSize === "mobile" ? 360 : "100%" }}
            >
              <SiteRendererClient
                data={previewTpl.data}
                theme={previewTpl.theme}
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
