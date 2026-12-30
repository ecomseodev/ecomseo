/* Guides under the schema validator and the internal link checker, per
   language. What they say about the tools must match src/lib/tools. */

export interface GuideSection {
  title: string;
  body: string[];
  table?: { head: string[]; rows: string[][] };
  steps?: { title: string; body: string }[];
  code?: string;
  after?: string[];
}

/** Passes the validator without errors; keep it that way when editing. */
export const EXAMPLE_PRODUCT = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Oak dining table 180 cm",
  "image": "https://www.example.com/images/oak-table.jpg",
  "description": "Solid oak dining table for six people.",
  "sku": "OAK-180",
  "mpn": "OAK-180-NAT",
  "brand": { "@type": "Brand", "name": "Example Living" },
  "offers": {
    "@type": "Offer",
    "url": "https://www.example.com/products/oak-table",
    "price": "499.00",
    "priceCurrency": "EUR",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>`;

export const EXAMPLE_PRODUCT_NL = EXAMPLE_PRODUCT
  .replace("Oak dining table 180 cm", "Eiken eettafel 180 cm")
  .replace("Solid oak dining table for six people.", "Massief eiken eettafel voor zes personen.")
  .replace("Example Living", "Voorbeeld Wonen")
  .replaceAll("www.example.com", "www.voorbeeld.nl")
  .replace("/images/oak-table.jpg", "/images/eettafel.jpg")
  .replace("/products/oak-table", "/producten/eettafel")
  .replaceAll("OAK-180", "EIK-180");

export const schemaGuide: Record<string, GuideSection[] | undefined> = {
  en: [
    {
      title: "What is a schema markup validator?",
      body: [
        "A schema markup validator is a tool that reads the structured data in a page's code and reports errors and missing fields. Structured data tells search engines what a page is about, such as a product with a price and reviews.",
        "This schema checker compares your markup with Google's published rules. That matters for a store, because a product template with one missing field repeats the same error on every product page.",
      ],
    },
    {
      title: "What does this schema checker check?",
      body: ["The tool knows Google's required and recommended fields for 15 schema types. These are the ones online stores use most."],
      table: {
        head: ["Schema type", "Google requires", "Good to add"],
        rows: [
          ["Product", "name, plus offers, review or aggregateRating", "image, description, brand, sku, gtin or mpn"],
          ["Offer", "price (priceCurrency too for merchant listings)", "availability, itemCondition, shippingDetails, hasMerchantReturnPolicy"],
          ["ProductGroup (variants)", "name", "hasVariant, variesBy, productGroupID"],
          ["AggregateRating", "ratingValue, plus ratingCount or reviewCount", "bestRating if your scale is not 1 to 5"],
          ["Review", "author, reviewRating", "datePublished"],
          ["BreadcrumbList", "At least two steps, each with a position and a name", "A URL for every step except the last, which Google allows without one"],
          ["Organization", "Nothing", "name, url, logo, address, contactPoint, sameAs"],
          ["Article", "Nothing", "headline, image, author, datePublished, dateModified"],
        ],
      },
      after: [
        "The rules come from Google's [structured data documentation](https://developers.google.com/search/docs/appearance/structured-data/search-gallery), read in December 2026. The tool also checks LocalBusiness, WebSite, Event, Recipe, VideoObject, SoftwareApplication and AggregateOffer.",
      ],
    },
    {
      title: "Which schema does each store page need?",
      body: ["Check one page of each type. Pages that share a template usually share the same errors."],
      table: {
        head: ["Page", "Schema to look for"],
        rows: [
          ["Homepage", "Organization or OnlineStore, and WebSite with your site name"],
          ["Category page", "BreadcrumbList. Keep Product markup for the product pages"],
          ["Product page", "Product with Offer, BreadcrumbList, and AggregateRating if reviews are visible on the page"],
          ["Product with sizes or colors", "ProductGroup with a Product for each variant"],
          ["Blog post or guide", "Article or BlogPosting, and BreadcrumbList"],
        ],
      },
      after: ["Our lesson on [structured data for products](/academy/structured-data-for-products) explains each product field in detail."],
    },
    {
      title: "How to fix the most common schema errors",
      body: ["Red items come first, because they miss something Google requires."],
      table: {
        head: ["Message", "Usual cause", "Fix"],
        rows: [
          ["The JSON is broken", "An extra comma, or a quote mark inside a product description", "Correct the character the template prints, not only this one page"],
          ["Add offers, review, aggregateRating", "The Product item has a name but no price or reviews", "Add an Offer with the price shown on the page"],
          ["Write price as a plain number", "The template prints the currency sign or a comma, such as €19,99", "Output 19.99 and put the currency in priceCurrency"],
          ["Add ratingCount / reviewCount", "The review app sends a score without a count", "Update the app, or remove the rating for products without reviews"],
          ["The same Product appears twice", "Both the theme and an app add Product schema", "Keep the more complete one and switch the other off"],
        ],
      },
    },
    {
      title: "Example of valid Product schema",
      body: ["This block has every field Google requires for a product. Replace the values with your own, then paste it into the tool to check it."],
      code: EXAMPLE_PRODUCT,
      after: ["To create your own block from a form, use our [schema generator](/tools/schema-generator)."],
    },
    {
      title: "Schema validator, Rich Results Test or Schema.org validator?",
      body: ["Each tool answers a different question. Google recommends starting with its Rich Results Test."],
      table: {
        head: ["Tool", "Use it to", "Does not do"],
        rows: [
          ["This validator", "See the missing fields of every item at once, on a live page or in pasted code", "Run JavaScript or check the whole Schema.org vocabulary"],
          ["Google Rich Results Test", "See which Google rich results the page can get", "Check types without a Google rich result"],
          ["Schema Markup Validator (validator.schema.org)", "Check any Schema.org type and property", "Apply Google's own rules"],
        ],
      },
    },
    {
      title: "What this tool can't see",
      body: [
        "The tool reads the HTML your server sends. It does not run JavaScript, so markup added by a script or tag manager is missing from a URL check. In that case, copy the finished code from your browser and use \"Paste code\".",
        "It also can't tell whether the markup matches the page. Google asks you not to mark up content that visitors can't see, so compare the price, stock and reviews with the page yourself.",
      ],
    },
  ],
  nl: [
    {
      title: "Wat is een schema markup validator?",
      body: [
        "Een schema markup validator is een tool die de gestructureerde data (structured data) in de code van een pagina leest en fouten en ontbrekende velden toont. Gestructureerde data vertelt zoekmachines waar een pagina over gaat, bijvoorbeeld een product met een prijs en reviews.",
        "Deze schema checker vergelijkt je markup met de regels die Google publiceert. Dat is belangrijk voor een webshop, want één ontbrekend veld in de producttemplate geeft dezelfde fout op elke productpagina.",
      ],
    },
    {
      title: "Wat controleert deze schema checker?",
      body: ["De tool kent de verplichte en aanbevolen velden van Google voor 15 schematypen. Deze typen gebruiken webshops het meest."],
      table: {
        head: ["Schematype", "Verplicht volgens Google", "Goed om toe te voegen"],
        rows: [
          ["Product", "name, plus offers, review of aggregateRating", "image, description, brand, sku, gtin of mpn"],
          ["Offer", "price (voor verkopersvermeldingen ook priceCurrency)", "availability, itemCondition, shippingDetails, hasMerchantReturnPolicy"],
          ["ProductGroup (varianten)", "name", "hasVariant, variesBy, productGroupID"],
          ["AggregateRating", "ratingValue, plus ratingCount of reviewCount", "bestRating als je schaal niet van 1 tot 5 loopt"],
          ["Review", "author, reviewRating", "datePublished"],
          ["BreadcrumbList", "Minstens twee stappen, elk met een positie en een naam", "Een URL voor elke stap, behalve de laatste. Die mag van Google zonder"],
          ["Organization", "Niets", "name, url, logo, address, contactPoint, sameAs"],
          ["Article", "Niets", "headline, image, author, datePublished, dateModified"],
        ],
      },
      after: [
        "De regels komen uit de [documentatie van Google over gestructureerde data](https://developers.google.com/search/docs/appearance/structured-data/search-gallery), gelezen in december 2026. De tool controleert ook LocalBusiness, WebSite, Event, Recipe, VideoObject, SoftwareApplication en AggregateOffer.",
      ],
    },
    {
      title: "Welk schema heeft elke pagina van je webshop nodig?",
      body: ["Controleer van elk paginatype één pagina. Pagina's met dezelfde template hebben meestal dezelfde fouten."],
      table: {
        head: ["Pagina", "Schema om op te letten"],
        rows: [
          ["Homepage", "Organization of OnlineStore, en WebSite met de naam van je site"],
          ["Categoriepagina", "BreadcrumbList. Gebruik Product-markup alleen op de productpagina's"],
          ["Productpagina", "Product met Offer, BreadcrumbList, en AggregateRating als er reviews op de pagina staan"],
          ["Product met maten of kleuren", "ProductGroup met een Product voor elke variant"],
          ["Blog of gids", "Article of BlogPosting, en BreadcrumbList"],
        ],
      },
      after: ["In onze les over [gestructureerde data voor producten](/academy/structured-data-for-products) leggen we elk productveld uit."],
    },
    {
      title: "Hoe los je de meest voorkomende schemafouten op?",
      body: ["Begin met de rode meldingen. Daar ontbreekt iets wat Google verplicht stelt."],
      table: {
        head: ["Melding", "Meestal de oorzaak", "Oplossing"],
        rows: [
          ["De JSON klopt niet", "Een komma te veel, of een aanhalingsteken in een productomschrijving", "Pas de template aan die dit teken plaatst, niet alleen deze ene pagina"],
          ["Voeg offers, review, aggregateRating toe", "Het product heeft een naam, maar geen prijs of reviews", "Voeg een Offer toe met de prijs die op de pagina staat"],
          ["Schrijf price als gewoon getal", "De template zet er een euroteken of komma bij, zoals €19,99", "Gebruik 19.99 en zet de valuta in priceCurrency"],
          ["Voeg ratingCount / reviewCount toe", "De review-app stuurt een score zonder aantal", "Werk de app bij, of haal de beoordeling weg bij producten zonder reviews"],
          ["Hetzelfde Product staat er twee keer", "Het thema en een app voegen allebei Product-schema toe", "Houd de meest complete versie en zet de andere uit"],
        ],
      },
    },
    {
      title: "Voorbeeld van geldig Product-schema",
      body: ["Dit blok bevat alle velden die Google voor een product verplicht. Vervang de waarden door die van jouw product en plak de code daarna in de tool."],
      code: EXAMPLE_PRODUCT_NL,
      after: ["Wil je zelf een blok maken met een formulier? Gebruik dan onze [schema generator](/tools/schema-generator)."],
    },
    {
      title: "Deze validator, de Rich Results Test of Schema.org?",
      body: ["Elke tool beantwoordt een andere vraag. Google raadt aan om met de Rich Results Test te beginnen."],
      table: {
        head: ["Tool", "Gebruik je om", "Doet dit niet"],
        rows: [
          ["Deze validator", "De ontbrekende velden van alle items tegelijk te zien, op een live pagina of in geplakte code", "JavaScript uitvoeren of de hele woordenlijst van Schema.org controleren"],
          ["Rich Results Test van Google", "Te zien welke rich results van Google de pagina kan krijgen", "Typen controleren waarvoor Google geen rich result heeft"],
          ["Schema Markup Validator (validator.schema.org)", "Elk type en elke eigenschap van Schema.org te controleren", "De eigen regels van Google toepassen"],
        ],
      },
    },
    {
      title: "Wat ziet deze tool niet?",
      body: [
        "De tool leest de HTML die je server verstuurt en voert geen JavaScript uit. Markup die een script of tagmanager later toevoegt, ontbreekt dus bij een controle via de URL. Kopieer in dat geval de uiteindelijke code uit je browser en gebruik \"Code plakken\".",
        "De tool ziet ook niet of de markup klopt met de pagina. Google vraagt je om geen inhoud te markeren die bezoekers niet kunnen zien. Vergelijk de prijs, voorraad en reviews daarom zelf met de pagina.",
      ],
    },
  ],
};

export const linkGuide: Record<string, GuideSection[] | undefined> = {
  en: [
    {
      title: "What is an internal link checker?",
      body: [
        "An internal link checker is a tool that lists the links between the pages of one website and shows which are broken, redirected or hard to understand. It also shows pages that get few or no links.",
        "Internal links help Google find your pages. Google's advice is that every page you care about should have a link from at least one other page on your site ([Google Search Central](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)).",
      ],
    },
    {
      title: "What does the internal link analysis show?",
      body: ["The report reads links the way a crawler does: from the HTML, one page at a time."],
      table: {
        head: ["Result", "What it means", "Why it matters"],
        rows: [
          ["Broken", "The linked page returns an error, such as 404", "Visitors and Google reach an error page"],
          ["Redirect", "The link points to an old address that forwards to a new one", "Link to the final address directly"],
          ["No answer", "The page blocked our check or was too slow", "Not counted as broken. Open it yourself"],
          ["Anchor text", "The visible words of the link, or the alt text of a linked image", "Tells people and Google what the next page is about"],
          ["Nofollow", "The link asks search engines not to follow it", "Rarely what you want between your own pages"],
          ["Depth", "Number of clicks from the page you entered", "Important pages should be only a few clicks away"],
          ["Linking pages", "How many crawled pages link to this page", "Shows which pages your site treats as important"],
          ["Orphan candidates", "Pages in your sitemap that no crawled page links to. In a partial crawl the report calls them \"No link seen yet\"", "Google may have trouble finding them"],
        ],
      },
    },
    {
      title: "Check one page or crawl the site?",
      body: ["Use the crawl for an overview and the single page check for details."],
      table: {
        head: ["", "Multi-page crawl", "Single page"],
        rows: [
          ["Best for", "Your whole site, or a sample of a larger store", "One important category page, product or guide"],
          ["Size", "Up to 100 pages, about 45 seconds at most", "Every link in the page's HTML"],
          ["Link status", "All crawled pages and up to 100 more linked pages", "The first 30 internal links"],
          ["Only here", "Depth, linking pages, orphan candidates, link graph", "Nofollow, redirects and the position of each link"],
        ],
      },
    },
    {
      title: "How to check the internal links of an online store",
      body: ["These five steps cover the pages that bring in sales."],
      steps: [
        { title: "Crawl from the homepage", body: "Enter your homepage and choose 100 pages. Look at the broken links first, then at the depth of your main categories." },
        { title: "Check your best category page", body: "Switch the crawl off and enter the category URL. If the products or the next pages are missing from the list, they may be loaded by JavaScript only. Google recommends normal links with an href for navigation." },
        { title: "Check a best-selling product", body: "A product page should link back to its category through breadcrumbs, and to a few related products." },
        { title: "Review the orphan candidates", body: "Open the pages from your sitemap that got no link. Add a link to the ones that sell, and remove old ones from the sitemap. Our lesson on [crawling and indexing product pages](/academy/crawling-and-indexing-product-pages) covers this in more detail." },
        { title: "Improve the anchor text", body: "Replace \"read more\" and \"click here\" with the name of the page. For the full method, see our lesson on [internal linking for stores](/academy/internal-linking-for-stores)." },
      ],
    },
    {
      title: "What should you fix first?",
      body: ["Problems in a menu, footer or template repeat on every page, so one change there fixes many links."],
      table: {
        head: ["Order", "Fix", "Example"],
        rows: [
          ["1", "Broken links in the menu, footer or a template", "A deleted sale category that is still in the main menu"],
          ["2", "Important pages without links", "A new category that only exists in the sitemap"],
          ["3", "Links without text", "A linked product image without alt text"],
          ["4", "Links to redirects", "Old addresses left over after a new category structure"],
          ["5", "Generic anchor text", "\"Shop now\" on every banner"],
        ],
      },
    },
    {
      title: "What this tool can't see",
      body: [
        "The tool reads the HTML your server sends and does not run JavaScript. Links that appear only after a script runs are missing from the report. It also skips cart and checkout pages.",
        "\"Orphan candidate\" means that none of the crawled pages link to the page. When a crawl stops at the page limit, some of these pages may still have links elsewhere. To see what Google itself found, use the Links report in Google Search Console.",
      ],
    },
  ],
  nl: [
    {
      title: "Wat is een interne link checker?",
      body: [
        "Een interne link checker is een tool die de links tussen de pagina's van één website toont en laat zien welke kapot, doorgestuurd of onduidelijk zijn. Je ziet ook welke pagina's weinig of geen links krijgen.",
        "Interne links helpen Google om je pagina's te vinden. Google adviseert dat elke pagina die je belangrijk vindt een link krijgt van minstens één andere pagina op je site ([Google Search Central](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)).",
      ],
    },
    {
      title: "Wat laat de analyse van je interne links zien?",
      body: ["Het rapport leest links zoals een crawler dat doet: uit de HTML, pagina voor pagina."],
      table: {
        head: ["Resultaat", "Wat het betekent", "Waarom het belangrijk is"],
        rows: [
          ["Kapot", "De gelinkte pagina geeft een fout, zoals 404", "Bezoekers en Google komen op een foutpagina"],
          ["Redirect", "De link gaat naar een oud adres dat doorstuurt naar een nieuw adres", "Link liever direct naar het nieuwe adres"],
          ["Geen antwoord", "De pagina blokkeerde onze controle of was te traag", "Telt niet als kapot. Open de pagina zelf"],
          ["Ankertekst", "De zichtbare woorden van de link, of de alt-tekst van een gelinkte afbeelding", "Vertelt mensen en Google waar de volgende pagina over gaat"],
          ["Nofollow", "De link vraagt zoekmachines om hem niet te volgen", "Meestal niet wat je wilt tussen je eigen pagina's"],
          ["Diepte", "Het aantal klikken vanaf de ingevoerde pagina", "Belangrijke pagina's horen maar een paar klikken weg te zijn"],
          ["Linkende pagina's", "Hoeveel bezochte pagina's naar deze pagina linken", "Laat zien welke pagina's je site als belangrijk behandelt"],
          ["Mogelijke weespagina's", "Pagina's uit je sitemap waar geen bezochte pagina naar linkt. Bij een gedeeltelijke crawl heet dit \"Nog geen link gezien\"", "Google kan moeite hebben om ze te vinden"],
        ],
      },
    },
    {
      title: "Eén pagina controleren of de site crawlen?",
      body: ["Gebruik de crawl voor een overzicht en de controle van één pagina voor de details."],
      table: {
        head: ["", "Meerdere pagina's", "Eén pagina"],
        rows: [
          ["Geschikt voor", "Je hele site, of een steekproef van een grotere webshop", "Eén belangrijke categoriepagina, productpagina of gids"],
          ["Omvang", "Tot 100 pagina's, in maximaal ongeveer 45 seconden", "Elke link in de HTML van de pagina"],
          ["Status van links", "Alle bezochte pagina's en tot 100 andere gelinkte pagina's", "De eerste 30 interne links"],
          ["Alleen hier", "Diepte, linkende pagina's, mogelijke weespagina's en linkgrafiek", "Nofollow, redirects en de plek van elke link"],
        ],
      },
    },
    {
      title: "Hoe controleer je de interne links van een webshop?",
      body: ["Met deze vijf stappen controleer je de pagina's die omzet opleveren."],
      steps: [
        { title: "Crawl vanaf de homepage", body: "Vul je homepage in en kies 100 pagina's. Bekijk eerst de kapotte links en daarna de diepte van je belangrijkste categorieën." },
        { title: "Controleer je beste categoriepagina", body: "Zet de crawl uit en vul de URL van de categorie in. Ontbreken de producten of de volgende pagina's in de lijst? Dan worden ze misschien alleen met JavaScript geladen. Google raadt voor navigatie gewone links met een href aan." },
        { title: "Controleer een goed verkopend product", body: "Een productpagina hoort via broodkruimels terug te linken naar de categorie, en naar een paar verwante producten." },
        { title: "Bekijk de mogelijke weespagina's", body: "Open de pagina's uit je sitemap die geen link kregen. Link naar de pagina's die verkopen en haal oude pagina's uit de sitemap. In onze les over [crawling en indexering van productpagina's](/academy/crawling-and-indexing-product-pages) lees je hier meer over." },
        { title: "Verbeter de ankerteksten", body: "Vervang \"lees meer\" en \"klik hier\" door de naam van de pagina. De volledige aanpak staat in onze les over [interne links voor webshops](/academy/internal-linking-for-stores)." },
      ],
    },
    {
      title: "Wat los je het eerst op?",
      body: ["Een fout in een menu, footer of template komt op elke pagina terug. Eén aanpassing daar herstelt dus veel links."],
      table: {
        head: ["Volgorde", "Oplossen", "Voorbeeld"],
        rows: [
          ["1", "Kapotte links in het menu, de footer of een template", "Een verwijderde salecategorie die nog in het hoofdmenu staat"],
          ["2", "Belangrijke pagina's zonder links", "Een nieuwe categorie die alleen in de sitemap staat"],
          ["3", "Links zonder tekst", "Een gelinkte productfoto zonder alt-tekst"],
          ["4", "Links naar redirects", "Oude adressen na een nieuwe categoriestructuur"],
          ["5", "Algemene ankerteksten", "\"Shop nu\" op elke banner"],
        ],
      },
    },
    {
      title: "Wat ziet deze tool niet?",
      body: [
        "De tool leest de HTML die je server verstuurt en voert geen JavaScript uit. Links die pas na een script verschijnen, ontbreken in het rapport. De winkelwagen en de checkout slaat de tool over.",
        "\"Mogelijke weespagina\" betekent dat geen van de bezochte pagina's naar die pagina linkt. Stopt de crawl bij het maximum, dan kunnen sommige van deze pagina's elders nog links hebben. Wat Google zelf heeft gevonden, zie je in het rapport Links in Google Search Console.",
      ],
    },
  ],
};
