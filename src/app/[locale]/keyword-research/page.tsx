import Link from "next/link";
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
  return buildPageMetadata(locale as Locale, "/keyword-research");
}

export default async function KeywordResearchPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = servicePageData["keyword-research"][locale as Locale];
  const faqItemsPlain = t.faqs.items.map((item) => ({
    question: item.question,
    answer: item.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
  }));
  const isEn = locale === "en";
  const pageUrl = isEn ? `${BASE_URL}/keyword-research` : publicLocalizedUrl(locale as Locale, "/keyword-research");
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          locale: locale as Locale,
          name: t.hero.heading,
          description: t.hero.subtitle,
          path: "/keyword-research",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd(locale as Locale, [
          { name: homeBreadcrumb[locale as Locale], path: "/" },
          { name: t.hero.heading, path: "/keyword-research" },
        ])}
      />
      <JsonLd data={faqJsonLd(faqItemsPlain)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: t.hero.heading,
          description: t.hero.subtitle,
          isPartOf: { "@id": `${BASE_URL}/#website` },
          about: { "@id": `${pageUrl}#service` },
          provider: { "@id": `${BASE_URL}/#organization` },
          datePublished: "2024-03-01",
          dateModified: isEn ? "2026-12-28" : "2026-03-17",
          inLanguage: htmlLangMap[locale as Locale],
        }}
      />
      <ServicePageTemplate locale={locale as Locale} {...t} example={isEn ? (
        <section className="mx-auto max-w-6xl px-6 py-14 text-white">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Sample keyword map</p>
          <h2 className="mt-3 text-3xl font-semibold">Which page should rank for a running shoe search?</h2>
          <p className="mt-4 max-w-3xl text-white/75">Imagine a running store. Three shoppers want trail shoes, but each needs a different answer before they can buy.</p>
          <ol className="my-7 grid gap-4 md:grid-cols-3">
            {[
              ["trail vs road shoes", "Buying guide", "Compare grip and cushioning on pavement and mud. Link each terrain to the right collection."],
              ["wide fit trail shoes", "Collection", "Show wide models together. Let shoppers filter by size and see which pairs are in stock."],
              ["Ridge 4 wide sizing", "Product page", "Show a size chart and explain how the toe box fits compared with the standard Ridge 4."],
            ].map(([query, page, action]) => (
              <li key={query} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <p className="font-medium">“{query}”</p>
                <span aria-hidden="true" className="my-3 block text-2xl text-accent">↓</span>
                <h3 className="text-xl font-semibold">{page}</h3>
                <p className="mt-2 text-white/75">{action}</p>
              </li>
            ))}
          </ol>
          <p className="max-w-3xl text-white/80">What about “wide trail running shoes”? If the same collection already answers that search, improve it instead of creating a second page for a different word order.</p>
          <Link className="mt-5 inline-block font-semibold text-accent underline underline-offset-4" href="/tools/intent-matching-tool">Try the intent matching tool with your own keywords</Link>
        </section>
      ) : undefined} />
    </>
  );
}
