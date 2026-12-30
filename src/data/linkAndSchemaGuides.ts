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
};
