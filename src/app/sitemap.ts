import type { MetadataRoute } from "next";
import { allTools as tools } from "@/data/tools";
import { allBlogPosts } from "@/data/blog";
import { categories } from "@/data/categories";
import { comparisons } from "@/data/comparisons";
import { bestLists } from "@/data/bestLists";
import { ALTERNATIVES_MAP } from "@/data/alternatives";
import { BLUEPRINTS } from "@/data/blueprints";

const BASE_URL = "https://aisaastoolkit.com";
const LAST_RELEASE_DATE = "2026-12-20";
const REDIRECTED_BLOG_SLUGS = new Set([
  "make-com-pricing-guide-2026",
  "elevenlabs-pricing-guide-2026",
  "best-elevenlabs-alternatives-2026",
]);

type ChangeFreq = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

function entry(path: string, priority: number, freq: ChangeFreq, date?: string): MetadataRoute.Sitemap[number] {
  return {
    url:             `${BASE_URL}${path}`,
    lastModified:    new Date(date || LAST_RELEASE_DATE),
    changeFrequency: freq,
    priority,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Core commercial & editorial hubs
    entry("/",                    1.0,  "weekly"),
    entry("/tools",               0.95, "weekly"),
    entry("/reviews",             0.92, "weekly"),
    entry("/deals",               0.9,  "weekly"),
    entry("/blueprints",          0.9,  "weekly"),
    entry("/blog",                0.85, "weekly"),
    entry("/about",               0.5,  "monthly"),
    entry("/contact",             0.4,  "monthly"),
    entry("/editorial-policy",    0.5,  "monthly"),
    entry("/methodology",         0.6,  "monthly"),

    // Blueprints
    ...BLUEPRINTS.map((b) => entry(`/blueprints/${b.slug}`, 0.9, "weekly")),

    // Tool reviews
    ...tools.map((t) => entry(`/reviews/${t.slug}`, 0.9, "monthly", t.lastUpdated)),

    // Comparisons
    ...comparisons.map((c) => entry(`/compare/${c.slug}`, 0.88, "monthly", c.lastUpdated)),

    // Best-of lists
    ...bestLists.map((l) => entry(`/best/${l.slug}`, 0.85, "monthly", l.lastUpdated)),

    // Category pages
    ...categories.map((c) => entry(`/category/${c.slug}`, 0.8, "weekly")),

    // Blog posts (exclude 301-redirected duplicates to prevent cannibalization)
    ...allBlogPosts
      .filter((p) => !REDIRECTED_BLOG_SLUGS.has(p.slug))
      .map((p) => entry(`/blog/${p.slug}`, 0.8, "monthly", p.updatedAt)),

    // Alternatives pages
    ...tools
      .filter((t) => Object.hasOwn(ALTERNATIVES_MAP, t.slug))
      .map((t) => entry(`/alternatives/${t.slug}`, 0.75, "monthly", t.lastUpdated)),

    // Pricing pages — only include tools with structured pricing tiers (avoids thin pages)
    ...tools
      .filter((t) => (t.pricingTiers ?? t.pricing?.tiers ?? []).length >= 2)
      .map((t) => entry(`/pricing/${t.slug}`, 0.8, "monthly", t.lastUpdated)),
  ];
}
