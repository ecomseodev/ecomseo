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
  return buildPageMetadata(locale as Locale, "/ecommerce-seo");
}

export default async function EcommerceSeoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = servicePageData["ecommerce-seo"][locale as Locale];
  const faqItemsPlain = t.faqs.items.map((item) => ({
    question: item.question,
    answer: item.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
  }));
  const isEn = locale === "en";
  const pageUrl = isEn ? `${BASE_URL}/ecommerce-seo` : publicLocalizedUrl(locale as Locale, "/ecommerce-seo");
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          locale: locale as Locale,
          name: t.hero.heading,
          description: t.hero.subtitle,
          path: "/ecommerce-seo",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd(locale as Locale, [
          { name: homeBreadcrumb[locale as Locale], path: "/" },
          { name: t.hero.heading, path: "/ecommerce-seo" },
        ])}
      />
      <JsonLd data={faqJsonLd(faqItemsPlain)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: isEn ? "Ecommerce SEO Agency for DTC Brands | EcomSEO" : t.hero.heading,
          description: isEn
            ? "Ecommerce SEO agency that audits, fixes, and scales organic revenue for online stores. 50+ stores optimized, 140% avg. organic traffic increase."
            : t.hero.subtitle,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          about: { "@id": `${pageUrl}#service` },
          provider: { "@id": `${BASE_URL}/#organization` },
          datePublished: "2024-01-15",
          dateModified: "2026-03-17",
          inLanguage: htmlLangMap[locale as Locale],
        }}
      />
      <ServicePageTemplate locale={locale as Locale} {...t} />
    </>
  );
}
