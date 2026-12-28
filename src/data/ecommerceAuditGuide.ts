/* Guide under the ecommerce audit tool, per language. The checks listed here must
   match what src/app/api/ecommerce-audit/route.ts really tests. */

export interface AuditGuide {
  whatTitle: string;
  whatBody: string[];
  checksTitle: string;
  checksIntro: string;
  checksHead: string[];
  checks: { area: string; checks: string; why: string }[];
  checksOutro: string;
  pagesTitle: string;
  pagesIntro: string;
  pagesHead: string[];
  pages: { page: string; look: string }[];
  pagesOutro: string;
  stepsTitle: string;
  stepsIntro: string;
  steps: { title: string; body: string[] }[];
  stepsOutro: string;
  fixTitle: string;
  fixIntro: string;
  fixHead: string[];
  priorities: { order: string; fix: string; example: string }[];
  limitTitle: string;
  limitBody: string[];
}

export const auditGuides: Record<string, AuditGuide | undefined> = {
  en: {
    whatTitle: "What is an ecommerce SEO audit?",
    whatBody: [
      "An ecommerce SEO audit is a review of an online store that finds what stops its category and product pages from ranking in Google. It covers indexing, site structure, page content, structured data and speed.",
      "A store needs its own kind of audit because filters, product variants and sold-out items create problems that a normal website does not have. One mistake in a product template can repeat on thousands of pages.",
    ],
    checksTitle: "What does this free audit check?",
    checksIntro: "The tool reads the HTML of the one page you enter and runs at least 39 checks in 7 areas. Each check gets a pass, a warning or a fail, with a short explanation.",
    checksHead: ["Area", "What it checks", "Why it matters for a store"],
    checks: [
      {
        area: "Meta tags",
        checks: "Title tag, meta description, meta robots, canonical tag, viewport tag",
        why: "A stray noindex or a wrong canonical can keep a selling page out of Google.",
      },
      {
        area: "Content",
        checks: "H1, heading order, word count, image alt text, internal links",
        why: "Shows whether the page has one clear topic and links to the rest of the store.",
      },
      {
        area: "Technical",
        checks: "HTTPS, server response time, Product, Breadcrumb and Organization schema, Open Graph, hreflang, language attribute",
        why: "Hreflang and language matter most for stores that sell in more than one country.",
      },
      {
        area: "Page weight",
        checks: "HTML size, number of external scripts, number of images, lazy loading",
        why: "Every app you install can add scripts to every page of the store.",
      },
      {
        area: "Structured data",
        checks: "Fields inside Product, Review, Breadcrumb, FAQ and Organization schema",
        why: "Finds schema that is present but incomplete.",
      },
      {
        area: "Mobile",
        checks: "Viewport width, very small inline font sizes, very small inline buttons",
        why: "A quick code check. Test the checkout on a real phone as well.",
      },
      {
        area: "Ecommerce",
        checks: "Platform, page title, internal search links, cart and checkout, product image alt text, review schema, breadcrumbs, link depth. Filter URLs and category text when the page has them",
        why: "These are the checks a general SEO tool usually skips.",
      },
    ],
    checksOutro: "The score counts a pass as 1 point, a warning as half a point and a fail as 0. Use it to compare your own pages before and after a fix. It is our own score, not a Google score, and a high score does not guarantee a ranking.",
    pagesTitle: "Which pages should you test?",
    pagesIntro: "Test four pages, because each uses a different template. A problem you find on one product page is probably on the others too.",
    pagesHead: ["Page", "What to look at in the report"],
    pages: [
      { page: "Homepage", look: "Canonical, Organization schema, links to your main categories, number of scripts" },
      { page: "Your best-selling category page", look: "Title, H1, text around the product grid, breadcrumbs, filter URLs" },
      { page: "A best-selling product page", look: "Product schema with price and availability, reviews, image alt text" },
      { page: "A category page with a filter switched on", look: "Whether the canonical points to the page you want Google to rank" },
    ],
    pagesOutro: "Add a competitor's URL in the tool to see both pages side by side. Compare the same type of page: your category page with their category page.",
    stepsTitle: "How to do a full ecommerce SEO audit in 7 steps",
    stepsIntro: "A one-page scan cannot see your whole store. These seven steps cover the rest. You need Google Search Console and a list of your most valuable categories.",
    steps: [
      {
        title: "Check which pages Google has indexed",
        body: [
          "Open the [Page indexing report](https://support.google.com/webmasters/answer/7440203) in Google Search Console. Compare the number of indexed pages with the number of products, categories and guides you want in Google.",
          "Far more indexed pages than real pages usually points to filter, search or variant URLs. Far fewer means selling pages are missing. Our lesson on [crawling and indexing product pages](/academy/crawling-and-indexing-product-pages) explains each status.",
        ],
      },
      {
        title: "Control filter and sort URLs",
        body: [
          "Filters can create an almost endless number of URLs. Google warns that crawlers may spend their time on those URLs and take longer to find new, useful pages, and it describes how to block or manage them in its [faceted navigation guide](https://developers.google.com/crawling/docs/faceted-navigation).",
          "List the filters people search for, such as brand or material, and give those a proper category page. Keep the rest out of the crawl. See [faceted navigation SEO](/academy/faceted-navigation-seo) for the options.",
        ],
      },
      {
        title: "Check canonicals on product variants",
        body: [
          "Pick five products with sizes or colours and look at the canonical on each variant URL. When a variant uses an optional parameter such as ?color=blue, Google recommends using the [URL without that parameter as the canonical](https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites).",
          "Our [canonical checker](/tools/canonical-checker) tests one URL at a time.",
        ],
      },
      {
        title: "Review category pages before product pages",
        body: [
          "Category pages match the broad searches shoppers start with, so check your ten most valuable ones first. Each needs its own title, one H1, text that helps the shopper choose, and links to its products.",
          "Google may not find products that can only be reached through a search box, because Googlebot [generally does not use search boxes](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure). Every product should be linked from at least one category. The [category page SEO](/academy/category-page-seo) lesson covers the layout.",
        ],
      },
      {
        title: "Check product pages and Product schema",
        body: [
          "Look for descriptions copied from the manufacturer, missing alt text and products that share a title. Then check that the schema shows the same price and availability as the page.",
          "[Product structured data](https://developers.google.com/search/docs/appearance/structured-data/product) can make a page eligible to show price, availability and ratings in Google. Test yours with the [schema validator](/tools/schema-validator).",
        ],
      },
      {
        title: "Measure speed with real visitor data",
        body: [
          "This tool measures page weight, not Core Web Vitals. Use the [Core Web Vitals checker](/tools/core-web-vitals) for those. [Google's targets](https://web.dev/articles/vitals) are an LCP of 2.5 seconds or less, an INP of 200 milliseconds or less and a CLS of 0.1 or less, for at least 75% of visits.",
          "Test a category page and a product page as well as the homepage. They use different templates and often fail for different reasons.",
        ],
      },
      {
        title: "Find pages that compete with each other",
        body: [
          "In Search Console, open the Performance report, choose one important search and look at the Pages tab. Two pages that swap places for the same search should be merged, or given clearly different topics.",
          "This happens often between a category page and a blog post. [Keyword mapping](/academy/keyword-mapping-for-stores) prevents it.",
        ],
      },
    ],
    stepsOutro: "For more detail on each part, read [how to make an ecommerce SEO audit](/blog/how-to-make-ecommerce-seo-audit).",
    fixTitle: "What should you fix first?",
    fixIntro: "Fix whatever keeps your selling pages out of Google first, then problems that repeat across a template. Leave single small warnings for last.",
    fixHead: ["Order", "Fix", "Example"],
    priorities: [
      { order: "1", fix: "Pages that should sell but cannot rank", example: "noindex on a category, a canonical to the wrong page, important URLs blocked in robots.txt" },
      { order: "2", fix: "Problems in a template", example: "One wrong title pattern or missing schema field repeated on every product" },
      { order: "3", fix: "Categories close to page one", example: "Categories in positions 5 to 20 that need better titles, text and internal links" },
      { order: "4", fix: "Single pages with low traffic", example: "One missing alt text or a meta description that is slightly too long" },
    ],
    limitTitle: "When is a free audit not enough?",
    limitBody: [
      "A free scan is enough to find clear errors on a page. You need a manual audit when traffic has dropped and the scan shows no cause, when you are changing platform, or when filters create more URLs than you have products.",
      "A person then has to decide which pages should exist, which should merge and what to do first. That is part of our [ecommerce SEO service](/ecommerce-seo).",
    ],
  },
  nl: {
    whatTitle: "Wat is een SEO audit voor een webshop?",
    whatBody: [
      "Een SEO audit voor een webshop is een controle die laat zien waarom je categorie- en productpagina's niet goed scoren in Google. De audit kijkt naar indexering, structuur, teksten, structured data en snelheid.",
      "Een webshop heeft een eigen soort audit nodig. Filters, productvarianten en uitverkochte producten geven problemen die een gewone website niet heeft. Eén fout in het sjabloon van je productpagina kan op duizenden pagina's terugkomen.",
    ],
    checksTitle: "Wat controleert deze gratis SEO scan?",
    checksIntro: "De tool leest de HTML van de pagina die je invult en doet minstens 39 checks in 7 onderdelen. Bij elke check zie je of die geslaagd is, een waarschuwing geeft of fout gaat, met een korte uitleg. De uitleg in het rapport is in het Engels.",
    checksHead: ["Onderdeel", "Wat de tool controleert", "Waarom dit telt voor een webshop"],
    checks: [
      { area: "Metatags", checks: "Title, meta description, meta robots, canonical, viewport", why: "Een vergeten noindex of een verkeerde canonical kan een pagina die goed verkoopt uit Google houden." },
      { area: "Content", checks: "H1, volgorde van de koppen, aantal woorden, alt-teksten, interne links", why: "Zo zie je of de pagina één duidelijk onderwerp heeft en naar de rest van je shop linkt." },
      { area: "Techniek", checks: "HTTPS, reactietijd van de server, schema voor product, broodkruimels en organisatie, Open Graph, hreflang, taalinstelling", why: "Hreflang en de taalinstelling zijn vooral belangrijk als je ook in België of Duitsland verkoopt." },
      { area: "Gewicht van de pagina", checks: "Grootte van de HTML, aantal externe scripts, aantal afbeeldingen, lazy loading", why: "Elke app die je installeert kan scripts toevoegen aan alle pagina's van je shop." },
      { area: "Structured data", checks: "De velden in Product-, Review-, Breadcrumb-, FAQ- en Organization-schema", why: "Vindt schema dat er wel staat, maar niet compleet is." },
      { area: "Mobiel", checks: "Schermbreedte, te kleine letters en te kleine knoppen in de code", why: "Dit is een snelle controle van de code. Test je checkout ook op een echte telefoon." },
      { area: "E-commerce", checks: "Platform, paginatitel, links naar interne zoekresultaten, winkelwagen en checkout, alt-teksten van productfoto's, reviewschema, broodkruimels, klikdiepte. Ook filter-URL's en categorietekst, als de pagina die heeft", why: "Deze punten slaat een algemene SEO scan meestal over." },
    ],
    checksOutro: "Een geslaagde check telt voor 1 punt, een waarschuwing voor een half punt en een fout voor 0. Gebruik de score om je eigen pagina's voor en na een aanpassing te vergelijken. Het is onze eigen score, niet die van Google. Een hoge score is geen garantie voor een hoge positie.",
    pagesTitle: "Welke pagina's van je webshop test je?",
    pagesIntro: "Test vier pagina's, want elke soort pagina heeft een eigen sjabloon. Een fout op één productpagina zit waarschijnlijk ook op de andere.",
    pagesHead: ["Pagina", "Waar je op let in het rapport"],
    pages: [
      { page: "Homepage", look: "Canonical, Organization-schema, links naar je belangrijkste categorieën, aantal scripts" },
      { page: "Je best verkopende categorie", look: "Title, H1, tekst rond de producten, broodkruimels, filter-URL's" },
      { page: "Een goed verkopend product", look: "Product-schema met prijs en voorraad, reviews, alt-teksten" },
      { page: "Een categorie met een filter aan", look: "Of de canonical verwijst naar de pagina die in Google moet staan" },
    ],
    pagesOutro: "Vul ook de URL van een concurrent in om beide pagina's naast elkaar te zien. Vergelijk wel hetzelfde soort pagina: jouw categorie met hun categorie.",
    stepsTitle: "Zelf een complete SEO audit van je webshop doen in 7 stappen",
    stepsIntro: "Een scan van één pagina ziet niet je hele webshop. Met deze zeven stappen controleer je de rest. Je hebt Google Search Console nodig en een lijst met je belangrijkste categorieën.",
    steps: [
      {
        title: "Kijk welke pagina's Google heeft geïndexeerd",
        body: [
          "Open in Google Search Console het [rapport over pagina-indexering](https://support.google.com/webmasters/answer/7440203?hl=nl). Vergelijk het aantal geïndexeerde pagina's met het aantal producten, categorieën en artikelen dat je in Google wilt hebben.",
          "Staan er veel meer pagina's in Google dan je hebt? Dan gaat het meestal om URL's van filters, zoekresultaten of varianten. Zijn het er veel minder, dan ontbreken er pagina's die geld opleveren. In onze les over [productpagina's laten crawlen en indexeren](/academy/crawling-and-indexing-product-pages) lees je hoe dit werkt.",
        ],
      },
      {
        title: "Beperk de URL's van filters en sortering",
        body: [
          "Filters kunnen bijna eindeloos veel URL's maken. Google waarschuwt dat crawlers daar tijd aan kwijt zijn en nieuwe, nuttige pagina's dan later vinden. In de [uitleg van Google over filters](https://developers.google.com/crawling/docs/faceted-navigation) staat hoe je ze blokkeert of beheert.",
          "Maak een lijst van filters waar mensen echt op zoeken, zoals merk of materiaal. Geef die een eigen categoriepagina en houd de rest buiten de crawl. Lees meer over [SEO voor filters](/academy/faceted-navigation-seo).",
        ],
      },
      {
        title: "Controleer de canonicals van productvarianten",
        body: [
          "Kies vijf producten met maten of kleuren en bekijk de canonical van elke variant. Heeft een variant een optionele parameter, zoals ?kleur=blauw? Dan raadt Google aan om de [URL zonder die parameter als canonical](https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites) te gebruiken.",
          "Met onze [canonical checker](/tools/canonical-checker) test je één URL tegelijk.",
        ],
      },
      {
        title: "Bekijk eerst je categorieën, dan je producten",
        body: [
          "Categoriepagina's passen bij de brede zoekopdrachten waar kopers mee beginnen. Controleer daarom eerst je tien belangrijkste. Elke categorie heeft een eigen title nodig, één H1, tekst die helpt bij het kiezen en links naar de producten.",
          "Producten die je alleen via de zoekbalk bereikt, vindt Google misschien niet, want Googlebot [gebruikt zoekbalken meestal niet](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure). Zorg dat minstens één categorie naar elk product linkt. In de les over [SEO voor categoriepagina's](/academy/category-page-seo) zie je hoe je zo'n pagina opbouwt.",
        ],
      },
      {
        title: "Controleer productpagina's en Product-schema",
        body: [
          "Zoek naar teksten die van de fabrikant zijn gekopieerd, ontbrekende alt-teksten en producten met dezelfde title. Kijk daarna of het schema dezelfde prijs en voorraad laat zien als de pagina.",
          "Met [structured data voor producten](https://developers.google.com/search/docs/appearance/structured-data/product) kan Google prijs, voorraad en beoordelingen in de zoekresultaten tonen. Test je schema met de [schema validator](/tools/schema-validator).",
        ],
      },
      {
        title: "Meet de snelheid bij echte bezoekers",
        body: [
          "Deze tool meet hoe zwaar een pagina is, niet de Core Web Vitals. Gebruik daarvoor de [Core Web Vitals checker](/tools/core-web-vitals). De [grenzen van Google](https://web.dev/articles/vitals) zijn een LCP van maximaal 2,5 seconden, een INP van maximaal 200 milliseconden en een CLS van maximaal 0,1, bij minstens 75% van de bezoeken.",
          "Test naast de homepage ook een categorie en een product. Die hebben een ander sjabloon en zijn vaak om een andere reden traag.",
        ],
      },
      {
        title: "Zoek pagina's die met elkaar concurreren",
        body: [
          "Open in Search Console het prestatierapport, kies een belangrijke zoekopdracht en bekijk het tabblad Pagina's. Wisselen twee pagina's elkaar af? Voeg ze samen of geef ze elk een duidelijk eigen onderwerp.",
          "Dit gebeurt vaak tussen een categorie en een blogartikel. Je voorkomt het door [zoekwoorden per pagina te verdelen](/academy/keyword-mapping-for-stores).",
        ],
      },
    ],
    stepsOutro: "Meer uitleg per onderdeel vind je in [hoe je een e-commerce SEO audit maakt](/blog/how-to-make-ecommerce-seo-audit).",
    fixTitle: "Wat los je als eerste op?",
    fixIntro: "Los eerst op wat je verkopende pagina's uit Google houdt. Pak daarna fouten aan die in een heel sjabloon zitten. Losse, kleine waarschuwingen komen als laatste.",
    fixHead: ["Volgorde", "Wat je oplost", "Voorbeeld"],
    priorities: [
      { order: "1", fix: "Pagina's die moeten verkopen, maar niet kunnen scoren", example: "noindex op een categorie, een canonical naar de verkeerde pagina, belangrijke URL's geblokkeerd in robots.txt" },
      { order: "2", fix: "Fouten in een sjabloon", example: "Een verkeerd patroon voor titles of een ontbrekend schemaveld op elk product" },
      { order: "3", fix: "Categorieën vlak bij de eerste pagina", example: "Categorieën op positie 5 tot 20 die een betere title, tekst en interne links nodig hebben" },
      { order: "4", fix: "Losse pagina's met weinig bezoekers", example: "Eén ontbrekende alt-tekst of een meta description die iets te lang is" },
    ],
    limitTitle: "Wanneer is een gratis SEO scan niet genoeg?",
    limitBody: [
      "Met een gratis scan vind je duidelijke fouten op een pagina. Laat een audit door een specialist doen als je verkeer daalt en de scan geen oorzaak laat zien, als je overstapt naar een ander platform of als filters meer URL's maken dan je producten hebt.",
      "Dan moet iemand kiezen welke pagina's blijven, welke je samenvoegt en wat je eerst doet. Dat hoort bij onze [SEO voor webshops](/ecommerce-seo).",
    ],
  },
};
