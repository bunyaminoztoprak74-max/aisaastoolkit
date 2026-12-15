import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { TrendingTools } from "@/components/home/TrendingTools";
import { TopComparisons } from "@/components/home/TopComparisons";
import { FeaturedReviews } from "@/components/home/FeaturedReviews";
import { WhyTrustUs } from "@/components/home/WhyTrustUs";
import { NewsletterSignup } from "@/components/home/NewsletterSignup";

const TOP_2026_GUIDES = [
  { href: "/blog/nordpass-review-2026", label: "NordPass Review 2026 (56% OFF Deal & Security Test)" },
  { href: "/blog/hostinger-vps-pricing-guide-2026", label: "Hostinger KVM VPS Pricing 2026 ($4.99/mo+)" },
  { href: "/blog/hostinger-pricing-guide-2026", label: "Hostinger Pricing 2026: Shared, Cloud & Renewal Costs" },
  { href: "/blog/make-com-templates", label: "15 Best Free Make.com Templates (1-Click Blueprints)" },
  { href: "/blog/make-com-review-2026", label: "Make.com Review 2026: Pros, Cons & Zapier Comparison" },
  { href: "/blog/make-com-pricing-guide-2026", label: "Make.com Pricing 2026: Plans & Operation Math" },
  { href: "/pricing/cursor", label: "Cursor AI Pricing 2026: Free vs Pro Plans" },
  { href: "/blog/elevenlabs-pricing-2026", label: "ElevenLabs Pricing 2026: All 6 Plans Compared" },
  { href: "/pricing/perplexity", label: "Perplexity AI Pricing 2026: Free vs Pro" },
  { href: "/blog/best-ai-seo-tools-2026", label: "6 Best AI SEO Tools 2026 (Free + Paid Tested)" },
  { href: "/blog/best-vibe-coding-tools-2026", label: "Best Vibe Coding Tools 2026: Lovable vs Bolt vs Cursor" },
  { href: "/blog/best-press-release-distribution-services", label: "7 Best Press Release Distribution Services 2026" },
];

export const metadata: Metadata = {
  title: "AISaaSToolkit — Best AI Tools Reviews & Comparisons 2026",
  description: "Independent reviews, comparisons, and rankings of the best AI SaaS tools in 2026. Find the right AI automation, writing, video, and SEO tools for your business.",
  alternates: { canonical: "https://aisaastoolkit.com" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <TrendingTools />
      <FeaturedReviews />
      <TopComparisons />
      <section className="py-12 border-t border-border bg-muted/20" aria-labelledby="popular-2026-guides">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Most-Read 2026 Guides</p>
              <h2 id="popular-2026-guides" className="text-2xl font-bold text-foreground">Popular Pricing &amp; Review Breakdowns</h2>
            </div>
            <Link href="/blog" className="text-sm font-semibold text-primary hover:underline whitespace-nowrap">
              All guides →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {TOP_2026_GUIDES.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground hover:border-primary/50 hover:text-primary transition-colors"
              >
                {g.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>
      <WhyTrustUs />
      <NewsletterSignup />
    </>
  );
}
