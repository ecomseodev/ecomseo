/**
 * English pages that were merged because a blog post and an Academy lesson
 * covered the same topic. The old English URL redirects to the page that stayed
 * (see next.config.ts), so it must not appear in English lists, the sitemap or
 * hreflang. Other languages keep both pages.
 * No imports here: next.config.ts loads this file.
 */
export const mergedEnglishPosts: Record<string, string> = {
  "seo-for-ecommerce-product-pages": "/academy/product-page-seo",
  "international-ecommerce-seo": "/academy/international-ecommerce-seo",
  "fashion-ecommerce-seo": "/academy/fashion-apparel-seo",
  "ecommerce-homepage-seo": "/academy/homepage-seo-for-ecommerce",
  "ecommerce-category-page-seo": "/academy/category-page-seo",
};

/** English Academy lessons merged into a blog post (the post ranked better). */
export const mergedEnglishLessons: Record<string, string> = {
  "shopify-seo-guide": "/blog/shopify-ecommerce-seo",
  "keyword-research-for-ecommerce": "/blog/ecommerce-seo-keywords",
  "magento-seo-guide": "/blog/magento-ecommerce-seo",
  "platform-migration-seo": "/blog/ecommerce-seo-migration",
};

/** True when this language's version of a post no longer exists. */
export function isMergedPost(slug: string, locale: string): boolean {
  return locale === "en" && slug in mergedEnglishPosts;
}

/** True when this language's version of a lesson no longer exists. */
export function isMergedLesson(slug: string, locale: string): boolean {
  return locale === "en" && slug in mergedEnglishLessons;
}

/** Same checks for an internal English path such as "/blog/some-post". */
export function isMergedPath(path: string, locale: string): boolean {
  if (path.startsWith("/blog/")) return isMergedPost(path.slice("/blog/".length), locale);
  if (path.startsWith("/academy/")) return isMergedLesson(path.slice("/academy/".length), locale);
  return false;
}
