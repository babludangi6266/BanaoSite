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
import {
  AnimatedSection,
  HiddenPlaceholder,
  ImageField,
  commonSectionFields,
  getSectionStyle,
  isDarkBg,
  type ScrollAnimPreset,
  type SectionPadding,
} from "./fields";
import { ScrollReelBlock, type ScrollReelFrame } from "./blocks/ScrollReelBlock";
import {
  FaqAccordionView,
  MenuCatalogueView,
  ParallaxGalleryView,
  type CatalogueItem,
} from "./blocks/InteractiveBlocks";
import {
  AuroraKineticHeroView,
  SpotlightBentoView,
  TerminalGridHeroView,
  TimelineJourneyView,
  VelocityMarqueeView,
} from "./blocks/AnimatedBlocks";
import {
  CinemaDofHeroView,
  DaybreakScrollView,
  ExplodedStackView,
  MicroDeckView,
  ThreeCardsHeroView,
  type ExplodedLayerItem,
} from "./blocks/ThreeGsapBlocks";
import {
  ColourShiftView,
  ImageTrailView,
  SidewaysScrollView,
  StickyStackView,
  TextMaskHeroView,
  TiltCursorGridView,
  type ColourShiftStage,
  type SidewaysSlide,
  type StickyStackItem,
  type TiltCursorCard,
} from "./blocks/StudioEffectsBlocks";

