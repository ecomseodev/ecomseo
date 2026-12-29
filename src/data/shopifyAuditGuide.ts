/* Guide under the Shopify audit tool, per language. The checks listed here must
   match what src/app/api/shopify-audit/route.ts really tests. */

export interface ShopifyAuditGuide {
  whatTitle: string;
  whatBody: string[];
  checksTitle: string;
  checksIntro: string;
  checksHead: string[];
  checks: string[][];
  checksOutro: string;
  pagesTitle: string;
  pagesIntro: string;
  pagesHead: string[];
  pages: string[][];
  problemsTitle: string;
  problemsIntro: string;
  problems: { title: string; body: string[] }[];
  checklistTitle: string;
  checklistIntro: string;
  checklistHead: string[];
  checklist: string[][];
  checklistOutro: string;
  limitTitle: string;
  limitBody: string[];
}

export const shopifyAuditGuides: Record<string, ShopifyAuditGuide | undefined> = {
  en: {
    whatTitle: "What is a Shopify SEO audit?",
    whatBody: [
      "A Shopify SEO audit is a review of a Shopify store that finds what stops its collections and products from ranking in Google. It covers the theme, the URLs Shopify creates, structured data, apps and page content.",
      "Shopify takes care of some basics for you, such as the sitemap and a default robots.txt. Most problems come from what is added later: theme edits, apps, filters and collection links.",
    ],
    checksTitle: "What does this Shopify SEO checker test?",
    checksIntro: "The tool reads the page you enter, plus your robots.txt, your sitemap and two automatic collection pages. It runs 70+ checks in 12 areas and lists the most urgent fixes first.",
    checksHead: ["Area", "What it checks"],
    checks: [
      ["Meta tags", "Title, meta description, H1, canonical, meta robots, heading order, language, favicon, URL"],
      ["Shopify technical SEO", "Theme version, robots.txt rules, sitemap, /collections/all, /collections/frontpage, filter and sort URLs, number of app domains"],
      ["Page weight and scripts", "Server response time, HTML size, external scripts, where scripts come from, files that delay the first view"],
      ["Structured data", "Valid JSON-LD, Breadcrumb and Organization schema. On products also price, stock, brand and reviews. On collections also the product list"],
      ["Content and links", "Word count, internal links, link text, navigation, breadcrumbs, broken link code"],
      ["Images", "Alt text, width and height, lazy loading, image sizes for phones"],
      ["Mobile and accessibility", "Viewport, small text and buttons, form labels, contrast"],
      ["International", "Hreflang, x-default, currency and country selectors"],
      ["Security and social", "HTTPS, security headers, Open Graph and social links"],
    ],
    checksOutro: "The score is the share of checks that pass, and areas such as page weight and meta tags count more than others. A warning counts as not passed. It is our own score, not a Google score, so use it to compare a page before and after a fix.",
    pagesTitle: "Which Shopify pages should you test?",
    pagesIntro: "Test one page per template. In Shopify, a mistake in one template shows up on every page that uses it.",
    pagesHead: ["Page", "What to look at in the report"],
    pages: [
      ["Homepage", "Organization schema, number of scripts, links to your main collections"],
      ["A top collection", "Title, H1, text on the page, breadcrumbs, filter and sort URLs"],
      ["A top product", "Product schema, reviews, image alt text"],
      ["The same product, opened from a collection", "Whether the canonical points to the /products/ address"],
    ],
    problemsTitle: "Six Shopify SEO problems to check by hand",
    problemsIntro: "A scan shows the symptom. These six checks help you find the cause in your theme or your apps.",
    problems: [
      {
        title: "Product links that include the collection",
        body: [
          "A Shopify product can open at /products/blue-shirt and at /collections/shirts/products/blue-shirt. Themes create the second address with a filter called within, and [Shopify's own documentation](https://shopify.dev/docs/api/liquid/filters/within) warns that both URLs show the same content.",
          "Open a product from a collection and look at the address. If it includes /collections/, ask your developer to link straight to the /products/ address. Then check the [canonical tag](/academy/canonical-tags-for-ecommerce), which themes set with [canonical_url](https://shopify.dev/docs/storefronts/themes/seo/metadata).",
        ],
      },
      {
        title: "Filter and sort URLs",
        body: [
          "Shopify adds [filters to the URL](https://shopify.dev/docs/storefronts/themes/navigation-search/filtering/storefront-filtering) as parameters that start with filter, and sorting as sort_by. A few filters can create thousands of addresses for one collection.",
          "Look in Google Search Console for indexed URLs with a question mark. When shoppers search for a filter, such as linen shirts, make it a real collection with its own title and text. Our lesson on [faceted navigation](/academy/faceted-navigation-seo) covers the rest.",
        ],
      },
      {
        title: "Changes to robots.txt",
        body: [
          "Shopify creates a robots.txt file that [works for most stores](https://shopify.dev/docs/storefronts/themes/seo/robots-txt). A robots.txt.liquid file in your theme replaces it, so an old edit can block pages you want in Google.",
          "Blocking a page is not the same as removing it from Google. A [blocked page can still appear in results](https://developers.google.com/search/docs/crawling-indexing/block-indexing), because Google cannot see a noindex tag on a page it may not open. Test your file with the [robots.txt analyzer](/tools/robots-txt-analyzer).",
        ],
      },
      {
        title: "Product schema from two sources",
        body: [
          "Shopify themes can create product schema with the [structured_data filter](https://shopify.dev/docs/api/liquid/filters/structured_data). It outputs Product, or ProductGroup when the product has variants. SEO and review apps can add their own version on top.",
          "Check that each product page has one complete set, with the same price and stock as the page itself. The [schema validator](/tools/schema-validator) shows what is on the page.",
        ],
      },
      {
        title: "Scripts from apps you no longer use",
        body: [
          "The report lists the outside domains that load scripts on your page. Compare that list with the apps in your Shopify admin.",
          "If you see a domain you do not recognise, search your theme code for it before you remove anything. Then measure the result with the [Core Web Vitals checker](/tools/core-web-vitals).",
        ],
      },
      {
        title: "Images that are too large",
        body: [
          "You do not need an app to convert images to WebP or AVIF. Shopify [picks the best format for each browser](https://shopify.dev/docs/api/liquid/filters/image_url) by itself.",
          "The size is up to your theme. Look for images without a width and height, and for phones that receive the full desktop image. Both show up in the images part of the report.",
        ],
      },
    ],
    checklistTitle: "Shopify SEO audit checklist",
    checklistIntro: "Work from top to bottom. The first items decide whether a page can rank at all, the last ones are fine-tuning.",
    checklistHead: ["Check", "Where to look", "What you want to see"],
    checklist: [
      ["Your main collections are indexed", "Search Console, URL Inspection", "The page is on Google, with your own URL as canonical"],
      ["No selling page has noindex", "This tool, Meta tags", "Meta robots passes"],
      ["robots.txt blocks nothing important", "yourstore.com/robots.txt", "No rule that matches a collection or product you want to rank"],
      ["Products link to the /products/ address", "Click a product in a collection", "No /collections/ in the address"],
      ["Each top collection has its own title, H1 and text", "Shopify admin, Collections", "No two collections target the same search"],
      ["Products have complete schema", "This tool, Structured data", "Name, image, price, currency and stock pass"],
      ["Deleted products redirect", "Shopify admin, URL redirects", "Old URLs lead to the closest product or collection"],
      ["Unused apps are gone", "This tool, App script sources", "You recognise every domain"],
      ["Images have alt text and a size", "This tool, Images", "Few or no warnings"],
    ],
    checklistOutro: "For background on each topic, read our [Shopify SEO guide](/blog/shopify-ecommerce-seo).",
    limitTitle: "When do you need a manual Shopify audit?",
    limitBody: [
      "This tool looks at one page at a time. It cannot see your rankings, your sales or which collections compete with each other. It also reads the code before scripts run, so content that an app adds later may be missing from the report.",
      "Have someone look at the whole store when traffic drops without a clear cause, before you change theme, or when you move to Shopify from another platform. That is part of our [Shopify SEO service](/shopify-seo).",
    ],
  },
  nl: {
    whatTitle: "Wat is een Shopify SEO audit?",
    whatBody: [
      "Een Shopify SEO audit is een controle die laat zien waarom de collecties en producten van je Shopify-shop niet goed scoren in Google. De audit kijkt naar je thema, de URL's die Shopify maakt, structured data, apps en de tekst op je pagina's.",
      "Shopify regelt een paar basiszaken voor je, zoals de sitemap en een standaard robots.txt. De meeste problemen ontstaan later, door aanpassingen in het thema, apps, filters en links in collecties.",
    ],
    checksTitle: "Wat controleert deze Shopify SEO check?",
    checksIntro: "De tool leest de pagina die je invult, plus je robots.txt, je sitemap en twee automatische collectiepagina's. Je krijgt 70+ checks in 12 onderdelen, met de belangrijkste problemen bovenaan. De uitleg in het rapport is in het Engels.",
    checksHead: ["Onderdeel", "Wat de tool controleert"],
    checks: [
      ["Metatags", "Title, meta description, H1, canonical, meta robots, volgorde van de koppen, taal, favicon, URL"],
      ["Shopify-techniek", "Versie van het thema, regels in robots.txt, sitemap, /collections/all, /collections/frontpage, URL's van filters en sortering, aantal domeinen van apps"],
      ["Paginagewicht en scripts", "Reactietijd van de server, grootte van de HTML, externe scripts en waar die vandaan komen, bestanden die het laden vertragen"],
      ["Structured data", "Geldige JSON-LD, schema voor broodkruimels en organisatie. Op producten ook prijs, voorraad, merk en reviews. Op collecties ook de productlijst"],
      ["Content en links", "Aantal woorden, interne links, linkteksten, navigatie, broodkruimels, foute linkcode"],
      ["Afbeeldingen", "Alt-teksten, breedte en hoogte, lazy loading, formaten voor telefoons"],
      ["Mobiel en toegankelijkheid", "Schermbreedte, te kleine tekst en knoppen, labels bij formulieren, contrast"],
      ["Internationaal", "Hreflang, x-default, keuze voor valuta en land"],
      ["Beveiliging en social media", "HTTPS, beveiligingsheaders, Open Graph en links naar social media"],
    ],
    checksOutro: "De score is het deel van de checks dat geslaagd is. Onderdelen zoals paginagewicht en metatags tellen zwaarder mee. Een waarschuwing telt als niet geslaagd. Het is onze eigen score, niet die van Google. Gebruik hem om een pagina voor en na een aanpassing te vergelijken.",
    pagesTitle: "Welke pagina's van je Shopify-shop test je?",
    pagesIntro: "Test één pagina per sjabloon. Een fout in een Shopify-sjabloon komt terug op elke pagina die dat sjabloon gebruikt.",
    pagesHead: ["Pagina", "Waar je op let in het rapport"],
    pages: [
      ["Homepage", "Organization-schema, aantal scripts, links naar je belangrijkste collecties"],
      ["Een belangrijke collectie", "Title, H1, tekst op de pagina, broodkruimels, URL's van filters en sortering"],
      ["Een goed verkopend product", "Product-schema, reviews, alt-teksten"],
      ["Hetzelfde product, geopend vanuit een collectie", "Of de canonical naar het /products/-adres verwijst"],
    ],
    problemsTitle: "Zes Shopify SEO-problemen die je zelf controleert",
    problemsIntro: "Een scan laat zien dat er iets mis is. Met deze zes controles vind je de oorzaak in je thema of je apps.",
    problems: [
      {
        title: "Productlinks met de collectie erin",
        body: [
          "Een product in Shopify kan openen op /products/blauw-shirt en op /collections/shirts/products/blauw-shirt. Thema's maken dat tweede adres met het filter within. [Shopify waarschuwt zelf](https://shopify.dev/docs/api/liquid/filters/within) dat beide URL's dezelfde inhoud tonen.",
          "Open een product vanuit een collectie en kijk naar het adres. Staat /collections/ erin? Laat je developer dan direct naar het /products/-adres linken. Controleer daarna de [canonical tag](/academy/canonical-tags-for-ecommerce). Thema's vullen die met [canonical_url](https://shopify.dev/docs/storefronts/themes/seo/metadata).",
        ],
      },
      {
        title: "URL's van filters en sortering",
        body: [
          "Shopify zet [filters in de URL](https://shopify.dev/docs/storefronts/themes/navigation-search/filtering/storefront-filtering) met parameters die beginnen met filter. Sortering krijgt sort_by. Met een paar filters heeft één collectie al snel duizenden adressen.",
          "Zoek in Google Search Console naar geïndexeerde URL's met een vraagteken. Zoeken klanten echt op een filter, zoals linnen overhemden? Maak daar dan een eigen collectie van, met een eigen title en tekst. De rest lees je in onze les over [SEO voor filters](/academy/faceted-navigation-seo).",
        ],
      },
      {
        title: "Aanpassingen in robots.txt",
        body: [
          "Shopify maakt zelf een robots.txt die [voor de meeste shops goed werkt](https://shopify.dev/docs/storefronts/themes/seo/robots-txt). Staat er een bestand robots.txt.liquid in je thema, dan vervangt dat de standaardversie. Een oude aanpassing kan zo pagina's blokkeren die je in Google wilt hebben.",
          "Een pagina blokkeren is iets anders dan een pagina uit Google halen. Een [geblokkeerde pagina kan toch in Google staan](https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=nl), omdat Google de noindex-tag dan niet kan lezen. Test je bestand met de [robots.txt-tool](/tools/robots-txt-analyzer).",
        ],
      },
      {
        title: "Productschema uit twee bronnen",
        body: [
          "Shopify-thema's kunnen productschema maken met het filter [structured_data](https://shopify.dev/docs/api/liquid/filters/structured_data). Dat geeft Product, of ProductGroup als het product varianten heeft. Apps voor SEO of reviews kunnen daar een eigen versie aan toevoegen.",
          "Controleer of elke productpagina één complete set heeft, met dezelfde prijs en voorraad als op de pagina. Met de [schema validator](/tools/schema-validator) zie je wat er op de pagina staat.",
        ],
      },
      {
        title: "Scripts van apps die je niet meer gebruikt",
        body: [
          "In het rapport staat welke externe domeinen scripts laden op je pagina. Vergelijk die lijst met de apps in je Shopify-beheer.",
          "Zie je een domein dat je niet kent? Zoek het op in de code van je thema voordat je iets weghaalt. Meet daarna het verschil met de [Core Web Vitals checker](/tools/core-web-vitals).",
        ],
      },
      {
        title: "Te grote afbeeldingen",
        body: [
          "Je hebt geen app nodig om afbeeldingen om te zetten naar WebP of AVIF. Shopify [kiest zelf het beste formaat voor elke browser](https://shopify.dev/docs/api/liquid/filters/image_url).",
          "De afmetingen hangen af van je thema. Let op afbeeldingen zonder breedte en hoogte, en op telefoons die de grote desktopversie laden. Je ziet dit in het rapport bij Afbeeldingen.",
        ],
      },
    ],
    checklistTitle: "Checklist voor je Shopify SEO audit",
    checklistIntro: "Werk van boven naar beneden. De eerste punten bepalen of een pagina überhaupt in Google kan staan, de laatste zijn voor de puntjes op de i.",
    checklistHead: ["Controle", "Waar je kijkt", "Wat je wilt zien"],
    checklist: [
      ["Je belangrijkste collecties staan in Google", "Search Console, URL-inspectie", "De pagina staat op Google, met je eigen URL als canonical"],
      ["Geen verkoopbare pagina heeft noindex", "Deze tool, Metatags", "Meta robots is geslaagd"],
      ["robots.txt blokkeert niets belangrijks", "jouwwinkel.nl/robots.txt", "Geen regel die een belangrijke collectie of een belangrijk product blokkeert"],
      ["Producten linken naar het /products/-adres", "Klik op een product in een collectie", "Geen /collections/ in het adres"],
      ["Elke topcollectie heeft een eigen title, H1 en tekst", "Shopify-beheer, Collecties", "Geen twee collecties voor dezelfde zoekopdracht"],
      ["Producten hebben compleet schema", "Deze tool, Structured data", "Naam, afbeelding, prijs, valuta en voorraad zijn geslaagd"],
      ["Verwijderde producten hebben een redirect", "Shopify-beheer, URL-omleidingen", "Oude URL's leiden naar het best passende product of de juiste collectie"],
      ["Ongebruikte apps zijn weg", "Deze tool, App script sources", "Je kent elk domein"],
      ["Afbeeldingen hebben een alt-tekst en afmetingen", "Deze tool, Afbeeldingen", "Weinig of geen waarschuwingen"],
    ],
    checklistOutro: "Meer achtergrond bij elk onderwerp vind je in onze [Shopify SEO-gids](/academy/shopify-seo-guide).",
    limitTitle: "Wanneer heb je een handmatige audit nodig?",
    limitBody: [
      "Deze tool bekijkt één pagina per keer. Je posities, je omzet en collecties die elkaar in de weg zitten, ziet de tool niet. Ook leest de tool de code voordat scripts draaien. Tekst die een app later toevoegt, kan dus ontbreken in het rapport.",
      "Laat je hele shop bekijken als je verkeer daalt zonder duidelijke reden, voordat je van thema wisselt, of als je overstapt naar Shopify. Dat hoort bij onze [Shopify SEO-service](/shopify-seo).",
    ],
  },
};
