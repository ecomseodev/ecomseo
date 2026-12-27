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
  return buildPageMetadata(locale as Locale, "/amazon-seo");
}

export default async function AmazonSeoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = servicePageData["amazon-seo"][locale as Locale];

  // Strip markdown link syntax from FAQ answers for schema (plain text only)
  const faqItemsPlain = t.faqs.items.map((item) => ({
    question: item.question,
    answer: item.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
  }));

  const isEn = locale === "en";
  const pageUrl = isEn ? `${BASE_URL}/amazon-seo` : publicLocalizedUrl(locale as Locale, "/amazon-seo");
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          locale: locale as Locale,
          name: t.hero.heading,
          description: t.hero.subtitle,
          path: "/amazon-seo",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd(locale as Locale, [
          { name: homeBreadcrumb[locale as Locale], path: "/" },
          { name: t.hero.heading, path: "/amazon-seo" },
        ])}
      />
      <JsonLd data={faqJsonLd(faqItemsPlain)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: isEn ? "Amazon SEO Services Built to Sell | EcomSEO" : t.hero.heading,
          description: isEn
            ? "Amazon SEO agency that builds the campaign around your ASINs: relevant search visibility, listings that convert and external traffic tracked to orders and contribution."
            : t.hero.subtitle,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          about: { "@id": `${pageUrl}#service` },
          provider: { "@id": `${BASE_URL}/#organization` },
          datePublished: "2024-06-01",
          dateModified: "2026-11-03",
          inLanguage: htmlLangMap[locale as Locale],
        }}
      />
      <ServicePageTemplate locale={locale as Locale} {...t} />
    </>
  );
}
