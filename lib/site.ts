// Central site metadata + canonical base URL (used by metadata, sitemap, robots, JSON-LD)

export const SITE = {
  name: "UniKyn",
  title: "UniKyn | Where unicorns are born",
  description:
    "UniKyn is an AI-native venture studio. We build bold brands, products and go-to-market engines for the next generation of ambitious companies.",
  tagline: "Where unicorns are born.",
  twitter: "@unikyn",
};

/**
 * Canonical base URL.
 * Set NEXT_PUBLIC_SITE_URL in Vercel to your real domain for best results.
 * Falls back to Vercel's production/preview URL, then a sensible default.
 */
export function getBaseUrl(): string {
  const env = process.env.NEXT_PUBLIC_SITE_URL;
  if (env) return env.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "https://unikyn.com";
}
