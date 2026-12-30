import { NextResponse } from "next/server";
import { fetchPublicUrl } from "@/lib/tools/safeFetch";
import { validateSchema } from "@/lib/tools/schemaValidator";

export const maxDuration = 30;

const MAX_INPUT = 3_000_000;

/** `reason` lets the page explain what to do next, e.g. paste the code instead. */
const fail = (reason: "input" | "blocked" | "status" | "network", status: number, httpStatus?: number) =>
  NextResponse.json({ error: reason, httpStatus }, { status });

export async function POST(req: Request) {
  let body: { url?: unknown; code?: unknown };
  try {
    body = await req.json();
  } catch {
    return fail("input", 400);
  }

  if (typeof body.code === "string" && body.code.trim()) {
    if (body.code.length > MAX_INPUT) return fail("input", 413);
    return NextResponse.json(validateSchema(body.code));
  }

  let url: URL;
  try {
    url = new URL(String(body.url));
    if (!/^https?:$/.test(url.protocol)) throw new Error("protocol");
  } catch {
    return fail("input", 400);
  }

  try {
    const res = await fetchPublicUrl(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; EcomSEO Schema Validator/2.0)",
        Accept: "text/html,application/xhtml+xml",
      },
      signal: AbortSignal.timeout(15000),
      redirect: "follow",
    });
    if ([401, 403, 429, 503].includes(res.status)) return fail("blocked", 502, res.status);
    if (!res.ok) return fail("status", 502, res.status);
    const html = (await res.text()).slice(0, MAX_INPUT);
    return NextResponse.json({ ...validateSchema(html), finalUrl: res.url });
  } catch {
    return fail("network", 502);
  }
}
