import type { Locale } from "@/lib/i18n/config";

/*
 * The part of the Resources menu that every page needs. Keep this file small: it is
 * part of the scripts on every page. The article, lesson and tool titles come from
 * resourcesData.ts, which loads all blog articles and must stay on the server.
 */

export type ResourceLink = {
  label: string;
  href: string;
};

export type ResourceGroup = {
  label: string; // e.g. "Site Audits"
  items: ResourceLink[];
  /** How many items exist in total — if > items.length, the UI shows a "+N more" footer. */
  totalCount: number;
  /** Where "+N more" should link to (usually the section hub). */
  seeMoreHref: string;
};

export type ResourceSectionId = "tools" | "academy" | "blog";

export type ResourceSection = {
  id: ResourceSectionId;
  label: string; // e.g. "Tools"
  countLabel: string; // e.g. "23 free tools"
  seeAllLabel: string;
  seeAllHref: string;
};

export type ResourceGroups = Record<ResourceSectionId, ResourceGroup[]>;

/* ───────── Section label translations ───────── */

const sectionLabels: Record<Locale, { tools: string; academy: string; blog: string; toolsCount: string; academyCount: string; blogCount: string; seeAllTools: string; seeAllLessons: string; seeAllArticles: string }> = {
  en: {
    tools: "Tools",
    academy: "Academy",
    blog: "Blog",
    toolsCount: "23 free SEO tools",
    academyCount: "66 in-depth lessons",
    blogCount: "30 practical articles",
    seeAllTools: "Browse all tools",
    seeAllLessons: "Browse all lessons",
    seeAllArticles: "Browse all articles",
  },
  de: {
    tools: "Tools",
    academy: "Akademie",
    blog: "Ratgeber",
    toolsCount: "23 kostenlose SEO-Tools",
    academyCount: "66 ausfuehrliche Lektionen",
    blogCount: "30 praktische Artikel",
    seeAllTools: "Alle Tools ansehen",
    seeAllLessons: "Alle Lektionen ansehen",
    seeAllArticles: "Alle Artikel ansehen",
  },
  fr: {
    tools: "Outils",
    academy: "Academie",
    blog: "Articles",
    toolsCount: "23 outils SEO gratuits",
    academyCount: "66 lecons approfondies",
    blogCount: "30 articles pratiques",
    seeAllTools: "Voir tous les outils",
    seeAllLessons: "Voir toutes les lecons",
    seeAllArticles: "Voir tous les articles",
  },
  es: {
    tools: "Herramientas",
    academy: "Academia",
    blog: "Articulos",
    toolsCount: "23 herramientas SEO gratis",
    academyCount: "66 lecciones detalladas",
    blogCount: "30 articulos practicos",
    seeAllTools: "Ver todas las herramientas",
    seeAllLessons: "Ver todas las lecciones",
    seeAllArticles: "Ver todos los articulos",
  },
  it: {
    tools: "Strumenti",
    academy: "Accademia",
    blog: "Articoli",
    toolsCount: "23 strumenti SEO gratuiti",
    academyCount: "66 lezioni approfondite",
    blogCount: "30 articoli pratici",
    seeAllTools: "Vedi tutti gli strumenti",
    seeAllLessons: "Vedi tutte le lezioni",
    seeAllArticles: "Vedi tutti gli articoli",
  },
  nl: {
    tools: "Tools",
    academy: "Academie",
    blog: "Kennisbank",
    toolsCount: "23 gratis SEO-tools",
    academyCount: "66 diepgaande lessen",
    blogCount: "30 praktische artikelen",
    seeAllTools: "Bekijk alle tools",
    seeAllLessons: "Bekijk alle lessen",
    seeAllArticles: "Bekijk alle artikelen",
  },
};

export function getResourceSections(locale: Locale): ResourceSection[] {
  const s = sectionLabels[locale];
  return [
    { id: "tools", label: s.tools, countLabel: s.toolsCount, seeAllLabel: s.seeAllTools, seeAllHref: "/tools" },
    { id: "academy", label: s.academy, countLabel: s.academyCount, seeAllLabel: s.seeAllLessons, seeAllHref: "/academy" },
    { id: "blog", label: s.blog, countLabel: s.blogCount, seeAllLabel: s.seeAllArticles, seeAllHref: "/blog" },
  ];
}
