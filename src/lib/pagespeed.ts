/* Server-side access to the Google PageSpeed Insights API, shared by the speed tools. */

export type PageSpeedErrorCode = "timeout" | "limit" | "page" | "service";

export class PageSpeedError extends Error {
  constructor(public code: PageSpeedErrorCode, message: string) {
    super(message);
    this.name = "PageSpeedError";
  }
}

/** Total time for one test, retry included. Keep it below the routes' maxDuration. */
const DEADLINE_MS = 110_000;
const RETRY_DELAY_MS = 3_000;

/** Lighthouse could not load the page itself, so trying again does not help. */
const PAGE_FAILURE = /DOCUMENT_REQUEST|NO_FCP|DNS|INSECURE|NOT_HTML|INTERSTITIAL|unable to.*load/i;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type PageSpeedData = any;

export async function runPageSpeed(
  url: string,
  strategy: "mobile" | "desktop",
  categories: string[],
): Promise<PageSpeedData> {
  const params = new URLSearchParams({ url, strategy });
  for (const category of categories) params.append("category", category);
  if (process.env.GOOGLE_PSI_API_KEY) params.set("key", process.env.GOOGLE_PSI_API_KEY);

  const deadline = Date.now() + DEADLINE_MS;

  for (let attempt = 0; ; attempt++) {
    let failure: PageSpeedError;
    try {
      const res = await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${params}`, {
        signal: AbortSignal.timeout(Math.max(deadline - Date.now(), 1)),
        cache: "no-store",
      });
      if (res.ok) return await res.json();

      const body = await res.text().catch(() => "");
      if (res.status === 429) {
        failure = new PageSpeedError("limit", "Google's speed test is busy. Please wait a moment and try again.");
      } else if (/API.?KEY/i.test(body)) {
        // Our own setup, not the visitor's URL.
        throw new PageSpeedError("service", "Google's speed test is not available right now. Please try again later.");
      } else if (res.status === 400 || PAGE_FAILURE.test(body)) {
        throw new PageSpeedError("page", "Google could not load this page. Check the URL and try again.");
      } else {
        failure = new PageSpeedError("service", `Google's speed test returned an error (${res.status}). Please try again.`);
        if (res.status < 500) throw failure;
      }
    } catch (e) {
      if (e instanceof PageSpeedError) throw e;
      if (Date.now() >= deadline || (e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError"))) {
        throw new PageSpeedError("timeout", "Google's speed test took too long. The page may be very heavy. Please try again.");
      }
      // Never pass on the original error: it can contain the request URL with the key.
      failure = new PageSpeedError("service", "Google's speed test could not be reached. Please try again.");
    }

    if (attempt >= 1 || Date.now() + RETRY_DELAY_MS >= deadline) throw failure;
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
  }
}
