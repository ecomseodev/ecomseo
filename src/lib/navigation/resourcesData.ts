import { allArticles, getArticlesForLocale } from "@/lib/blog/articles";
import { allTopics } from "@/lib/academy";
import { isMergedLesson, mergedEnglishLessons } from "@/lib/blog/mergedPosts";
import { blogTranslations } from "@/lib/i18n/translations/blog";
import { seoToolsHubT } from "@/lib/i18n/translations/seoTools";
import type { Locale } from "@/lib/i18n/config";
import type { ResourceGroup, ResourceGroups, ResourceLink } from "./resourceSections";

/* Loads every blog article and lesson. Import this on the server only, never in a client component. */

/** Max items shown per group in the mega-menu. Anything beyond is hidden behind a "+N more" link. */
const MAX_ITEMS_PER_GROUP = 4;

/* ───────── Tool categorization (matches /tools page) ───────── */

const toolCategoryMap: Record<string, string[]> = {
  siteAudits: ["shopify-seo-audit", "ecommerce-seo-audit"],
  onPageContent: [
    "serp-simulator",
    "meta-tags-checker",
    "heading-checker",
    "thin-content-checker",
    "duplicate-content",
    "intent-matching-tool",
  ],
  technicalSeo: [
    "robots-txt-analyzer",
    "canonical-checker",
    "indexability-checker",
    "redirect-checker",
    "core-web-vitals",
    "site-speed-comparison",
    "page-type-classifier",
  ],
  structuredData: [
    "schema-generator",
    "schema-validator",
    "og-checker",
  ],
  sitemapsCrawling: ["sitemap-comparison", "sitemap-extractor"],
  ecommerceInternational: [
    "hreflang-validator",
    "image-auditor",
    "shopping-feed-validator",
    "internal-link-analyzer",
  ],
};

const toolTitleKeys: Record<string, keyof ReturnType<typeof getToolsTitles>> = {
  "shopify-seo-audit": "shopifyAudit",
  "ecommerce-seo-audit": "ecommerceAudit",
  "serp-simulator": "serpSimulator",
  "meta-tags-checker": "metaTagsChecker",
  "heading-checker": "headingChecker",
  "thin-content-checker": "thinContentChecker",
  "duplicate-content": "duplicateContent",
  "intent-matching-tool": "intentMatcher",
  "robots-txt-analyzer": "robotsAnalyzer",
  "canonical-checker": "canonicalChecker",
  "indexability-checker": "indexabilityChecker",
  "redirect-checker": "redirectChecker",
  "core-web-vitals": "coreWebVitals",
  "site-speed-comparison": "siteSpeedComparison",
  "page-type-classifier": "pageTypeClassifier",
  "schema-generator": "schemaGenerator",
  "schema-validator": "schemaValidator",
  "og-checker": "ogChecker",
  "sitemap-comparison": "sitemapComparison",
  "sitemap-extractor": "sitemapExtractor",
  "hreflang-validator": "hreflangValidator",
  "image-auditor": "imageAuditor",
  "shopping-feed-validator": "shoppingFeedValidator",
  "internal-link-analyzer": "internalLinkAnalyzer",
};

function getToolsTitles(locale: Locale) {
  const t = seoToolsHubT[locale] as Record<string, { title: string; desc: string } | unknown>;
  return t;
}

/* ───────── Academy cluster names per locale ───────── */

const clusterNamesByLocale: Record<Locale, Record<number, string>> = {
  en: {
    1: "Search Fundamentals",
    2: "Keyword Research",
    3: "On-Page SEO",
    4: "Technical SEO",
    5: "Content & Authority",
    6: "Link Building",
    7: "Measuring Results",
    8: "SEO by Platform",
    9: "Advanced SEO",
    10: "Industry Playbooks",
  },
  de: {
    1: "Suchgrundlagen",
    2: "Keyword-Recherche",
    3: "On-Page SEO",
    4: "Technisches SEO",
    5: "Content & Autoritaet",
    6: "Linkaufbau",
    7: "Ergebnisse messen",
    8: "SEO nach Plattform",
    9: "Fortgeschrittenes SEO",
    10: "Branchen-Playbooks",
  },
  fr: {
    1: "Fondamentaux de la recherche",
    2: "Recherche de mots-cles",
    3: "SEO On-Page",
    4: "SEO technique",
    5: "Contenu & Autorite",
    6: "Netlinking",
    7: "Mesurer les resultats",
    8: "SEO par plateforme",
    9: "SEO avance",
    10: "Guides sectoriels",
  },
  es: {
    1: "Fundamentos de busqueda",
    2: "Investigacion de keywords",
    3: "SEO On-Page",
    4: "SEO tecnico",
    5: "Contenido y autoridad",
    6: "Link Building",
    7: "Medir resultados",
    8: "SEO por plataforma",
    9: "SEO avanzado",
    10: "Guias por industria",
  },
  it: {
    1: "Fondamenti di ricerca",
    2: "Ricerca keyword",
    3: "SEO On-Page",
    4: "SEO tecnica",
    5: "Contenuti e autorita",
    6: "Link Building",
    7: "Misurare i risultati",
    8: "SEO per piattaforma",
    9: "SEO avanzata",
    10: "Playbook di settore",
  },
  nl: {
    1: "Zoekmachine basis",
    2: "Zoekwoordenonderzoek",
    3: "On-Page SEO",
    4: "Technische SEO",
    5: "Content & autoriteit",
    6: "Linkbuilding",
    7: "Resultaten meten",
    8: "SEO per platform",
    9: "Geavanceerde SEO",
    10: "Branche-playbooks",
  },
};

