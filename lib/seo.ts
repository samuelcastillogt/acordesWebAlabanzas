const vercelProductionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelProductionDomain
    ? `https://${vercelProductionDomain}`
    : "http://127.0.0.1:3000");
export const SITE_NAME = "Acordes de Alabanza";
export const SITE_TAGLINE = "Acordes de alabanzas y adoración para guitarra, con tono, capo y análisis";

export function absoluteUrl(pathname: string): string {
  return new URL(pathname, SITE_URL).toString();
}

export function truncateDescription(value: string, max = 158): string {
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1).trimEnd()}…`;
}

/** Serializes JSON-LD safely for an inline <script>. */
export function jsonLdScript(data: unknown): { __html: string } {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

const TITLE_MAX = 65;
const SUFFIX = ` | ${SITE_NAME}`;

/**
 * Picks the most descriptive title that fits in search results: the first candidate that fits
 * with the site-name suffix, else the first that fits alone, else the shortest one.
 */
export function fitTitle(candidates: string[]): string | { absolute: string } {
  const withSuffix = candidates.find((value) => value.length + SUFFIX.length <= TITLE_MAX);
  if (withSuffix) return withSuffix;
  const alone = candidates.find((value) => value.length <= TITLE_MAX);
  return { absolute: alone ?? [...candidates].sort((a, b) => a.length - b.length)[0] };
}
