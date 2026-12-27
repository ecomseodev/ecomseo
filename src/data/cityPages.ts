import type { ContentSection, FAQItem } from "@/components/service/ServicePageTemplate";

/**
 * Hand-written city pages. A city listed here replaces the shared location
 * template (hero text, sections, FAQ, title and description). Cities that
 * are not listed keep the template.
 *
 * Rules: only facts we can source. Search numbers come from Google Ads data
 * for the Netherlands (via DataForSEO) with the month they were pulled.
 */
export interface CityPage {
  title: string;
  description: string;
  serviceDescription: string;
  hero: { badge: string; heading: string; subtitle: string; ctaText: string };
  /** "booking" is replaced by the shared booking calendar section. */
  sections: (ContentSection | "booking")[];
  faqs: FAQItem[];
  finalCta: { heading: string; subtitle: string; ctaText: string };
}

const amsterdam: CityPage = {
  title: "SEO Bureau Amsterdam voor Webshops | EcomSEO",
  description:
    "SEO bureau voor webshops en winkels in Amsterdam. Zie hoe er op Amsterdamse winkels wordt gezocht en wat SEO kost. Plan een gratis gesprek.",
  serviceDescription:
    "SEO voor webshops en winkels met een webshop in Amsterdam: techniek, categoriepagina's en content.",
  hero: {
    badge: "SEO bureau Amsterdam",
    heading: "SEO bureau voor webshops in Amsterdam",
    subtitle:
      "Verkoop je online vanuit Amsterdam, met of zonder winkel in de stad? Wij zorgen dat je categorieën en producten beter gevonden worden in Google. We doen alleen SEO voor webshops.",
    ctaText: "Plan een gratis gesprek",
  },
  sections: [
    {
      type: "stats",
      badge: "Zoekgedrag",
      heading: "Zo vaak zoeken mensen naar winkels in Amsterdam",
      subtitle:
        "Gemiddeld aantal zoekopdrachten per maand, gemeten in heel Nederland. Bron: Google Ads-gegevens, december 2025 tot en met november 2026.",
      stats: [
        { value: "6.600", label: "fietsenwinkel amsterdam" },
        { value: "4.400", label: "juwelier amsterdam" },
        { value: "1.900", label: "vintage shops amsterdam" },
        { value: "1.600", label: "schoenenwinkel amsterdam" },
      ],
    },
    {
      type: "richText",
      badge: "SEO in Amsterdam",
      heading: "Wat SEO in Amsterdam anders maakt",
      richTextBlocks: [
        {
          heading: "Er wordt in twee talen gezocht",
          body: "In Amsterdam telt Engels echt mee. “Vintage shops amsterdam” wordt ongeveer 1.900 keer per maand gezocht, “vintage winkels amsterdam” 1.000 keer. Bij fietsen is het andersom: 6.600 keer “fietsenwinkel amsterdam” tegenover 2.400 keer “bike shop amsterdam”. Kijk dus per productgroep of een Engelse pagina de moeite waard is.",
        },
        {
          heading: "Google toont eerst winkels op de kaart",
          body: "Zoek je op een telefoon naar “juwelier amsterdam” of “vintage shops amsterdam”, dan staan er eerst vier winkels uit Google Maps. Heb je een winkel in de stad, dan is je bedrijfsprofiel op Google dus net zo belangrijk als je webshop. Openingstijden, foto’s, categorie en reviews moeten kloppen.",
        },
        {
          heading: "Daaronder verschilt het per zoekopdracht",
          body: "Bij “juwelier amsterdam” staan onder de kaart vooral websites van juweliers zelf. Een goede eigen pagina heeft daar dus een kans. Bij “vintage shops amsterdam” zie je vooral lijstjes, zoals die van I amsterdam en Vogue. Daar helpt het meer als zulke gidsen je winkel kennen en noemen.",
        },
        {
          heading: "Alleen een webshop? Kijk verder dan de stad",
          body: "Heb je geen winkel, dan zoeken je klanten meestal niet op Amsterdam. Ze zoeken op het product. Dan win je meer met sterke categoriepagina’s voor heel Nederland dan met een pagina over de stad. Hoe dat werkt, lees je in onze [gids over webshop SEO](/blog/ecommerce-seo).",
        },
      ],
    },
    {
      type: "benefits",
      badge: "Wat we doen",
      heading: "Wat we voor je webshop doen",
      subtitle: "We beginnen met wat de meeste omzet kan opleveren.",
      benefits: [
        { title: "Techniek", description: "We zoeken uit of Google al je belangrijke pagina’s kan vinden, en lossen dubbele pagina’s, trage pagina’s en foute verwijzingen op.", href: "/ecommerce-seo" },
        { title: "Zoekwoordenonderzoek", description: "We bekijken waar jouw klanten op zoeken, in het Nederlands en waar nodig in het Engels.", href: "/keyword-research" },
        { title: "Categoriepagina’s", description: "We maken pagina’s voor de groepen waar mensen echt op zoeken, zoals een materiaal, stijl of gelegenheid." },
        { title: "Content", description: "Teksten en koopgidsen die een vraag beantwoorden en naar de juiste producten leiden.", href: "/content-writing" },
        { title: "Winkel en webshop samen", description: "Heb je een winkel in Amsterdam? Dan maken we een goede winkelpagina en stemmen we die af op je Google-bedrijfsprofiel." },
        { title: "Shopify en andere platformen", description: "We werken met Shopify, WooCommerce, Magento en BigCommerce.", href: "/shopify-seo" },
      ],
    },
    {
      type: "caseStudies",
      badge: "Nederlandse cases",
      heading: "Wat we voor Nederlandse webshops deden",
      subtitle: "Deze webshops verkopen in heel Nederland. We noemen hun naam niet, maar je kunt per case lezen wat we hebben gedaan.",
      caseStudies: [
        {
          badge: "Sieraden",
          title: "Meer dan 100 nieuwe collectiepagina’s voor een juwelier online",
          metrics: [
            { value: "12", label: "algemene categorieën bij de start" },
            { value: "100+", label: "collectiepagina’s erna" },
          ],
          href: "/cases/jewelry-dutch-brand-ecom",
        },
        {
          badge: "Verlichting",
          title: "Een nieuwe indeling met ruim 250 categorieën",
          metrics: [
            { value: "±20", label: "algemene categorieën bij de start" },
            { value: "250+", label: "categorieën erna" },
          ],
          href: "/cases/dutch-lighting-store",
        },
        {
          badge: "Gezondheid",
          title: "Van 159 naar 1.729 zoekwoorden in 12 maanden",
          metrics: [
            { value: "+987%", label: "zoekwoorden in Google" },
            { value: "+715%", label: "posities 4 t/m 10" },
          ],
          href: "/cases/dutch-health-brand",
        },
      ],
      ctaText: "Bekijk alle cases",
      ctaHref: "/cases",
    },
    "booking",
    {
      type: "process",
      badge: "Werkwijze",
      heading: "Zo werken we samen",
      process: [
        { number: "01", title: "Gratis gesprek", description: "We bekijken samen je webshop en vertellen eerlijk of SEO nu zinvol voor je is." },
        { number: "02", title: "Onderzoek", description: "We controleren de techniek, je zoekwoorden en de webshops die nu boven je staan. Daaruit volgt een plan met een duidelijke volgorde." },
        { number: "03", title: "Uitvoeren", description: "We verbeteren je pagina’s en stemmen aanpassingen af met jou of je developer." },
        { number: "04", title: "Elke maand bijsturen", description: "Je ziet wat er is gedaan en wat het doet voor je bezoekers en omzet uit Google." },
      ],
    },
    {
      type: "richText",
      badge: "Goed om te weten",
      heading: "Ons kantoor staat in Winterswijk, niet in Amsterdam",
      richTextBlocks: [
        {
          body: "We zeggen het liever meteen. We werken met webshops door heel Nederland en overleggen via video. Zoek je een bureau waar je elke week langs kunt gaan, dan past een bureau in de stad beter bij je. Zoek je een team dat alleen SEO voor webshops doet, dan zijn wij een goede keuze. Meer over ons werk lees je op de pagina over [webshop SEO](/ecommerce-seo).",
        },
      ],
    },
  ],
  faqs: [
    { question: "Wat kost een SEO bureau in Amsterdam?", answer: "Bij ons starten trajecten vanaf €2.500 per maand. Het bedrag hangt af van de grootte van je webshop en het aantal markten waarin je verkoopt. Op onze [prijzenpagina](/pricing) zie je wat erbij hoort." },
    { question: "Hebben jullie een kantoor in Amsterdam?", answer: "Nee, ons kantoor staat in Winterswijk. We werken op afstand met webshops in heel Nederland en overleggen via video." },
    { question: "Hoe lang duurt het voordat SEO werkt?", answer: "Reken op ongeveer zes maanden voordat je duidelijk effect op je omzet ziet. We raden daarom zes maanden aan, maar je zit niet vast aan een lang contract." },
    { question: "Moet mijn Amsterdamse webshop ook in het Engels?", answer: "Dat hangt af van wat je verkoopt. Naar vintage winkels wordt vaker in het Engels gezocht dan in het Nederlands, naar fietsenwinkels juist minder. We bekijken dit eerst per productgroep, want elke extra taal moet je ook onderhouden." },
    { question: "Ik heb een winkel en een webshop. Wat pak ik eerst aan?", answer: "Begin met je Google-bedrijfsprofiel, want bij veel zoekopdrachten staat de kaart bovenaan. Zorg daarna voor één duidelijke winkelpagina en verbeter dan je belangrijkste categorieën." },
    { question: "Werken jullie ook voor bedrijven zonder webshop?", answer: "Nee, we doen alleen SEO voor webshops. Heb je een restaurant, praktijk of adviesbureau, dan ben je beter af bij een bureau dat zich op lokale SEO richt." },
  ],
  finalCta: {
    heading: "Wil je weten wat er voor jouw webshop in zit?",
    subtitle: "In een gratis gesprek kijken we naar je webshop en zeggen we eerlijk waar de kansen liggen.",
    ctaText: "Plan een gratis gesprek",
  },
};

const CITY_PAGES: Record<string, CityPage> = {
  "nl/amsterdam": amsterdam,
};

export function getCityPage(locale: string, slug: string): CityPage | undefined {
  return CITY_PAGES[`${locale}/${slug}`];
}
