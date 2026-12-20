import { allTools as tools } from "@/data/tools";
import { allBlogPosts } from "@/data/blog";
import { comparisons } from "@/data/comparisons";
import { bestLists } from "@/data/bestLists";
import { ALTERNATIVES_MAP } from "@/data/alternatives";

const SITE_URL = "https://aisaastoolkit.com";
const REDIRECTED_BLOG_SLUGS = new Set([
  "make-com-pricing-guide-2026",
  "elevenlabs-pricing-guide-2026",
  "best-elevenlabs-alternatives-2026",
]);

export function GET() {
  const topGuides = [
    `- [Make.com Templates (Dec 2026): 15 Ready-to-Use AI & CRM Scenarios](${SITE_URL}/blog/make-com-templates)`,
    `- [Make.com Pricing (Dec 2026): Free vs Core ($10.59/mo) & Zapier Savings](${SITE_URL}/blog/make-com-pricing)`,
    `- [Make.com Review (Dec 2026): Verdict, Pricing & Year-End Offers](${SITE_URL}/blog/make-com-review-2026)`,
    `- [ElevenLabs Pricing (Dec 2026): Free vs $6 Starter, $22 Creator & All 6 Plans](${SITE_URL}/blog/elevenlabs-pricing-2026)`,
    `- [Hostinger VPS Pricing (Dec 2026): KVM 1-8 Plans From $4.99/mo](${SITE_URL}/blog/hostinger-vps-pricing-guide-2026)`,
    `- [NordPass Review 2026: Security, Passkeys & Current Deal](${SITE_URL}/blog/nordpass-review-2026)`,
    `- [7 Best AI Video Generators (Dec 2026): Runway, Sora, HeyGen & Synthesia](${SITE_URL}/blog/best-ai-video-generators-2026)`,
    `- [Cursor AI Pricing 2026: Free vs $20 Pro vs $40 Business](${SITE_URL}/pricing/cursor)`,
  ];

  const blogLinks = allBlogPosts
    .filter((p) => !REDIRECTED_BLOG_SLUGS.has(p.slug))
    .slice(0, 40)
    .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug})`);

  const reviewLinks = tools
    .slice(0, 30)
    .map((t) => `- [${t.name} Review](${SITE_URL}/reviews/${t.slug})`);

  const compareLinks = comparisons
    .slice(0, 25)
    .map((c) => `- [${c.title}](${SITE_URL}/compare/${c.slug})`);

  const bestLinks = bestLists
    .slice(0, 15)
    .map((l) => `- [${l.title}](${SITE_URL}/best/${l.slug})`);

  const altLinks = tools
    .filter((t) => Object.hasOwn(ALTERNATIVES_MAP, t.slug))
    .slice(0, 20)
    .map((t) => `- [Best ${t.name} Alternatives](${SITE_URL}/alternatives/${t.slug})`);

  const lines = [
    "# AISaaSToolkit",
    "",
    "> Independent hands-on reviews, pricing breakdowns, comparisons, and workflow blueprints for AI SaaS, automation, voice, video, SEO, and cloud developer tools.",
    "",
    "## Core hubs & policies",
    `- [Home](${SITE_URL}/)`,
    `- [AI Tools Directory](${SITE_URL}/tools)`,
    `- [Software Reviews](${SITE_URL}/reviews)`,
    `- [Current Software Deals](${SITE_URL}/deals)`,
    `- [Automation Blueprints](${SITE_URL}/blueprints)`,
    `- [Editorial Policy](${SITE_URL}/editorial-policy)`,
    `- [Review Methodology](${SITE_URL}/methodology)`,
    `- [Affiliate Disclosure](${SITE_URL}/affiliate-disclosure)`,
    "",
    "## Most-read 2026 pricing & review guides",
    ...topGuides,
    "",
    "## Tool reviews",
    ...reviewLinks,
    "",
    "## Head-to-head comparisons",
    ...compareLinks,
    "",
    "## Best-of rankings",
    ...bestLinks,
    "",
    "## Alternatives guides",
    ...altLinks,
    "",
    "## Latest editorial guides",
    ...blogLinks,
    "",
    "Pricing and promotional offers can change. Always verify live pricing on the vendor's checkout page before purchasing.",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
