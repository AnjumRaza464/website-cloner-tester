import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/site";
import { portfolio } from "@/lib/mockData";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getBaseUrl();
  const now = new Date();

  const pages = [
    { path: "/", priority: 1 },
    { path: "/about-us", priority: 0.8 },
    { path: "/team", priority: 0.7 },
    { path: "/portfolio", priority: 0.8 },
    { path: "/contact-us", priority: 0.7 },
  ].map((p) => ({
    url: `${base}${p.path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p.priority,
  }));

  const projects = portfolio.map((pr) => ({
    url: `${base}/portfolio/${pr.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...pages, ...projects];
}
