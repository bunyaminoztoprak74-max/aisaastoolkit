import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { allTools, getToolBySlug } from "@/data/tools";
import { getDealByToolSlug } from "@/data/deals";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { buildBreadcrumbSchema, buildFAQSchema } from "@/lib/schema";
import { ALTERNATIVES_MAP } from "@/data/alternatives";
import { comparisons } from "@/data/comparisons";

interface Props { params: Promise<{ slug: string }> }

function getLogoBadge(tool: (typeof allTools)[number]): string {
  return tool.logo && !tool.logo.startsWith("/")
    ? tool.logo
    : tool.name.slice(0, 2).toUpperCase();
}

export async function generateStaticParams() {
  return Object.keys(ALTERNATIVES_MAP).map(slug => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  return {
    title: `Best ${tool.name} Alternatives (December 2026): Top Free & Paid Picks`,
    description: `Looking for ${tool.name} alternatives in December 2026? Compare the top free and paid ${tool.name} competitors on pricing, features, and verified deals.`,
    alternates: { canonical: `https://aisaastoolkit.com/alternatives/${slug}` },
    openGraph: {
      title: `Best ${tool.name} Alternatives (December 2026): Top Free & Paid Picks`,
      description: `Top ${tool.name} alternatives compared in December 2026: pricing, free tiers, pros & cons, and verified partner offers.`,
      url: `https://aisaastoolkit.com/alternatives/${slug}`,
    },
  };
}

export default async function AlternativesPage({ params }: Props) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const altSlugs = ALTERNATIVES_MAP[slug] || [];
  const alternatives = altSlugs.map(s => getToolBySlug(s)).filter(Boolean) as (typeof allTools[number])[];
  const matchedComparison = alternatives
    .map(alt => comparisons.find(c =>
      (c.tool1Slug === tool.slug && c.tool2Slug === alt.slug) ||
      (c.tool1Slug === alt.slug && c.tool2Slug === tool.slug)
    ))
    .find(Boolean);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { label: "Tools", href: "/tools" },
    { label: `${tool.name} Alternatives`, href: `/alternatives/${tool.slug}` },
  ]);

  const topAlternative = alternatives[0];
  const freeAlternative = alternatives.find(a => a.pricing?.hasFree);
  const topDeal = topAlternative ? getDealByToolSlug(topAlternative.slug) : undefined;

  const faqItems = [
    {
      question: `What is the best alternative to ${tool.name} in December 2026?`,
      answer: topAlternative
        ? `${topAlternative.name} (${topAlternative.rating}/5, starting at ${topAlternative.pricing?.starting ?? topAlternative.startingPrice ?? "varies"}) is our #1 alternative to ${tool.name} in December 2026. Read the full ${topAlternative.name} review and verify current features and pricing for your use case.`
        : `We recommend checking our full tool directory at aisaastoolkit.com/tools for the most up-to-date alternatives.`,
    },
    {
      question: `Is there a free alternative to ${tool.name}?`,
      answer: freeAlternative
        ? `Yes — ${freeAlternative.name} offers a free plan that covers many of the same use cases as ${tool.name}.`
        : `Most alternatives to ${tool.name} offer free trials. Check individual reviews for current free plan availability.`,
    },
    {
      question: `How does ${tool.name} compare to its alternatives?`,
      answer: `${tool.name} may suit users who value ${tool.pros[0]?.toLowerCase() ?? "its core features"}. A common reason to compare alternatives is ${tool.cons[0]?.toLowerCase() ?? "pricing or a specific feature requirement"}. See the comparison above and confirm current provider terms.`,
    },
  ];

  const faqSchema = buildFAQSchema(faqItems);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 max-w-5xl py-8">
          <Breadcrumb items={[{ label: "Tools", href: "/tools" }, { label: `${tool.name} Alternatives`, href: `/alternatives/${tool.slug}` }]} />
          <header className="mt-8 mb-8">
            <div className="inline-flex items-center gap-2 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm font-medium px-3 py-1 rounded-full mb-4">
              Alternatives &bull; Updated December 2026
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Best {tool.name} Alternatives (December 2026)
            </h1>
            <p className="text-xl text-muted-foreground">
              Whether {tool.name} is too expensive, missing features you need, or you want a stronger workflow, compare our highest-rated free and paid alternatives below.
            </p>
          </header>

          <section className="rounded-xl border-2 border-primary/30 bg-primary/5 p-6 mb-8" aria-labelledby="quick-verdict">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                  Quick Verdict &bull; December 2026
                </p>
                <h2 id="quick-verdict" className="text-xl font-bold text-foreground mb-2">
                  Top {tool.name} Replacement: {topAlternative ? topAlternative.name : "Compare Top Picks"}
                </h2>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {topAlternative && (
                    <li>
                      <strong className="text-foreground">#1 Overall Pick:</strong> {topAlternative.name} ({topAlternative.rating}/5 &bull; from {topAlternative.pricing?.starting ?? topAlternative.startingPrice ?? "varies"})
                    </li>
                  )}
                  {freeAlternative && (
                    <li>
                      <strong className="text-foreground">Best Free Tier:</strong> {freeAlternative.name} (starts free, no card required)
                    </li>
                  )}
                  <li>
                    <strong className="text-foreground">Need AI Webpages &amp; Hosting?</strong>{" "}
                    <a
                      href="https://www.anrdoezrs.net/click-101761541-17061251"
                      target="_blank"
                      rel="noopener noreferrer nofollow sponsored"
                      className="text-primary font-semibold hover:underline"
                    >
                      Try Hostinger AI Website Builder (Free Trial + Up to 75% Off) &rarr;
                    </a>
                  </li>
                </ul>
              </div>
              {topAlternative && (
                <div className="flex flex-col sm:flex-row md:flex-col gap-2 flex-shrink-0">
                  <a
                    href={topDeal?.dealUrl ?? topAlternative.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow sponsored"
                    className="text-sm font-semibold text-white bg-primary hover:bg-primary/90 px-5 py-2.5 rounded-lg transition-colors text-center whitespace-nowrap"
                  >
                    {topDeal ? `Claim ${topAlternative.name} Deal →` : `Try ${topAlternative.name} →`}
                  </a>
                  <a
                    href="https://www.dpbolvw.net/click-101761541-17112430"
                    target="_blank"
                    rel="noopener noreferrer nofollow sponsored"
                    className="text-sm font-semibold text-primary border border-primary hover:bg-primary/5 px-5 py-2.5 rounded-lg transition-colors text-center whitespace-nowrap"
                  >
                    Hostinger AI + Cloud (75% Off) &rarr;
                  </a>
                </div>
              )}
            </div>
          </section>

          <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-xl p-5 mb-8">
            <p className="text-sm font-medium text-amber-800 dark:text-amber-200 mb-2">You&apos;re looking for alternatives to:</p>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg ${tool.logoColor ?? "bg-primary"} flex items-center justify-center text-white font-bold`}>{getLogoBadge(tool)}</div>
              <div>
                <p className="font-semibold text-foreground">{tool.name}</p>
                <p className="text-sm text-muted-foreground">Starting at {tool.pricing?.starting ?? tool.startingPrice ?? "varies"}</p>
              </div>
              <Link href={`/reviews/${tool.slug}`} className="ml-auto text-sm text-blue-600 hover:underline">Read our full review &rarr;</Link>
            </div>
          </div>
          <div className="space-y-6">
            {alternatives.map((alt, index) => {
              const altDeal = getDealByToolSlug(alt.slug);
              return (
              <div key={alt.slug} className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="text-2xl font-bold text-muted-foreground w-8 flex-shrink-0">#{index + 1}</div>
                  <div className={`w-14 h-14 rounded-xl ${alt.logoColor ?? "bg-primary"} flex items-center justify-center text-white font-bold text-xl flex-shrink-0`}>{getLogoBadge(alt)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-xl font-bold text-foreground">{alt.name}</h2>
                      {index === 0 && <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-2 py-0.5 rounded-full font-medium">Best Alternative</span>}
                      {altDeal && <span className="text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-full font-medium">{altDeal.discountAmount}</span>}
                    </div>
                    <p className="text-muted-foreground mb-3">{alt.tagline}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1"><span className="text-yellow-500">&#9733;</span><strong>{alt.rating}</strong></span>
                      <span className="text-muted-foreground">From {alt.pricing?.starting ?? alt.startingPrice ?? "varies"}</span>
                      <span className="capitalize text-muted-foreground">{alt.pricing?.hasFree ? "freemium" : "paid"}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {alt.pros.slice(0, 2).map((pro, i) => (
                        <span key={i} className="text-xs bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 px-2 py-1 rounded-lg">&#10003; {pro}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 flex-shrink-0">
                    <Link href={`/reviews/${alt.slug}`} className="text-sm font-medium text-white bg-primary hover:bg-primary/90 px-4 py-2 rounded-lg transition-colors text-center">Read Review</Link>
                    <a href={altDeal?.dealUrl ?? alt.affiliateUrl} target="_blank" rel="noopener noreferrer nofollow sponsored" className="text-sm font-medium text-primary border border-primary hover:bg-primary/5 px-4 py-2 rounded-lg transition-colors text-center">{altDeal ? "Claim Offer →" : "Visit Site"}</a>
                  </div>
                </div>
              </div>
              );
            })}
          </div>

          <section className="mt-10 rounded-xl border border-amber-300/60 dark:border-amber-700/60 bg-amber-50/70 dark:bg-amber-900/10 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 mb-1">
              Verified December 2026 Partner Deals
            </p>
            <h2 className="text-lg font-bold text-foreground mb-3">
              Save on AI Website Hosting &amp; Team Security Alongside {tool.name} Alternatives
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              <a
                href="https://www.anrdoezrs.net/click-101761541-17061251"
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="rounded-lg border border-border bg-card p-4 hover:border-primary/60 transition-colors"
              >
                <p className="font-bold text-sm text-foreground">Hostinger AI Website Builder</p>
                <p className="text-xs text-muted-foreground mt-1">Free Trial + Up to 75% Off NVMe hosting &amp; free domain</p>
                <span className="inline-block text-xs font-semibold text-primary mt-2">Start Free Trial &rarr;</span>
              </a>
              <a
                href="https://www.jdoqocy.com/click-101761541-17262576"
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="rounded-lg border border-border bg-card p-4 hover:border-primary/60 transition-colors"
              >
                <p className="font-bold text-sm text-foreground">NordPass (56% OFF)</p>
                <p className="text-xs text-muted-foreground mt-1">Zero-knowledge team vault + 3 months free</p>
                <span className="inline-block text-xs font-semibold text-primary mt-2">Get 56% OFF &rarr;</span>
              </a>
              <a
                href="https://www.anrdoezrs.net/click-101761541-17036393"
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="rounded-lg border border-border bg-card p-4 hover:border-primary/60 transition-colors"
              >
                <p className="font-bold text-sm text-foreground">1Password for Teams</p>
                <p className="text-xs text-muted-foreground mt-1">Shared secrets, SSH keys &amp; 14-day free trial</p>
                <span className="inline-block text-xs font-semibold text-primary mt-2">Start Free Trial &rarr;</span>
              </a>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-bold text-foreground mb-4">{tool.name} Alternatives FAQ</h2>
            <div className="space-y-4">
              {faqItems.map((faq, i) => (
                <div key={i} className="bg-card border border-border rounded-xl p-5">
                  <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-12 bg-gradient-to-r from-primary/10 to-blue-600/10 border border-primary/20 rounded-xl p-8 text-center">
            <h3 className="text-xl font-bold text-foreground mb-2">Still not sure which to choose?</h3>
            <p className="text-muted-foreground mb-4">Read our full review of {tool.name} and compare it directly with the top alternative.</p>
            <div className="flex gap-3 justify-center">
              <Link href={`/reviews/${tool.slug}`} className="font-medium text-white bg-primary hover:bg-primary/90 px-5 py-2.5 rounded-lg transition-colors">Read {tool.name} Review</Link>
              {matchedComparison && (
                <Link href={`/compare/${matchedComparison.slug}`} className="font-medium text-primary border border-primary hover:bg-primary/5 px-5 py-2.5 rounded-lg transition-colors">
                  {matchedComparison.title}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
