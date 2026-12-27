import ServicePageTemplate from "@/components/service/ServicePageTemplate";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import type { Locale } from "@/lib/i18n/config";
import JsonLd from "@/components/JsonLd";
import { serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonLd";
import { BASE_URL, htmlLangMap, publicLocalizedUrl } from "@/lib/i18n/config";
import { servicePageData, homeBreadcrumb } from "@/lib/i18n/translations/services";

export const revalidate = 3600;


export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return buildPageMetadata(locale as Locale, "/link-building");
}

export default async function LinkBuildingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = servicePageData["link-building"][locale as Locale];
  const faqItemsPlain = t.faqs.items.map((item) => ({
    question: item.question,
    answer: item.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
  }));
  const isEn = locale === "en";
  const isInformational = locale === "nl";
  const pageUrl = isEn ? `${BASE_URL}/link-building` : publicLocalizedUrl(locale as Locale, "/link-building");
  return (
    <>
      {/* The Dutch page is informational, so it carries no Service schema */}
      {!isInformational && (
        <JsonLd
          data={serviceJsonLd({
            locale: locale as Locale,
            name: t.hero.heading,
            description: t.hero.subtitle,
            path: "/link-building",
          })}
        />
      )}
      <JsonLd
        data={breadcrumbJsonLd(locale as Locale, [
          { name: homeBreadcrumb[locale as Locale], path: "/" },
          { name: t.hero.heading, path: "/link-building" },
        ])}
      />
      <JsonLd data={faqJsonLd(faqItemsPlain)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: isEn ? "Ecommerce Link Building Services — 9,000+ Links Secured | EcomSEO" : t.hero.heading,
          description: isEn
            ? "Profit-focused link building for ecommerce stores. 900+ partner sites, 500+ happy clients."
            : t.hero.subtitle,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          ...(isInformational ? {} : { about: { "@id": `${pageUrl}#service` } }),
          provider: { "@id": `${BASE_URL}/#organization` },
          datePublished: "2024-03-01",
          dateModified: "2026-03-17",
          inLanguage: htmlLangMap[locale as Locale],
        }}
      />
      <ServicePageTemplate locale={locale as Locale} {...t} />
    </>
  );
}
