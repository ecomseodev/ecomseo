/**
 * English blog posts that were merged into an Academy lesson.
 * The English URL redirects to the lesson (see next.config.ts), so it must not
 * appear in English lists, the sitemap or hreflang. Other languages keep the post.
 * No imports here: next.config.ts loads this file.
 */
export const mergedEnglishPosts: Record<string, string> = {
  "seo-for-ecommerce-product-pages": "/academy/product-page-seo",
  "international-ecommerce-seo": "/academy/international-ecommerce-seo",
  "fashion-ecommerce-seo": "/academy/fashion-apparel-seo",
};

/** True when this language's version of a post no longer exists. */
export function isMergedPost(slug: string, locale: string): boolean {
  return locale === "en" && slug in mergedEnglishPosts;
}

/** Same check for an internal English path such as "/blog/some-post". */
export function isMergedPostPath(path: string, locale: string): boolean {
  return path.startsWith("/blog/") && isMergedPost(path.slice("/blog/".length), locale);
}
