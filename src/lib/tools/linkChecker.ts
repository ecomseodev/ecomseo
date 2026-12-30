import { decodeEntities, scanHtml } from "./htmlScan";
import { fetchPublicUrl } from "./safeFetch";

/** Link checks behind /tools/internal-link-analyzer. */

export type LinkPosition = "nav" | "content" | "footer" | "header" | "sidebar" | "unknown";
/** "unchecked": the server refused or did not answer us, so we can't call it broken. */
export type LinkState = "ok" | "redirect" | "broken" | "unchecked";

export interface PageLink {
  href: string;
  anchorText: string;
  isGeneric: boolean;
  nofollow: boolean;
  isImage: boolean;
  position: LinkPosition;
}
export interface LinkStatus { state: LinkState; status: number; location?: string }

const GENERIC_ANCHORS = new Set([
  "click here", "read more", "learn more", "more", "here", "link",
  "this", "continue", "go", "see more", "view more", "details",
  "continue reading", "find out more", "discover more", "see details",
  "mehr erfahren", "weiterlesen", "hier klicken", "mehr",
  "lire la suite", "en savoir plus", "cliquez ici",
  "leer más", "leer mas", "ver más", "ver mas", "haga clic aquí", "haga clic aqui",
  "leggi di più", "leggi di piu", "scopri di più", "scopri di piu", "clicca qui",
  "lees meer", "lees verder", "meer informatie", "klik hier", "bekijk meer",
]);
export const isGenericAnchor = (text: string) =>
  GENERIC_ANCHORS.has(text.toLowerCase().replace(/[\s.…»›→>]+$/u, "").trim());

const UA = "Mozilla/5.0 (compatible; EcomSEO Link Checker/3.0)";
const NOT_A_PAGE = /\.(jpe?g|png|gif|svg|webp|avif|css|js|json|xml|txt|md|pdf|zip|mp4|mp3|woff2?|ttf|ico)$/i;
/* Crawling these would add products to a cart or end a session. */
const SKIP_CRAWL = /([?&](add-to-cart|add_to_wishlist|remove_item)=)|\/(cart|checkout|logout|wp-admin)(\/|$|\?)/i;

/* Text in these elements is visually separate, so keep a space between them. */
const BLOCK = /^(div|p|h[1-6]|li|ul|br|section|figure|figcaption)$/;

const bareHost = (h: string) => h.toLowerCase().replace(/^www\./, "");
export const sameSite = (a: string, b: string) => {
  try {
    return bareHost(new URL(a).host) === bareHost(new URL(b).host);
  } catch {
    return false;
  }
};
/** One key per page: no fragment, and "/page" equals "/page/". */
export const pageKey = (u: string) => {
  try {
    const x = new URL(u);
    return bareHost(x.host) + (x.pathname.replace(/\/+$/, "") || "/") + x.search;
  } catch {
    return u;
  }
};

export function extractLinks(html: string, pageUrl: string) {
  const internal: PageLink[] = [];
  const external: PageLink[] = [];
  const seen = new Set<string>();
  const stack: string[] = [];
  let base = pageUrl;
  let title = "";
  let pageNofollow = false;
  let open: { href: string; text: string; alt: string; titleAttr: string; aria: string; nofollow: boolean; position: LinkPosition } | null = null;

  const position = (): LinkPosition => {
    for (let i = stack.length - 1; i >= 0; i--) {
      const n = stack[i];
      if (n === "nav" || n === "footer" || n === "header") return n;
      if (n === "aside") return "sidebar";
      if (n === "main" || n === "article") return "content";
    }
    return "unknown";
  };
  const finish = () => {
    if (!open) return;
    const link = open;
    open = null;
    let abs: URL;
    try {
      abs = new URL(link.href, base);
    } catch {
      return;
    }
    if (!/^https?:$/.test(abs.protocol)) return;
    abs.hash = "";
    if (seen.has(abs.href)) return;
    seen.add(abs.href);
    const clean = (s: string) => s.replace(/\s+/g, " ").trim();
    const text = clean(link.text);
    const alt = clean(link.alt);
    /* Google uses image alt text, then the title attribute, when a link has no text. */
    const anchorText = text || alt || clean(link.titleAttr) || clean(link.aria);
    (sameSite(abs.href, pageUrl) ? internal : external).push({
      href: abs.href,
      anchorText: anchorText.slice(0, 200),
      isGeneric: isGenericAnchor(anchorText),
      nofollow: link.nofollow || pageNofollow,
      isImage: !text && !!alt,
      position: link.position,
    });
  };

  for (const tok of scanHtml(html)) {
    if (tok.kind === "text") {
      if (open) open.text += tok.text;
      continue;
    }
    if (tok.kind === "close") {
      if (open && BLOCK.test(tok.name)) open.text += " ";
      if (tok.name === "a") finish();
      const at = stack.lastIndexOf(tok.name);
      if (at >= 0) stack.length = at;
      continue;
    }
    const { name, attrs } = tok;
    if (name === "title" && !title) title = decodeEntities(tok.raw ?? "").replace(/\s+/g, " ").trim().slice(0, 100);
    if (name === "base" && attrs.href) {
      try {
        base = new URL(attrs.href, pageUrl).href;
      } catch { /* keep the page URL */ }
    }
    if (name === "meta" && /^(robots|googlebot)$/i.test(attrs.name ?? "") && /nofollow|none/i.test(attrs.content ?? "")) pageNofollow = true;
    if (open && BLOCK.test(name)) open.text += " ";
    if (name === "img" && open) open.alt += ` ${attrs.alt ?? ""}`;
    if (name === "a") {
      finish();
      const href = (attrs.href ?? "").trim();
      if (href && !href.startsWith("#") && !/^(javascript|mailto|tel|sms|data|whatsapp):/i.test(href)) {
        open = {
          href, text: "", alt: "", titleAttr: attrs.title ?? "", aria: attrs["aria-label"] ?? "",
          nofollow: /\bnofollow\b/i.test(attrs.rel ?? ""), position: position(),
        };
      }
    }
    if (!tok.void) stack.push(name);
  }
  finish();
  return { internal, external, title, pageNofollow };
}