export interface PuckSiteContext {
  subdomain?: string;
  showBadge?: boolean;
  onReportClick?: () => void;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function createPuckConfig(siteContext: PuckSiteContext = {}): Config<any> {
  return {
    components: {
      Navbar: {
        label: "Navbar",
        fields: {
          brandName: { type: "text", label: "Business name" },
          logoUrl: {
            type: "custom",
            label: "Logo image (optional)",
            render: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
              <ImageField value={value} onChange={onChange} />
            ),
          },
          ctaText: { type: "text", label: "Button text" },
          ctaHref: { type: "text", label: "Button link" },
          sticky: {
            type: "radio",
            label: "Sticky header",
            options: [
              { label: "Sticky", value: true },
              { label: "Static", value: false },
            ],
          },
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
          logoUrl: "",
          ctaText: "Contact Us",
          ctaHref: "#contact",
          sticky: true,
          links: [
            { label: "Services", href: "#services" },
            { label: "Timings", href: "#timings" },
            { label: "Contact", href: "#contact" },
          ],
          background: "#FFFFFF",
          textColor: "",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          brandName = "Your Business",
          logoUrl,
          ctaText = "Contact Us",
          ctaHref = "#contact",
          sticky = true,
          links = [],
          background,
          textColor,
          hidden,
          puck,
        }: {
          brandName?: string;
          logoUrl?: string;
          ctaText?: string;
          ctaHref?: string;
          sticky?: boolean;
          links?: Array<{ label: string; href: string }>;
          background?: string;
          textColor?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Navbar" /> : <></>;
          }
          return (
            <header
              style={getSectionStyle(background, undefined, textColor)}
              className={`${
                sticky ? "sticky top-0 z-30 backdrop-blur-md" : ""
              } w-full border-b border-current/12`}
            >
              <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
                <a href="#" className="flex items-center gap-3">
                  {logoUrl && (
                    <img
                      src={logoUrl}
                      alt={brandName}
                      className="h-9 w-9 rounded-lg object-cover"
                    />
                  )}
                  <span
                    style={{ fontFamily: "var(--site-display-font)" }}
                    className="text-xl font-extrabold tracking-tight"
                  >
                    {brandName}
                  </span>
                </a>
                <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
                  {links.map((l, idx) => (
                    <a
                      key={idx}
                      href={l.href || "#"}
                      className="opacity-80 transition hover:opacity-100"
                    >
                      {l.label}
                    </a>
                  ))}
                </nav>
                {ctaText && (
                  <a
                    href={ctaHref || "#contact"}
                    style={{ backgroundColor: "var(--site-accent, #C42B1B)" }}
                    className="rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:opacity-90"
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
          layout: {
            type: "select",
            label: "Hero layout",
            options: [
              { label: "Editorial Split", value: "split" },
              { label: "Full-Bleed Cinema", value: "fullbleed" },
              { label: "Centered Showcase", value: "center" },
              { label: "Minimal Typography (Swiss)", value: "minimal-type" },
              { label: "Bento Grid Showcase", value: "bento-grid" },
              { label: "Aurora Kinetic (React Bits)", value: "aurora-kinetic" },
              { label: "Cyber Terminal (Unsloth)", value: "terminal-grid" },
              { label: "Three.js 3D Cards Hero", value: "three-cards" },
              { label: "Low-Key 3D Cinema & DOF", value: "cinema-dof" },
              { label: "Video Text Mask Hero", value: "text-mask" },
            ],
          },
          sceneWord: {
            type: "text",
            label: "Scene / Text Mask word",
          },
          badge: { type: "text", label: "Eyebrow text" },
          title: { type: "text", label: "Headline" },
          subtitle: { type: "textarea", label: "Subtitle" },
          buttonText: { type: "text", label: "Primary button text" },
          buttonHref: { type: "text", label: "Primary button link" },
          secondaryText: { type: "text", label: "Secondary link text" },
          secondaryHref: { type: "text", label: "Secondary link URL" },
          imageUrl: {
            type: "custom",
            label: "Hero photo",
            render: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
              <ImageField value={value} onChange={onChange} />
            ),
          },
          videoUrl: {
            type: "text",
            label: "Hero looping MP4 video URL (optional)",
          },
          stats: {
            type: "array",
            label: "Bottom highlight numbers (optional)",
            arrayFields: {
              value: { type: "text", label: "Value (e.g. 11+ yrs)" },
              label: { type: "text", label: "Label" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          layout: "split",
          badge: "Open Today",
          title: "Your Business Name",
          subtitle: "Trusted local expertise crafted for your neighbourhood.",
          buttonText: "Chat on WhatsApp",
          buttonHref: "#contact",
          secondaryText: "Call Now",
          secondaryHref: "#contact",
          imageUrl: "",
          videoUrl: "",
          stats: [],
          background: "#1A4433",
          textColor: "#FBF7EE",
          backgroundImage: "",
          animation: "fade-up",
          padding: "spacious",
          hidden: false,
        },
        render: ({
          layout = "split",
          badge,
          sceneWord,
          title = "Your Business",
          subtitle = "",
          buttonText = "",
          buttonHref = "#contact",
          secondaryText,
          secondaryHref,
          imageUrl,
          videoUrl,
          stats = [],
          background,
          textColor,
          backgroundImage,
          animation = "fade-up",
          padding = "spacious",
          hidden,
          puck,
        }: {
          layout?:
            | "split"
            | "fullbleed"
            | "center"
            | "minimal-type"
            | "bento-grid"
            | "aurora-kinetic"
            | "terminal-grid"
            | "three-cards"
            | "cinema-dof"
            | "text-mask";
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
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          animation?: ScrollAnimPreset;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Hero" /> : <></>;
          }

          const hasMedia = Boolean(videoUrl || imageUrl);

          if (layout === "text-mask") {
            return (
              <TextMaskHeroView
                badge={badge}
                maskWord={sceneWord}
                title={title}
                subtitle={subtitle}
                buttonText={buttonText}
                buttonHref={buttonHref}
                secondaryText={secondaryText}
                secondaryHref={secondaryHref}
                videoUrl={videoUrl}
                imageUrl={imageUrl}
                background={background}
              />
            );
          }

          if (layout === "cinema-dof") {
            return (
              <CinemaDofHeroView
                badge={badge}
                sceneWord={sceneWord}
                title={title}
                subtitle={subtitle}
                buttonText={buttonText}
                buttonHref={buttonHref}
                secondaryText={secondaryText}
                secondaryHref={secondaryHref}
                imageUrl={imageUrl}
                videoUrl={videoUrl}
                stats={stats}
              />
            );
          }

          if (layout === "three-cards") {
            return (
              <AnimatedSection
                animation="none"
                padding={padding}
                background={background}
                backgroundImage={backgroundImage}
                textColor={textColor}
              >
                <ThreeCardsHeroView
                  badge={badge}
                  title={title}
                  subtitle={subtitle}
                  buttonText={buttonText}
                  buttonHref={buttonHref}
                  secondaryText={secondaryText}
                  secondaryHref={secondaryHref}
                  imageUrl={imageUrl}
                  videoUrl={videoUrl}
                  stats={stats}
                />
              </AnimatedSection>
            );
          }

          if (layout === "fullbleed" && hasMedia) {
            return (
              <section
                style={getSectionStyle(background, undefined, textColor || "#FBF7EE")}
                className="relative flex min-h-[82vh] w-full items-end overflow-hidden px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
              >
                {videoUrl ? (
                  <video
                    src={videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={imageUrl}
                    alt={title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
                <div className="relative z-10 mx-auto w-full max-w-7xl">
                  {badge && (
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/80">
                      {badge}
                    </p>
                  )}
                  <h1
                    style={{ fontFamily: "var(--site-display-font)" }}
                    className="mt-3 max-w-4xl text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl"
                  >
                    {title}
                  </h1>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-xl">
                    {subtitle}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    {buttonText && (
                      <a
                        href={buttonHref || "#contact"}
                        style={{ backgroundColor: "var(--site-accent, #C42B1B)" }}
                        className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white transition hover:opacity-90"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {buttonText}
                      </a>
                    )}
                    {secondaryText && (
                      <a
                        href={secondaryHref || "#contact"}
                        className="inline-flex items-center gap-2 text-sm font-bold text-white underline underline-offset-8"
                      >
                        <Phone className="h-4 w-4" />
                        {secondaryText}
                      </a>
                    )}
                  </div>
                  {stats.length > 0 && (
                    <div className="mt-12 grid max-w-3xl grid-cols-2 gap-6 border-t border-white/25 pt-6 sm:grid-cols-3">
                      {stats.map((st, idx) => (
                        <div key={idx}>
                          <p
                            style={{ fontFamily: "var(--site-display-font)" }}
                            className="text-2xl font-extrabold text-white sm:text-3xl"
                          >
                            {st.value}
                          </p>
                          <p className="text-xs text-white/75">{st.label}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            );
          }

          if (layout === "aurora-kinetic") {
            return (
              <AnimatedSection
                animation="none"
                padding={padding}
                background={background}
                backgroundImage={backgroundImage}
                textColor={textColor}
              >
                <AuroraKineticHeroView
                  badge={badge}
                  title={title}
                  subtitle={subtitle}
                  buttonText={buttonText}
                  buttonHref={buttonHref}
                  secondaryText={secondaryText}
                  secondaryHref={secondaryHref}
                  imageUrl={imageUrl}
                  videoUrl={videoUrl}
                  stats={stats}
                />
              </AnimatedSection>
            );
          }

          if (layout === "terminal-grid") {
            return (
              <AnimatedSection
                animation="none"
                padding={padding}
                background={background}
                backgroundImage={backgroundImage}
                textColor={textColor}
              >
                <TerminalGridHeroView
                  badge={badge}
                  title={title}
                  subtitle={subtitle}
                  buttonText={buttonText}
                  buttonHref={buttonHref}
                  secondaryText={secondaryText}
                  secondaryHref={secondaryHref}
                  imageUrl={imageUrl}
                  videoUrl={videoUrl}
                  stats={stats}
                />
              </AnimatedSection>
            );
          }

          if (layout === "minimal-type") {
            return (
              <AnimatedSection
                animation={animation}
                padding={padding}
                background={background}
                backgroundImage={backgroundImage}
                textColor={textColor}
              >
                <div className="space-y-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-current/20 pb-4 text-xs font-bold uppercase tracking-[0.24em] opacity-75">
                    <span>{badge || "Studio Portfolio"}</span>
                    {stats[0] && (
                      <span className="font-mono">
                        {stats[0].value} · {stats[0].label}
                      </span>
                    )}
                  </div>

                  <h1
                    style={{ fontFamily: "var(--site-display-font)" }}
                    className="max-w-6xl text-4xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl"
                  >
                    {title}
                  </h1>

                  <div className="grid items-start gap-8 border-t border-current/20 pt-8 lg:grid-cols-12">
                    <div className="flex flex-col justify-between gap-8 lg:col-span-5">
                      <p className="text-base leading-relaxed opacity-85 sm:text-xl">
                        {subtitle}
                      </p>
                      <div className="flex flex-wrap items-center gap-4">
                        {buttonText && (
                          <a
                            href={buttonHref || "#contact"}
                            style={{ backgroundColor: "var(--site-accent, #C42B1B)" }}
                            className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white transition hover:opacity-90"
                          >
                            <MessageCircle className="h-4 w-4" />
                            {buttonText}
                          </a>
                        )}
                        {secondaryText && (
                          <a
                            href={secondaryHref || "#contact"}
                            className="inline-flex items-center gap-2 text-sm font-bold underline underline-offset-8 opacity-90 hover:opacity-100"
                          >
                            <Phone className="h-4 w-4" />
                            {secondaryText}
                          </a>
                        )}
                      </div>

                      {stats.length > 0 && (
                        <div className="grid grid-cols-2 gap-6 border-t border-current/15 pt-6 sm:grid-cols-3">
                          {stats.map((st, idx) => (
                            <div key={idx}>
                              <p
                                style={{ fontFamily: "var(--site-display-font)" }}
                                className="text-2xl font-extrabold"
                              >
                                {st.value}
                              </p>
                              <p className="text-xs opacity-70">{st.label}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {hasMedia && (
                      <div className="lg:col-span-7">
                        <div className="overflow-hidden rounded-2xl border border-current/15">
                          {videoUrl ? (
                            <video
                              src={videoUrl}
                              autoPlay
                              muted
                              loop
                              playsInline
                              className="h-72 w-full object-cover sm:h-[420px]"
                            />
                          ) : (
                            <img
                              src={imageUrl}
                              alt={title}
                              className="h-72 w-full object-cover sm:h-[420px]"
                            />
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            );
          }

          if (layout === "bento-grid") {
            return (
              <AnimatedSection
                animation={animation}
                padding={padding}
                background={background}
                backgroundImage={backgroundImage}
                textColor={textColor}
              >
                <div className="grid gap-5 lg:grid-cols-12">
                  <div className="flex flex-col justify-between rounded-3xl border border-current/15 bg-current/[0.04] p-7 sm:p-10 lg:col-span-7">
                    <div>
                      {badge && (
                        <span
                          style={{ color: "var(--site-accent, #C42B1B)" }}
                          className="inline-block rounded-full border border-current/20 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em]"
                        >
                          {badge}
                        </span>
                      )}
                      <h1
                        style={{ fontFamily: "var(--site-display-font)" }}
                        className="mt-5 text-3xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl"
                      >
                        {title}
                      </h1>
                      <p className="mt-4 max-w-xl text-base leading-relaxed opacity-85 sm:text-lg">
                        {subtitle}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      {buttonText && (
                        <a
                          href={buttonHref || "#contact"}
                          style={{ backgroundColor: "var(--site-accent, #C42B1B)" }}
                          className="inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:opacity-90"
                        >
                          <MessageCircle className="h-4 w-4" />
                          {buttonText}
                        </a>
                      )}
                      {secondaryText && (
                        <a
                          href={secondaryHref || "#contact"}
                          className="inline-flex items-center gap-2 rounded-2xl border border-current/25 px-5 py-3.5 text-sm font-bold transition hover:bg-current/5"
                        >
                          <Phone className="h-4 w-4" />
                          {secondaryText}
                        </a>
                      )}
                    </div>
                  </div>

                  {hasMedia && (
                    <div className="overflow-hidden rounded-3xl border border-current/15 lg:col-span-5">
                      {videoUrl ? (
                        <video
                          src={videoUrl}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="h-72 w-full object-cover sm:h-full sm:min-h-[360px]"
                        />
                      ) : (
                        <img
                          src={imageUrl}
                          alt={title}
                          className="h-72 w-full object-cover sm:h-full sm:min-h-[360px]"
                        />
                      )}
                    </div>
                  )}

                  {stats.length > 0 && (
                    <div className="grid gap-4 sm:grid-cols-3 lg:col-span-12">
                      {stats.map((st, idx) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-current/15 bg-current/[0.03] px-6 py-5"
                        >
                          <p
                            style={{
                              fontFamily: "var(--site-display-font)",
                              color: "var(--site-accent, #C42B1B)",
                            }}
                            className="text-3xl font-extrabold"
                          >
                            {st.value}
                          </p>
                          <p className="mt-1 text-xs font-semibold uppercase tracking-wider opacity-75">
                            {st.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </AnimatedSection>
            );
          }

          const isCentered = layout === "center" || !hasMedia;

          return (
            <AnimatedSection
              animation={animation}
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <div
                className={`grid items-center gap-12 ${
                  !isCentered && hasMedia ? "lg:grid-cols-12" : ""
                }`}
              >
                <div
                  className={
                    !isCentered && hasMedia
                      ? "lg:col-span-6"
                      : "mx-auto max-w-4xl text-center"
                  }
                >
                  {badge && (
                    <p className="text-xs font-bold uppercase tracking-[0.22em] opacity-75">
                      {badge}
                    </p>
                  )}
                  <h1
                    style={{ fontFamily: "var(--site-display-font)" }}
                    className="mt-4 text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl"
                  >
                    {title}
                  </h1>
                  <p className="mt-5 text-base leading-relaxed opacity-85 sm:text-lg">
                    {subtitle}
                  </p>
                  <div
                    className={`mt-8 flex flex-wrap items-center gap-5 ${
                      isCentered ? "justify-center" : ""
                    }`}
                  >
                    {buttonText && (
                      <a
                        href={buttonHref || "#contact"}
                        style={{ backgroundColor: "var(--site-accent, #C42B1B)" }}
                        className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:opacity-90"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {buttonText}
                      </a>
                    )}
                    {secondaryText && (
                      <a
                        href={secondaryHref || "#contact"}
                        className="inline-flex items-center gap-2 text-sm font-bold underline underline-offset-8 opacity-90 hover:opacity-100"
                      >
                        <Phone className="h-4 w-4" />
                        {secondaryText}
                      </a>
                    )}
                  </div>

                  {stats.length > 0 && (
                    <div
                      className={`mt-10 grid grid-cols-2 gap-6 border-t border-current/20 pt-6 sm:grid-cols-3 ${
                        isCentered ? "mx-auto max-w-2xl" : ""
                      }`}
                    >
                      {stats.map((st, idx) => (
                        <div key={idx}>
                          <p
                            style={{ fontFamily: "var(--site-display-font)" }}
                            className="text-2xl font-extrabold sm:text-3xl"
                          >
                            {st.value}
                          </p>
                          <p className="text-xs opacity-75">{st.label}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {hasMedia && (
                  <div
                    className={
                      isCentered
                        ? "mx-auto mt-4 w-full max-w-5xl"
                        : "lg:col-span-6"
                    }
                  >
                    <div className="overflow-hidden rounded-3xl border border-current/15 shadow-2xl">
                      {videoUrl ? (
                        <video
                          src={videoUrl}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="h-72 w-full object-cover sm:h-[440px]"
                        />
                      ) : (
                        <img
                          src={imageUrl}
                          alt={title}
                          className="h-72 w-full object-cover sm:h-[440px]"
                        />
                      )}
                    </div>
                  </div>
                )}
              </div>
            </AnimatedSection>
          );
        },
      },

      ScrollReel: {
        label: "Scroll Video / Showcase Reel",
        fields: {
          eyebrow: { type: "text", label: "Eyebrow" },
          heading: { type: "text", label: "Section heading" },
          videoUrl: {
            type: "text",
            label: "MP4/WebM video URL to scrub on scroll (optional)",
          },
          frames: {
            type: "array",
            label: "Showcase scenes (used when no video URL)",
            arrayFields: {
              label: { type: "text", label: "Step label (e.g. 01 · Craft)" },
              headline: { type: "text", label: "Scene title" },
              caption: { type: "textarea", label: "Scene description" },
              imageUrl: {
                type: "custom",
                label: "Scene photo",
                render: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
                  <ImageField value={value} onChange={onChange} />
                ),
              },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          eyebrow: "Inside Our Craft",
          heading: "Scroll to explore how we work",
          videoUrl: "",
          frames: [
            {
              label: "01 · Experience",
              headline: "Thoughtful service, clear pricing",
              caption: "Every visitor sees what matters first—no clutter, no guesswork.",
              imageUrl:
                "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
            },
          ],
          background: "#11241B",
          textColor: "#FBF7EE",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          eyebrow,
          heading,
          videoUrl,
          frames = [],
          background,
          textColor,
          backgroundImage,
          hidden,
          puck,
        }: {
          eyebrow?: string;
          heading?: string;
          videoUrl?: string;
          frames?: ScrollReelFrame[];
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Scroll Reel" /> : <></>;
          }
          return (
            <ScrollReelBlock
              eyebrow={eyebrow}
              heading={heading}
              videoUrl={videoUrl}
              frames={frames}
              background={background}
              textColor={textColor}
              backgroundImage={backgroundImage}
            />
          );
        },
      },

      About: {
        label: "About Section",
        fields: {
          eyebrow: { type: "text", label: "Eyebrow" },
          heading: { type: "text", label: "Heading" },
          body: { type: "textarea", label: "Story / description" },
          imageSide: {
            type: "radio",
            label: "Photo position",
            options: [
              { label: "Left", value: "left" },
              { label: "Right", value: "right" },
            ],
          },
          highlights: {
            type: "array",
            label: "Key points",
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
          eyebrow: "Our Story",
          heading: "About Us",
          body: "Serving our local neighbourhood with honest prices and warm service.",
          imageSide: "left",
          highlights: ["Trusted by local families", "UPI & cards accepted"],
          imageUrl: "",
          background: "#FBF7EE",
          textColor: "",
          backgroundImage: "",
          animation: "fade-up",
          padding: "normal",
          hidden: false,
        },
        render: ({
          eyebrow = "About",
          heading = "About Us",
          body = "",
          imageSide = "left",
          highlights = [],
          imageUrl,
          background,
          textColor,
          backgroundImage,
          animation = "fade-up",
          padding = "normal",
          hidden,
          puck,
        }: {
          eyebrow?: string;
          heading?: string;
          body?: string;
          imageSide?: "left" | "right";
          highlights?: Array<string | { text: string }>;
          imageUrl?: string;
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          animation?: ScrollAnimPreset;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="About" /> : <></>;
          }
          return (
            <AnimatedSection
              id="about"
              animation={animation}
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <div className="grid items-center gap-12 lg:grid-cols-12">
                {imageUrl && (
                  <div
                    className={`lg:col-span-5 ${
                      imageSide === "right" ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="overflow-hidden rounded-3xl border border-current/15 shadow-md">
                      <img
                        src={imageUrl}
                        alt={heading}
                        className="h-72 w-full object-cover sm:h-96"
                      />
                    </div>
                  </div>
                )}
                <div className={imageUrl ? "lg:col-span-7" : "lg:col-span-12"}>
                  {eyebrow && (
                    <p className="text-xs font-bold uppercase tracking-[0.22em] opacity-65">
                      {eyebrow}
                    </p>
                  )}
                  <h2
                    style={{ fontFamily: "var(--site-display-font)" }}
                    className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl"
                  >
                    {heading}
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed opacity-85 sm:text-lg">
                    {body}
                  </p>
                  {highlights.length > 0 && (
                    <div className="mt-8 grid gap-4 border-t border-current/15 pt-6 sm:grid-cols-2">
                      {highlights.map((item, idx) => {
                        const label = typeof item === "string" ? item : item.text;
                        return (
                          <div
                            key={idx}
                            className="flex items-start gap-3 text-sm font-semibold"
                          >
                            <span
                              style={{ color: "var(--site-accent, #C42B1B)" }}
                              className="font-mono text-xs font-extrabold"
                            >
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span>{label}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </AnimatedSection>
          );
        },
      },

      Services: {
        label: "Services & Rate Card",
        fields: {
          eyebrow: { type: "text", label: "Eyebrow" },
          heading: { type: "text", label: "Heading" },
          subheading: { type: "text", label: "Subheading" },
          layout: {
            type: "radio",
            label: "Display layout",
            options: [
              { label: "Editorial List", value: "editorial-list" },
              { label: "2-Column Grid", value: "grid" },
              { label: "Bento Highlight Grid", value: "bento" },
            ],
          },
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
          eyebrow: "What We Offer",
          heading: "Services & Pricing",
          subheading: "Clear, transparent pricing with zero hidden charges.",
          layout: "editorial-list",
          items: [
            { title: "Consultation", price: "₹400", description: "Complete checkup." },
          ],
          background: "#FFFFFF",
          textColor: "",
          backgroundImage: "",
          animation: "fade-up",
          padding: "normal",
          hidden: false,
        },
        render: ({
          eyebrow = "Offerings",
          heading = "Our Services",
          subheading,
          layout = "editorial-list",
          items = [],
          background,
          textColor,
          backgroundImage,
          animation = "fade-up",
          padding = "normal",
          hidden,
          puck,
        }: {
          eyebrow?: string;
          heading?: string;
          subheading?: string;
          layout?: "editorial-list" | "grid" | "bento";
          items?: Array<{ title: string; description: string; price: string }>;
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          animation?: ScrollAnimPreset;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Services" /> : <></>;
          }
          return (
            <AnimatedSection
              id="services"
              animation={animation}
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <div className="flex flex-col justify-between gap-4 border-b border-current/15 pb-6 md:flex-row md:items-end">
                <div>
                  {eyebrow && (
                    <p className="text-xs font-bold uppercase tracking-[0.22em] opacity-65">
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
                {subheading && (
                  <p className="max-w-md text-sm opacity-80">{subheading}</p>
                )}
              </div>

              {layout === "bento" ? (
                <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((item, idx) => (
                    <div
                      key={idx}
                      className={`flex flex-col justify-between rounded-3xl border p-7 transition hover:-translate-y-0.5 hover:shadow-md ${
                        idx === 0
                          ? "border-current/30 bg-current/[0.06] md:col-span-2"
                          : "border-current/15 bg-current/[0.02]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold opacity-55">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          {idx === 0 && (
                            <span
                              style={{ backgroundColor: "var(--site-accent, #C42B1B)" }}
                              className="rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
                            >
                              Featured
                            </span>
                          )}
                        </div>
                        <h3
                          style={{ fontFamily: "var(--site-display-font)" }}
                          className={`mt-3 font-extrabold ${
                            idx === 0 ? "text-2xl sm:text-3xl" : "text-xl"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed opacity-80">
                          {item.description}
                        </p>
                      </div>
                      {item.price && (
                        <p
                          style={{ color: "var(--site-accent, #C42B1B)" }}
                          className="mt-6 font-mono text-base font-extrabold"
                        >
                          {item.price}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : layout === "grid" ? (
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col justify-between rounded-2xl border border-current/15 p-6 transition hover:border-current/35"
                    >
                      <div>
                        <span className="font-mono text-xs font-bold opacity-55">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
                        <p className="mt-2 text-sm opacity-75">{item.description}</p>
                      </div>
                      {item.price && (
                        <p
                          style={{ color: "var(--site-accent, #C42B1B)" }}
                          className="mt-5 font-mono text-base font-extrabold"
                        >
                          {item.price}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="divide-y divide-current/15 border-b border-current/15">
                  {items.map((item, idx) => (
                    <div
                      key={idx}
                      className="grid items-baseline gap-4 py-6 sm:grid-cols-12"
                    >
                      <span className="font-mono text-xs font-bold opacity-50 sm:col-span-1">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-xl font-bold sm:col-span-4">
                        {item.title}
                      </h3>
                      <p className="text-sm opacity-75 sm:col-span-5">
                        {item.description}
                      </p>
                      <span className="font-mono text-base font-extrabold sm:col-span-2 sm:text-right">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </AnimatedSection>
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
              { label: "Menu / Pricing", value: "menu" },
              { label: "Catalogue + WhatsApp Enquiry", value: "catalogue" },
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
              imageUrl: {
                type: "custom",
                label: "Thumbnail photo (optional)",
                render: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
                  <ImageField value={value} onChange={onChange} />
                ),
              },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          heading: "Menu & Catalogue",
          subheading: "Filter by category or enquire directly on WhatsApp.",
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
          textColor: "",
          backgroundImage: "",
          animation: "fade-up",
          padding: "normal",
          hidden: false,
        },
        render: ({
          heading = "Menu & Catalogue",
          subheading,
          mode,
          whatsapp,
          items = [],
          background,
          textColor,
          backgroundImage,
          animation = "fade-up",
          padding = "normal",
          hidden,
          puck,
        }: {
          heading?: string;
          subheading?: string;
          mode?: "menu" | "catalogue";
          whatsapp?: string;
          items?: CatalogueItem[];
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          animation?: ScrollAnimPreset;
          padding?: SectionPadding;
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
          return (
            <AnimatedSection
              id="catalogue"
              animation={animation}
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <MenuCatalogueView
                heading={heading}
                subheading={subheading}
                mode={mode}
                whatsapp={whatsapp}
                items={items}
              />
            </AnimatedSection>
          );
        },
      },

      Gallery: {
        label: "Photo Gallery",
        fields: {
          heading: { type: "text", label: "Heading" },
          subheading: { type: "text", label: "Subheading" },
          layout: {
            type: "radio",
            label: "Gallery motion",
            options: [
              { label: "Parallax Depth", value: "parallax" },
              { label: "Clean Grid", value: "grid" },
            ],
          },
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
          subheading: "",
          layout: "parallax",
          images: [],
          background: "#FBF7EE",
          textColor: "",
          backgroundImage: "",
          animation: "fade-up",
          padding: "normal",
          hidden: false,
        },
        render: ({
          heading = "Gallery",
          subheading,
          layout = "parallax",
          images = [],
          background,
          textColor,
          backgroundImage,
          animation = "fade-up",
          padding = "normal",
          hidden,
          puck,
        }: {
          heading?: string;
          subheading?: string;
          layout?: "parallax" | "grid";
          images?: Array<{ url: string; caption?: string }>;
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          animation?: ScrollAnimPreset;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Gallery" /> : <></>;
          }
          return (
            <AnimatedSection
              id="gallery"
              animation={animation}
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <ParallaxGalleryView
                heading={heading}
                subheading={subheading}
                images={images}
                layout={layout}
              />
            </AnimatedSection>
          );
        },
      },

      Team: {
        label: "Team / Specialists",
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
          heading: "Meet the Team",
          members: [
            {
              name: "Lead Specialist",
              role: "Founder",
              bio: "Dedicated to quality and personal attention.",
              photoUrl: "",
            },
          ],
          background: "#F4F8F6",
          textColor: "",
          backgroundImage: "",
          animation: "fade-up",
          padding: "normal",
          hidden: false,
        },
        render: ({
          heading = "Our Team",
          members = [],
          background,
          textColor,
          backgroundImage,
          animation = "fade-up",
          padding = "normal",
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
          textColor?: string;
          backgroundImage?: string;
          animation?: ScrollAnimPreset;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Team" /> : <></>;
          }
          return (
            <AnimatedSection
              id="team"
              animation={animation}
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <h2
                style={{ fontFamily: "var(--site-display-font)" }}
                className="border-b border-current/15 pb-6 text-3xl font-extrabold tracking-tight sm:text-5xl"
              >
                {heading}
              </h2>
              <div className="mt-10 grid gap-10 md:grid-cols-2">
                {members.map((m, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col gap-6 sm:flex-row sm:items-center"
                  >
                    {m.photoUrl && (
                      <img
                        src={m.photoUrl}
                        alt={m.name}
                        className="h-36 w-36 shrink-0 rounded-2xl border border-current/15 object-cover"
                      />
                    )}
                    <div>
                      <p
                        style={{ color: "var(--site-accent, #C42B1B)" }}
                        className="text-xs font-bold uppercase tracking-widest"
                      >
                        {m.role}
                      </p>
                      <h3
                        style={{ fontFamily: "var(--site-display-font)" }}
                        className="mt-1 text-2xl font-bold"
                      >
                        {m.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed opacity-80">
                        {m.bio}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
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
          textColor: "",
          backgroundImage: "",
          animation: "fade-up",
          padding: "normal",
          hidden: false,
        },
        render: ({
          heading = "Opening Hours",
          note,
          slots = [],
          background,
          textColor,
          backgroundImage,
          animation = "fade-up",
          padding = "normal",
          hidden,
          puck,
        }: {
          heading?: string;
          note?: string;
          slots?: Array<{ day: string; hours: string }>;
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          animation?: ScrollAnimPreset;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Timings" /> : <></>;
          }
          return (
            <AnimatedSection
              id="timings"
              animation={animation}
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] opacity-70">
                    <Clock className="h-4 w-4" />
                    <span>Visiting Hours</span>
                  </div>
                  <h2
                    style={{ fontFamily: "var(--site-display-font)" }}
                    className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
                  >
                    {heading}
                  </h2>
                  {note && (
                    <p className="mt-3 text-sm leading-relaxed opacity-80">{note}</p>
                  )}
                </div>

                <div className="divide-y divide-current/15 border-y border-current/15 lg:col-span-7">
                  {slots.map((s, idx) => (
                    <div
                      key={idx}
                      className="flex flex-wrap items-center justify-between gap-3 py-5 text-base"
                    >
                      <span className="font-semibold">{s.day}</span>
                      <span className="font-mono text-sm font-bold">{s.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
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
          heading: "Customer Stories",
          reviews: [
            {
              author: "Meera N.",
              rating: "5/5",
              quote: "Prompt, honest service and easy booking on WhatsApp.",
            },
          ],
          background: "#F4F8F6",
          textColor: "",
          backgroundImage: "",
          animation: "fade-up",
          padding: "normal",
          hidden: false,
        },
        render: ({
          heading = "Customer Reviews",
          reviews = [],
          background,
          textColor,
          backgroundImage,
          animation = "fade-up",
          padding = "normal",
          hidden,
          puck,
        }: {
          heading?: string;
          reviews?: Array<{ author: string; rating: string; quote: string }>;
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          animation?: ScrollAnimPreset;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Reviews" /> : <></>;
          }
          return (
            <AnimatedSection
              id="reviews"
              animation={animation}
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <h2
                style={{ fontFamily: "var(--site-display-font)" }}
                className="border-b border-current/15 pb-6 text-3xl font-extrabold tracking-tight sm:text-5xl"
              >
                {heading}
              </h2>
              <div className="mt-10 grid divide-y divide-current/15 md:grid-cols-2 md:divide-x md:divide-y-0">
                {reviews.map((r, idx) => (
                  <div
                    key={idx}
                    className="py-6 md:px-8 first:md:pl-0 last:md:pr-0"
                  >
                    <div className="flex items-center gap-1.5 text-amber-500">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-xs font-bold opacity-80">{r.rating}</span>
                    </div>
                    <p
                      style={{ fontFamily: "var(--site-display-font)" }}
                      className="mt-4 text-xl font-bold leading-snug sm:text-2xl"
                    >
                      &ldquo;{r.quote}&rdquo;
                    </p>
                    <p className="mt-4 text-sm font-semibold opacity-75">
                      — {r.author}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          );
        },
      },

      FAQ: {
        label: "FAQ Accordion",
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
          textColor: "",
          backgroundImage: "",
          animation: "fade-up",
          padding: "normal",
          hidden: false,
        },
        render: ({
          heading = "Frequently Asked Questions",
          items = [],
          background,
          textColor,
          backgroundImage,
          animation = "fade-up",
          padding = "normal",
          hidden,
          puck,
        }: {
          heading?: string;
          items?: Array<{ question: string; answer: string }>;
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          animation?: ScrollAnimPreset;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="FAQ" /> : <></>;
          }
          return (
            <AnimatedSection
              id="faq"
              animation={animation}
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <FaqAccordionView heading={heading} items={items} />
            </AnimatedSection>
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
          address: { type: "textarea", label: "Business address" },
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
          textColor: "",
          backgroundImage: "",
          animation: "fade-up",
          padding: "normal",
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
          textColor,
          backgroundImage,
          animation = "fade-up",
          padding = "normal",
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
          textColor?: string;
          backgroundImage?: string;
          animation?: ScrollAnimPreset;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Contact" /> : <></>;
          }
          const cleanWa = (whatsapp || phone || "").replace(/[^0-9]/g, "");
          return (
            <AnimatedSection
              id="contact"
              animation={animation}
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <div className="grid gap-12 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-65">
                      Get in touch
                    </p>
                    <h2
                      style={{ fontFamily: "var(--site-display-font)" }}
                      className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl"
                    >
                      {heading}
                    </h2>
                    {subheading && (
                      <p className="mt-3 text-base opacity-80">{subheading}</p>
                    )}
                  </div>

                  <div className="space-y-4 border-y border-current/15 py-6 text-sm">
                    {address && (
                      <p className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{address}</span>
                      </p>
                    )}
                    {phone && (
                      <p className="flex items-center gap-3 font-bold">
                        <Phone className="h-4 w-4 shrink-0" />
                        <a
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="underline underline-offset-4"
                        >
                          {phone}
                        </a>
                      </p>
                    )}
                    <div className="flex flex-wrap gap-3 pt-2">
                      {cleanWa && (
                        <a
                          href={`https://wa.me/${cleanWa}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-800"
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
                          className="inline-flex items-center gap-2 rounded-full border border-current/25 px-5 py-2.5 text-xs font-bold hover:opacity-80"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Open Google Maps
                        </a>
                      )}
                    </div>
                  </div>

                  {upiId && <UpiQrCard upiId={upiId} businessName={heading} />}
                </div>

                <div className="lg:col-span-6">
                  <div
                    className={`rounded-3xl border p-7 sm:p-8 ${
                      isDarkBg(background)
                        ? "border-current/20 bg-current/[0.06] text-current backdrop-blur-md"
                        : "border-black/10 bg-white text-[#1C1F1D] shadow-sm"
                    }`}
                  >
                    <h3
                      style={{ fontFamily: "var(--site-display-font)" }}
                      className="text-2xl font-bold"
                    >
                      Quick Enquiry
                    </h3>
                    <div className="mt-5">
                      <EnquiryFormClient
                        subdomain={siteContext.subdomain}
                        ctaLabel={ctaLabel}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          );
        },
      },

      Footer: {
        label: "Footer",
        fields: {
          layout: {
            type: "radio",
            label: "Footer style",
            options: [
              { label: "Compact Bar", value: "compact" },
              { label: "Studio Multi-Column", value: "studio" },
            ],
          },
          businessName: { type: "text", label: "Business name" },
          tagline: { type: "text", label: "Address / short note" },
          ctaText: { type: "text", label: "CTA button text (Studio style)" },
          ctaHref: { type: "text", label: "CTA link (Studio style)" },
          ...commonSectionFields,
        },
        defaultProps: {
          layout: "compact",
          businessName: "Your Business",
          tagline: "Thank you for visiting",
          ctaText: "Contact Us",
          ctaHref: "#contact",
          background: "#1A4433",
          textColor: "#FBF7EE",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          layout = "compact",
          businessName = "Your Business",
          tagline = "",
          ctaText = "Contact Us",
          ctaHref = "#contact",
          background,
          textColor,
          hidden,
          puck,
        }: {
          layout?: "compact" | "studio";
          businessName?: string;
          tagline?: string;
          ctaText?: string;
          ctaHref?: string;
          background?: string;
          textColor?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="Footer" /> : <></>;
          }
          if (layout === "studio") {
            return (
              <footer
                style={getSectionStyle(background, undefined, textColor)}
                className="w-full border-t border-current/15 px-6 py-16 sm:px-8 lg:px-12"
              >
                <div className="mx-auto w-full max-w-7xl space-y-10">
                  <div className="flex flex-col justify-between gap-8 border-b border-current/15 pb-10 lg:flex-row lg:items-end">
                    <div className="max-w-xl">
                      <p className="text-xs font-bold uppercase tracking-[0.22em] opacity-65">
                        Get Started
                      </p>
                      <h2
                        style={{ fontFamily: "var(--site-display-font)" }}
                        className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl"
                      >
                        {businessName}
                      </h2>
                      {tagline && (
                        <p className="mt-3 text-sm leading-relaxed opacity-80">
                          {tagline}
                        </p>
                      )}
                    </div>
                    {ctaText && (
                      <a
                        href={ctaHref || "#contact"}
                        style={{ backgroundColor: "var(--site-accent, #C42B1B)" }}
                        className="inline-flex shrink-0 items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white transition hover:brightness-110"
                      >
                        {ctaText}
                      </a>
                    )}
                  </div>

                  <div className="grid gap-8 sm:grid-cols-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-55">
                        Quick Navigation
                      </p>
                      <ul className="mt-3 space-y-2 text-sm font-semibold opacity-85">
                        <li>
                          <a href="#services" className="hover:underline">
                            Services &amp; Offerings
                          </a>
                        </li>
                        <li>
                          <a href="#gallery" className="hover:underline">
                            Gallery &amp; Showcase
                          </a>
                        </li>
                        <li>
                          <a href="#contact" className="hover:underline">
                            Enquiry &amp; Map
                          </a>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-55">
                        Direct Connect
                      </p>
                      <ul className="mt-3 space-y-2 text-sm opacity-80">
                        <li>Instant WhatsApp desk</li>
                        <li>UPI QR &amp; transparent billing</li>
                      </ul>
                    </div>

                    <div className="flex flex-col items-start justify-between gap-4 sm:items-end">
                      {siteContext.showBadge && (
                        <a
                          href="/"
                          className="rounded-full border border-current/25 px-3.5 py-1.5 text-xs font-semibold hover:opacity-100"
                        >
                          Made with BanaoSite
                        </a>
                      )}
                      {siteContext.onReportClick && (
                        <button
                          type="button"
                          onClick={siteContext.onReportClick}
                          className="inline-flex items-center gap-1.5 text-xs underline opacity-75 hover:opacity-100"
                        >
                          <Flag className="h-3.5 w-3.5" />
                          Report fake site
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </footer>
            );
          }

          return (
            <footer
              style={getSectionStyle(background, undefined, textColor)}
              className="w-full border-t border-current/15 px-5 py-12 sm:px-8 lg:px-12"
            >
              <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p
                    style={{ fontFamily: "var(--site-display-font)" }}
                    className="text-xl font-bold"
                  >
                    {businessName}
                  </p>
                  <p className="mt-1 text-xs opacity-75">{tagline}</p>
                </div>
                <div className="flex flex-wrap items-center gap-5 text-xs opacity-80">
                  {siteContext.showBadge && (
                    <a
                      href="/"
                      className="rounded-full border border-current/25 px-3.5 py-1.5 font-semibold hover:opacity-100"
                    >
                      Made with BanaoSite
                    </a>
                  )}
                  {siteContext.onReportClick && (
                    <button
                      type="button"
                      onClick={siteContext.onReportClick}
                      className="inline-flex items-center gap-1.5 underline hover:opacity-100"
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

      VelocityMarquee: {
        label: "Animated Ticker / Stack Ribbon",
        fields: {
          eyebrow: { type: "text", label: "Ribbon label (optional)" },
          speed: { type: "number", label: "Loop seconds (higher = slower)" },
          items: {
            type: "array",
            label: "Marquee items",
            arrayFields: {
              text: { type: "text", label: "Label" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          eyebrow: "Technologies & Capabilities",
          speed: 24,
          items: [
            { text: "Next.js 16" },
            { text: "Motion Animation" },
            { text: "Tailwind CSS" },
            { text: "Cloudflare Edge" },
            { text: "TypeScript" },
          ],
          background: "#0B0B0A",
          textColor: "#FAFAFA",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          eyebrow,
          items = [],
          speed = 24,
          background,
          textColor,
          hidden,
          puck,
        }: {
          eyebrow?: string;
          items?: Array<{ text: string }>;
          speed?: number;
          background?: string;
          textColor?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? (
              <HiddenPlaceholder name="VelocityMarquee" />
            ) : (
              <></>
            );
          }
          return (
            <section style={getSectionStyle(background, undefined, textColor)}>
              <VelocityMarqueeView
                eyebrow={eyebrow}
                items={items}
                speed={speed}
              />
            </section>
          );
        },
      },

      SpotlightBento: {
        label: "Spotlight Glow Bento (React Bits / 21st.dev)",
        fields: {
          eyebrow: { type: "text", label: "Eyebrow" },
          heading: { type: "text", label: "Heading" },
          subheading: { type: "text", label: "Subheading" },
          cards: {
            type: "array",
            label: "Bento cards",
            arrayFields: {
              tag: { type: "text", label: "Tag pill" },
              title: { type: "text", label: "Card title" },
              metric: { type: "text", label: "Highlight metric" },
              description: { type: "textarea", label: "Description" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          eyebrow: "Highlights",
          heading: "Built for speed and craft",
          subheading: "Move your cursor across each card to reveal interactive spotlight glow.",
          cards: [
            {
              tag: "Featured",
              title: "Production Performance",
              metric: "2.4x faster",
              description: "Sub-second loads on Indian 4G networks with zero bloated JS.",
            },
          ],
          background: "#09090B",
          textColor: "#FAFAFA",
          backgroundImage: "",
          animation: "blur-rise",
          padding: "normal",
          hidden: false,
        },
        render: ({
          eyebrow,
          heading = "Highlights",
          subheading,
          cards = [],
          background,
          textColor,
          backgroundImage,
          animation = "blur-rise",
          padding = "normal",
          hidden,
          puck,
        }: {
          eyebrow?: string;
          heading?: string;
          subheading?: string;
          cards?: Array<{
            tag?: string;
            title: string;
            metric?: string;
            description: string;
          }>;
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          animation?: ScrollAnimPreset;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? (
              <HiddenPlaceholder name="SpotlightBento" />
            ) : (
              <></>
            );
          }
          return (
            <AnimatedSection
              animation={animation}
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <SpotlightBentoView
                eyebrow={eyebrow}
                heading={heading}
                subheading={subheading}
                cards={cards}
              />
            </AnimatedSection>
          );
        },
      },

      TimelineJourney: {
        label: "Scroll Timeline Journey (MotionSite)",
        fields: {
          eyebrow: { type: "text", label: "Eyebrow" },
          heading: { type: "text", label: "Heading" },
          steps: {
            type: "array",
            label: "Timeline steps",
            arrayFields: {
              phase: { type: "text", label: "Phase / Year" },
              title: { type: "text", label: "Title" },
              description: { type: "textarea", label: "Details" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          eyebrow: "Process",
          heading: "How we take ideas to launch",
          steps: [
            {
              phase: "Step 01",
              title: "Architecture & Prototype",
              description: "Interactive clickable flows ready within 72 hours.",
            },
          ],
          background: "#FFFFFF",
          textColor: "#0F172A",
          backgroundImage: "",
          animation: "fade-up",
          padding: "normal",
          hidden: false,
        },
        render: ({
          eyebrow,
          heading = "How We Deliver",
          steps = [],
          background,
          textColor,
          backgroundImage,
          animation = "fade-up",
          padding = "normal",
          hidden,
          puck,
        }: {
          eyebrow?: string;
          heading?: string;
          steps?: Array<{ phase: string; title: string; description: string }>;
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          animation?: ScrollAnimPreset;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? (
              <HiddenPlaceholder name="TimelineJourney" />
            ) : (
              <></>
            );
          }
          return (
            <AnimatedSection
              animation={animation}
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <TimelineJourneyView
                eyebrow={eyebrow}
                heading={heading}
                steps={steps}
              />
            </AnimatedSection>
          );
        },
      },

      DaybreakScroll: {
        label: "GSAP Night-to-Morning Scroll",
        fields: {
          eyebrow: { type: "text", label: "Eyebrow" },
          nightTitle: { type: "text", label: "Night phase headline" },
          nightCaption: { type: "textarea", label: "Night phase description" },
          dawnTitle: { type: "text", label: "Dawn phase headline" },
          dawnCaption: { type: "textarea", label: "Dawn phase description" },
          morningTitle: { type: "text", label: "Morning phase headline" },
          morningCaption: { type: "textarea", label: "Morning phase description" },
          ctaText: { type: "text", label: "Button text" },
          ctaHref: { type: "text", label: "Button link" },
          ...commonSectionFields,
        },
        defaultProps: {
          eyebrow: "Night to Morning",
          nightTitle: "Quietly working while the city sleeps",
          nightCaption: "Late-night requests are logged cleanly with zero hassle.",
          dawnTitle: "Prepared fresh before dawn",
          dawnCaption: "Every order & slot is organized cleanly for sunrise.",
          morningTitle: "Bright morning service, ready for you",
          morningCaption: "Walk in or confirm instantly on WhatsApp.",
          ctaText: "Connect on WhatsApp",
          ctaHref: "#contact",
          background: "#070B18",
          textColor: "#F8FAFC",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          eyebrow,
          nightTitle,
          nightCaption,
          dawnTitle,
          dawnCaption,
          morningTitle,
          morningCaption,
          ctaText,
          ctaHref,
          hidden,
          puck,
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
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? (
              <HiddenPlaceholder name="DaybreakScroll" />
            ) : (
              <></>
            );
          }
          return (
            <DaybreakScrollView
              eyebrow={eyebrow}
              nightTitle={nightTitle}
              nightCaption={nightCaption}
              dawnTitle={dawnTitle}
              dawnCaption={dawnCaption}
              morningTitle={morningTitle}
              morningCaption={morningCaption}
              ctaText={ctaText}
              ctaHref={ctaHref}
            />
          );
        },
      },

      MicroDeck: {
        label: "Micro-Interaction Selector Deck",
        fields: {
          eyebrow: { type: "text", label: "Eyebrow" },
          heading: { type: "text", label: "Heading" },
          subheading: { type: "text", label: "Subheading" },
          whatsapp: { type: "text", label: "WhatsApp number (digits)" },
          items: {
            type: "array",
            label: "Interactive items",
            arrayFields: {
              category: { type: "text", label: "Category tab" },
              title: { type: "text", label: "Item title" },
              price: { type: "text", label: "Price / tag" },
              details: { type: "textarea", label: "Short description" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          eyebrow: "Interactive Selection",
          heading: "Tap any option for instant response",
          subheading: "Select a card below to pre-fill your WhatsApp message.",
          whatsapp: "",
          items: [
            {
              category: "Popular",
              title: "Express Package",
              price: "₹499",
              details: "Priority slot & confirmation.",
            },
          ],
          background: "#FFFFFF",
          textColor: "#0F172A",
          backgroundImage: "",
          animation: "fade-up",
          padding: "normal",
          hidden: false,
        },
        render: ({
          eyebrow,
          heading,
          subheading,
          whatsapp,
          items = [],
          background,
          textColor,
          backgroundImage,
          animation = "fade-up",
          padding = "normal",
          hidden,
          puck,
        }: {
          eyebrow?: string;
          heading?: string;
          subheading?: string;
          whatsapp?: string;
          items?: Array<{
            category: string;
            title: string;
            price: string;
            details: string;
          }>;
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          animation?: ScrollAnimPreset;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? (
              <HiddenPlaceholder name="MicroDeck" />
            ) : (
              <></>
            );
          }
          return (
            <AnimatedSection
              animation={animation}
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <MicroDeckView
                eyebrow={eyebrow}
                heading={heading}
                subheading={subheading}
                whatsapp={whatsapp}
                items={items}
              />
            </AnimatedSection>
          );
        },
      },

      ExplodedView: {
        label: "Scroll Camera & Exploded View (3D)",
        fields: {
          eyebrow: { type: "text", label: "Eyebrow" },
          heading: { type: "text", label: "Heading" },
          subheading: { type: "textarea", label: "Subheading" },
          ctaText: { type: "text", label: "Button text" },
          ctaHref: { type: "text", label: "Button link" },
          layers: {
            type: "array",
            label: "Exploded 3D layers",
            arrayFields: {
              tag: { type: "text", label: "Layer label" },
              title: { type: "text", label: "Layer title" },
              detail: { type: "textarea", label: "Layer details" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          eyebrow: "Exploded Architecture · Scroll Camera",
          heading: "Every craft layer, engineered together",
          subheading:
            "Scroll to explode each stage in 3D perspective, or click a plate to inspect.",
          ctaText: "Book Consultation",
          ctaHref: "#contact",
          layers: [
            {
              tag: "Discovery",
              title: "Research & Creative Direction",
              detail: "Audience positioning, visual moodboard, and architecture.",
            },
            {
              tag: "Craft",
              title: "Three.js & GSAP Choreography",
              detail: "Smooth 60fps scroll motion and depth-of-field layers.",
            },
            {
              tag: "Launch",
              title: "Custom Domain & Live Analytics",
              detail: "Fast CDN hosting, SSL security, and instant enquiry capture.",
            },
          ],
          background: "#0B110F",
          textColor: "#F0E4CC",
          backgroundImage: "",
          animation: "none",
          padding: "spacious",
          hidden: false,
        },
        render: ({
          eyebrow,
          heading,
          subheading,
          layers = [],
          ctaText,
          ctaHref,
          background,
          textColor,
          backgroundImage,
          padding = "spacious",
          hidden,
          puck,
        }: {
          eyebrow?: string;
          heading?: string;
          subheading?: string;
          layers?: ExplodedLayerItem[];
          ctaText?: string;
          ctaHref?: string;
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? (
              <HiddenPlaceholder name="ExplodedView" />
            ) : (
              <></>
            );
          }
          return (
            <AnimatedSection
              animation="none"
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <ExplodedStackView
                eyebrow={eyebrow}
                heading={heading}
                subheading={subheading}
                layers={layers}
                ctaText={ctaText}
                ctaHref={ctaHref}
              />
            </AnimatedSection>
          );
        },
      },

      SidewaysScroll: {
        label: "Sideways Horizontal Scroll",
        fields: {
          eyebrow: { type: "text", label: "Eyebrow" },
          heading: { type: "text", label: "Heading" },
          slides: {
            type: "array",
            label: "Horizontal cards",
            arrayFields: {
              tag: { type: "text", label: "Tag" },
              title: { type: "text", label: "Title" },
              caption: { type: "textarea", label: "Caption" },
              imageUrl: {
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
          eyebrow: "Sideways Scroll",
          heading: "Scroll down to move across",
          slides: [],
          background: "#111315",
          textColor: "#F4F4F5",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          eyebrow,
          heading,
          slides = [],
          background,
          textColor,
          backgroundImage,
          hidden,
          puck,
        }: {
          eyebrow?: string;
          heading?: string;
          slides?: SidewaysSlide[];
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="SidewaysScroll" /> : <></>;
          }
          return (
            <section style={getSectionStyle(background, backgroundImage, textColor)}>
              <SidewaysScrollView eyebrow={eyebrow} heading={heading} slides={slides} />
            </section>
          );
        },
      },

      StickyStack: {
        label: "Sticky Stack Cards",
        fields: {
          eyebrow: { type: "text", label: "Eyebrow" },
          heading: { type: "text", label: "Heading" },
          cards: {
            type: "array",
            label: "Stacking cards",
            arrayFields: {
              tag: { type: "text", label: "Tag" },
              title: { type: "text", label: "Title" },
              price: { type: "text", label: "Price / Metric" },
              description: { type: "textarea", label: "Description" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          eyebrow: "Sticky Stack",
          heading: "Cards pile up cleanly as you scroll",
          cards: [],
          background: "#F6EBE8",
          textColor: "#2D1117",
          backgroundImage: "",
          padding: "normal",
          hidden: false,
        },
        render: ({
          eyebrow,
          heading,
          cards = [],
          background,
          textColor,
          backgroundImage,
          padding = "normal",
          hidden,
          puck,
        }: {
          eyebrow?: string;
          heading?: string;
          cards?: StickyStackItem[];
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="StickyStack" /> : <></>;
          }
          return (
            <AnimatedSection
              animation="none"
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <StickyStackView eyebrow={eyebrow} heading={heading} cards={cards} />
            </AnimatedSection>
          );
        },
      },

      ImageTrail: {
        label: "Mouse Image Trail Canvas",
        fields: {
          eyebrow: { type: "text", label: "Eyebrow" },
          heading: { type: "text", label: "Heading" },
          subheading: { type: "textarea", label: "Subheading" },
          images: {
            type: "array",
            label: "Trail photos",
            arrayFields: {
              url: {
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
          eyebrow: "Image Trail",
          heading: "Pictures follow your mouse, then fade",
          subheading: "Move your pointer across this canvas to spawn gallery frames.",
          images: [],
          background: "#1A1E22",
          textColor: "#F4F4F5",
          backgroundImage: "",
          padding: "normal",
          hidden: false,
        },
        render: ({
          eyebrow,
          heading,
          subheading,
          images = [],
          background,
          textColor,
          backgroundImage,
          padding = "normal",
          hidden,
          puck,
        }: {
          eyebrow?: string;
          heading?: string;
          subheading?: string;
          images?: Array<{ url: string }>;
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="ImageTrail" /> : <></>;
          }
          return (
            <AnimatedSection
              animation="none"
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <ImageTrailView
                eyebrow={eyebrow}
                heading={heading}
                subheading={subheading}
                images={images}
              />
            </AnimatedSection>
          );
        },
      },

      TiltCursor: {
        label: "3D Tilt Cards + View Cursor",
        fields: {
          eyebrow: { type: "text", label: "Eyebrow" },
          heading: { type: "text", label: "Heading" },
          cursorLabel: { type: "text", label: "Hover cursor word (e.g. View)" },
          cards: {
            type: "array",
            label: "Tilt cards",
            arrayFields: {
              tag: { type: "text", label: "Tag" },
              title: { type: "text", label: "Title" },
              caption: { type: "textarea", label: "Caption" },
              href: { type: "text", label: "Click link" },
              imageUrl: {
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
          eyebrow: "Tilt + Cursor Label",
          heading: "Cards lean toward your mouse",
          cursorLabel: "View",
          cards: [],
          background: "#111315",
          textColor: "#F4F4F5",
          backgroundImage: "",
          padding: "normal",
          hidden: false,
        },
        render: ({
          eyebrow,
          heading,
          cursorLabel = "View",
          cards = [],
          background,
          textColor,
          backgroundImage,
          padding = "normal",
          hidden,
          puck,
        }: {
          eyebrow?: string;
          heading?: string;
          cursorLabel?: string;
          cards?: TiltCursorCard[];
          background?: string;
          textColor?: string;
          backgroundImage?: string;
          padding?: SectionPadding;
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="TiltCursor" /> : <></>;
          }
          return (
            <AnimatedSection
              animation="fade-up"
              padding={padding}
              background={background}
              backgroundImage={backgroundImage}
              textColor={textColor}
            >
              <TiltCursorGridView
                eyebrow={eyebrow}
                heading={heading}
                cursorLabel={cursorLabel}
                cards={cards}
              />
            </AnimatedSection>
          );
        },
      },

      ColourShift: {
        label: "Scroll Colour-Shift Story",
        fields: {
          eyebrow: { type: "text", label: "Eyebrow" },
          stages: {
            type: "array",
            label: "Colour chapters",
            arrayFields: {
              label: { type: "text", label: "Step label" },
              heading: { type: "text", label: "Headline" },
              body: { type: "textarea", label: "Details" },
              bgColor: { type: "text", label: "Background hex (e.g. #4A1922)" },
              textColor: { type: "text", label: "Text hex (e.g. #FFF9F7)" },
            },
          },
          ...commonSectionFields,
        },
        defaultProps: {
          eyebrow: "Colour Shift",
          stages: [],
          background: "#F6EBE8",
          textColor: "#2D1117",
          backgroundImage: "",
          hidden: false,
        },
        render: ({
          eyebrow,
          stages = [],
          hidden,
          puck,
        }: {
          eyebrow?: string;
          stages?: ColourShiftStage[];
          hidden?: boolean;
          puck?: { isEditing?: boolean };
        }) => {
          if (hidden) {
            return puck?.isEditing ? <HiddenPlaceholder name="ColourShift" /> : <></>;
          }
          return <ColourShiftView eyebrow={eyebrow} stages={stages} />;
        },
      },
    },
  };
}

export const defaultPuckConfig = createPuckConfig();
