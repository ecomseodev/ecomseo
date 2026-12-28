import { parseInlineLinks } from "@/lib/parseInlineLinks";

/* English guide under the ecommerce audit tool. The checks listed here must match
   what src/app/api/ecommerce-audit/route.ts really tests. */

const toolChecks: { area: string; checks: string; why: string }[] = [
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
];

const pagesToRun: { page: string; look: string }[] = [
  { page: "Homepage", look: "Canonical, Organization schema, links to your main categories, number of scripts" },
  { page: "Your best-selling category page", look: "Title, H1, text around the product grid, breadcrumbs, filter URLs" },
  { page: "A best-selling product page", look: "Product schema with price and availability, reviews, image alt text" },
  { page: "A category page with a filter switched on", look: "Whether the canonical points to the page you want Google to rank" },
];

const steps: { title: string; body: string[] }[] = [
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
];

const priorities: { order: string; fix: string; example: string }[] = [
  { order: "1", fix: "Pages that should sell but cannot rank", example: "noindex on a category, a canonical to the wrong page, important URLs blocked in robots.txt" },
  { order: "2", fix: "Problems in a template", example: "One wrong title pattern or missing schema field repeated on every product" },
  { order: "3", fix: "Categories close to page one", example: "Categories in positions 5 to 20 that need better titles, text and internal links" },
  { order: "4", fix: "Single pages with low traffic", example: "One missing alt text or a meta description that is slightly too long" },
];

const h2 = "text-[26px] md:text-[32px] font-medium text-heading mb-4";
const p = "text-body leading-relaxed mb-4";
const th = "text-left text-xs font-medium text-heading p-4 border-b border-border align-bottom";
const td = "text-sm text-body p-4 border-b border-border align-top";

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-bg-card my-6">
      <table className="w-full min-w-[560px] border-collapse">
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (
                <td key={i} className={i === 0 ? `${td} text-heading font-medium` : td}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function EcommerceAuditGuide() {
  return (
    <section className="px-5 md:px-16 py-20 border-t border-border">
      <div className="max-w-[760px] mx-auto space-y-14">
        <div>
          <h2 className={h2}>What is an ecommerce SEO audit?</h2>
          <p className={p}>
            An ecommerce SEO audit is a review of an online store that finds what stops its category and product pages from ranking in Google. It covers indexing, site structure, page content, structured data and speed.
          </p>
          <p className={p}>
            A store needs its own kind of audit because filters, product variants and sold-out items create problems that a normal website does not have. One mistake in a product template can repeat on thousands of pages.
          </p>
        </div>

        <div>
          <h2 className={h2}>What does this free audit check?</h2>
          <p className={p}>
            The tool reads the HTML of the one page you enter and runs at least 39 checks in 7 areas. Each check gets a pass, a warning or a fail, with a short explanation.
          </p>
          <Table
            head={["Area", "What it checks", "Why it matters for a store"]}
            rows={toolChecks.map((c) => [c.area, c.checks, c.why])}
          />
          <p className={p}>
            The score counts a pass as 1 point, a warning as half a point and a fail as 0. Use it to compare your own pages before and after a fix. It is our own score, not a Google score, and a high score does not guarantee a ranking.
          </p>
        </div>

        <div>
          <h2 className={h2}>Which pages should you test?</h2>
          <p className={p}>
            Test four pages, because each uses a different template. A problem you find on one product page is probably on the others too.
          </p>
          <Table head={["Page", "What to look at in the report"]} rows={pagesToRun.map((r) => [r.page, r.look])} />
          <p className={p}>
            Add a competitor&apos;s URL in the tool to see both pages side by side. Compare the same type of page: your category page with their category page.
          </p>
        </div>

        <div>
          <h2 className={h2}>How to do a full ecommerce SEO audit in 7 steps</h2>
          <p className={p}>
            A one-page scan cannot see your whole store. These seven steps cover the rest. You need Google Search Console and a list of your most valuable categories.
          </p>
          <ol className="space-y-8 mt-8">
            {steps.map((s, i) => (
              <li key={s.title}>
                <h3 className="text-lg font-medium text-heading mb-2">{i + 1}. {s.title}</h3>
                {s.body.map((b, j) => <p key={j} className={p}>{parseInlineLinks(b)}</p>)}
              </li>
            ))}
          </ol>
          <p className={p}>
            {parseInlineLinks("For more detail on each part, read [how to make an ecommerce SEO audit](/blog/how-to-make-ecommerce-seo-audit).")}
          </p>
        </div>

        <div>
          <h2 className={h2}>What should you fix first?</h2>
          <p className={p}>
            Fix whatever keeps your selling pages out of Google first, then problems that repeat across a template. Leave single small warnings for last.
          </p>
          <Table head={["Order", "Fix", "Example"]} rows={priorities.map((r) => [r.order, r.fix, r.example])} />
        </div>

        <div>
          <h2 className={h2}>When is a free audit not enough?</h2>
          <p className={p}>
            A free scan is enough to find clear errors on a page. You need a manual audit when traffic has dropped and the scan shows no cause, when you are changing platform, or when filters create more URLs than you have products.
          </p>
          <p className={p}>
            {parseInlineLinks("A person then has to decide which pages should exist, which should merge and what to do first. That is part of our [ecommerce SEO service](/ecommerce-seo).")}
          </p>
        </div>
      </div>
    </section>
  );
}
