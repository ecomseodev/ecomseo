import Navigation from "@/components/sections/Navigation";
import Footer from "@/components/sections/Footer";
import Badge from "@/components/ui/Badge";
import GlowEffect from "@/components/ui/GlowEffect";
import InternalLinkAnalyzerClient from "@/components/tools/InternalLinkAnalyzerClient";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import type { Locale } from "@/lib/i18n/config";
import { internalLinkAnalyzerT } from "@/lib/i18n/translations/seoTools";
import { linkLabels, linkUi } from "@/lib/i18n/translations/linkAndSchemaTools";
import LocaleLink from "@/components/ui/LocaleLink";
import { parseInlineLinks } from "@/lib/parseInlineLinks";


import ToolPreviewSection from "@/components/tools/ToolPreviewSection";
import ToolGuide from "@/components/tools/ToolGuide";
import { linkGuide } from "@/data/linkAndSchemaGuides";
import { getToolPreviewStrings, type ToolPreviewStrings } from "@/lib/tools/previewStrings";

export const revalidate = 3600;


const enPreview: ToolPreviewStrings = {
  badge: "WHAT YOU'LL SEE",
  title: "Your internal links on one screen",
  subtitle: "The crawl report shows how many pages were reached, what is broken and which pages need more links.",
  alt: "Internal link checker report for ecomseo.co: score, pages crawled, broken links and a table with depth, linking pages and status",
  bullets: [
    "Broken links with the page they are on",
    "Click depth and the number of linking pages",
    "Anchor text, with generic phrases marked",
    "Sitemap pages that get no internal link",
  ],
};

const nlPreview: ToolPreviewStrings = {
  badge: "DIT KRIJG JE TE ZIEN",
  title: "Je interne links op één scherm",
  subtitle: "Het crawlrapport toont hoeveel pagina's zijn bezocht, wat er kapot is en welke pagina's meer links nodig hebben.",
  alt: "Rapport van de interne link checker voor ecomseo.co: score, bezochte pagina's, kapotte links en een tabel met diepte, linkende pagina's en status",
  bullets: [
    "Kapotte links, met de pagina waar ze op staan",
    "Klikdiepte en het aantal linkende pagina's",
    "Ankerteksten, met algemene teksten gemarkeerd",
    "Pagina's uit de sitemap zonder interne link",
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return buildPageMetadata(locale as Locale, "/tools/internal-link-analyzer");
}

export default async function InternalLinkAnalyzerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = internalLinkAnalyzerT[locale as Locale];

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-bg">
        {/* Hero + Tool */}
        <section className="relative overflow-hidden px-5 md:px-16 pt-[120px] md:pt-[160px] pb-20">
          <div className="relative z-10 max-w-[1300px] mx-auto">
            <div className="flex flex-col items-center text-center gap-6 mb-10">
              <Badge text={t.badge} />
              <div className="space-y-4 max-w-[700px]">
                <h1 className="text-[32px] md:text-[52px] font-medium leading-[1.1] tracking-[-0.02em] text-heading">
                  {t.heading}
                </h1>
                <p className="text-body text-lg max-w-[540px] mx-auto">
                  {t.subtitle}
                </p>
              </div>
            </div>

            <InternalLinkAnalyzerClient t={t} ui={linkUi[locale as Locale]} l={linkLabels[locale as Locale] ?? linkLabels.en} />
          </div>

          {/* Glow */}
          <div className="absolute bottom-[-400px] left-1/2 -translate-x-1/2 w-[1200px] h-[800px] pointer-events-none">
            <GlowEffect
              color="rgba(123, 45, 233, 0.4)"
              duration={8}
              blurRadius={40}
              borderRadius={500}
            />
          </div>
        </section>

        {/* Features */}
        <section className="px-5 md:px-16 py-20 border-t border-border">
          <div className="max-w-[900px] mx-auto">
            <div className="grid md:grid-cols-2 gap-5">
              {t.features.map((feature, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-5 rounded-xl border border-border bg-bg-card"
                >
                  <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" viewBox="0 0 20 20" fill="none">
                    <path d="M4 10l4.5 4.5L16 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-sm text-body-strong">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="px-5 md:px-16 py-20 border-t border-border">
          <div className="max-w-[900px] mx-auto">
            <h2 className="text-[26px] md:text-[32px] font-medium text-heading text-center mb-12">
              {t.howItWorksTitle}
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {t.howItWorksSteps.map((step, i) => (
                <div key={i} className="flex flex-col gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent text-sm font-medium">
                    {i + 1}
                  </div>
                  <h3 className="text-base font-medium text-heading">{step.title}</h3>
                  <p className="text-sm text-body">{parseInlineLinks(step.desc)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Preview: live-demo screenshot of the tool's results */}
        <ToolPreviewSection
          src={locale === "nl" ? "/images/tools/interne-link-checker-rapport-nl.png" : "/images/tools/internal-link-checker-report.png"}
          imgWidth={1800}
          imgHeight={1040}
          url={locale === "nl" ? "ecomseo.co/nl/seo-tools/interne-links-analyse" : "ecomseo.co/tools/internal-link-analyzer"}
          strings={locale === "en" ? enPreview : locale === "nl" ? nlPreview : getToolPreviewStrings(locale as Locale, t.heading)}
        />

        <ToolGuide sections={linkGuide[locale]} />

        {/* FAQ */}
        <section className="px-5 md:px-16 py-20 border-t border-border">
          <div className="max-w-[700px] mx-auto">
            <h2 className="text-[26px] md:text-[32px] font-medium text-heading text-center mb-12">
              {t.faqTitle}
            </h2>
            <div className="space-y-4">
              {t.faqs.map((faq, i) => (
                <div key={i} className="rounded-xl border border-border bg-bg-card p-5 space-y-2">
                  <h3 className="text-sm font-medium text-heading">{faq.q}</h3>
                  <p className="text-sm text-body">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Tools */}
        <section className="px-5 md:px-16 py-20 border-t border-border">
          <div className="max-w-[900px] mx-auto text-center space-y-8">
            <h2 className="text-[26px] md:text-[32px] font-medium text-heading">
              {locale === "nl" ? "Verwante tools" : "Related Tools"}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <LocaleLink
                href="/tools/heading-checker"
                className="flex items-center gap-3 p-5 rounded-xl border border-border bg-bg-card hover:border-accent/30 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-accent" viewBox="0 0 20 20" fill="none">
                    <path d="M3 5h14M3 10h10M3 15h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-medium text-heading">Heading Checker</div>
                  <div className="text-xs text-body mt-0.5">{locale === "nl" ? "Controleer de volgorde en opbouw van je koppen" : "Analyze heading hierarchy and structure"}</div>
                </div>
              </LocaleLink>
              <LocaleLink
                href="/tools/canonical-checker"
                className="flex items-center gap-3 p-5 rounded-xl border border-border bg-bg-card hover:border-accent/30 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-accent" viewBox="0 0 20 20" fill="none">
                    <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-medium text-heading">Canonical Checker</div>
                  <div className="text-xs text-body mt-0.5">{locale === "nl" ? "Controleer de canonical tags van je pagina's" : "Verify canonical tags across your pages"}</div>
                </div>
              </LocaleLink>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-5 md:px-16 py-20 border-t border-border">
          <div className="max-w-[600px] mx-auto text-center space-y-6">
            <h2 className="text-[26px] md:text-[32px] font-medium text-heading">{t.ctaBottom}</h2>
            <p className="text-body">{t.ctaBottomDesc}</p>
            <LocaleLink
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent/90 transition-colors"
            >
              {t.ctaBottomButton}
            </LocaleLink>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
