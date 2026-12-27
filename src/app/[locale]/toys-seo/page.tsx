import ServicePageTemplate from "@/components/service/ServicePageTemplate";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import type { Locale } from "@/lib/i18n/config";
import JsonLd from "@/components/JsonLd";
import { serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonLd";
import { servicePageData, homeBreadcrumb } from "@/lib/i18n/translations/services";
import { BASE_URL, htmlLangMap, publicLocalizedUrl } from "@/lib/i18n/config";

export const revalidate = 3600;


export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return buildPageMetadata(locale as Locale, "/toys-seo");
}

export default async function ToysSeoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = servicePageData["toys-seo"][locale as Locale];

  // Strip markdown link syntax from FAQ answers for schema (plain text only)
  const faqItemsPlain = t.faqs.items.map((item) => ({
    question: item.question,
    answer: item.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
  }));

  const isEn = locale === "en";
  const pageUrl = isEn ? `${BASE_URL}/toys-seo` : publicLocalizedUrl(locale as Locale, "/toys-seo");
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          locale: locale as Locale,
          name: t.hero.heading,
          description: t.hero.subtitle,
          path: "/toys-seo",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd(locale as Locale, [
          { name: homeBreadcrumb[locale as Locale], path: "/" },
          { name: t.hero.heading, path: "/toys-seo" },
        ])}
      />
      <JsonLd data={faqJsonLd(faqItemsPlain)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: isEn ? "Toy Store SEO Agency — Seasonal & Age-Based Strategy | EcomSEO" : t.hero.heading,
          description: isEn
            ? "SEO for toy and game ecommerce brands. Seasonal keyword planning, age-based collection optimization, and gift guide content."
            : t.hero.subtitle,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          about: { "@id": `${pageUrl}#service` },
          provider: { "@id": `${BASE_URL}/#organization` },
          datePublished: "2024-09-01",
          dateModified: "2026-03-17",
          inLanguage: htmlLangMap[locale as Locale],
        }}
      />
      <ServicePageTemplate locale={locale as Locale} {...t} />
    </>
  );
}
