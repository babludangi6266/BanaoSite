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
      className="min-h-screen antialiased"
    >
      {children}
    </div>
  );
}
