import { NextResponse } from "next/server";
import { allTools } from "@/data/tools";

const BASE_URL = "https://aisaastoolkit.com";
const BOT_PATTERN = /bot|crawl|spider|slurp|preview|fetch|feedfetcher|monitor|checker|validator/i;

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = allTools.find((candidate) => candidate.slug === slug);

  if (!tool) return NextResponse.redirect(new URL("/deals", BASE_URL), 307);

  const requestUrl = new URL(request.url);
  const requestedSource = requestUrl.searchParams.get("source") ?? "direct";
  const source = requestedSource.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40) || "direct";
  const isBot = BOT_PATTERN.test(request.headers.get("user-agent") ?? "");
  if (isBot) {
    return new NextResponse(
      `<!doctype html><html><head><meta name="robots" content="noindex,nofollow"><title>${tool.name}</title></head><body><p>Redirect disabled for automated crawlers.</p></body></html>`,
      { status: 200, headers: { "content-type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, nofollow" } }
    );
  }

  const destination = new URL(tool.affiliateUrl);
  destination.searchParams.set("utm_source", source);
  destination.searchParams.set("utm_medium", "rss");
  destination.searchParams.set("utm_campaign", "aisaastoolkit_affiliate_feed");
  destination.searchParams.set("utm_content", tool.slug);

  return NextResponse.redirect(destination, {
    status: 307,
    headers: { "Cache-Control": "no-store, max-age=0", "X-Robots-Tag": "noindex, nofollow" }
  });
}
