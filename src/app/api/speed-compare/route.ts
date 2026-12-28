import { NextResponse } from "next/server";
import { PageSpeedError, runPageSpeed, type PageSpeedErrorCode } from "@/lib/pagespeed";

export const maxDuration = 120;

interface ResourceBreakdown {
  scripts: number;
  stylesheets: number;
  images: number;
  fonts: number;
  other: number;
  totalSize: number;
  totalRequests: number;
}

interface SpeedResult {
  url: string;
  score: number | null;
  fcp: number | null;
  lcp: number | null;
  tbt: number | null;
  cls: number | null;
  ttfb: number | null;
  speedIndex: number | null;
  resources: ResourceBreakdown | null;
  error?: PageSpeedErrorCode;
}

const failed = (url: string, error: PageSpeedErrorCode): SpeedResult => ({
  url, score: null, fcp: null, lcp: null, tbt: null, cls: null, ttfb: null, speedIndex: null, resources: null, error,
});

function isWebUrl(url: unknown): url is string {
  if (typeof url !== "string") return false;
  try {
    return /^https?:$/.test(new URL(url).protocol);
  } catch {
    return false;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function readResources(audits: any): ResourceBreakdown | null {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const items = audits["resource-summary"]?.details?.items as any[] | undefined;
  if (!items?.length) return null;
  const row = (type: string) => items.find((item) => item.resourceType === type);
  const count = (type: string): number => row(type)?.requestCount ?? 0;
  const known = count("script") + count("stylesheet") + count("image") + count("font");
  const totalRequests = count("total");
  return {
    scripts: count("script"),
    stylesheets: count("stylesheet"),
    images: count("image"),
    fonts: count("font"),
    other: Math.max(totalRequests - known, 0),
    totalSize: row("total")?.transferSize ?? 0,
    totalRequests,
  };
}

async function testSite(url: string): Promise<SpeedResult> {
  try {
    const data = await runPageSpeed(url, "mobile", ["performance"]);
    const audits = data.lighthouseResult?.audits;
    const score = data.lighthouseResult?.categories?.performance?.score;
    if (!audits || typeof score !== "number") return failed(url, "page");

    const metric = (id: string): number | null => audits[id]?.numericValue ?? null;
    return {
      url,
      score: Math.round(score * 100),
      fcp: metric("first-contentful-paint"),
      lcp: metric("largest-contentful-paint"),
      tbt: metric("total-blocking-time"),
      cls: metric("cumulative-layout-shift"),
      ttfb: metric("server-response-time"),
      speedIndex: metric("speed-index"),
      resources: readResources(audits),
    };
  } catch (e) {
    return failed(url, e instanceof PageSpeedError ? e.code : "service");
  }
}

export async function POST(req: Request) {
  try {
    const { urls } = await req.json();

    if (!Array.isArray(urls) || urls.length === 0) {
      return NextResponse.json({ error: "No URLs provided" }, { status: 400 });
    }
    if (urls.length > 5) {
      return NextResponse.json({ error: "Maximum 5 URLs at a time" }, { status: 400 });
    }
    if (!urls.every(isWebUrl)) {
      return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
    }

    return NextResponse.json({ results: await Promise.all(urls.map(testSite)) });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
