"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { api } from "@/lib/api";

export type ScrollAnimPreset =
  | "none"
  | "fade-up"
  | "reveal"
  | "zoom"
  | "blur-rise"
  | "slide-skew";
export type SectionPadding = "compact" | "normal" | "spacious";

export function ColorField({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (val: string) => void;
  label?: string;
}) {
  const hexValue = /^#[0-9a-fA-F]{6}$/.test(value || "") ? value : "#1A4433";
  return (
    <div className="space-y-1.5">
      {label && <div className="text-xs font-medium text-slate-600">{label}</div>}
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={hexValue}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-11 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
        />
        <input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#1A4433 or linear-gradient(...)"
          className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
        />
      </div>
    </div>
  );
}

export function ImageField({
  value,
  onChange,
  placeholder = "https://... or upload below",
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  const [uploading, setUploading] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await api.uploadImage(file);
      onChange(res.url);
    } catch {
      // ignore if previewing unauthenticated
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-1.5">
      <input
        type="text"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
      />
      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100">
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          onChange={handleFile}
          className="hidden"
        />
        {uploading ? "Uploading..." : "Upload photo"}
      </label>
    </div>
  );
}

export function isDarkBg(bg?: string): boolean {
  if (!bg) return false;
  const hex = bg.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
    return bg.includes("#0") || bg.includes("#1") || bg.includes("#2");
  }
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.52;
}

export function getSectionStyle(
  background?: string,
  backgroundImage?: string,
  textColor?: string,
): React.CSSProperties {
  const style: React.CSSProperties = {};
  if (background) {
    if (background.includes("gradient")) {
      style.backgroundImage = background;
    } else {
      style.backgroundColor = background;
    }
  }
  if (backgroundImage) {
    style.backgroundImage = `linear-gradient(rgba(12, 24, 18, 0.72), rgba(12, 24, 18, 0.72)), url(${backgroundImage})`;
    style.backgroundSize = "cover";
    style.backgroundPosition = "center";
  }
  if (textColor) {
    style.color = textColor;
  } else {
    style.color =
      isDarkBg(background) || Boolean(backgroundImage) ? "#FBF7EE" : "#1C1F1D";
  }
  return style;
}

export function getPaddingClass(padding?: SectionPadding): string {
  if (padding === "compact") return "py-12 md:py-16";
  if (padding === "spacious") return "py-24 md:py-32";
  return "py-16 md:py-24";
}

export function AnimatedSection({
  id,
  animation = "fade-up",
  padding = "normal",
  background,
  backgroundImage,
  textColor,
  className = "",
  children,
}: {
  id?: string;
  animation?: ScrollAnimPreset;
  padding?: SectionPadding;
  background?: string;
  backgroundImage?: string;
  textColor?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const useAnim = !reduce && animation !== "none";

  const initial = !useAnim
    ? false
    : animation === "zoom"
      ? { opacity: 0, scale: 0.96 }
      : animation === "reveal"
        ? { opacity: 0, y: 34 }
        : animation === "blur-rise"
          ? { opacity: 0, y: 26, filter: "blur(8px)" }
          : animation === "slide-skew"
            ? { opacity: 0, x: -24 }
            : { opacity: 0, y: 20 };

  const whileInView = !useAnim
    ? undefined
    : animation === "zoom"
      ? { opacity: 1, scale: 1 }
      : animation === "blur-rise"
        ? { opacity: 1, y: 0, filter: "blur(0px)" }
        : animation === "slide-skew"
          ? { opacity: 1, x: 0 }
          : { opacity: 1, y: 0 };

  return (
    <section
      id={id}
      style={getSectionStyle(background, backgroundImage, textColor)}
      className={`w-full overflow-x-clip px-5 sm:px-8 lg:px-12 ${getPaddingClass(padding)} ${className}`}
    >
      <motion.div
        initial={initial}
        whileInView={whileInView}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-full max-w-7xl"
      >
        {children}
      </motion.div>
    </section>
  );
}

export function HiddenPlaceholder({ name }: { name: string }) {
  return (
    <div className="w-full border-y border-dashed border-amber-500/60 bg-amber-50 px-4 py-3 text-center text-xs font-semibold text-amber-900">
      {name} section is hidden (will not show on published site)
    </div>
  );
}

export const commonSectionFields = {
  background: {
    type: "custom" as const,
    label: "Background colour / gradient",
    render: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
      <ColorField value={value} onChange={onChange} />
    ),
  },
  textColor: {
    type: "custom" as const,
    label: "Text colour (optional)",
    render: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
      <ColorField value={value} onChange={onChange} />
    ),
  },
  backgroundImage: {
    type: "custom" as const,
    label: "Background photo (optional)",
    render: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
      <ImageField value={value} onChange={onChange} />
    ),
  },
  animation: {
    type: "select" as const,
    label: "Scroll animation",
    options: [
      { label: "Fade Up", value: "fade-up" },
      { label: "Editorial Reveal", value: "reveal" },
      { label: "Blur Rise (React Bits)", value: "blur-rise" },
      { label: "Slide Track (Motion)", value: "slide-skew" },
      { label: "Soft Zoom", value: "zoom" },
      { label: "None", value: "none" },
    ],
  },
  padding: {
    type: "select" as const,
    label: "Section spacing",
    options: [
      { label: "Compact", value: "compact" },
      { label: "Normal", value: "normal" },
      { label: "Spacious", value: "spacious" },
    ],
  },
  hidden: {
    type: "radio" as const,
    label: "Visibility",
    options: [
      { label: "Visible", value: false },
      { label: "Hidden", value: true },
    ],
  },
};