export async function fetchPage(url: string, ms = 8000) {
  try {
    const res = await fetchPublicUrl(url, {
      headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml" },
      signal: AbortSignal.timeout(ms),
      redirect: "follow",
    });
    const isHtml = /html/i.test(res.headers.get("content-type") ?? "text/html");
    const html = isHtml ? (await res.text()).slice(0, 3_000_000) : "";
    if (!isHtml) await res.body?.cancel().catch(() => {});
    return { html, isHtml, status: res.status, finalUrl: res.url || url, redirected: res.redirected };
  } catch {
    return null;
  }
}

const classify = (status: number): LinkState => {
  if (status >= 200 && status < 300) return "ok";
  if (status >= 300 && status < 400) return "redirect";
  if ([401, 403, 405, 408, 429, 999].includes(status) || status === 503) return "unchecked";
  return "broken";
};

/** Asks for one link without following redirects, so they show up as redirects. */
export async function checkLink(url: string, ms = 6000): Promise<LinkStatus> {
  const ask = async (method: "HEAD" | "GET") => {
    const res = await fetchPublicUrl(url, {
      method, headers: { "User-Agent": UA }, redirect: "manual", signal: AbortSignal.timeout(ms),
    });
    await res.body?.cancel().catch(() => {});
    return res;
  };
  try {
    let res = await ask("HEAD");
    /* Some servers answer HEAD wrongly; trust an error only after a normal request. */
    if (res.status >= 400) res = await ask("GET");
    const location = res.headers.get("location");
    return {
      state: classify(res.status),
      status: res.status,
      location: location ? new URL(location, url).href : undefined,
    };
  } catch {
    return { state: "unchecked", status: 0 };
  }
}

/** Runs `fn` over `items`, a few at a time, until `until` or until `stop` says so. */
export async function pool<T>(items: T[], size: number, until: number, fn: (x: T) => Promise<void>, stop = () => false) {
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length && Date.now() < until && !stop()) await fn(items[next++]);
    }),
  );
}

/** Page URLs from the site's sitemap, found through robots.txt or /sitemap.xml. */
export async function sitemapUrls(origin: string, until: number, max = 2000): Promise<string[]> {
  const get = async (u: string) => {
    if (Date.now() > until) return "";
    try {
      const r = await fetchPublicUrl(u, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(6000) });
      return r.ok ? (await r.text()).slice(0, 5_000_000) : "";
    } catch {
      return "";
    }
  };
  const robots = await get(new URL("/robots.txt", origin).href);
  const queue = [...robots.matchAll(/^\s*sitemap:\s*(\S+)/gim)].map((m) => m[1]);
  if (!queue.length) queue.push(new URL("/sitemap.xml", origin).href);
  const out = new Set<string>();
  const done = new Set<string>();
  while (queue.length && done.size < 15 && out.size < max && Date.now() < until) {
    const u = queue.shift()!;
    if (done.has(u) || /\.gz$/i.test(u)) continue;
    done.add(u);
    const xml = await get(u);
    const locs = [...xml.matchAll(/<loc>\s*(?:<!\[CDATA\[)?\s*([^<\]\s]+)/gi)].map((m) => m[1].replace(/&amp;/g, "&"));
    if (/<sitemapindex/i.test(xml)) queue.push(...locs);
    else for (const l of locs) if (out.size < max && sameSite(l, origin) && !NOT_A_PAGE.test(l)) out.add(l);
  }
  return [...out];
}

export interface CrawlPage {
  url: string; title: string; depth: number;
  internalLinksOut: number; internalLinksIn: number; externalLinksOut: number;
  status: number; broken: boolean;
}

