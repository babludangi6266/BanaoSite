/**
 * Recursively strips dangerous HTML tags, script payloads, and unsafe javascript: URLs
 * from user-submitted strings and nested Puck JSON payloads (Security basics: no raw HTML or scripts).
 */
export function sanitizeText(value: string): string {
  return value
    .replace(/<\s*script[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/javascript\s*:/gi, "")
    .trim();
}

export function sanitizeUrl(value: string): string {
  const cleaned = value.trim();
  if (!cleaned) return "";
  if (/^(javascript|data|vbscript):/i.test(cleaned)) {
    return "";
  }
  return cleaned;
}

export function sanitizeUnknown<T>(input: T): T {
  if (typeof input === "string") {
    return sanitizeText(input) as unknown as T;
  }
  if (Array.isArray(input)) {
    return input.map((item) => sanitizeUnknown(item)) as unknown as T;
  }
  if (input && typeof input === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(input as Record<string, unknown>)) {
      const lower = key.toLowerCase();
      if (
        typeof val === "string" &&
        (lower.includes("url") ||
          lower.includes("href") ||
          lower.includes("link") ||
          lower.includes("image") ||
          lower.includes("photo") ||
          lower.includes("avatar"))
      ) {
        out[key] = sanitizeUrl(val);
      } else {
        out[key] = sanitizeUnknown(val);
      }
    }
    return out as T;
  }
  return input;
}

export function slugifySubdomain(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}
