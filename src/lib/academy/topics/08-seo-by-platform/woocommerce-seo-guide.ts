import type { AcademyTopic } from "../../types";

export const woocommerceSeoGuide: AcademyTopic = {
  slug: "woocommerce-seo-guide",
  cluster: 8,
  resources: [{"label":"WooCommerce SEO Documentation","url":"https://woocommerce.com/document/woocommerce-seo/","type":"docs"},{"label":"Yoast WooCommerce SEO","url":"https://yoast.com/wordpress/plugins/yoast-woocommerce-seo/","type":"tool"},{"label":"Google PageSpeed Insights","url":"https://pagespeed.web.dev/","type":"tool"}],
  content: {
    en: {
      badge: "SEO by Platform",
      heading: "WooCommerce SEO Guide",
      intro:
        "WooCommerce runs on WordPress, giving store owners access to the most flexible SEO toolkit available for ecommerce. With full control over URLs, server configuration, and thousands of plugins, WooCommerce allows granular optimization that hosted platforms cannot match. That flexibility also means more decisions and more potential for misconfiguration. For broader context on ecommerce optimization, see our overview of [technical SEO for ecommerce](/blog/technical-seo-for-ecommerce). If you would rather have someone do this for you, see our [WooCommerce SEO services](/woocommerce-seo).",
      readTime: "14 min read",
      sections: [
        {
          title: "Permalink Structure and URL Optimization",
          content:
            "WordPress lets you define custom permalink structures through Settings > Permalinks. For WooCommerce stores, the default product URL pattern is /product/product-name/, but you can modify the /product/ base slug or remove it entirely using plugins or custom rewrite rules. Category pages default to /product-category/category-name/, which can also be customized.\n\nKeep URLs short and descriptive. The default structure is fine for most stores, so don't change it on a live store only to make URLs shorter. Some store owners remove the /product-category/ and /product/ base slugs to achieve cleaner URLs like /running-shoes/ for categories and /blue-running-shoe/ for products. However, removing these bases creates a risk of URL conflicts between products, categories, pages, and posts that share similar slugs. If you do change your URLs, add a 301 redirect from every old address to its new one and test before you publish.\n\nWooCommerce also generates query-parameter URLs for filtered and sorted product listings (?orderby=price, ?filter_color=blue). Large numbers of these URLs waste crawling on near-duplicate pages. Pick one method: block the parameters in robots.txt if you don't need any filtered pages in search, or leave them open to crawling with a canonical or noindex tag. Don't use both on the same URLs, because Google can't read a tag on a page it isn't allowed to open. Older guides mention the URL Parameters tool in Google Search Console, but Google retired it in 2022. Our [faceted navigation SEO](/academy/faceted-navigation-seo) lesson compares the options.\n\nFor stores with large catalogs, consider filters that update the product list without creating new URLs. If a filter matches something people search for, such as a color or material, build a real category page for it instead.",
          tip: "After changing your permalink structure, back up your database and use a database search-and-replace tool like Better Search Replace to update internal links in product descriptions and page content. WordPress does not automatically update hardcoded links.",
        },
        {
          title: "SEO Plugins: Yoast vs RankMath vs SEOPress",
          content:
            "Every WooCommerce store needs a dedicated SEO plugin to manage title tags, meta descriptions, XML sitemaps, schema markup, and canonical tags. The three leading options are Yoast SEO, Rank Math, and SEOPress, each with distinct strengths for ecommerce.\n\nYoast SEO is the most established plugin with dedicated WooCommerce integration through its premium WooCommerce SEO addon. The addon adds its own, more detailed product schema. Yoast also handles breadcrumbs and social media meta tags. The content analysis feature evaluates product descriptions for readability and keyword usage, though its suggestions should be treated as guidelines rather than strict rules.\n\nRank Math offers more features in its free tier than Yoast, including product schema, a redirect manager, and a 404 monitor. That makes it a good starting point for stores on a tight budget.\n\nSEOPress covers titles, meta descriptions, and sitemaps in its free version. Product schema, the full redirect manager, and Search Console data are part of SEOPress PRO. All three plugins handle the basics well, so choose on price and on which one your team finds easiest to use. Whichever you pick, run only one. Two SEO plugins can output different canonical tags and duplicate schema on the same page.",
          image: {
            src: "/images/academy/woocommerce-seo-plugins-en.svg",
            alt: "Feature comparison table of Yoast, Rank Math, and SEOPress for WooCommerce SEO",
            caption: "All three plugins cover the basics. They differ in which features need a paid version.",
          },
          items: [
            "Yoast SEO: detailed content analysis, with product schema in the paid WooCommerce addon",
            "Rank Math: product schema and a redirect manager in the free version",
            "SEOPress: free basics, with product schema and full redirect management in PRO",
            "All three support XML sitemaps, canonical tags, and social sharing tags",
          ],
          callout: {
            title: "One SEO Plugin Only",
            text: "When you switch, import your titles, descriptions, and redirects into the new plugin before you remove the old one. Then open a product page, view the source, and check that there is one canonical tag and one set of product data.",
          },
        },
        {
          title: "Database and Hosting Optimization for SEO",
          content:
            "WooCommerce performance depends heavily on your hosting environment and database optimization, which directly impacts [site speed optimization](/academy/site-speed-optimization). Unlike hosted platforms such as Shopify, you bear full responsibility for server speed, which directly impacts Core Web Vitals and crawl efficiency.\n\nChoose a hosting provider that offers server-level caching (Varnish, LiteSpeed Cache, or NGINX FastCGI cache), and a current version of PHP and MySQL or MariaDB. WooCommerce recommends PHP 8.3 or newer. Test your Time to First Byte (TTFB), which is how long the server takes to start responding. Google's web.dev guidance is to stay at 0.8 seconds or less. If your store is slower than that on cached pages, look at your hosting before you spend time on smaller fixes.\n\nThe database matters more as your catalog grows. WooCommerce keeps product details in the wp_postmeta table, which can become very large in stores with thousands of products and variations. Orders used to be stored there too. High-Performance Order Storage (HPOS) moves them to their own tables. It has been on by default for new stores since WooCommerce 8.2. On an older store, check that your plugins support it before you switch.\n\nInstall a page caching plugin (WP Super Cache, W3 Total Cache, or LiteSpeed Cache) and an object caching layer (Redis or Memcached). Page caching serves pre-built HTML to visitors and search engine crawlers, which shortens server response time. Leave the cart, checkout, and account pages out of the page cache, because they show each customer's own data. Object caching stores frequently accessed database queries in memory, speeding up both the frontend and admin panel.",
        },
        {
          title: "WooCommerce Schema Markup and Rich Results",
          content:
            "Proper schema markup enables Google to display rich results for your products, including price, availability, review ratings, and shipping information directly in search results. WooCommerce adds basic Product schema by itself, including the name, description, image, SKU, and price. An SEO plugin can add more detail. Check that only one set of product data ends up on the page.\n\nProduct schema should include at minimum: name, description, image, SKU, brand, price, priceCurrency, availability, and review/aggregateRating when applicable. Learn more about implementing [structured data for products](/academy/structured-data-for-products) to maximize rich result eligibility. For variable products, WooCommerce describes the price as a range from lowest to highest. If you want Google to understand each size or color separately, Google's recommended markup is ProductGroup, which lists every variant under one parent product. Whatever you use, the price, currency, and availability in the schema must match what shoppers see.\n\nBreadcrumb schema helps Google understand your site hierarchy and can replace the URL in search results with a readable breadcrumb trail. Both Yoast and Rank Math generate BreadcrumbList schema automatically when breadcrumbs are enabled. Verify that the breadcrumb hierarchy matches your actual site navigation.\n\nYou can skip FAQ schema as a way to get more space in search results. Google stopped showing FAQ rich results in May 2026. The questions and answers themselves are still useful to shoppers. Use the Rich Results Test to check your product markup before and after each change.",
          tip: "Test your schema markup on a product page, a variable product page, and a category page. Variable products are the ones to check most carefully, because the price in the schema has to match the variation shown on the page.",
        },
        {
          title: "WooCommerce Image and Media Optimization",
          content:
            "Product images are typically the largest files on any ecommerce page, making image optimization critical for Core Web Vitals performance. WooCommerce generates multiple image sizes for each uploaded product photo (thumbnail, medium, large, and full), which means a single product with five images can create 20 or more image files on the server.\n\nConvert all product images to WebP format using a plugin like ShortPixel, Imagify, or EWWW Image Optimizer. In Google's own study, WebP files were 25 to 34 percent smaller than JPEG files of the same quality. These plugins can also serve AVIF format to browsers that support it, achieving even greater compression.\n\nImplement lazy loading for product gallery images, related product carousels, and any images below the fold. WordPress 5.5+ includes native lazy loading via the loading=\"lazy\" attribute, but verify it is working on your WooCommerce templates. The main product image above the fold should not be lazy loaded, as this delays LCP.\n\nSet explicit width and height attributes on all image elements to prevent Cumulative Layout Shift. WooCommerce themes that use CSS-based responsive images without defined dimensions cause the browser to reflow the page as images load, resulting in poor CLS scores. Review your theme's product image template and add the dimensions if missing.",
          image: {
            src: "/images/academy/woocommerce-image-pipeline.svg",
            alt: "WooCommerce image optimization pipeline from upload through WebP conversion to lazy-loaded delivery",
            caption: "Each product image passes through conversion, resizing, and smart loading. One product with 5 photos creates 20+ server files.",
          },
          items: [
            "Convert product images to WebP (25-34% smaller than JPEG in Google's study)",
            "Lazy load gallery and below-fold images but not the primary product hero image",
            "Set explicit width and height attributes on all image elements to prevent CLS",
            "Compress thumbnails aggressively since they appear at small sizes in grids",
          ],
          callout: {
            title: "WebP Savings",
            text: "Google's study found WebP files 25-34% smaller than JPEG at the same quality. Start with your main product images, because they are often the largest item on the page.",
          },
        },
        {
          title: "WooCommerce Site Architecture and Internal Linking",
          content:
            "WordPress gives you complete control over your site's information architecture, which is both a strength and a responsibility. Plan your category taxonomy before building the store, because restructuring categories after products are indexed means managing hundreds of redirects.\n\nKeep your category hierarchy to three levels maximum: top-level categories, subcategories, and sub-subcategories. Each additional level dilutes internal link equity and pushes products further from the homepage. For a clothing store, this might look like Men > Shirts > Casual Shirts rather than adding a fourth level for fabric type.\n\nWooCommerce product pages automatically include related products and cross-sell sections, which provide internal links between products. Customize the related products algorithm using WooCommerce hooks or a plugin to ensure it surfaces genuinely relevant items rather than random products from the same category. Well-curated cross-links between complementary products strengthen topical clusters and keep users browsing.\n\nBreadcrumb navigation is essential for both users and search engines. Enable breadcrumbs through your SEO plugin and configure them to follow your category hierarchy. For products that appear in multiple categories, set a primary category in Yoast or Rank Math to ensure the breadcrumb trail is consistent.\n\nCreate a comprehensive internal linking structure beyond automated widgets. Link from blog posts to relevant product and category pages. Link from product descriptions to related buying guides. Use category page descriptions to link to subcategories and featured products, as shown in our lesson on [category page SEO](/academy/category-page-seo). This manual internal linking passes authority to your most commercially valuable pages.",
        },
      ],
      navLabels: { previous: "Previous", next: "Next" },
    },
    de: {
      badge: "SEO nach Plattform",
      heading: "WooCommerce SEO-Leitfaden",
      intro:
        "WooCommerce laeuft auf WordPress und gibt Shop-Betreibern Zugang zum flexibelsten SEO-Toolkit fuer E-Commerce. Mit voller Kontrolle ueber URLs, Serverkonfiguration und tausenden Plugins erlaubt WooCommerce eine granulare Optimierung, die gehostete Plattformen nicht bieten koennen. Diese Flexibilitaet bedeutet aber auch mehr Entscheidungen und mehr Potenzial fuer Fehlkonfigurationen. Weitere Informationen finden Sie in unserem Leitfaden zu [technische SEO f\u00fcr Ecommerce](/blog/technical-seo-for-ecommerce).",
      readTime: "13 Min. Lesezeit",
      sections: [
        {
          title: "Permalink-Struktur und URL-Optimierung",
          content:
            "WordPress ermoeglicht benutzerdefinierte Permalink-Strukturen ueber Einstellungen > Permalinks. Fuer WooCommerce-Shops ist das Standard-Produkt-URL-Muster /product/produktname/, aber Sie koennen den /product/-Basis-Slug aendern oder mit Plugins oder benutzerdefinierten Rewrite-Regeln vollstaendig entfernen.\n\nDer SEO-freundlichste Ansatz ist, URLs kurz und beschreibend zu halten. Viele Shop-Betreiber entfernen die /product-category/ und /product/-Basis-Slugs, um sauberere URLs zu erzielen. Das Entfernen dieser Basen birgt jedoch das Risiko von URL-Konflikten zwischen Produkten, Kategorien, Seiten und Beitraegen mit aehnlichen Slugs.\n\nWooCommerce generiert auch Query-Parameter-URLs fuer gefilterte und sortierte Produktlisten. Diese parametrisierten URLs koennen massiven Duplicate Content erzeugen, wenn Google sie indexiert. Konfigurieren Sie Ihr SEO-Plugin so, dass es noindex-Direktiven zu gefilterten URLs hinzufuegt.\n\nFuer Shops mit grossen Katalogen erwaegen Sie die Implementierung einer facettierten Navigation mit AJAX-basierter Filterung, die keine neuen URLs generiert. Dies verhindert die Erstellung tausender indexierbarer Filterkombinationsseiten.",
          tip: "Verwenden Sie nach einer Aenderung der Permalink-Struktur ein Datenbank-Suchen-und-Ersetzen-Tool wie Better Search Replace, um interne Links in Produktbeschreibungen zu aktualisieren. WordPress aktualisiert hartcodierte Links nicht automatisch.",
        },
        {
          title: "SEO-Plugins: Yoast vs. RankMath vs. SEOPress",
          content:
            "Jeder WooCommerce-Shop benoetigt ein dediziertes SEO-Plugin zur Verwaltung von Title-Tags, Meta-Beschreibungen, XML-Sitemaps, Schema-Markup und Canonical-Tags. Die drei fuehrenden Optionen sind Yoast SEO, Rank Math und SEOPress.\n\nYoast SEO ist das etablierteste Plugin mit dedizierter WooCommerce-Integration ueber sein Premium-WooCommerce-SEO-Addon. Es bietet produktspezifisches Schema-Markup, Breadcrumb-Generierung und Social-Media-Meta-Tags. Die Inhaltsanalyse bewertet Produktbeschreibungen hinsichtlich Lesbarkeit und Keyword-Nutzung.\n\nRank Math bietet in seiner kostenlosen Version mehr Funktionen als Yoast, einschliesslich integrierter Schema-Generatoren fuer Produkte, erweitertem Redirect-Management und Google-Search-Console-Integration direkt im WordPress-Dashboard. Fuer preisbewusste Shops bietet Rank Math Enterprise-Level-SEO-Funktionen ohne Premium-Abonnement.\n\nSEOPress ist eine leichtere Alternative, die performance-orientierte Shop-Betreiber anspricht. Es generiert weniger Datenbankabfragen als Yoast oder Rank Math, was bei Shops mit ueber 10.000 Produkten relevant sein kann.",
                    image: {
            src: "/images/academy/de/woocommerce-seo-plugins.svg",
            alt: "WooCommerce SEO-Plugin-Vergleich: Yoast SEO, RankMath und SEOPress mit Funktionsmatrix",
            caption: "Alle drei Plugins bieten solide WooCommerce-Integration. RankMath bietet das beste Preis-Leistungs-Verhaeltnis.",
          },
items: [
            "Yoast SEO: staerkste Markenbekanntheit, dediziertes WooCommerce-Addon, gruendliche Inhaltsanalyse",
            "Rank Math: meiste Funktionen in der kostenlosen Version, integrierte Schema-Generatoren, Search-Console-Integration",
            "SEOPress: geringster Datenbank-Footprint, schnellste Admin-Performance, gut fuer grosse Kataloge",
            "Alle drei unterstuetzen XML-Sitemaps, Canonical-Tags, Open Graph und Produkt-Schema",
          ],
          callout: {
            title: "Plugin-Wechsel",
            text: "Der Wechsel zwischen SEO-Plugins kann Meta-Daten zuruecksetzen, wenn nicht sorgfaeltig migriert wird. Verwenden Sie Migrations-Tools und pruefen Sie alle Title-Tags und Meta-Beschreibungen nach dem Wechsel.",
          },
        },
        {
          title: "Datenbank- und Hosting-Optimierung fuer SEO",
          content:
            "Die WooCommerce-Performance haengt stark von Ihrer Hosting-Umgebung und Datenbankoptimierung ab. Anders als bei gehosteten Plattformen wie Shopify tragen Sie die volle Verantwortung fuer die Servergeschwindigkeit, die sich direkt auf Core Web Vitals und Crawl-Effizienz auswirkt. Weitere Informationen finden Sie in unserem Leitfaden zu [Seitenladezeit-Optimierung](/academy/site-speed-optimization).\n\nWaehlen Sie einen Hosting-Anbieter mit serverseitigem Caching (Varnish, LiteSpeed Cache oder NGINX FastCGI Cache), PHP 8.1 oder neuer und MySQL oder MariaDB mit korrekt konfiguriertem Query-Cache. Shared-Hosting mit dutzenden Sites auf einem Server erzeugt haeufig TTFB-Werte ueber 600 Millisekunden.\n\nDie Datenbankoptimierung wird zunehmend wichtig, je groesser Ihr Produktkatalog waechst. WooCommerce speichert Post-Meta-Daten in der wp_postmeta-Tabelle, die bei Shops mit tausenden Produkten auf Millionen von Zeilen anwachsen kann. WordPress 6.1 fuehrte High-Performance Order Storage (HPOS) ein, das Bestelldaten in eigene Tabellen verschiebt.\n\nInstallieren Sie ein Page-Caching-Plugin und eine Object-Caching-Schicht (Redis oder Memcached). Page-Caching liefert vorgebautes HTML an Besucher und Suchmaschinen-Crawler, was die Server-Antwortzeit drastisch reduziert.",
        },
        {
          title: "WooCommerce-Schema-Markup und Rich Results",
          content:
            "Korrektes Schema-Markup ermoeglicht Google die Anzeige von Rich Results fuer Ihre Produkte, einschliesslich Preis, Verfuegbarkeit, Bewertungen und Versandinformationen direkt in den Suchergebnissen. WooCommerce enthaelt standardmaessig kein Schema-Markup, daher muss Ihr SEO-Plugin oder ein dediziertes Schema-Plugin es generieren.\n\nProdukt-Schema sollte mindestens enthalten: Name, Beschreibung, Bild, SKU, Marke, Preis, Waehrung, Verfuegbarkeit und Bewertungen. Fuer variable Produkte generieren Sie ein Offer fuer jede Variante, damit Google die Preisspanne anzeigen kann. Erfahren Sie mehr in unserem Leitfaden zu [strukturierte Daten f\u00fcr Produkte](/academy/structured-data-for-products).\n\nBreadcrumb-Schema hilft Google, Ihre Site-Hierarchie zu verstehen, und kann die URL in den Suchergebnissen durch einen lesbaren Breadcrumb-Pfad ersetzen. Sowohl Yoast als auch Rank Math generieren BreadcrumbList-Schema automatisch, wenn Breadcrumbs aktiviert sind.\n\nFAQ-Schema auf Produktseiten kann zusaetzlichen SERP-Raum gewinnen. Wenn Ihre Produktseiten FAQ-Bereiche oder aufklappbare Frage-und-Antwort-Panels enthalten, markieren Sie sie mit FAQPage-Schema.",
          tip: "Testen Sie Ihr Schema-Markup auf einer Produktseite, einer variablen Produktseite und einer Kategorieseite. Variable Produkte erzeugen oft Schema-Fehler, weil jede Variante ein eigenes Offer-Element benoetigt.",
        },
        {
          title: "WooCommerce Bild- und Medienoptimierung",
          content:
            "Produktbilder sind typischerweise die groessten Dateien auf jeder E-Commerce-Seite, was die Bildoptimierung entscheidend fuer die Core-Web-Vitals-Performance macht. WooCommerce generiert mehrere Bildgroessen fuer jedes hochgeladene Produktfoto, was bedeutet, dass ein einzelnes Produkt mit fuenf Bildern 20 oder mehr Bilddateien auf dem Server erzeugen kann.\n\nKonvertieren Sie alle Produktbilder in das WebP-Format mit einem Plugin wie ShortPixel, Imagify oder EWWW Image Optimizer. WebP-Dateien sind 25 bis 35 Prozent kleiner als vergleichbare JPEG-Dateien ohne sichtbaren Qualitaetsverlust.\n\nImplementieren Sie Lazy Loading fuer Produktgalerie-Bilder, verwandte Produktkarussells und alle Bilder unterhalb des sichtbaren Bereichs. WordPress 5.5+ enthaelt natives Lazy Loading, aber ueberpruefen Sie, ob es in Ihren WooCommerce-Templates funktioniert. Das Hauptproduktbild oberhalb des sichtbaren Bereichs sollte nicht lazy geladen werden.\n\nSetzen Sie explizite Breiten- und Hoehenattribute auf alle Bildelemente, um Cumulative Layout Shift zu verhindern. WooCommerce-Themes, die CSS-basierte responsive Bilder ohne definierte Dimensionen verwenden, verursachen Seitenumbrueche waehrend des Ladens.",
                    image: {
            src: "/images/academy/de/woocommerce-image-pipeline.svg",
            alt: "WooCommerce Bildoptimierungs-Pipeline: Upload, Komprimierung, Groessenanpassung, Konvertierung und Auslieferung",
            caption: "Automatisieren Sie die Bildoptimierung mit Plugins wie ShortPixel oder Imagify fuer konsistente Leistung.",
          },
items: [
            "Produktbilder in WebP konvertieren (25-35% kleiner als JPEG ohne sichtbaren Qualitaetsverlust)",
            "Galerie- und Bilder unterhalb des sichtbaren Bereichs lazy laden, aber nicht das primaere Produktbild",
            "Explizite Breiten- und Hoehenattribute auf alle Bildelemente setzen, um CLS zu verhindern",
            "Thumbnails aggressiv komprimieren, da sie in kleinen Groessen in Rastern erscheinen",
          ],
          callout: {
            title: "Bild-SEO-Basics",
            text: "Alt-Text und beschreibende Dateinamen sind die am haeufigsten uebersehenen SEO-Gewinne bei WooCommerce-Shops. Jedes Produktbild sollte Alt-Text mit dem Produktnamen und relevanten Keywords haben.",
          },
        },
        {
          title: "WooCommerce-Site-Architektur und interne Verlinkung",
          content:
            "WordPress gibt Ihnen vollstaendige Kontrolle ueber die Informationsarchitektur Ihrer Site. Planen Sie Ihre Kategorietaxonomie, bevor Sie den Shop aufbauen, denn eine Umstrukturierung nach der Indexierung bedeutet hunderte von Weiterleitungen.\n\nHalten Sie Ihre Kategoriehierarchie auf maximal drei Ebenen: Hauptkategorien, Unterkategorien und Unter-Unterkategorien. Jede zusaetzliche Ebene verwaessert die interne Link-Equity und drueckt Produkte weiter von der Startseite weg.\n\nWooCommerce-Produktseiten enthalten automatisch verwandte Produkte und Cross-Sell-Bereiche, die interne Links zwischen Produkten bereitstellen. Passen Sie den Algorithmus fuer verwandte Produkte ueber WooCommerce-Hooks an, um sicherzustellen, dass wirklich relevante Artikel angezeigt werden.\n\nBreadcrumb-Navigation ist sowohl fuer Nutzer als auch fuer Suchmaschinen wesentlich. Aktivieren Sie Breadcrumbs ueber Ihr SEO-Plugin und konfigurieren Sie sie so, dass sie Ihrer Kategoriehierarchie folgen. Erstellen Sie eine umfassende interne Verlinkungsstruktur ueber automatisierte Widgets hinaus. Verlinken Sie von Blog-Beitraegen zu relevanten Produkt- und Kategorieseiten.",
        },
      ],
      navLabels: { previous: "Zurueck", next: "Weiter" },
    },
    fr: {
      badge: "SEO par plateforme",
      heading: "Guide SEO WooCommerce",
      intro: "WooCommerce fonctionne sur WordPress, donnant aux proprietaires de boutiques acces a la boite a outils SEO la plus flexible disponible pour le commerce en ligne. Avec un contrôle total sur les URLs, la configuration serveur et des milliers de plugins, WooCommerce permet une optimisation granulaire que les plateformes hebergees ne peuvent pas offrir. Cette flexibilite implique egalement plus de décisions et plus de risques de mauvaise configuration. Pour un contexte plus large sur l'optimisation e-commerce, consultez notre aperçu du [SEO technique pour l'e-commerce](/blog/technical-seo-for-ecommerce).",
      readTime: "13 min de lecture",
      sections: [
        {
          title: "Structure des permaliens et optimisation des URLs",
          content:
            "WordPress vous permet de d\u00e9finir des structures de permaliens personnalisees via R\u00e9glages > Permaliens. Pour les boutiques WooCommerce, le schema d'URL produit par defaut est /product/nom-produit/, mais vous pouvez modifier le slug de base /product/ ou le supprimer entierement avec des plugins ou des r\u00e8gles de reecriture personnalisees.\n\nL'approche la plus favorable au SEO consiste a garder des URLs courtes et descriptives. De nombreux proprietaires suppriment les slugs de base /product-category/ et /product/ pour obtenir des URLs plus propres. Cependant, la suppression de ces bases cree un risque de conflits d'URL entre produits, cat\u00e9gories, pages et articles partageant des slugs similaires.\n\nWooCommerce genere egalement des URLs a parametres de requete pour les listes de produits filtrees et triees. Ces URLs parametrees peuvent cr\u00e9er un contenu duplique massif si Google les indexe. Configurez votre plugin SEO pour ajouter des directives noindex aux URLs filtrees.\n\nPour les boutiques avec de grands catalogues, envisagez d'implementer une navigation a facettes avec filtrage AJAX qui ne genere pas de nouvelles URLs. Cela previent la cr\u00e9ation de milliers de pages de combinaisons de filtres indexables.",
          tip: "Apr\u00e8s avoir change votre structure de permaliens, utilisez un outil de recherche-remplacement en base de donn\u00e9es comme Better Search Replace pour mettre a jour les liens internes dans les descriptions de produits.",
        },
        {
          title: "Plugins SEO : Yoast vs RankMath vs SEOPress",
          content:
            "Chaque boutique WooCommerce a besoin d'un plugin SEO dedie pour gerer les balises title, les meta descriptions, les sitemaps XML, le balisage schema et les balises canoniques. Les trois options principales sont Yoast SEO, Rank Math et SEOPress.\n\nYoast SEO est le plugin le plus etabli avec une integration WooCommerce dediee via son addon premium WooCommerce SEO. Il fournit un balisage schema sp\u00e9cifique aux produits, la g\u00e9n\u00e9ration de fil d'Ariane et les meta tags pour les reseaux sociaux.\n\nRank Math offre plus de fonctionnalit\u00e9s dans sa version gratuite que Yoast, incluant des generateurs de schema integres pour les produits, une gestion avancee des redirections et l'integration de Google Search Console directement dans le tableau de bord WordPress.\n\nSEOPress est une alternative plus legere qui seduit les proprietaires soucieux de la performance. Il genere moins de requetes en base de donn\u00e9es que Yoast ou Rank Math, ce qui peut avoir son importance pour les boutiques avec plus de 10 000 produits.",
          items: [
            "Yoast SEO : meilleure notoriete, addon WooCommerce dedie, analyse de contenu approfondie",
            "Rank Math : plus de fonctionnalit\u00e9s gratuites, generateurs de schema integres, integration Search Console",
            "SEOPress : empreinte base de donn\u00e9es la plus legere, performance admin la plus rapide, bon pour les grands catalogues",
            "Les trois supportent les sitemaps XML, les balises canoniques, Open Graph et le schema produit",
          ],
          image: {
            src: "/images/academy/fr/woocommerce-seo-plugins.svg",
            alt: "Tableau de comparaison des fonctionnalités de Yoast, Rank Math et SEOPress pour WooCommerce SEO",
            caption: "Les trois plugins répondent aux exigences de base du référencement. Rank Math offre le plus de fonctionnalités gratuites ; SEOPress est le plus léger en termes de charge de base de données.",
          },
          callout: {
            title: "Plugin-Wechsel",
            text: "Pour les magasins proposant plus de 10 000 produits, SEOPress génère moins de requêtes de base de données que Yoast ou Rank Math. Cette différence devient perceptible dans les temps de chargement du panneau d'administration lors de la modification de produits en masse.chsel.",
          },
        },
        {
          title: "Optimisation basé de données et hebergement pour le SEO",
          content:
            "La performance de WooCommerce depend fortement de votre environnement d'hebergement et de l'optimisation de la base de donn\u00e9es. Contrairement aux plateformes hebergees comme Shopify, vous portez l'entiere responsabilite de la vitesse du serveur, qui impacte directement les Core Web Vitals et l'efficacite du crawl.\n\nChoisissez un hebergeur offrant un cache au niveau serveur (Varnish, LiteSpeed Cache ou NGINX FastCGI cache), PHP 8.1 ou plus recent, et MySQL ou MariaDB avec des caches de requetes correctement configures. L'hebergement mutualise produit fr\u00e9quemment des TTFB superieurs a 600 millisecondes.\n\nL'optimisation de la base de donn\u00e9es devient cruciale a mesure que votre catalogue grandit. WooCommerce stocke les meta-donnees dans la table wp_postmeta, qui peut atteindre des millions de lignes pour les boutiques avec des milliers de produits. WordPress 6.1 a introduit le High-Performance Order Storage (HPOS) qui deplace les donn\u00e9es de commandes dans des tables personnalisees.\n\nInstallez un plugin de cache de pages et une couche de cache d'objets (Redis ou Memcached). Le cache de pages sert du HTML pre-genere aux visiteurs et aux robots, reduisant drastiquement le temps de reponse du serveur. Les performances de WooCommerce d\u00c3\u00a9pendent fortement de votre environnement d'h\u00c3\u00a9bergement et de l'optimisation de la base de donn\u00c3\u00a9es, ce qui impacte directement l'[optimisation de la vitesse du site](/academy/site-speed-optimization).",
        },
        {
          title: "WooCommerce Schema Markup et resultats enrichis",
          content:
            "Un balisage schema correct permet a Google d'afficher des resultats enrichis pour vos produits, incluant prix, disponibilite, notes d'avis et informations de livraison directement dans les resultats de recherche. WooCommerce n'inclut pas de balisage schema par defaut, donc votre plugin SEO ou un plugin schema dedie doit le generer.\n\nLe schema Produit doit inclure au minimum : nom, description, image, SKU, marque, prix, devise, disponibilite et avis. Pour les produits variables, generez une Offre pour chaque variation afin que Google puisse afficher la fourchette de prix.\n\nLe schema fil d'Ariane aide Google a comprendre la hierarchie de votre site et peut remplacer l'URL dans les resultats de recherche par un fil d'Ariane lisible. Yoast et Rank Math generent automatiquement le schema BreadcrumbList lorsque le fil d'Ariane est active.\n\nLe schema FAQ sur les pages produit peut gagner de l'espace supplementaire dans les SERP. Si vos pages produit incluent une section FAQ ou des panneaux de questions-reponses depliables, balisez-les avec le schema FAQPage. Découvrez comment implémenter les [données structurées pour les produits](/academy/structured-data-for-products) pour maximiser l'éligibilité aux résultats enrichis.",
          tip: "Testez votre balisage schema sur une page produit, une page produit variable et une page cat\u00e9gorie. Les produits variables produisent souvent des erreurs de schema car chaque variation n\u00e9cessite son propre \u00e9l\u00e9ment Offre.",
        },
        {
          title: "Optimisation des images et medias WooCommerce",
          content:
            "Les images de produits sont generalement les fichiers les plus volumineux sur toute page e-commerce, rendant l'optimisation des images critique pour la performance des Core Web Vitals. WooCommerce genere plusieurs tailles d'images pour chaque photo de produit telechargee, ce qui signifie qu'un seul produit avec cinq images peut cr\u00e9er 20 fichiers image ou plus.\n\nConvertissez toutes les images de produits au format WebP avec un plugin comme ShortPixel, Imagify ou EWWW Image Optimizer. Les fichiers WebP sont 25 a 35 pour cent plus petits que les fichiers JPEG equivalents sans perte de qualit\u00e9 visible.\n\nImplementez le chargement paresseux pour les images de galerie produit, les carrousels de produits associes et toutes les images sous la ligne de flottaison. WordPress 5.5+ inclut le lazy loading natif, mais v\u00e9rifiez qu'il fonctionne sur vos templates WooCommerce. L'image produit principale au-dessus de la ligne de flottaison ne doit pas etre chargee en mode paresseux.\n\nDefinissez des attributs de largeur et hauteur explicites sur tous les \u00e9l\u00e9ments d'image pour prevenir le Cumulative Layout Shift.",
          items: [
            "Convertir les images produit en WebP (25-35% plus petit que JPEG sans perte visible de qualit\u00e9)",
            "Charger en mode paresseux les images de galerie mais pas l'image produit hero principale",
            "D\u00e9finir des attributs largeur et hauteur explicites sur toutes les images pour prevenir le CLS",
            "Compresser les miniatures agressivement car elles apparaissent en petites tailles dans les grilles",
          ],
          image: {
            src: "/images/academy/fr/woocommerce-image-pipeline.svg",
            alt: "Pipeline d'optimisation d'image WooCommerce, du téléchargement à la conversion WebP jusqu'à la livraison à chargement différé",
            caption: "Chaque image de produit passe par la conversion, le redimensionnement et le chargement intelligent. Un produit avec 5 photos crée plus de 20 fichiers serveur.",
          },
          callout: {
            title: "Bild-SEO-Basics",
            text: "La conversion de JPEG en WebP réduit la taille du fichier de 25 à 35 % sans perte de qualité visible. Pour un magasin avec 5 000 images de produits, cela peut économiser 2 à 5 Go de bande passante par mois et améliorer considérablement le score LCP.",
          },
        },
        {
          title: "Architecture de site WooCommerce et maillage interne",
          content:
            "WordPress vous donne un contr\u00f4le complet sur l'architecture informationnelle de votre site. Planifiez votre taxonomie de cat\u00e9gories avant de construire la boutique, car restructurer les cat\u00e9gories apr\u00e8s l'indexation des produits signifie gerer des centaines de redirections.\n\nLimitez votre hierarchie de cat\u00e9gories a trois niveaux maximum : cat\u00e9gories principales, sous-categories et sous-sous-categories. Chaque niveau supplementaire dilue l'equite des liens internes et eloigne les produits de la page d'accueil.\n\nLes pages produit WooCommerce incluent automatiquement des produits associes et des sections de ventes croisees, fournissant des liens internes entre les produits. Personnalisez l'algorithme de produits associes via les hooks WooCommerce pour vous assurer qu'il met en avant des articles genuinement pertinents.\n\nLa navigation par fil d'Ariane est essentielle tant pour les utilisateurs que pour les moteurs de recherche. Activez le fil d'Ariane via votre plugin SEO et configurez-le pour suivre votre hierarchie de cat\u00e9gories. Creez une structure de maillage interne complete au-dela des widgets automatises.",
        },
      ],
      navLabels: { previous: "Precedent", next: "Suivant" },
    },
    es: {
      badge: "SEO por plataforma",
      heading: "Guia SEO para WooCommerce",
      intro: "WooCommerce funciona sobre WordPress, dando a los propietarios de tiendas acceso al conjunto de herramientas SEO m\u00e1s flexible disponible para comercio electr\u00c3\u00b3nico. Con control total sobre URLs, configuraci\u00c3\u00b3n del servidor y miles de plugins, WooCommerce permite una optimizaci\u00c3\u00b3n granular que las plataformas alojadas no pueden igualar. Esa flexibilidad tambi\u00e9n significa m\u00e1s decisiones y m\u00e1s potencial de errores de configuraci\u00c3\u00b3n. Para un contexto m\u00e1s amplio sobre optimizaci\u00c3\u00b3n de ecommerce, consulta nuestra vision general de [SEO t\u00c3\u00a9cnico para ecommerce](/blog/technical-seo-for-ecommerce).",
      readTime: "13 min de lectura",
      sections: [
        {
          title: "Estructura de enlaces permanentes y optimización de URLs",
          content:
            "WordPress permite definir estructuras de enlaces permanentes personalizadas a traves de Ajustes > Enlaces permanentes. Para tiendas WooCommerce, el patr\u00f3n de URL de producto por defecto es /product/nombre-producto/, pero puedes modificar el slug base /product/ o eliminarlo por completo usando plugins o reglas de reescritura personalizadas.\n\nEl enfoque m\u00e1s amigable para SEO es mantener URLs cortas y descriptivas. Muchos propietarios eliminan los slugs base /product-category/ y /product/ para conseguir URLs m\u00e1s limpias. Sin embargo, eliminar estas bases crea riesgo de conflictos de URL entre productos, categor\u00edas, p\u00e1ginas y entradas que comparten slugs similares.\n\nWooCommerce tambi\u00e9n genera URLs con parametros de consulta para listados de productos filtrados y ordenados. Estas URLs parametrizadas pueden crear contenido duplicado masivo si Google las indexa. Configura tu plugin SEO para agregar directivas noindex a URLs filtradas.\n\nPara tiendas con cat\u00e1logos grandes, considera implementar navegaci\u00f3n facetada con filtrado basado en AJAX que no genere nuevas URLs.",
          tip: "Despues de cambiar la estructura de enlaces permanentes, usa una herramienta de buscar y reemplazar en base de datos como Better Search Replace para actualizar los enlaces internos en las descripciones de productos.",
        },
        {
          title: "Plugins SEO: Yoast vs RankMath vs SEOPress",
          content:
            "Toda tienda WooCommerce necesita un plugin SEO dedicado para gestionar etiquetas de t\u00edtulo, meta descripciones, sitemaps XML, marcado schema y etiquetas canonicas. Las tres opciones principales son Yoast SEO, Rank Math y SEOPress.\n\nYoast SEO es el plugin m\u00e1s establecido con integracion dedicada para WooCommerce a traves de su addon premium WooCommerce SEO. Proporciona marcado schema especifico para productos, generacion de migas de pan y meta tags para redes sociales.\n\nRank Math ofrece m\u00e1s funciones en su versi\u00f3n gratuita que Yoast, incluyendo generadores de schema integrados para productos, gestion avanzada de redirecciones e integracion con Google Search Console directamente en el panel de WordPress.\n\nSEOPress es una alternativa m\u00e1s ligera que atrae a propietarios conscientes del rendimiento. Genera menos consultas de base de datos que Yoast o Rank Math, lo cual puede importar en tiendas con m\u00e1s de 10.000 productos.",
          items: [
            "Yoast SEO: mayor reconocimiento de marca, addon dedicado para WooCommerce, an\u00e1lisis de contenido exhaustivo",
            "Rank Math: m\u00e1s funciones en versi\u00f3n gratuita, generadores de schema integrados, integracion con Search Console",
            "SEOPress: menor huella en base de datos, rendimiento de admin m\u00e1s r\u00e1pido, bueno para cat\u00e1logos grandes",
            "Los tres soportan sitemaps XML, etiquetas canonicas, Open Graph y schema de producto",
          ],
          image: {
            src: "/images/academy/es/woocommerce-seo-plugins.svg",
            alt: "Tabla comparativa de funciones de Yoast, Rank Math y SEOPress para WooCommerce SEO",
            caption: "Los tres complementos manejan los requisitos básicos de SEO. Rank Math ofrece la mayor cantidad de funciones gratuitas; SEOPress es el más ligero en cuanto a carga de base de datos.",
          },
          callout: {
            title: "Plugin-Wechsel",
            text: "Para tiendas con más de 10.000 productos, SEOPress genera menos consultas a la base de datos que Yoast o Rank Math. Esta diferencia se nota en los tiempos de carga del panel de administración cuando se editan productos de forma masiva.chsel.",
          },
        },
        {
          title: "Optimización de base de datos y hosting para SEO",
          content:
            "El rendimiento de WooCommerce depende en gran medida del entorno de hosting y la optimizaci\u00f3n de la base de datos. A diferencia de plataformas alojadas como Shopify, tu llevas la responsabilidad total de la velocidad del servidor, que impacta directamente en los Core Web Vitals y la eficiencia del rastreo.\n\nElige un proveedor de hosting que ofrezca cache a nivel de servidor (Varnish, LiteSpeed Cache o NGINX FastCGI cache), PHP 8.1 o m\u00e1s reciente, y MySQL o MariaDB con caches de consultas correctamente configurados. El hosting compartido frecuentemente produce valores de TTFB superiores a 600 milisegundos.\n\nLa optimizaci\u00f3n de la base de datos es cada vez m\u00e1s relevante conforme crece el cat\u00e1logo de productos. WooCommerce almacena meta-datos en la tabla wp_postmeta, que puede crecer a millones de filas. WordPress 6.1 introdujo el High-Performance Order Storage (HPOS) que mueve datos de pedidos a tablas personalizadas.\n\nInstala un plugin de cache de p\u00e1ginas y una capa de cache de objetos (Redis o Memcached). El cache de p\u00e1ginas sirve HTML pre-construido a visitantes y rastreadores, reduciendo drasticamente el tiempo de respuesta del servidor. El rendimiento de WooCommerce depende en gran medida de tu entorno de hosting y la optimizaci\u00f3n de la base de datos, lo que impacta directamente la [optimizaci\u00f3n de velocidad del sitio](/academy/site-speed-optimization).",
        },
        {
          title: "Marcado schema en WooCommerce y resultados enriquecidos",
          content:
            "El marcado schema correcto permite a Google mostrar resultados enriquecidos para tus productos, incluyendo precio, disponibilidad, calificaciones de resenas e informaci\u00f3n de env\u00edo directamente en los resultados de busqueda. WooCommerce no incluye marcado schema por defecto, as\u00ed que tu plugin SEO o un plugin dedicado debe generarlo.\n\nEl [schema de Producto](/academy/structured-data-for-products) debe incluir como minimo: nombre, descripcion, imagen, SKU, marca, precio, moneda, disponibilidad y resenas. Para productos variables, genera una Oferta para cada variacion para que Google pueda mostrar el rango de precios.\n\nEl schema de migas de pan ayuda a Google a entender la jerarquia de tu sitio y puede reemplazar la URL en los resultados de busqueda con un rastro de migas de pan legible.\n\nEl schema FAQ en p\u00e1ginas de producto puede ganar espacio adicional en las SERPs. Si tus p\u00e1ginas de producto incluyen una seccion FAQ o paneles desplegables de preguntas y respuestas, marcalos con el schema FAQPage.",
          tip: "Prueba tu marcado schema en una p\u00e1gina de producto, una p\u00e1gina de producto variable y una p\u00e1gina de categor\u00eda. Los productos variables a menudo producen errores de schema porque cada variacion necesita su propio elemento Oferta.",
        },
        {
          title: "Optimización de imagenes y medios en WooCommerce",
          content:
            "Las imagenes de productos son tipicamente los archivos m\u00e1s grandes en cualquier p\u00e1gina de comercio electr\u00f3nico, haciendo la optimizaci\u00f3n de imagenes critica para el rendimiento de Core Web Vitals. WooCommerce genera multiples tamanos de imagen para cada foto de producto subida, lo que significa que un solo producto con cinco imagenes puede crear 20 o m\u00e1s archivos.\n\nConvierte todas las imagenes de productos al formato WebP usando un plugin como ShortPixel, Imagify o EWWW Image Optimizer. Los archivos WebP son entre un 25 y un 35 por ciento m\u00e1s pequenos que los archivos JPEG equivalentes sin p\u00e9rdida visible de calidad.\n\nImplementa carga diferida para imagenes de galeria, carruseles de productos relacionados y cualquier imagen debajo del pliegue. WordPress 5.5+ incluye carga diferida nativa, pero verifica que funcione en tus plantillas WooCommerce. La imagen principal del producto sobre el pliegue no debe cargarse de manera diferida.\n\nEstablece atributos de ancho y alto explicitos en todos los elementos de imagen para prevenir el Cumulative Layout Shift.",
          items: [
            "Convertir imagenes de productos a WebP (25-35% m\u00e1s pequenos que JPEG sin p\u00e9rdida visible de calidad)",
            "Cargar de forma diferida imagenes de galeria pero no la imagen hero principal del producto",
            "Establecer atributos de ancho y alto explicitos en todas las imagenes para prevenir CLS",
            "Comprimir miniaturas agresivamente ya que aparecen en tamanos pequenos en cuadriculas",
          ],
          image: {
            src: "/images/academy/es/woocommerce-image-pipeline.svg",
            alt: "Canal de optimización de imágenes de WooCommerce desde la carga hasta la conversión WebP y la entrega con carga diferida",
            caption: "Cada imagen de producto pasa por conversión, cambio de tamaño y carga inteligente. Un producto con 5 fotos crea más de 20 archivos de servidor.",
          },
          callout: {
            title: "Bild-SEO-Basics",
            text: "La conversión de JPEG a WebP reduce el tamaño del archivo entre un 25 y un 35 % sin pérdida visible de calidad. Para una tienda con 5000 imágenes de productos, esto puede ahorrar entre 2 y 5 GB de ancho de banda por mes y mejorar considerablemente la puntuación LCP.",
          },
        },
        {
          title: "Arquitectura de sitio WooCommerce y enlazado interno",
          content:
            "WordPress te da control completo sobre la arquitectura de informaci\u00f3n de tu sitio. Planifica tu taxonomia de categor\u00edas antes de construir la tienda, porque reestructurar categor\u00edas despues de que los productos estan indexados significa gestionar cientos de redirecciones.\n\nManten tu jerarquia de categor\u00edas en un maximo de tres niveles: categor\u00edas principales, subcategorias y sub-subcategorias. Cada nivel adicional diluye la equidad de enlaces internos y aleja los productos de la p\u00e1gina de inicio.\n\nLas p\u00e1ginas de producto de WooCommerce incluyen autom\u00e1ticamente productos relacionados y secciones de venta cruzada, que proporcionan enlaces internos entre productos. Personaliza el algoritmo de productos relacionados usando hooks de WooCommerce para asegurar que muestre art\u00edculos genuinamente relevantes.\n\nLa navegaci\u00f3n por migas de pan es esencial tanto para usuarios como para motores de busqueda. Activa las migas de pan a traves de tu plugin SEO y configuralas para seguir tu jerarquia de categor\u00edas. Crea una estructura de enlazado interno integral m\u00e1s alla de los widgets automatizados.",
        },
      ],
      navLabels: { previous: "Anterior", next: "Siguiente" },
    },
    it: {
      badge: "SEO per piattaforma",
      heading: "Guida SEO per WooCommerce",
      intro:
        "WooCommerce funziona su WordPress, offrendo ai proprietari di negozi l'accesso al toolkit SEO piu flessibile disponibile per l'e-commerce. Con il pieno controllo su URL, configurazione del server e migliaia di plugin, WooCommerce consente un'ottimizzazione granulare che le piattaforme ospitate non possono offrire. Questa flessibilita significa anche piu decisioni e piu potenziale di configurazione errata. Per approfondire, consulta la nostra guida sulla [SEO tecnica per l'ecommerce](/blog/technical-seo-for-ecommerce).",
      readTime: "13 min di lettura",
      sections: [
        {
          title: "Struttura dei permalink e ottimizzazione degli URL",
          content:
            "WordPress consente di definire strutture di permalink personalizzate tramite Impostazioni > Permalink. Per i negozi WooCommerce, il pattern URL di prodotto predefinito e /product/nome-prodotto/, ma puoi modificare lo slug di base /product/ o rimuoverlo completamente con plugin o regole di riscrittura personalizzate.\n\nL'approccio piu favorevole per la SEO e mantenere URL brevi e descrittivi. Molti proprietari rimuovono gli slug di base /product-category/ e /product/ per ottenere URL piu puliti. Tuttavia, la rimozione di queste basi crea rischio di conflitti URL tra prodotti, categorie, pagine e articoli con slug simili.\n\nWooCommerce genera anche URL con parametri di query per elenchi di prodotti filtrati e ordinati. Questi URL parametrizzati possono creare contenuto duplicato massiccio se Google li indicizza. Configura il tuo plugin SEO per aggiungere direttive noindex agli URL filtrati.\n\nPer i negozi con cataloghi ampi, considera l'implementazione di una navigazione a faccette con filtraggio basato su AJAX che non genera nuovi URL.",
          tip: "Dopo aver modificato la struttura dei permalink, usa uno strumento di ricerca e sostituzione nel database come Better Search Replace per aggiornare i link interni nelle descrizioni dei prodotti.",
        },
        {
          title: "Plugin SEO: Yoast vs RankMath vs SEOPress",
          content:
            "Ogni negozio WooCommerce necessita di un plugin SEO dedicato per gestire tag title, meta description, sitemap XML, markup schema e tag canonici. Le tre opzioni principali sono Yoast SEO, Rank Math e SEOPress.\n\nYoast SEO e il plugin piu consolidato con integrazione WooCommerce dedicata tramite il suo addon premium WooCommerce SEO. Fornisce markup schema specifico per i prodotti, generazione di breadcrumb e meta tag per i social media.\n\nRank Math offre piu funzionalita nella sua versione gratuita rispetto a Yoast, inclusi generatori di schema integrati per i prodotti, gestione avanzata dei redirect e integrazione con Google Search Console direttamente nella dashboard di WordPress.\n\nSEOPress e un'alternativa piu leggera che attrae i proprietari attenti alle prestazioni. Genera meno query al database rispetto a Yoast o Rank Math, il che puo fare la differenza per negozi con oltre 10.000 prodotti.",
          items: [
            "Yoast SEO: maggiore riconoscimento del marchio, addon WooCommerce dedicato, analisi contenuti approfondita",
            "Rank Math: piu funzionalita nella versione gratuita, generatori di schema integrati, integrazione Search Console",
            "SEOPress: minore impatto sul database, prestazioni admin piu veloci, adatto per grandi cataloghi",
            "Tutti e tre supportano sitemap XML, tag canonici, Open Graph e schema prodotto",
          ],
          image: {
            src: "/images/academy/it/woocommerce-seo-plugins.svg",
            alt: "Tabella comparativa delle funzionalità di Yoast, Rank Math e SEOPress per WooCommerce SEO",
            caption: "Tutti e tre i plugin gestiscono i requisiti SEO fondamentali. Rank Math offre le funzionalità più gratuite; SEOPress è il più leggero in termini di caricamento del database.",
          },
          callout: {
            title: "Plugin-Wechsel",
            text: "Per i negozi con oltre 10.000 prodotti, SEOPress genera meno query sul database rispetto a Yoast o Rank Math. Questa differenza diventa evidente nei tempi di caricamento del pannello di amministrazione quando si modificano i prodotti in blocco.chsel.",
          },
        },
        {
          title: "Ottimizzazione database e hosting per la SEO",
          content:
            "Le prestazioni di WooCommerce dipendono fortemente dall'ambiente di hosting e dall'ottimizzazione del database. A differenza delle piattaforme ospitate come Shopify, sei pienamente responsabile della velocita del server, che impatta direttamente sui Core Web Vitals e sull'efficienza del crawl. Approfondisci con la nostra guida sulla [ottimizzazione della velocità del sito](/academy/site-speed-optimization).\n\nScegli un provider di hosting che offra cache a livello server (Varnish, LiteSpeed Cache o NGINX FastCGI cache), PHP 8.1 o piu recente, e MySQL o MariaDB con cache delle query correttamente configurato. L'hosting condiviso produce frequentemente valori TTFB superiori a 600 millisecondi.\n\nL'ottimizzazione del database diventa sempre piu rilevante man mano che il catalogo prodotti cresce. WooCommerce memorizza i meta-dati nella tabella wp_postmeta, che puo crescere fino a milioni di righe. WordPress 6.1 ha introdotto l'High-Performance Order Storage (HPOS) che sposta i dati degli ordini in tabelle personalizzate.\n\nInstalla un plugin di cache delle pagine e un livello di cache degli oggetti (Redis o Memcached). La cache delle pagine serve HTML pre-costruito a visitatori e crawler, riducendo drasticamente il tempo di risposta del server.",
        },
        {
          title: "Markup schema WooCommerce e risultati arricchiti",
          content:
            "Un markup schema corretto consente a Google di visualizzare risultati arricchiti per i tuoi prodotti, inclusi prezzo, disponibilita, valutazioni delle recensioni e informazioni sulla spedizione direttamente nei risultati di ricerca. WooCommerce non include markup schema di default, quindi il tuo plugin SEO o un plugin schema dedicato deve generarlo.\n\nLo schema Prodotto deve includere come minimo: nome, descrizione, immagine, SKU, marca, prezzo, valuta, disponibilita e recensioni. Per i prodotti variabili, genera un'Offerta per ogni variazione affinche Google possa visualizzare l'intervallo di prezzo. Scopri di più nella nostra guida sui [dati strutturati per i prodotti](/academy/structured-data-for-products).\n\nLo schema breadcrumb aiuta Google a comprendere la gerarchia del tuo sito e puo sostituire l'URL nei risultati di ricerca con un percorso breadcrumb leggibile.\n\nLo schema FAQ sulle pagine prodotto puo guadagnare spazio aggiuntivo nelle SERP. Se le tue pagine prodotto includono una sezione FAQ o pannelli di domande e risposte espandibili, contrassegnali con lo schema FAQPage.",
          tip: "Testa il tuo markup schema su una pagina prodotto, una pagina prodotto variabile e una pagina categoria. I prodotti variabili spesso producono errori di schema perche ogni variazione necessita del proprio elemento Offerta.",
        },
        {
          title: "Ottimizzazione immagini e media WooCommerce",
          content:
            "Le immagini dei prodotti sono tipicamente i file piu grandi su qualsiasi pagina e-commerce, rendendo l'ottimizzazione delle immagini fondamentale per le prestazioni dei Core Web Vitals. WooCommerce genera piu dimensioni di immagine per ogni foto prodotto caricata, il che significa che un singolo prodotto con cinque immagini puo creare 20 o piu file.\n\nConverti tutte le immagini dei prodotti in formato WebP usando un plugin come ShortPixel, Imagify o EWWW Image Optimizer. I file WebP sono dal 25 al 35 percento piu piccoli dei file JPEG equivalenti senza perdita visibile di qualita.\n\nImplementa il lazy loading per le immagini della galleria prodotto, i caroselli di prodotti correlati e qualsiasi immagine sotto la piega. WordPress 5.5+ include il lazy loading nativo, ma verifica che funzioni sui tuoi template WooCommerce. L'immagine prodotto principale sopra la piega non deve essere caricata in modo lazy.\n\nImposta attributi di larghezza e altezza espliciti su tutti gli elementi immagine per prevenire il Cumulative Layout Shift.",
          items: [
            "Convertire le immagini prodotto in WebP (25-35% piu piccoli di JPEG senza perdita visibile di qualita)",
            "Caricare in modo lazy le immagini della galleria ma non l'immagine hero principale del prodotto",
            "Impostare attributi di larghezza e altezza espliciti su tutte le immagini per prevenire il CLS",
            "Comprimere aggressivamente le miniature poiche appaiono in dimensioni ridotte nelle griglie",
          ],
          image: {
            src: "/images/academy/it/woocommerce-image-pipeline.svg",
            alt: "Pipeline di ottimizzazione delle immagini WooCommerce dal caricamento alla conversione WebP alla consegna con caricamento lento",
            caption: "Ogni immagine del prodotto passa attraverso la conversione, il ridimensionamento e il caricamento intelligente. Un prodotto con 5 foto crea oltre 20 file sul server.",
          },
          callout: {
            title: "Bild-SEO-Basics",
            text: "La conversione da JPEG a WebP riduce le dimensioni del file del 25-35% senza perdita di qualità visibile. Per un negozio con 5.000 immagini di prodotti, ciò può far risparmiare 2-5 GB di larghezza di banda al mese e migliorare in modo misurabile il punteggio LCP",
          },
        },
        {
          title: "Architettura del sito WooCommerce e linking interno",
          content:
            "WordPress ti offre il controllo completo sull'architettura informativa del tuo sito. Pianifica la tassonomia delle categorie prima di costruire il negozio, perche ristrutturare le categorie dopo l'indicizzazione dei prodotti significa gestire centinaia di redirect.\n\nMantieni la gerarchia delle categorie a massimo tre livelli: categorie principali, sottocategorie e sotto-sottocategorie. Ogni livello aggiuntivo diluisce l'equita dei link interni e allontana i prodotti dalla homepage.\n\nLe pagine prodotto WooCommerce includono automaticamente prodotti correlati e sezioni di cross-sell, che forniscono link interni tra i prodotti. Personalizza l'algoritmo dei prodotti correlati usando gli hook di WooCommerce per assicurarti che mostri articoli genuinamente pertinenti.\n\nLa navigazione breadcrumb e essenziale sia per gli utenti che per i motori di ricerca. Abilita i breadcrumb tramite il tuo plugin SEO e configurali per seguire la gerarchia delle categorie. Crea una struttura di linking interno completa oltre ai widget automatizzati.",
        },
      ],
      navLabels: { previous: "Precedente", next: "Successivo" },
    },
    nl: {
      badge: "SEO per platform",
      heading: "WooCommerce SEO-gids",
      intro:
        "WooCommerce draait op WordPress en geeft winkeleigenaren toegang tot de meest flexibele SEO-toolkit voor e-commerce. Met volledige controle over URL's, serverconfiguratie en duizenden plugins maakt WooCommerce een gedetailleerde optimalisatie mogelijk die gehoste platforms niet kunnen evenaren. Die flexibiliteit betekent ook meer beslissingen en meer kans op misconfiguratie.",
      readTime: "13 min leestijd",
      sections: [
        {
          title: "Permalinkstructuur en URL-optimalisatie",
          content:
            "WordPress laat je aangepaste permalinkstructuren definieren via Instellingen > Permalinks. Voor WooCommerce-winkels is het standaard product-URL-patroon /product/productnaam/, maar je kunt de /product/-basisslug wijzigen of volledig verwijderen met plugins of aangepaste herschrijfregels.\n\nDe meest SEO-vriendelijke aanpak is om URL's kort en beschrijvend te houden. Veel winkeleigenaren verwijderen de /product-category/ en /product/-basisslugs om schonere URL's te bereiken. Het verwijderen van deze bases creert echter een risico op URL-conflicten tussen producten, categorieen, pagina's en berichten met vergelijkbare slugs.\n\nWooCommerce genereert ook URL's met queryparameters voor gefilterde en gesorteerde productlijsten. Deze geparametriseerde URL's kunnen massaal duplicaat content creeren als Google ze indexeert. Configureer je SEO-plugin om noindex-richtlijnen toe te voegen aan gefilterde URL's.\n\nVoor winkels met grote catalogi, overweeg facetnavigatie met AJAX-gebaseerd filteren dat geen nieuwe URL's genereert.\n\nVoor een diepere duik in deze technische fundamenten, zie onze gids over [technische SEO voor ecommerce](/blog/technical-seo-for-ecommerce).",
          tip: "Gebruik na het wijzigen van je permalinkstructuur een database zoek-en-vervang tool zoals Better Search Replace om interne links in productbeschrijvingen bij te werken. WordPress werkt hardgecodeerde links niet automatisch bij.",
        },
        {
          title: "SEO-plugins: Yoast vs RankMath vs SEOPress",
          content:
            "Elke WooCommerce-winkel heeft een toegewijde SEO-plugin nodig voor het beheren van title-tags, metabeschrijvingen, XML-sitemaps, schema-markup en canonical tags. De drie belangrijkste opties zijn Yoast SEO, Rank Math en SEOPress.\n\nYoast SEO is de meest gevestigde plugin met speciale WooCommerce-integratie via de premium WooCommerce SEO-addon. Het biedt productspecifieke schema-markup, breadcrumb-generatie en social media meta-tags.\n\nRank Math biedt meer functies in de gratis versie dan Yoast, waaronder ingebouwde schemageneratoren voor producten, geavanceerd redirectbeheer en Google Search Console-integratie direct in het WordPress-dashboard.\n\nSEOPress is een lichter alternatief dat prestatiegerigte winkeleigenaren aanspreekt. Het genereert minder databasequeries dan Yoast of Rank Math, wat relevant kan zijn voor winkels met meer dan 10.000 producten.",
          items: [
            "Yoast SEO: sterkste merkbekendheid, speciale WooCommerce-addon, grondige contentanalyse",
            "Rank Math: meeste functies in gratis versie, ingebouwde schemageneratoren, Search Console-integratie",
            "SEOPress: lichtste database-voetafdruk, snelste adminprestaties, goed voor grote catalogi",
            "Alle drie ondersteunen XML-sitemaps, canonical tags, Open Graph en productschema",
          ],
          image: {
            src: "/images/academy/nl/woocommerce-seo-plugins.svg",
            alt: "Functievergelijkingstabel van Yoast, Rank Math en SEOPress voor WooCommerce SEO",
            caption: "Alle drie de plug-ins voldoen aan de belangrijkste SEO-vereisten. Rank Math biedt de meest gratis functies; SEOPress is het lichtst wat betreft databasebelasting.",
          },
          callout: {
            title: "Plugin-Wechsel",
            text: "Voor winkels met meer dan 10.000 producten genereert SEOPress minder databasequery's dan Yoast of Rank Math. Dit verschil wordt merkbaar in de laadtijden van het beheerderspaneel bij het bulksgewijs bewerken van producten.chsel.",
          },
        },
        {
          title: "Database- en hostingoptimalisatie voor SEO",
          content:
            "WooCommerce-prestaties hangen sterk af van je hostingomgeving en database-optimalisatie. Anders dan bij gehoste platforms zoals Shopify draag je de volledige verantwoordelijkheid voor de serversnelheid, die direct invloed heeft op Core Web Vitals en crawl-efficientie.\n\nKies een hostingprovider die server-level caching biedt (Varnish, LiteSpeed Cache of NGINX FastCGI cache), PHP 8.1 of nieuwer, en MySQL of MariaDB met correct afgestemde querycaches. Gedeelde hosting produceert vaak TTFB-waarden boven de 600 milliseconden.\n\nDatabase-optimalisatie wordt steeds belangrijker naarmate je productcatalogus groeit. WooCommerce slaat post-metadata op in de wp_postmeta-tabel, die kan uitgroeien tot miljoenen rijen. WordPress 6.1 introduceerde High-Performance Order Storage (HPOS) dat ordergegevens naar aangepaste tabellen verplaatst.\n\nInstalleer een paginacaching-plugin en een objectcaching-laag (Redis of Memcached). Paginacaching serveert voorgebouwd HTML aan bezoekers en zoekmachinecrawlers, waardoor de serverresponstijd drastisch wordt verminderd.",
        },
        {
          title: "WooCommerce schema-markup en verrijkte resultaten",
          content:
            "Correcte schema-markup stelt Google in staat om verrijkte resultaten voor je producten weer te geven, inclusief prijs, beschikbaarheid, beoordelingen en verzendinformatie direct in de zoekresultaten. WooCommerce bevat standaard geen schema-markup, dus je SEO-plugin of een speciale schema-plugin moet het genereren.\n\nProductschema moet minimaal bevatten: naam, beschrijving, afbeelding, SKU, merk, prijs, valuta, beschikbaarheid en beoordelingen. Voor variabele producten genereer je een Aanbieding voor elke variatie zodat Google het prijsbereik kan tonen.\n\nBreadcrumb-schema helpt Google de hierarchie van je site te begrijpen en kan de URL in zoekresultaten vervangen door een leesbaar breadcrumb-pad.\n\nFAQ-schema op productpagina's kan extra SERP-ruimte veroveren. Als je productpagina's een FAQ-sectie of uitklapbare vraag-en-antwoordpanelen bevatten, markeer ze dan met FAQPage-schema.\n\nLees ook ons onderwerp over [sitesnelheidsoptimalisatie](/academy/site-speed-optimization).",
          tip: "Test je schema-markup op een productpagina, een variabel productpagina en een categoriepagina. Variabele producten produceren vaak schemafouten omdat elke variatie een eigen Aanbieding-element nodig heeft.\n\nOns onderwerp over [gestructureerde data voor producten](/academy/structured-data-for-products) behandelt de implementatie uitgebreid.",
        },
        {
          title: "WooCommerce afbeeldings- en media-optimalisatie",
          content:
            "Productafbeeldingen zijn doorgaans de grootste bestanden op elke e-commercepagina, waardoor beeldoptimalisatie cruciaal is voor Core Web Vitals-prestaties. WooCommerce genereert meerdere afbeeldingsformaten voor elke geuploade productfoto, wat betekent dat een enkel product met vijf afbeeldingen 20 of meer beeldbestanden kan creeren.\n\nConverteer alle productafbeeldingen naar WebP-formaat met een plugin zoals ShortPixel, Imagify of EWWW Image Optimizer. WebP-bestanden zijn 25 tot 35 procent kleiner dan gelijkwaardige JPEG-bestanden zonder zichtbaar kwaliteitsverlies.\n\nImplementeer lazy loading voor productgalerij-afbeeldingen, gerelateerde productcarrousels en alle afbeeldingen onder de vouw. WordPress 5.5+ bevat native lazy loading, maar controleer of het werkt in je WooCommerce-templates. De hoofdproductafbeelding boven de vouw mag niet lazy worden geladen.\n\nStel expliciete breedte- en hoogte-attributen in op alle afbeeldingselementen om Cumulative Layout Shift te voorkomen.",
          items: [
            "Productafbeeldingen converteren naar WebP (25-35% kleiner dan JPEG zonder zichtbaar kwaliteitsverlies)",
            "Galerij- en onder-de-vouw-afbeeldingen lazy laden maar niet de primaire product-heroafbeelding",
            "Expliciete breedte- en hoogte-attributen instellen op alle afbeeldingselementen om CLS te voorkomen",
            "Thumbnails agressief comprimeren aangezien ze op kleine formaten in rasters verschijnen",
          ],
          image: {
            src: "/images/academy/nl/woocommerce-image-pipeline.svg",
            alt: "WooCommerce-pijplijn voor beeldoptimalisatie, van uploaden via WebP-conversie tot luie levering",
            caption: "Elke productafbeelding ondergaat conversie, formaatwijziging en slim laden. Eén product met 5 foto's creëert meer dan 20 serverbestanden.",
          },
          callout: {
            title: "Bild-SEO-Basics",
            text: "Het converteren van JPEG naar WebP verkleint de bestandsgrootte met 25-35% zonder zichtbaar kwaliteitsverlies. Voor een winkel met 5.000 productafbeeldingen kan dit 2-5 GB aan bandbreedte per maand besparen en de LCP-score meetbaar verbeteren",
          },
        },
        {
          title: "WooCommerce sitearchitectuur en interne linking",
          content:
            "WordPress geeft je volledige controle over de informatie-architectuur van je site. Plan je categorietaxonomie voordat je de winkel bouwt, want het herstructureren van categorieen nadat producten zijn geindexeerd betekent het beheren van honderden redirects.\n\nHoud je categoriehierarchie op maximaal drie niveaus: hoofdcategorieen, subcategorieen en sub-subcategorieen. Elk extra niveau verdunt de interne linkwaarde en duwt producten verder van de homepage.\n\nWooCommerce-productpagina's bevatten automatisch gerelateerde producten en cross-sell-secties, die interne links tussen producten bieden. Pas het algoritme voor gerelateerde producten aan met WooCommerce-hooks om ervoor te zorgen dat het werkelijk relevante items toont.\n\nBreadcrumbnavigatie is essentieel voor zowel gebruikers als zoekmachines. Activeer breadcrumbs via je SEO-plugin en configureer ze om je categoriehierarchie te volgen. Creeer een uitgebreide interne linkstructuur buiten de geautomatiseerde widgets om.",
        },
      ],
      navLabels: { previous: "Vorige", next: "Volgende" },
    },
  },
};
