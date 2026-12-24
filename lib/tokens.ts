export type Theme = "light" | "dark";
export type ColorTokens = Record<string, string>;

/** Pulls the hex colour tokens for each theme out of globals.css. */
export function readColorTokens(css: string): Record<Theme, ColorTokens> {
  const block = (selector: string): ColorTokens => {
    const start = css.indexOf(`${selector} {`);
    if (start === -1) throw new Error(`No ${selector} block in the stylesheet`);
    const body = css.slice(start, css.indexOf("}", start));
    return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/gi)].map((m) => [m[1], m[2]]));
  };
  const light = block(":root");
  return { light, dark: { ...light, ...block('[data-theme="dark"]') } };
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio, 1 to 21. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Every text or control pair the site uses, and the ratio it must reach. */
export const PAIRS: { fg: string; bg: string; min: number; use: string }[] = [
  { fg: "ink", bg: "ground", min: 7, use: "Body text" },
  { fg: "ink", bg: "panel", min: 7, use: "Text on panels" },
  { fg: "ink-soft", bg: "ground", min: 4.5, use: "Secondary text" },
  { fg: "ink-soft", bg: "panel", min: 4.5, use: "Secondary text on panels" },
  { fg: "ink-soft", bg: "raised", min: 4.5, use: "Secondary text on cards" },
  { fg: "primary", bg: "ground", min: 4.5, use: "Links" },
  { fg: "primary", bg: "panel", min: 4.5, use: "Links on panels" },
  { fg: "on-primary", bg: "primary", min: 4.5, use: "Primary button" },
  { fg: "on-primary", bg: "primary-hover", min: 4.5, use: "Primary button, hovered" },
  { fg: "good", bg: "good-tint", min: 4.5, use: "Success badge" },
  { fg: "warn", bg: "warn-tint", min: 4.5, use: "Warning badge" },
  { fg: "bad", bg: "bad-tint", min: 4.5, use: "Error badge" },
  { fg: "bad", bg: "ground", min: 4.5, use: "Field error" },
  { fg: "line-strong", bg: "ground", min: 3, use: "Input border" },
  { fg: "line-strong", bg: "panel", min: 3, use: "Input border on panels" },
  { fg: "on-shirt", bg: "shirt", min: 4.5, use: "Hero button" },
  { fg: "on-backdrop", bg: "backdrop", min: 4.5, use: "Hero text" },
];
