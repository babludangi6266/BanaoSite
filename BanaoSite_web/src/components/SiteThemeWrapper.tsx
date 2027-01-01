import type { SiteTheme } from "@/lib/types";

const FONT_STACKS: Record<
  SiteTheme["fontPair"],
  { display: string; body: string }
> = {
  "bricolage-inter": {
    display: "var(--font-bricolage), system-ui, sans-serif",
    body: "var(--font-inter), 'Noto Sans Devanagari', system-ui, sans-serif",
  },
  "serif-sans": {
    display: "var(--font-fraunces), Georgia, serif",
    body: "var(--font-inter), system-ui, sans-serif",
  },
  "poppins-inter": {
    display: "var(--font-jakarta), var(--font-inter), system-ui, sans-serif",
    body: "var(--font-jakarta), var(--font-inter), system-ui, sans-serif",
  },
  "devanagari-clean": {
    display: "'Noto Sans Devanagari', var(--font-bricolage), sans-serif",
    body: "'Noto Sans Devanagari', var(--font-inter), sans-serif",
  },
  "luxury-editorial": {
    display: "var(--font-cormorant), Georgia, serif",
    body: "var(--font-jakarta), var(--font-inter), sans-serif",
  },
  "swiss-grotesk": {
    display: "var(--font-space), var(--font-inter), sans-serif",
    body: "var(--font-inter), system-ui, sans-serif",
  },
  "cyber-mono": {
    display: "var(--font-jetbrains), monospace",
    body: "var(--font-space), var(--font-inter), sans-serif",
  },
};

const PRINT_GRAIN_SVG =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .35 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

export function SiteThemeWrapper({
  theme,
  children,
}: {
  theme: SiteTheme;
  children: React.ReactNode;
}) {
  const fonts = FONT_STACKS[theme.fontPair] || FONT_STACKS["bricolage-inter"];
  return (
    <div
      style={
        {
          "--site-primary": theme.primaryColor,
          "--site-accent": theme.accentColor,
          "--site-bg": theme.bgColor,
          "--site-surface": theme.surfaceColor,
          "--site-text": theme.textColor,
          "--site-display-font": fonts.display,
          "--site-body-font": fonts.body,
          backgroundColor: theme.bgColor,
          color: theme.textColor,
          fontFamily: fonts.body,
        } as React.CSSProperties
      }
      className="relative min-h-screen antialiased"
    >
      {theme.grain && (
        <div
          aria-hidden="true"
          style={{ backgroundImage: PRINT_GRAIN_SVG }}
          className="pointer-events-none fixed inset-0 z-40 opacity-[0.14] mix-blend-overlay"
        />
      )}
      {children}
    </div>
  );
}
