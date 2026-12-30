import { NextResponse } from "next/server";
import { checkLink, crawlSite, extractLinks, fetchPage, pool, type LinkStatus } from "@/lib/tools/linkChecker";

export const maxDuration = 60;

const CRAWL_BUDGET_MS = 45_000;
const SINGLE_STATUS_CHECKS = 30;

const fail = (reason: "input" | "blocked" | "status" | "network", status: number, httpStatus?: number) =>
  NextResponse.json({ error: reason, httpStatus }, { status });

export async function POST(req: Request) {
  let url: URL;
  let crawl = false;
  let maxPages = 50;
  try {
    const body = await req.json();
    url = new URL(String(body.url));
    if (!/^https?:$/.test(url.protocol)) throw new Error("protocol");
    crawl = !!body.crawl;
    maxPages = Math.max(1, Math.min(Number(body.maxPages) || 50, 100));
  } catch {
    return fail("input", 400);
  }

  try {
    return crawl ? await crawlReport(url.href, maxPages) : await pageReport(url.href);
  } catch {
    return fail("network", 500);
  }
}

async function pageReport(url: string) {
  const page = await fetchPage(url, 12000);
  if (!page) return fail("network", 502);
  if ([401, 403, 429, 503].includes(page.status)) return fail("blocked", 502, page.status);
  if (page.status >= 400) return fail("status", 502, page.status);

  const { internal, external } = extractLinks(page.html, page.finalUrl);
  const statuses = new Map<string, LinkStatus>();
  await pool(internal.slice(0, SINGLE_STATUS_CHECKS), 5, Date.now() + 25_000, async (l) => {
    statuses.set(l.href, await checkLink(l.href));
  });

  const internalLinks = internal.map((l) => ({ ...l, ...(statuses.get(l.href) ?? {}) }));
  const count = (f: (l: (typeof internalLinks)[number]) => boolean) => internalLinks.filter(f).length;
  const broken = count((l) => l.state === "broken");
  const redirects = count((l) => l.state === "redirect");
  const generic = count((l) => l.isGeneric);
  const empty = count((l) => !l.anchorText);
  const nofollow = count((l) => l.nofollow);

  const issues: string[] = [];
  if (!internal.length) issues.push("No internal links found in the page's HTML. Links added by JavaScript are not visible to this tool.");
  if (broken) issues.push(`${broken} internal link(s) are broken`);
  if (redirects) issues.push(`${redirects} internal link(s) point to a redirect`);
  if (nofollow) issues.push(`${nofollow} internal link(s) are nofollow`);
  if (empty) issues.push(`${empty} internal link(s) have no anchor text or image alt text`);
  if (generic) issues.push(`${generic} internal link(s) use generic anchor text`);

  return NextResponse.json({
    url: page.finalUrl,
    mode: "single",
    internalLinks,
    externalLinks: external,
    stats: {
      totalLinks: internal.length + external.length,
      uniqueInternal: internal.length,
      external: external.length,
      genericAnchors: generic,
      broken,
      redirects,
      nofollow,
      statusChecked: statuses.size,
    },
    issues,
  });
}

async function crawlReport(startUrl: string, maxPages: number) {
  const r = await crawlSite(startUrl, maxPages, CRAWL_BUDGET_MS);
  if ("error" in r) return fail(r.error as "blocked" | "status" | "network", 502, r.status);

  const pages = [...r.pages.values()];
  const urlOf = (key: string) => r.pages.get(key)?.url ?? key;

  /* Count each anchor once per page and target, so a menu repeated on every
     page does not outweigh the links inside the content. */
  const anchors = new Map<string, { text: string; targets: Set<string>; count: number; isGeneric: boolean }>();
  let genericAnchorCount = 0;
  let emptyAnchorCount = 0;
  for (const e of r.edges) {
    const text = e.link.anchorText;
    const key = text.toLowerCase();
    if (!anchors.has(key)) anchors.set(key, { text: text || "(empty)", targets: new Set(), count: 0, isGeneric: e.link.isGeneric });
    const a = anchors.get(key)!;
    a.count++;
    if (!a.targets.has(e.target)) {
      a.targets.add(e.target);
      if (!text) emptyAnchorCount++;
      else if (e.link.isGeneric) genericAnchorCount++;
    }
  }
  const topAnchors = [...anchors.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, 20)
    .map((a) => ({ text: a.text, count: a.count, targets: a.targets.size, isGeneric: a.isGeneric || a.text === "(empty)" }));

  const depthDistribution: Record<number, number> = {};
  for (const p of pages) depthDistribution[p.depth] = (depthDistribution[p.depth] || 0) + 1;

  const deep = pages.filter((p) => p.depth > 3).length;
  const products = pages.filter((p) => /\/(products?|p)\//i.test(p.url));
  const weakProducts = products.filter((p) => p.internalLinksIn < 2).length;
  const recs: string[] = [];
  if (weakProducts) recs.push(`${weakProducts} of ${products.length} crawled product pages are linked from only one page. Link them from related products, guides, or more than one collection.`);
  if (r.complete && r.unlinked.length) recs.push(`${r.unlinked.length} sitemap page(s) had no link from the ${pages.length} pages we crawled. Link to the ones that matter, or remove them from the sitemap.`);
  if (deep) recs.push(`${deep} page(s) are more than 3 clicks from the start page. Link to the important ones from a category or the menu.`);

  /* Our own score. Unlinked pages only count when the whole site was crawled. */
  const lose = (n: number, each: number, max: number) => Math.min(max, Math.floor(n * each));
  const score = r.noLinks ? null : 100
    - lose(r.broken.length, 5, 25)
    - (r.complete ? lose(r.unlinked.length, 5, 25) : 0)
    - (genericAnchorCount > 5 ? lose(genericAnchorCount, 0.5, 20) : 0)
    - lose(deep, 3, 15);

  const seen = new Set<string>();
  const graphEdges = r.edges
    .filter((e) => {
      const k = `${e.source}|${e.target}`;
      if (seen.has(k) || !r.pages.has(e.target) || e.source === e.target) return false;
      seen.add(k);
      return true;
    })
    .map((e) => ({ source: urlOf(e.source), target: urlOf(e.target) }));

  return NextResponse.json({
    url: r.start,
    mode: "crawl",
    pages,
    graphNodes: pages.map((p) => ({ id: p.url, label: p.title.slice(0, 30), depth: p.depth, linksOut: p.internalLinksOut, linksIn: p.internalLinksIn })),
    graphEdges,
    orphanPages: r.unlinked.slice(0, 200),
    brokenLinks: r.broken,
    topAnchors,
    genericAnchorCount,
    emptyAnchorCount,
    depthDistribution,
    ecommerceRecs: recs,
    crawlComplete: r.complete,
    siteRefused: r.refused,
    noLinks: r.noLinks,
    score,
    stats: {
      totalPages: pages.length,
      totalEdges: r.edges.length,
      maxDepth: Math.max(...pages.map((p) => p.depth), 0),
      brokenCount: r.broken.length,
      orphanCount: r.unlinked.length,
      sitemapCount: r.sitemapCount,
      checkedLinks: r.checkedLinks,
      uncheckedCount: r.uncheckedCount,
    },
  });
}