export async function crawlSite(startUrl: string, maxPages: number, budgetMs: number) {
  const t0 = Date.now();
  const crawlUntil = t0 + budgetMs * 0.65;
  const until = t0 + budgetMs;

  const first = await fetchPage(startUrl, 12000);
  if (!first) return { error: "network" as const };
  if ([401, 403, 429, 503].includes(first.status)) return { error: "blocked" as const, status: first.status };
  if (first.status >= 400) return { error: "status" as const, status: first.status };
  if (!sameSite(first.finalUrl, startUrl) && !first.html) return { error: "network" as const };

  const start = first.finalUrl;
  const pages = new Map<string, CrawlPage>();
  const edges: { source: string; target: string; link: PageLink }[] = [];
  const linkedFrom = new Map<string, Set<string>>();
  const targets = new Map<string, string>();
  const queued = new Set<string>([pageKey(start)]);
  let queue: { url: string; depth: number }[] = [];
  let refused = 0;
  let failed = 0;
  /* A site that answers 429 or 403 again and again does not want more requests. */
  const refusing = () => refused >= 6;

  const read = (requested: string, depth: number, r: NonNullable<Awaited<ReturnType<typeof fetchPage>>>) => {
    const key = pageKey(requested);
    if (!r.isHtml || !sameSite(r.finalUrl, start)) return;
    const state = classify(r.status);
    if (state === "unchecked") {
      refused++;
      return;
    }
    const { internal, external, title } = state === "ok"
      ? extractLinks(r.html, r.finalUrl)
      : { internal: [], external: [], title: "" };
    pages.set(key, {
      url: requested, title: title || "(no title)", depth,
      internalLinksOut: internal.length, internalLinksIn: 0, externalLinksOut: external.length,
      status: r.status, broken: state === "broken",
    });
    for (const link of internal) {
      const target = pageKey(link.href);
      edges.push({ source: key, target, link });
      if (!targets.has(target)) targets.set(target, link.href);
      if (target !== key) {
        if (!linkedFrom.has(target)) linkedFrom.set(target, new Set());
        linkedFrom.get(target)!.add(key);
      }
      let path = "";
      try {
        path = new URL(link.href).pathname;
      } catch { /* leave empty */ }
      if (!queued.has(target) && !NOT_A_PAGE.test(path) && !SKIP_CRAWL.test(link.href)) {
        queued.add(target);
        queue.push({ url: link.href, depth: depth + 1 });
      }
    }
  };

  read(start, 0, first);
  while (queue.length && pages.size < maxPages && Date.now() < crawlUntil && !refusing()) {
    const batch = queue.slice(0, Math.min(6, maxPages - pages.size));
    queue = queue.slice(batch.length);
    const got = await Promise.all(batch.map((b) => fetchPage(b.url)));
    got.forEach((r, i) => {
      if (r) read(batch[i].url, batch[i].depth, r);
      else failed++;
    });
  }
  const noLinks = !edges.some((e) => e.target !== e.source);
  const complete = queue.length === 0 && !refused && !failed && !noLinks;

  /* Linked pages we did not crawl still get a quick status check. */
  const statuses = new Map<string, LinkStatus>();
  for (const [k, p] of pages) statuses.set(k, { state: p.broken ? "broken" : "ok", status: p.status });
  const rest = [...targets].filter(([k, u]) => !statuses.has(k) && !SKIP_CRAWL.test(u)).slice(0, 100);
  const [inSitemap] = await Promise.all([
    sitemapUrls(start, until),
    pool(rest, 5, until, async ([k, u]) => {
      const s = await checkLink(u);
      if (s.status === 429 || s.status === 403) refused++;
      statuses.set(k, s);
    }, refusing),
  ]);

  for (const [k, p] of pages) p.internalLinksIn = linkedFrom.get(k)?.size ?? 0;

  const broken = new Map<string, { url: string; status: number; foundOn: string; anchor: string; pages: number }>();
  for (const e of edges) {
    const s = statuses.get(e.target);
    if (s?.state !== "broken" || broken.has(e.target)) continue;
    broken.set(e.target, {
      url: e.link.href, status: s.status, foundOn: pages.get(e.source)!.url,
      anchor: e.link.anchorText, pages: linkedFrom.get(e.target)?.size ?? 1,
    });
  }
  const startKey = pageKey(start);
  const unlinked = noLinks ? [] : inSitemap.filter((u) => pageKey(u) !== startKey && !linkedFrom.has(pageKey(u)));

  return {
    start, pages, edges, linkedFrom, complete, noLinks, refused: refusing(),
    broken: [...broken.values()],
    unlinked, sitemapCount: inSitemap.length,
    checkedLinks: statuses.size,
    uncheckedCount: [...statuses.values()].filter((s) => s.state === "unchecked").length,
  };
}