/* ───────── Build Tools section ───────── */

function buildToolsGroups(locale: Locale): ResourceGroup[] {
  const t = getToolsTitles(locale) as Record<string, { title: string } | { categories: Record<string, string> }>;
  const cats = t.categories as Record<string, string>;

  const buildGroup = (groupLabel: string, slugs: string[]): ResourceGroup => {
    // Skip tools whose translation is missing for this locale so a single
    // missing key can't crash the whole nav at runtime.
    const allItems: ResourceLink[] = slugs
      .map((slug) => {
        const key = toolTitleKeys[slug];
        const entry = key ? (t[key] as { title?: string } | undefined) : undefined;
        if (!entry?.title) return null;
        return { label: entry.title, href: `/tools/${slug}` };
      })
      .filter((x): x is ResourceLink => x !== null);
    return {
      label: groupLabel,
      items: allItems.slice(0, MAX_ITEMS_PER_GROUP),
      totalCount: allItems.length,
      seeMoreHref: "/tools",
    };
  };

  const groups: ResourceGroup[] = [
    buildGroup(cats.siteAudits, toolCategoryMap.siteAudits),
    buildGroup(cats.onPageContent, toolCategoryMap.onPageContent),
    buildGroup(cats.technicalSeo, toolCategoryMap.technicalSeo),
    buildGroup(cats.structuredData, toolCategoryMap.structuredData),
    buildGroup(cats.sitemapsCrawling, toolCategoryMap.sitemapsCrawling),
    buildGroup(cats.ecommerceInternational, toolCategoryMap.ecommerceInternational),
  ];

  return groups;
}

/* ───────── Build Academy section ───────── */

function buildAcademyGroups(locale: Locale): ResourceGroup[] {
  const clusterNames = clusterNamesByLocale[locale];

  // Group topics by cluster
  const byCluster: Record<number, typeof allTopics> = {};
  for (const topic of allTopics) {
    if (!byCluster[topic.cluster]) byCluster[topic.cluster] = [];
    byCluster[topic.cluster].push(topic);
  }

  const groups: ResourceGroup[] = [];
  for (let cluster = 1; cluster <= 10; cluster++) {
    const topics = byCluster[cluster] || [];
    if (topics.length === 0) continue;

    const allItems: ResourceLink[] = topics.map((topic) => ({
      label: topic.content[locale]?.heading || topic.content.en.heading,
      // Lessons merged into a blog post stay in the menu and link to the post.
      href: isMergedLesson(topic.slug, locale) ? mergedEnglishLessons[topic.slug] : `/academy/${topic.slug}`,
    }));
    groups.push({
      label: clusterNames[cluster],
      items: allItems.slice(0, MAX_ITEMS_PER_GROUP),
      totalCount: allItems.length,
      seeMoreHref: "/academy",
    });
  }

  return groups;
}

/* ───────── Build Blog section ───────── */

function buildBlogGroups(locale: Locale): ResourceGroup[] {
  const blogT = blogTranslations[locale];

  // Build category label map
  const catLabels: Record<string, string> = {};
  for (const cat of blogT.categories) {
    catLabels[cat.id] = cat.label;
  }

  // Group articles by category
  const byCat: Record<string, typeof allArticles> = {};
  for (const article of getArticlesForLocale(locale)) {
    if (!byCat[article.category]) byCat[article.category] = [];
    byCat[article.category].push(article);
  }

  // Preserve blog category order
  const categoryOrder = blogT.categories.map((c) => c.id);
  const groups: ResourceGroup[] = [];

  for (const catId of categoryOrder) {
    const articles = byCat[catId] || [];
    if (articles.length === 0) continue;

    const allItems: ResourceLink[] = articles.map((article) => ({
      label: article.content[locale]?.title || article.content.en.title,
      href: `/blog/${article.slug}`,
    }));
    groups.push({
      label: catLabels[catId] || catId,
      items: allItems.slice(0, MAX_ITEMS_PER_GROUP),
      totalCount: allItems.length,
      seeMoreHref: "/blog",
    });
  }

  return groups;
}

/* ───────── Public API ───────── */

export function buildResourceGroups(locale: Locale): ResourceGroups {
  return {
    tools: buildToolsGroups(locale),
    academy: buildAcademyGroups(locale),
    blog: buildBlogGroups(locale),
  };
}
