"use client";

import type { Config } from "@puckeditor/core";
import {
  Clock,
  ExternalLink,
  Flag,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from "lucide-react";
import { EnquiryFormClient } from "@/components/EnquiryFormClient";
import { UpiQrCard } from "@/components/UpiQrCard";
import { api } from "@/lib/api";
import { useState } from "react";

export interface PuckSiteContext {
  subdomain?: string;
  showBadge?: boolean;
  onReportClick?: () => void;
}

function ColorField({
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

function ImageField({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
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
      // ignore upload error if unauthenticated in preview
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
        placeholder="https://... or upload below"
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

function getSectionStyle(background?: string, backgroundImage?: string): React.CSSProperties {
  const style: React.CSSProperties = {};
  if (background) {
    if (background.includes("gradient")) {
      style.backgroundImage = background;
    } else {
      style.backgroundColor = background;
    }
  }
  if (backgroundImage) {
    style.backgroundImage = background
      ? `linear-gradient(rgba(16,36,27,0.68), rgba(16,36,27,0.68)), url(${backgroundImage})`
      : `url(${backgroundImage})`;
    style.backgroundSize = "cover";
    style.backgroundPosition = "center";
  }
  return style;
}

function isDarkBg(bg?: string): boolean {
  if (!bg) return false;
  const hex = bg.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return false;
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
}

const commonSectionFields = {
  background: {
    type: "custom" as const,
    label: "Background colour / gradient",
    render: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
      <ColorField value={value} onChange={onChange} />
    ),
  },
  backgroundImage: {
    type: "custom" as const,
    label: "Background image (optional)",
    render: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
      <ImageField value={value} onChange={onChange} />
    ),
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

function HiddenPlaceholder({ name }: { name: string }) {
  return (
    <div className="border-y border-dashed border-amber-500/60 bg-amber-50 px-4 py-3 text-center text-xs font-semibold text-amber-900">
      {name} section is hidden (will not show on published site)
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function createPuckConfig(siteContext: PuckSiteContext = {}): Config<any> {
  return {
    components: {
      Navbar: {
        label: "Navbar",
        fields: {
          brandName: { type: "text", label: "Business name" },
          ctaText: { type: "text", label: "Button text" },
          ctaHref: { type: "text", label: "Button link" },
          links: {
            type: "array",
            label: "Navigation links",
            arrayFields: {
              label: { type: "text" },
              href: { type: "text" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          brandName: "Your Business",
          ctaText: "Contact Us",
          ctaHref: "#contact",
          links: [
            { label: "Services", href: "#services" },
            { label: "Timings", href: "#timings" },
            { label: "Contact", href: "#contact" },
          ],
          background: "#FFFFFF",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          brandName = "Your Business",
          ctaText = "Contact Us",
          ctaHref = "#contact",
          links = [],
          background,
          hidden,
          puck,
        }: {
          brandName?: string;
          ctaText?: string;
          ctaHref?: string;
          links?: Array<{ label: string; href: string }>;
          background?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Navbar" /> : <></>;
          }
          const dark = isDarkBg(background);
          return (
            <header
              style={getSectionStyle(background)}
              className={`border-b border-black/10 ${dark ? "text-white" : "text-[#1C1F1D]"}`}
            >
              <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
                <span
                  style={{ fontFamily: "var(--site-display-font)" }}
                  className="text-lg font-extrabold tracking-tight"
                >
                  {brandName}
                </span>
                <nav className="hidden items-center gap-6 text-sm font-semibold sm:flex">
                  {links.map((l, idx) => (
                    <a key={idx} href={l.href || "#"} className="hover:opacity-75">
                      {l.label}
                    </a>
                  ))}
                </nav>
                {ctaText && (
                  <a
                    href={ctaHref || "#contact"}
                    style={{ backgroundColor: "var(--site-accent, #C42B1B)" }}
                    className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    {ctaText}
                  </a>
                )}
              </div>
            </header>
          );
        },
      },

      Hero: {
        label: "Hero Banner",
        fields: {
          badge: { type: "text", label: "Top badge" },
          title: { type: "text", label: "Headline" },
          subtitle: { type: "textarea", label: "Subtitle" },
          buttonText: { type: "text", label: "Primary button text" },
          buttonHref: { type: "text", label: "Primary button link" },
          secondaryText: { type: "text", label: "Secondary button text" },
          secondaryHref: { type: "text", label: "Secondary button link" },
          imageUrl: {
            type: "custom",
            label: "Hero photo",
            render: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
              <ImageField value={value} onChange={onChange} />
            ),
          },
          align: {
            type: "radio",
            label: "Alignment",
            options: [
              { label: "Left", value: "left" },
              { label: "Center", value: "center" },
            ],
          },
          ...commonSectionFields,
        },
        defaultProps: {
          badge: "Open Today",
          title: "Your Business Name",
          subtitle: "Trusted local service right in your neighbourhood.",
          buttonText: "Chat on WhatsApp",
          buttonHref: "#contact",
          secondaryText: "Call Now",
          secondaryHref: "#contact",
          imageUrl: "",
          align: "left",
          background: "#1A4433",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          badge,
          title = "Your Business",
          subtitle = "",
          buttonText = "",
          buttonHref = "#contact",
          secondaryText,
          secondaryHref,
          imageUrl,
          align,
          background,
          backgroundImage,
          hidden,
          puck,
        }: {
          badge?: string;
          title?: string;
          subtitle?: string;
          buttonText?: string;
          buttonHref?: string;
          secondaryText?: string;
          secondaryHref?: string;
          imageUrl?: string;
          align?: "left" | "center";
          background?: string;
          backgroundImage?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Hero" /> : <></>;
          }
          const dark = isDarkBg(background) || Boolean(backgroundImage);
          const centered = align === "center" || !imageUrl;
          return (
            <section
              style={getSectionStyle(background, backgroundImage)}
              className={`px-4 py-14 sm:px-6 md:py-20 ${dark ? "text-white" : "text-[#1C1F1D]"}`}
            >
              <div
                className={`mx-auto grid max-w-6xl items-center gap-10 ${
                  imageUrl && align !== "center" ? "md:grid-cols-12" : ""
                }`}
              >
                <div
                  className={`${
                    imageUrl && align !== "center"
                      ? "md:col-span-7"
                      : centered
                        ? "mx-auto max-w-3xl text-center"
                        : "max-w-3xl"
                  }`}
                >
                  {badge && (
                    <span className="inline-block rounded-full border border-current/25 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide">
                      {badge}
                    </span>
                  )}
                  <h1
                    style={{ fontFamily: "var(--site-display-font)" }}
                    className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl"
                  >
                    {title}
                  </h1>
                  <p className="mt-4 text-base opacity-90 sm:text-lg">{subtitle}</p>
                  <div
                    className={`mt-7 flex flex-wrap gap-3 ${
                      centered && !imageUrl ? "justify-center" : ""
                    }`}
                  >
                    {buttonText && (
                      <a
                        href={buttonHref || "#contact"}
                        style={{ backgroundColor: "var(--site-accent, #C42B1B)" }}
                        className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {buttonText}
                      </a>
                    )}
                    {secondaryText && (
                      <a
                        href={secondaryHref || "#contact"}
                        className="inline-flex items-center gap-2 rounded-xl border border-current/30 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
                      >
                        <Phone className="h-4 w-4" />
                        {secondaryText}
                      </a>
                    )}
                  </div>
                </div>
                {imageUrl && (
                  <div className="md:col-span-5">
                    <img
                      src={imageUrl}
                      alt={title}
                      className="h-64 w-full rounded-2xl object-cover shadow-lg sm:h-80"
                    />
                  </div>
                )}
              </div>
            </section>
          );
        },
      },

      About: {
        label: "About Section",
        fields: {
          heading: { type: "text", label: "Heading" },
          body: { type: "textarea", label: "Story / description" },
          highlights: {
            type: "array",
            label: "Highlights",
            arrayFields: {
              text: { type: "text" },
            },
          },
          imageUrl: {
            type: "custom",
            label: "Photo",
            render: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
              <ImageField value={value} onChange={onChange} />
            ),
          },
          ...commonSectionFields,
        },
        defaultProps: {
          heading: "About Us",
          body: "Serving our local neighbourhood with honest prices and warm service.",
          highlights: ["Trusted by local families", "UPI & cash accepted"],
          imageUrl: "",
          background: "#FBF7EE",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          heading = "About Us",
          body = "",
          highlights = [],
          imageUrl,
          background,
          backgroundImage,
          hidden,
          puck,
        }: {
          heading?: string;
          body?: string;
          highlights?: Array<string | { text: string }>;
          imageUrl?: string;
          background?: string;
          backgroundImage?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="About" /> : <></>;
          }
          const dark = isDarkBg(background) || Boolean(backgroundImage);
          return (
            <section
              id="about"
              style={getSectionStyle(background, backgroundImage)}
              className={`px-4 py-14 sm:px-6 ${dark ? "text-white" : "text-[#1C1F1D]"}`}
            >
              <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-12">
                {imageUrl && (
                  <div className="md:col-span-5">
                    <img
                      src={imageUrl}
                      alt={heading}
                      className="h-64 w-full rounded-2xl object-cover shadow"
                    />
                  </div>
                )}
                <div className={imageUrl ? "md:col-span-7" : "md:col-span-12"}>
                  <h2
                    style={{ fontFamily: "var(--site-display-font)" }}
                    className="text-2xl font-bold sm:text-3xl"
                  >
                    {heading}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed opacity-90">{body}</p>
                  {highlights.length > 0 && (
                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {highlights.map((item, idx) => {
                        const label = typeof item === "string" ? item : item.text;
                        return (
                          <li
                            key={idx}
                            className="flex items-center gap-2 rounded-xl border border-current/15 bg-black/5 px-3.5 py-2 text-sm font-semibold"
                          >
                            <span
                              style={{ color: "var(--site-accent, #C42B1B)" }}
                              aria-hidden="true"
                            >
                              ✓
                            </span>
                            <span>{label}</span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            </section>
          );
        },
      },

      Services: {
        label: "Services & Prices",
        fields: {
          heading: { type: "text", label: "Heading" },
          subheading: { type: "text", label: "Subheading" },
          items: {
            type: "array",
            label: "Services",
            arrayFields: {
              title: { type: "text", label: "Name" },
              price: { type: "text", label: "Price" },
              description: { type: "textarea", label: "Details" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          heading: "Our Services",
          subheading: "Clear, transparent pricing.",
          items: [
            { title: "Consultation", price: "₹400", description: "Complete checkup." },
          ],
          background: "#FFFFFF",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          heading = "Our Services",
          subheading,
          items = [],
          background,
          backgroundImage,
          hidden,
          puck,
        }: {
          heading?: string;
          subheading?: string;
          items?: Array<{ title: string; description: string; price: string }>;
          background?: string;
          backgroundImage?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Services" /> : <></>;
          }
          const dark = isDarkBg(background) || Boolean(backgroundImage);
          return (
            <section
              id="services"
              style={getSectionStyle(background, backgroundImage)}
              className={`px-4 py-14 sm:px-6 ${dark ? "text-white" : "text-[#1C1F1D]"}`}
            >
              <div className="mx-auto max-w-6xl">
                <h2
                  style={{ fontFamily: "var(--site-display-font)" }}
                  className="text-2xl font-bold sm:text-3xl"
                >
                  {heading}
                </h2>
                {subheading && <p className="mt-2 text-sm opacity-80">{subheading}</p>}
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between gap-4 rounded-2xl border border-black/10 bg-white/90 p-5 text-[#1C1F1D] shadow-sm"
                    >
                      <div>
                        <h3 className="text-base font-bold">{item.title}</h3>
                        <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                      </div>
                      {item.price && (
                        <span
                          style={{ color: "var(--site-primary, #1A4433)" }}
                          className="shrink-0 rounded-lg bg-emerald-50 px-3 py-1 text-sm font-bold"
                        >
                          {item.price}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        },
      },

      MenuOrProducts: {
        label: "Menu / Product Catalogue",
        fields: {
          heading: { type: "text", label: "Heading" },
          subheading: { type: "text", label: "Subheading" },
          mode: {
            type: "radio",
            label: "Display mode",
            options: [
              { label: "Cafe Menu", value: "menu" },
              { label: "Store Catalogue", value: "catalogue" },
            ],
          },
          whatsapp: { type: "text", label: "WhatsApp number (digits)" },
          items: {
            type: "array",
            label: "Items",
            arrayFields: {
              category: { type: "text", label: "Category" },
              name: { type: "text", label: "Item name" },
              price: { type: "text", label: "Price / Status" },
              description: { type: "textarea", label: "Description" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          heading: "Menu & Catalogue",
          subheading: "Message on WhatsApp for availability or orders.",
          mode: "menu",
          whatsapp: "",
          items: [
            {
              category: "Popular",
              name: "Signature Item",
              price: "₹120",
              description: "Freshly prepared daily.",
            },
          ],
          background: "#F0E4CC",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          heading = "Menu & Catalogue",
          subheading,
          mode,
          whatsapp,
          items = [],
          background,
          backgroundImage,
          hidden,
          puck,
        }: {
          heading?: string;
          subheading?: string;
          mode?: "menu" | "catalogue";
          whatsapp?: string;
          items?: Array<{
            category?: string;
            name: string;
            description: string;
            price: string;
          }>;
          background?: string;
          backgroundImage?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? (
              <HiddenPlaceholder name="Menu / Catalogue" />
            ) : (
              <></>
            );
          }
          const dark = isDarkBg(background) || Boolean(backgroundImage);
          const cleanWa = (whatsapp || "").replace(/[^0-9]/g, "");
          return (
            <section
              id="catalogue"
              style={getSectionStyle(background, backgroundImage)}
              className={`px-4 py-14 sm:px-6 ${dark ? "text-white" : "text-[#1C1F1D]"}`}
            >
              <div className="mx-auto max-w-6xl">
                <h2
                  style={{ fontFamily: "var(--site-display-font)" }}
                  className="text-2xl font-bold sm:text-3xl"
                >
                  {heading}
                </h2>
                {subheading && <p className="mt-2 text-sm opacity-85">{subheading}</p>}
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-black/10 bg-white p-5 text-[#1C1F1D] shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          {item.category && (
                            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                              {item.category}
                            </span>
                          )}
                          <h3 className="mt-0.5 text-base font-bold">{item.name}</h3>
                          <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                        </div>
                        <span className="shrink-0 rounded-lg bg-[#F0E4CC] px-2.5 py-1 text-sm font-bold text-[#1A4433]">
                          {item.price}
                        </span>
                      </div>
                      {mode === "catalogue" && cleanWa && (
                        <a
                          href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(`Hi, is ${item.name} available?`)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-fit items-center gap-1.5 text-xs font-bold text-[#1A4433] underline"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Enquire on WhatsApp
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        },
      },

      Gallery: {
        label: "Photo Gallery",
        fields: {
          heading: { type: "text", label: "Heading" },
          images: {
            type: "array",
            label: "Photos",
            arrayFields: {
              url: {
                type: "custom",
                label: "Photo URL / Upload",
                render: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
                  <ImageField value={value} onChange={onChange} />
                ),
              },
              caption: { type: "text", label: "Caption" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          heading: "Gallery",
          images: [],
          background: "#FBF7EE",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          heading = "Gallery",
          images = [],
          background,
          backgroundImage,
          hidden,
          puck,
        }: {
          heading?: string;
          images?: Array<{ url: string; caption?: string }>;
          background?: string;
          backgroundImage?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Gallery" /> : <></>;
          }
          const dark = isDarkBg(background) || Boolean(backgroundImage);
          return (
            <section
              id="gallery"
              style={getSectionStyle(background, backgroundImage)}
              className={`px-4 py-14 sm:px-6 ${dark ? "text-white" : "text-[#1C1F1D]"}`}
            >
              <div className="mx-auto max-w-6xl">
                <h2
                  style={{ fontFamily: "var(--site-display-font)" }}
                  className="text-2xl font-bold sm:text-3xl"
                >
                  {heading}
                </h2>
                <div className="mt-7 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {images.map((img, idx) => (
                    <figure
                      key={idx}
                      className="overflow-hidden rounded-2xl border border-black/10 bg-white text-[#1C1F1D] shadow-sm"
                    >
                      <img
                        src={img.url}
                        alt={img.caption || `Photo ${idx + 1}`}
                        className="h-52 w-full object-cover"
                      />
                      {img.caption && (
                        <figcaption className="px-4 py-2.5 text-sm font-semibold">
                          {img.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </div>
            </section>
          );
        },
      },

      Team: {
        label: "Team / Doctors",
        fields: {
          heading: { type: "text", label: "Heading" },
          members: {
            type: "array",
            label: "Members",
            arrayFields: {
              name: { type: "text", label: "Name" },
              role: { type: "text", label: "Role / Qualification" },
              bio: { type: "textarea", label: "Short bio" },
              photoUrl: {
                type: "custom",
                label: "Photo",
                render: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
                  <ImageField value={value} onChange={onChange} />
                ),
              },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          heading: "Our Team",
          members: [
            {
              name: "Dr. Ananya Sharma",
              role: "Lead Specialist",
              bio: "Dedicated to patient-first care.",
              photoUrl: "",
            },
          ],
          background: "#F4F8F6",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          heading = "Our Team",
          members = [],
          background,
          backgroundImage,
          hidden,
          puck,
        }: {
          heading?: string;
          members?: Array<{
            name: string;
            role: string;
            bio: string;
            photoUrl?: string;
          }>;
          background?: string;
          backgroundImage?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Team" /> : <></>;
          }
          const dark = isDarkBg(background) || Boolean(backgroundImage);
          return (
            <section
              id="team"
              style={getSectionStyle(background, backgroundImage)}
              className={`px-4 py-14 sm:px-6 ${dark ? "text-white" : "text-[#1C1F1D]"}`}
            >
              <div className="mx-auto max-w-6xl">
                <h2
                  style={{ fontFamily: "var(--site-display-font)" }}
                  className="text-2xl font-bold sm:text-3xl"
                >
                  {heading}
                </h2>
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  {members.map((m, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col gap-4 rounded-2xl border border-black/10 bg-white p-5 text-[#1C1F1D] shadow-sm sm:flex-row sm:items-center"
                    >
                      {m.photoUrl && (
                        <img
                          src={m.photoUrl}
                          alt={m.name}
                          className="h-20 w-20 shrink-0 rounded-2xl object-cover"
                        />
                      )}
                      <div>
                        <h3 className="text-lg font-bold">{m.name}</h3>
                        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                          {m.role}
                        </p>
                        <p className="mt-1.5 text-sm text-slate-600">{m.bio}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        },
      },

      Timings: {
        label: "Opening Timings",
        fields: {
          heading: { type: "text", label: "Heading" },
          note: { type: "text", label: "Note" },
          slots: {
            type: "array",
            label: "Time slots",
            arrayFields: {
              day: { type: "text", label: "Days" },
              hours: { type: "text", label: "Hours" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          heading: "Opening Hours",
          note: "Walk-ins welcome.",
          slots: [{ day: "Monday – Saturday", hours: "9:30 AM – 8:30 PM" }],
          background: "#FFFFFF",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          heading = "Opening Hours",
          note,
          slots = [],
          background,
          backgroundImage,
          hidden,
          puck,
        }: {
          heading?: string;
          note?: string;
          slots?: Array<{ day: string; hours: string }>;
          background?: string;
          backgroundImage?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Timings" /> : <></>;
          }
          const dark = isDarkBg(background) || Boolean(backgroundImage);
          return (
            <section
              id="timings"
              style={getSectionStyle(background, backgroundImage)}
              className={`px-4 py-14 sm:px-6 ${dark ? "text-white" : "text-[#1C1F1D]"}`}
            >
              <div className="mx-auto max-w-4xl">
                <div className="rounded-2xl border border-black/10 bg-white p-6 text-[#1C1F1D] shadow-sm sm:p-8">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-5 w-5 text-[#C42B1B]" />
                    <h2
                      style={{ fontFamily: "var(--site-display-font)" }}
                      className="text-2xl font-bold"
                    >
                      {heading}
                    </h2>
                  </div>
                  {note && <p className="mt-2 text-sm text-slate-600">{note}</p>}
                  <div className="mt-5 divide-y divide-slate-200">
                    {slots.map((s, idx) => (
                      <div
                        key={idx}
                        className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                      >
                        <span className="font-semibold">{s.day}</span>
                        <span className="font-bold text-[#1A4433]">{s.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        },
      },

      Reviews: {
        label: "Customer Reviews",
        fields: {
          heading: { type: "text", label: "Heading" },
          reviews: {
            type: "array",
            label: "Reviews",
            arrayFields: {
              author: { type: "text", label: "Customer name" },
              rating: { type: "text", label: "Rating (e.g. 5/5)" },
              quote: { type: "textarea", label: "Review quote" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          heading: "Customer Reviews",
          reviews: [
            {
              author: "Meera N.",
              rating: "5/5",
              quote: "Prompt, honest service and easy booking on WhatsApp.",
            },
          ],
          background: "#F4F8F6",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          heading = "Customer Reviews",
          reviews = [],
          background,
          backgroundImage,
          hidden,
          puck,
        }: {
          heading?: string;
          reviews?: Array<{ author: string; rating: string; quote: string }>;
          background?: string;
          backgroundImage?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Reviews" /> : <></>;
          }
          const dark = isDarkBg(background) || Boolean(backgroundImage);
          return (
            <section
              id="reviews"
              style={getSectionStyle(background, backgroundImage)}
              className={`px-4 py-14 sm:px-6 ${dark ? "text-white" : "text-[#1C1F1D]"}`}
            >
              <div className="mx-auto max-w-6xl">
                <h2
                  style={{ fontFamily: "var(--site-display-font)" }}
                  className="text-2xl font-bold sm:text-3xl"
                >
                  {heading}
                </h2>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {reviews.map((r, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-black/10 bg-white p-5 text-[#1C1F1D] shadow-sm"
                    >
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="text-xs font-bold text-slate-700">
                          {r.rating}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                        &ldquo;{r.quote}&rdquo;
                      </p>
                      <p className="mt-3 text-sm font-bold">{r.author}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        },
      },

      FAQ: {
        label: "FAQ",
        fields: {
          heading: { type: "text", label: "Heading" },
          items: {
            type: "array",
            label: "Questions",
            arrayFields: {
              question: { type: "text" },
              answer: { type: "textarea" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          heading: "Frequently Asked Questions",
          items: [
            {
              question: "How do I book or enquire?",
              answer: "Tap the WhatsApp button or submit the enquiry form below.",
            },
          ],
          background: "#F0E4CC",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          heading = "Frequently Asked Questions",
          items = [],
          background,
          backgroundImage,
          hidden,
          puck,
        }: {
          heading?: string;
          items?: Array<{ question: string; answer: string }>;
          background?: string;
          backgroundImage?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="FAQ" /> : <></>;
          }
          const dark = isDarkBg(background) || Boolean(backgroundImage);
          return (
            <section
              id="faq"
              style={getSectionStyle(background, backgroundImage)}
              className={`px-4 py-14 sm:px-6 ${dark ? "text-white" : "text-[#1C1F1D]"}`}
            >
              <div className="mx-auto max-w-4xl">
                <h2
                  style={{ fontFamily: "var(--site-display-font)" }}
                  className="text-2xl font-bold sm:text-3xl"
                >
                  {heading}
                </h2>
                <div className="mt-6 space-y-3">
                  {items.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-black/10 bg-white p-5 text-[#1C1F1D] shadow-sm"
                    >
                      <h3 className="text-base font-bold">{item.question}</h3>
                      <p className="mt-1.5 text-sm text-slate-600">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        },
      },

      Contact: {
        label: "Contact, Map, UPI & Enquiry Form",
        fields: {
          heading: { type: "text", label: "Heading" },
          subheading: { type: "text", label: "Subheading" },
          phone: { type: "text", label: "Phone number" },
          whatsapp: { type: "text", label: "WhatsApp number (digits)" },
          address: { type: "textarea", label: "Shop / clinic address" },
          mapUrl: { type: "text", label: "Google Maps link" },
          upiId: { type: "text", label: "UPI ID for QR (optional)" },
          ctaLabel: { type: "text", label: "Form submit button label" },
          ...commonSectionFields,
        },
        defaultProps: {
          heading: "Visit or Contact Us",
          subheading: "Send an enquiry and we will call or WhatsApp you back.",
          phone: "+91 98450 11223",
          whatsapp: "919845011223",
          address: "Main Road, Bengaluru",
          mapUrl: "https://maps.google.com",
          upiId: "",
          ctaLabel: "Send Enquiry",
          background: "#FFFFFF",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          heading = "Visit or Contact Us",
          subheading,
          phone = "",
          whatsapp,
          address = "",
          mapUrl,
          upiId,
          ctaLabel,
          background,
          backgroundImage,
          hidden,
          puck,
        }: {
          heading?: string;
          subheading?: string;
          phone?: string;
          whatsapp?: string;
          address?: string;
          mapUrl?: string;
          upiId?: string;
          ctaLabel?: string;
          background?: string;
          backgroundImage?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Contact" /> : <></>;
          }
          const dark = isDarkBg(background) || Boolean(backgroundImage);
          const cleanWa = (whatsapp || phone || "").replace(/[^0-9]/g, "");
          return (
            <section
              id="contact"
              style={getSectionStyle(background, backgroundImage)}
              className={`px-4 py-14 sm:px-6 ${dark ? "text-white" : "text-[#1C1F1D]"}`}
            >
              <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-12">
                <div className="space-y-5 md:col-span-6">
                  <h2
                    style={{ fontFamily: "var(--site-display-font)" }}
                    className="text-2xl font-bold sm:text-3xl"
                  >
                    {heading}
                  </h2>
                  {subheading && <p className="text-sm opacity-85">{subheading}</p>}

                  <div className="space-y-3 rounded-2xl border border-black/10 bg-white p-5 text-sm text-[#1C1F1D] shadow-sm">
                    {address && (
                      <p className="flex items-start gap-2.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C42B1B]" />
                        <span>{address}</span>
                      </p>
                    )}
                    {phone && (
                      <p className="flex items-center gap-2.5 font-semibold">
                        <Phone className="h-4 w-4 shrink-0 text-[#1A4433]" />
                        <a href={`tel:${phone.replace(/\s+/g, "")}`} className="underline">
                          {phone}
                        </a>
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2.5 pt-2">
                      {cleanWa && (
                        <a
                          href={`https://wa.me/${cleanWa}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                        >
                          <MessageCircle className="h-4 w-4" />
                          WhatsApp Us
                        </a>
                      )}
                      {mapUrl && (
                        <a
                          href={mapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Open Google Maps
                        </a>
                      )}
                    </div>
                  </div>

                  {upiId && <UpiQrCard upiId={upiId} businessName={heading} />}
                </div>

                <div className="md:col-span-6">
                  <div className="rounded-2xl border border-black/10 bg-[#FBF7EE] p-6 text-[#1C1F1D] shadow-sm">
                    <h3 className="text-lg font-bold">Quick Enquiry Form</h3>
                    <div className="mt-4">
                      <EnquiryFormClient
                        subdomain={siteContext.subdomain}
                        ctaLabel={ctaLabel}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        },
      },

      Footer: {
        label: "Footer",
        fields: {
          businessName: { type: "text", label: "Business name" },
          tagline: { type: "text", label: "Address / short note" },
          ...commonSectionFields,
        },
        defaultProps: {
          businessName: "Your Business",
          tagline: "Thank you for visiting",
          background: "#1A4433",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          businessName = "Your Business",
          tagline = "",
          background,
          hidden,
          puck,
        }: {
          businessName?: string;
          tagline?: string;
          background?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Footer" /> : <></>;
          }
          const dark = isDarkBg(background);
          return (
            <footer
              style={getSectionStyle(background)}
              className={`px-4 py-10 sm:px-6 ${dark ? "text-white" : "text-[#1C1F1D]"}`}
            >
              <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p
                    style={{ fontFamily: "var(--site-display-font)" }}
                    className="text-lg font-bold"
                  >
                    {businessName}
                  </p>
                  <p className="mt-1 text-xs opacity-80">{tagline}</p>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs opacity-85">
                  {siteContext.showBadge && (
                    <a
                      href="/"
                      className="rounded-lg border border-current/25 px-3 py-1.5 font-semibold hover:opacity-100"
                    >
                      Made with BanaoSite
                    </a>
                  )}
                  {siteContext.onReportClick && (
                    <button
                      type="button"
                      onClick={siteContext.onReportClick}
                      className="inline-flex items-center gap-1 underline hover:opacity-100"
                    >
                      <Flag className="h-3.5 w-3.5" />
                      Report fake site
                    </button>
                  )}
                </div>
              </div>
            </footer>
          );
        },
      },
    },
  };
}

export const defaultPuckConfig = createPuckConfig();
