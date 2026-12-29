import type { Metadata } from "next";
import {
  type Locale,
  BASE_URL,
  hreflangEntries,
  ogLocaleMap,
  publicLocalizedUrl,
} from "./config";
import { getDictionary } from "./getDictionary";
import { isCanonicalisedPostPath } from "@/lib/blog/canonicalOverrides";
import { isMergedPath } from "@/lib/blog/mergedPosts";
import { isNoindexUrl } from "@/lib/seo/localeIndexPolicy";

/**
 * Canonical overrides for pages that cannibalize each other.
 * Maps blog/weaker page → tool/academy/stronger page that should be the canonical.
 * This tells Google: "don't rank this page for this query, rank the other one instead."
 */
export const canonicalOverrides: Record<string, string> = {
  // Blog vs Tool: blog article about audits → tool page (tool is the transactional intent match)
  "/blog/how-to-make-ecommerce-seo-audit": "/tools/ecommerce-seo-audit",
  // Blog vs Academy: blog posts that overlap with academy lessons
  "/blog/ecommerce-homepage-seo": "/academy/homepage-seo-for-ecommerce",
  "/blog/ecommerce-seo-migration": "/academy/platform-migration-seo",
};

/** Build hreflang alternates + canonical for a given path (e.g. "/shopify-seo") */
export function generateAlternates(path: string, locale?: Locale) {
  const languages: Record<string, string> = {};

  // A post that defers to another page gets no alternates, and is not listed as one.
  const entries = isCanonicalisedPostPath(path, locale || "en") ? [] : hreflangEntries;
  for (const { hreflang, locale: loc } of entries) {
    if (isMergedPath(path, loc) || isCanonicalisedPostPath(path, loc)) continue;
    const url = publicLocalizedUrl(loc, path);
    if (isNoindexUrl(url)) continue;
    languages[hreflang] = url;
  }

  // Check for canonical override (cannibalization fix)
  // An override whose target was merged away in this language no longer applies.
  const target = canonicalOverrides[path];
  const override = target && !isMergedPath(target, locale || "en") ? target : undefined;
  const canonical = override
    ? publicLocalizedUrl(locale || "en", override)
    : locale
      ? publicLocalizedUrl(locale, path)
      : undefined;

  return {
    canonical: canonical as string | undefined,
    languages,
  };
}

/** Build complete Metadata object for a page */
export async function buildPageMetadata(
  locale: Locale,
  path: string,
  overrides?: Partial<Metadata>
): Promise<Metadata> {
  const dict = await getDictionary(locale);
  const key = path === "/" ? "/" : path;
  const entry = dict[key];

  if (!entry) {
    // fallback - shouldn't happen if dictionaries are complete
    return {
      alternates: generateAlternates(path, locale),
      ...overrides,
    };
  }

  const url = publicLocalizedUrl(locale, path);

  const alternates = generateAlternates(path, locale);

  return {
    title: entry.title,
    description: entry.description,
    alternates,
    openGraph: {
      title: entry.ogTitle || entry.title,
      description: entry.description,
      url,
      siteName: "EcomSEO",
      type: "website",
      locale: ogLocaleMap[locale],
      images: [
        {
          url: `${BASE_URL}/images/brand/og-image.png`,
          width: 1200,
          height: 630,
          alt: "EcomSEO - We do SEO for Ecommerce Brands",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@ecomseo_co",
      title: entry.ogTitle || entry.title,
      description: entry.description,
      images: [`${BASE_URL}/images/brand/og-image.png`],
    },
    // Same index policy as the middleware header; English URLs skip the
    // middleware, so this is where they get noindex.
    robots: {
      index: !isNoindexUrl(url),
      follow: true,
    },
    ...overrides,
  };
}
