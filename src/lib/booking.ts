import { defaultLocale, type Locale } from "@/lib/i18n/config";
import { getLocalizedSlug } from "@/lib/i18n/slugs";

export const CAL_LINK = "fabianvantil/discovery";
export const CAL_NAMESPACE = "discovery";
export const CAL_REVENUE_FIELD = "monthly-revenue";
export const BRAND_COLOR = "#7b2de9";

export const REVENUE_TIERS = [
  { id: "under-300k", label: "Under €300K/mo", qualifies: false },
  { id: "300k-1m", label: "€300K-€1M/mo", qualifies: true },
  { id: "1m-10m", label: "€1M-€10M/mo", qualifies: true },
  { id: "10m-50m", label: "€10M-€50M/mo", qualifies: true },
  { id: "50m-plus", label: "€50M+/mo", qualifies: true },
] as const;

export type RevenueTierId = (typeof REVENUE_TIERS)[number]["id"];

export function getTier(id: string | null | undefined) {
  return REVENUE_TIERS.find((t) => t.id === id);
}

export function notAFitHref(locale: Locale) {
  if (locale === defaultLocale) return "/not-a-fit";
  const slug = getLocalizedSlug("/not-a-fit", locale);
  return `/${locale}${slug.startsWith("/") ? slug : `/${slug}`}`;
}
