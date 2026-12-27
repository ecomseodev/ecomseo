import type { Locale } from "../../config";
import type { ServicePageProps } from "@/components/service/ServicePageTemplate";

export const linkBuildingData: Record<Locale, ServicePageProps> = {
  en: {
    hero: {
      badge: "Link Building",
      heading: "Profit-Focused Link Building Services for Ecommerce Brands",
      subtitle:
        "You don\u2019t need more random backlinks. You need link building that compounds revenue, grows valuation and turns SEO into a predictable profit lever.",
      ctaText: "Book a Link Building Strategy Call",
    },
    trustBar: "Over 20+ businesses trust us",
    sections: [
      {
        type: "stats",
        badge: "Results",
        heading: "Our Link Building Track Record",
        subtitle: "Real revenue uplifts, not just vanity metrics.",
        stats: [
          { value: "9,000", label: "Links Secured" },
          { value: "900+", label: "Partner Sites" },
          { value: "500+", label: "Happy Clients" },
          { value: "8+", label: "Years of Experience" },
        ],
      },
      {
        type: "benefits",
        badge: "The Methodology",
        heading: "Ecommerce Link Building: From Collections to Revenue",
        subtitle:
          "We don\u2019t start with DR; we start with your P&L.",
        benefits: [
          {
            title: "Content-Led Link Building",
            description:
              "We create linkable assets - data studies, guides, and tools - that earn natural placements from publishers in your niche.",
          },
          {
            title: "Digital PR Outreach",
            description:
              "Strategic outreach to journalists and editors at publications your customers actually read. Real coverage, real authority.",
            href: "/press-release-distribution",
          },
          {
            title: "Resource & Listicle Placement",
            description:
              "We get your products and brand featured in existing \u201Cbest of\u201D lists, resource pages, and roundups that drive referral traffic and link equity.",
          },
          {
            title: "Broken Link Reclamation",
            description:
              "We identify broken links pointing to competitors and redirect that authority to your pages. Free link equity from others\u2019 mistakes.",
          },
          {
            title: "Partner & Supplier Links",
            description:
              "We leverage your existing business relationships - suppliers, distributors, partners - to earn contextual links that Google trusts.",
          },
          {
            title: "LLM-Ready Link Building",
            description:
              "AI Overviews and answer boxes are dominating SERPs. We build links from sources that LLMs cite, ensuring your brand appears in AI-powered search.",
          },
        ],
      },
      {
        type: "process",
        badge: "The Process",
        heading: "A Transparent Process You Can Trust",
        subtitle:
          "Stop guessing where your budget is going. We combine data-driven strategy with manual outreach to deliver links that impact rankings and revenue.",
        process: [
          {
            number: "01",
            title: "Competitor Link Gap Analysis",
            description:
              "We map your competitors\u2019 backlink profiles, identify where they earn authority, and find opportunities they\u2019re missing.",
          },
          {
            number: "02",
            title: "Strategy & Asset Creation",
            description:
              "We build linkable content assets and outreach campaigns tailored to your niche, products, and target publications.",
          },
          {
            number: "03",
            title: "Manual Outreach & Placement",
            description:
              "Real emails to real editors. No automated spam. Every placement is vetted for relevance, authority, and traffic potential.",
          },
          {
            number: "04",
            title: "Reporting & Iteration",
            description:
              "Monthly reports showing every link earned, domain metrics, and ranking impact. We iterate based on what\u2019s moving the needle.",
          },
        ],
      },
      {
        type: "caseStudies",
        badge: "Case Studies",
        heading: "Client Results From Our Link Building Campaigns",
        subtitle: "Two recent examples of what strategic link building delivers.",
        caseStudies: [
          {
            badge: "Fashion · Link Building",
            title: "150 Referring Domains in 6 Months",
            image: "/images/framer/fyAPXyjHaJjly5rybkvJY6xZQkQ.png",
            metrics: [
              { value: "150+", label: "New Referring Domains" },
              { value: "+89%", label: "Organic Traffic" },
              { value: "6 mo", label: "Timeframe" },
            ],
            quote: "EcomSEO’s link building program transformed our domain authority and drove a measurable revenue uplift within two quarters.",
            quoteAuthor: "Head of Marketing, Fashion Ecommerce Brand",
            href: "/cases",
          },
          {
            badge: "B2B SaaS · Authority Building",
            title: "Domain Rating From 25 to 58",
            image: "/images/framer/dsId62uNnnWBWAr5Vi1Z5UqiQ.png",
            metrics: [
              { value: "DR 58", label: "Domain Rating" },
              { value: "+214%", label: "Organic Revenue" },
              { value: "9 mo", label: "Timeframe" },
            ],
            quote: "We went from invisible to ranking on page one for our most competitive terms. The ROI has been incredible.",
            quoteAuthor: "CEO, B2B Ecommerce Platform",
            href: "/cases",
          },
        ],
        ctaText: "View All Case Studies",
        ctaHref: "/cases",
      },
      {
        type: "tips",
        badge: "Expert Insights",
        heading: "7 Link Building Tips From Our Team",
        subtitle: "After securing 9,000+ links for ecommerce brands, these are the highest-impact tactics we recommend.",
        tips: [
          {
            number: "01",
            title: "Prioritize Relevance Over Domain Rating",
            body: "A DR 35 link from a niche-relevant publication in your industry will outperform a DR 80 link from a generic site every time. Google values topical relevance more than raw authority. Focus your outreach on sites your customers actually read.",
            href: "/academy/backlink-fundamentals-for-ecommerce",
            hrefLabel: "Backlink fundamentals guide",
          },
          {
            number: "02",
            title: "Build Links to Category Pages, Not Just the Homepage",
            body: "Most link building campaigns target the homepage. But your category pages are where the revenue is. Create linkable assets that naturally point to your collection pages, comparison guides, data studies, and industry roundups that reference your product categories.",
          },
          {
            number: "03",
            title: "Create Data-Driven Linkable Assets",
            body: "Original research, surveys, and data studies earn 5-10x more links than generic guest posts. Survey your customers, analyze industry trends, or compile proprietary data into visual reports that journalists and bloggers want to cite.",
          },
          {
            number: "04",
            title: "Leverage Your Existing Business Relationships",
            body: "Suppliers, distributors, partners, and industry associations you already work with are low-hanging fruit for contextual links. Ask for a retailer listing, co-create content, or offer a testimonial in exchange for a link back to your store.",
          },
          {
            number: "05",
            title: "Monitor Competitors\u2019 New Backlinks Weekly",
            body: "Set up alerts for competitors\u2019 new backlinks in Ahrefs or SEMrush. When a competitor earns a link from a relevant publication, that\u2019s a signal the site is open to linking to stores like yours. Reach out with a better angle.",
            href: "/blog/off-page-seo-for-ecommerce",
            hrefLabel: "Off-page SEO guide",
          },
          {
            number: "06",
            title: "Reclaim Broken Links Pointing to Competitors",
            body: "Use Ahrefs\u2019 broken backlink report to find links pointing to competitors\u2019 404 pages. Reach out to those sites with your equivalent page as a replacement. It\u2019s free link equity from someone else\u2019s neglect.",
          },
          {
            number: "07",
            title: "Build Links From Sources LLMs Cite",
            body: "AI Overviews and ChatGPT pull from authoritative sources. Get your brand mentioned on Wikipedia-cited sources, .edu sites, industry directories, and major publications. These links compound in both traditional and AI-powered search.",
          },
        ],
      },
      {
        type: "richText",
        badge: "Link Building Insights",
        heading: "Link Building vs Digital PR for Ecommerce",
        subtitle: "Both earn links. But the strategy, execution, and outcomes differ in ways that matter for ecommerce brands.",
        richTextBlocks: [
          {
            heading: "When Link Building Is the Right Fit",
            body: "Traditional link building focuses on acquiring contextual backlinks from relevant websites through outreach, content creation, and relationship building. It\u2019s ideal for building topical authority around specific product categories, improving rankings for commercial keywords, and creating a steady pipeline of referring domains. For ecommerce brands, link building to category and product pages directly impacts revenue-generating rankings.",
          },
          {
            heading: "When Digital PR Takes the Lead",
            body: "Digital PR focuses on earning media coverage and links from high-authority publications through newsworthy stories, data studies, and expert commentary. It\u2019s best for brand awareness, earning high-DR links at scale, and building trust signals that influence both traditional rankings and AI-powered search results. The best ecommerce link building strategies combine both approaches, targeted outreach for commercial pages and digital PR for brand authority.",
          },
        ],
      },
      {
        type: "richText",
        badge: "Why Specialized Link Building",
        heading: "Why Ecommerce Stores Need Specialized Link Building",
        subtitle: "Generic link building agencies treat every site the same. Ecommerce stores have unique challenges that demand a different approach.",
        richTextBlocks: [
          {
            heading: "What Makes Ecommerce Link Building Different",
            body: "Ecommerce stores need links to category pages and product pages, not just blog posts. The challenge is that these commercial pages are inherently harder to earn links to because they\u2019re transactional, not informational. You need a team that understands how to create supporting content that earns links and passes authority to your money pages through strategic internal linking. Additionally, ecommerce link building must account for seasonal trends, product launches, and competitive landscapes that shift constantly.",
          },
        ],
      },
      {
        type: "team",
        badge: "The Team",
        heading: "Who Does the Work",
        teamLead: {
          name: "Fabian van Til",
          role: "Strategy & Innovation",
          bio: "Fabian runs the link building strategy for every client. He has spent the last 8 years doing SEO exclusively for ecommerce - fashion, health, beauty, home goods. He decides which links to pursue and which to skip.",
          image: "/images/framer/fabian-van-til-new.jpeg",
          linkedin: "https://www.linkedin.com/in/fabianvantil/",
        },
        teamMembers: [
          {
            name: "Martinijan Trajkovski",
            role: "Co-Founder & Head of Strategy",
            bio: "Martinijan handles outreach and placement. He has personally secured 9,000+ links for ecommerce clients across European and US markets. He also runs our digital PR campaigns.",
            image: "/images/framer/CBAq5E76Hb1mj6ehAOixPYBjN1w.png",
            linkedin: "https://mk.linkedin.com/in/martinijan-trajkovski-7678b6bb",
          },
          {
            name: "Gjorgi Jovev",
            role: "Content, Link Building & PR",
            bio: "Gjorgi crafts linkable content assets and coordinates link building and PR outreach. He specializes in data studies, guides, and editorial content that earns links from authoritative publications, plus digital PR campaigns.",
            image: "/images/framer/gjorgi-jovev.png",
            linkedin: "https://www.linkedin.com/in/gjorgi-jovev/",
          },
        ],
      },
      {
        type: "deliverables",
        badge: "What You Get",
        heading: "What You Get in the First 90 Days",
        deliverables: [
          { title: "Link Gap Analysis", description: "Full competitor backlink audit with opportunity mapping" },
          { title: "Outreach Campaigns", description: "Targeted placements in your niche publications" },
          { title: "Content Assets", description: "Linkable guides, data studies, and tools" },
          { title: "Monthly Reports", description: "Every link earned, every metric tracked, every month" },
          { title: "Digital PR Strategy", description: "Newsworthy angles and media outreach plan" },
          { title: "Broken Link Reclamation", description: "Competitor broken link audit and outreach" },
          { title: "Partner Link Outreach", description: "Leveraging your existing business relationships" },
          { title: "Internal Linking Audit", description: "Maximizing authority flow to revenue pages" },
        ],
      },
    ],
    faqs: {
      items: [
        {
          question: "What is SEO Link Building exactly?",
          answer:
            "SEO link building is the practice of getting relevant, high-quality websites to link to your pages in a way that helps you rank higher for target keywords, earn more organic traffic, and build trust - all without putting your domain at risk. It\u2019s focused, intentional, and aligned with your overall [ecommerce SEO strategy](/ecommerce-seo). Our [off-page SEO for ecommerce guide](/blog/off-page-seo-for-ecommerce) covers the fundamentals in detail.",
        },
        {
          question: "What are the main methods of link building you use?",
          answer:
            "We use a mix of content-led link building & digital PR, resource/listicle outreach, broken link building, partner/supplier collaborations, and safe editorial guest posting. The exact mix depends on your niche, and our [content writing team](/content-writing) creates the linkable assets that power these campaigns.",
        },
        {
          question: "How fast will we see results?",
          answer:
            "It depends on your starting authority, competitiveness, and [technical SEO](/ecommerce-seo-services). Typically, clients start seeing meaningful movement on priority terms within a few months, with compounding gains as links and content snowball. We\u2019ll set realistic expectations before we start.",
        },
        {
          question: "Do you guarantee specific DR or DA scores?",
          answer:
            "No. Domain metrics are indicators, not goals. We focus on links that drive rankings and revenue. A DR 40 link from a relevant industry publication often outperforms a DR 80 link from a generic site.",
        },
        {
          question: "How do you vet link placements?",
          answer:
            "Every placement is manually reviewed for relevance, organic traffic, domain authority, and editorial quality. We never use PBNs, link farms, or automated outreach. Your brand reputation is as important to us as your rankings.",
        },
        {
          question: "Can link building work for ecommerce specifically?",
          answer:
            "Absolutely. Ecommerce link building requires a different approach than SaaS or local business. We build links to category pages, product pages, and supporting content that directly impacts commercial rankings and revenue. Explore our [backlink fundamentals for ecommerce](/academy/backlink-fundamentals-for-ecommerce) to learn how we approach it.",
        },
      ],
      miniCta: {
        heading: "Ready to Build Authority That Prints Revenue?",
        subtitle:
          "If you\u2019re serious about turning link building into a profit lever for your ecommerce brand, let\u2019s talk.",
      },
    },
  },
  de: {
    hero: {
      badge: "Linkaufbau",
      heading: "Profitorientierter Linkaufbau f\u00FCr Ecommerce-Marken",
      subtitle:
        "Sie brauchen nicht mehr zuf\u00E4llige Backlinks. Sie brauchen Linkaufbau, der Ums\u00E4tze steigert, Bewertungen erh\u00F6ht und SEO in einen planbaren Gewinnhebel verwandelt.",
      ctaText: "Linkaufbau-Strategiegespr\u00E4ch buchen",
    },
    trustBar: "\u00DCber 20 Unternehmen vertrauen uns",
    sections: [
      {
        type: "stats",
        badge: "Ergebnisse",
        heading: "Unsere Linkaufbau-Ergebnisse im \u00DCberblick",
        subtitle: "Echte Umsatzsteigerungen, nicht nur Eitelkeitsmetriken.",
        stats: [
          { value: "9.000", label: "Gesicherte Links" },
          { value: "900+", label: "Partnerseiten" },
          { value: "500+", label: "Zufriedene Kunden" },
          { value: "8+", label: "Jahre Erfahrung" },
        ],
      },
      {
        type: "benefits",
        badge: "Die Methodik",
        heading: "Ecommerce-Linkaufbau: Von Kategorien zu Umsatz",
        subtitle:
          "Wir beginnen nicht mit DR - wir beginnen mit Ihrer GuV.",
        benefits: [
          {
            title: "Content-basierter Linkaufbau",
            description:
              "Wir erstellen verlinkbare Assets - Datenstudien, Leitf\u00E4den und Tools - die nat\u00FCrliche Platzierungen von Publishern in Ihrer Nische verdienen.",
          },
          {
            title: "Digitale PR-Outreach",
            description:
              "Strategische Ansprache von Journalisten und Redakteuren bei Publikationen, die Ihre Kunden tats\u00E4chlich lesen. Echte Berichterstattung, echte Autorit\u00E4t.",
            href: "/press-release-distribution",
          },
          {
            title: "Ressourcen- & Listicle-Platzierungen",
            description:
              "Wir bringen Ihre Produkte und Marke in bestehende \u201EBeste\u201C-Listen, Ressourcenseiten und Roundups, die Referral-Traffic und Link-Equity liefern.",
          },
          {
            title: "Broken-Link-Reclamation",
            description:
              "Wir identifizieren defekte Links, die auf Wettbewerber zeigen, und leiten diese Autorit\u00E4t auf Ihre Seiten um. Kostenlose Link-Equity aus den Fehlern anderer.",
          },
          {
            title: "Partner- & Lieferantenlinks",
            description:
              "Wir nutzen Ihre bestehenden Gesch\u00E4ftsbeziehungen - Lieferanten, Distributoren, Partner - um kontextuelle Links zu verdienen, denen Google vertraut.",
          },
          {
            title: "LLM-optimierter Linkaufbau",
            description:
              "AI Overviews und Answer Boxes bestimmen zunehmend die SERPs. Wir bauen Links von Quellen auf, die LLMs zitieren, damit Ihre Marke in KI-gest\u00FCtzter Suche erscheint.",
          },
        ],
      },
      {
        type: "process",
        badge: "Der Prozess",
        heading: "Ein transparenter Prozess, dem Sie vertrauen k\u00F6nnen",
        subtitle:
          "Schluss mit R\u00E4tselraten, wohin Ihr Budget flie\u00DFt. Wir kombinieren datengetriebene Strategie mit manueller Outreach, um Links zu liefern, die wirklich etwas bewegen.",
        process: [
          {
            number: "01",
            title: "Wettbewerber-Link-Gap-Analyse",
            description:
              "Wir kartieren die Backlink-Profile Ihrer Wettbewerber, identifizieren deren Autorit\u00E4tsquellen und finden Chancen, die sie verpassen.",
          },
          {
            number: "02",
            title: "Strategie & Asset-Erstellung",
            description:
              "Wir erstellen verlinkbare Content-Assets und Outreach-Kampagnen, zugeschnitten auf Ihre Nische, Produkte und Zielpublikationen.",
          },
          {
            number: "03",
            title: "Manuelle Outreach & Platzierung",
            description:
              "Echte E-Mails an echte Redakteure. Kein automatisierter Spam. Jede Platzierung wird auf Relevanz, Autorit\u00E4t und Traffic-Potenzial gepr\u00FCft.",
          },
          {
            number: "04",
            title: "Reporting & Iteration",
            description:
              "Monatliche Berichte mit jedem verdienten Link, Domain-Metriken und Ranking-Auswirkungen. Wir iterieren basierend auf dem, was wirklich wirkt.",
          },
        ],
      },
      {
        type: "caseStudies",
        badge: "Fallstudien",
        heading: "Kundenbeispiele aus unserer Linkaufbau-Arbeit",
        subtitle: "Ausgewählte Projekte mit messbaren Ergebnissen aus verschiedenen Branchen.",
        caseStudies: [
          {
            badge: "Fashion · Linkaufbau",
            title: "150 Referring Domains in 6 Monaten",
            image: "/images/framer/fyAPXyjHaJjly5rybkvJY6xZQkQ.png",
            metrics: [
              { value: "150+", label: "Neue Referring Domains" },
              { value: "+89 %", label: "Organischer Traffic" },
              { value: "6 Mo.", label: "Zeitraum" },
            ],
            quote: "Das Linkaufbau-Programm von EcomSEO hat unsere Domain-Autorität transformiert und innerhalb von zwei Quartalen einen messbaren Umsatzanstieg erzielt.",
            quoteAuthor: "Marketingleiter, Fashion-Ecommerce-Marke",
            href: "/cases",
          },
          {
            badge: "B2B SaaS · Autoritätsaufbau",
            title: "Domain Rating von 25 auf 58",
            image: "/images/framer/dsId62uNnnWBWAr5Vi1Z5UqiQ.png",
            metrics: [
              { value: "DR 58", label: "Domain Rating" },
              { value: "+214 %", label: "Organischer Umsatz" },
              { value: "9 Mo.", label: "Zeitraum" },
            ],
            quote: "Wir sind von unsichtbar zu Seite-1-Rankings für unsere wettbewerbsintensivsten Begriffe gegangen. Der ROI war unglaublich.",
            quoteAuthor: "CEO, B2B-Ecommerce-Plattform",
            href: "/cases",
          },
        ],
        ctaText: "Alle Fallstudien ansehen",
        ctaHref: "/cases",
      },
      {
        type: "tips",
        badge: "Experten-Insights",
        heading: "7 Linkaufbau-Tipps von unserem Team",
        subtitle: "Nach über 9.000 gesicherten Links für Ecommerce-Marken sind dies die wirkungsvollsten Taktiken, die wir empfehlen.",
        tips: [
          {
            number: "01",
            title: "Relevanz vor Domain Rating priorisieren",
            body: "Ein DR-35-Link von einer nischenrelevanten Publikation in Ihrer Branche übertrifft jedes Mal einen DR-80-Link von einer generischen Seite. Google bewertet thematische Relevanz höher als reine Autorität. Konzentrieren Sie Ihre Outreach auf Seiten, die Ihre Kunden tatsächlich lesen.",
            href: "/academy/backlink-fundamentals-for-ecommerce",
            hrefLabel: "Backlink-Grundlagen-Leitfaden",
          },
          {
            number: "02",
            title: "Links zu Kategorie-Seiten aufbauen, nicht nur zur Startseite",
            body: "Die meisten Linkaufbau-Kampagnen zielen auf die Startseite. Aber Ihre Kategorie-Seiten sind die Umsatzbringer. Erstellen Sie verlinkbare Assets, die natürlich auf Ihre Kollektionsseiten verweisen, Vergleichsleitfäden, Datenstudien und Branchen-Roundups.",
          },
          {
            number: "03",
            title: "Datengetriebene verlinkbare Assets erstellen",
            body: "Originalstudien, Umfragen und Datenstudien verdienen 5-10x mehr Links als generische Gastbeiträge. Befragen Sie Ihre Kunden, analysieren Sie Branchentrends oder kompilieren Sie proprietäre Daten in visuelle Reports, die Journalisten und Blogger zitieren möchten.",
          },
          {
            number: "04",
            title: "Bestehende Geschäftsbeziehungen nutzen",
            body: "Lieferanten, Distributoren, Partner und Branchenverbände, mit denen Sie bereits zusammenarbeiten, sind Low-Hanging-Fruit für kontextuelle Links. Bitten Sie um einen Händlereintrag, co-kreieren Sie Content oder bieten Sie ein Testimonial im Austausch für einen Link an.",
          },
          {
            number: "05",
            title: "Neue Backlinks der Wettbewerber wöchentlich überwachen",
            body: "Richten Sie Alerts für neue Backlinks Ihrer Wettbewerber in Ahrefs oder SEMrush ein. Wenn ein Wettbewerber einen Link von einer relevanten Publikation erhält, ist das ein Signal, dass die Seite offen für Links zu Shops wie Ihrem ist.",
            href: "/blog/off-page-seo-for-ecommerce",
            hrefLabel: "Off-Page-SEO-Leitfaden",
          },
          {
            number: "06",
            title: "Broken Links zu Wettbewerbern zurückgewinnen",
            body: "Nutzen Sie den Broken-Backlink-Report von Ahrefs, um Links zu 404-Seiten von Wettbewerbern zu finden. Kontaktieren Sie diese Seiten mit Ihrer äquivalenten Seite als Ersatz. Kostenlose Link-Equity aus der Nachlässigkeit anderer.",
          },
          {
            number: "07",
            title: "Links von Quellen aufbauen, die LLMs zitieren",
            body: "AI Overviews und ChatGPT ziehen aus autoritären Quellen. Lassen Sie Ihre Marke auf Wikipedia-zitierten Quellen, .edu-Seiten, Branchenverzeichnissen und großen Publikationen erwähnen. Diese Links verstärken sich sowohl in traditioneller als auch KI-gestützter Suche.",
          },
        ],
      },
      {
        type: "richText",
        badge: "Linkaufbau-Insights",
        heading: "Linkaufbau vs. Digitale PR für Ecommerce",
        subtitle: "Beide verdienen Links. Aber Strategie, Umsetzung und Ergebnisse unterscheiden sich auf für Ecommerce-Marken relevante Weise.",
        richTextBlocks: [
          {
            heading: "Wann Linkaufbau die richtige Wahl ist",
            body: "Traditioneller Linkaufbau konzentriert sich auf den Erwerb kontextueller Backlinks von relevanten Websites durch Outreach, Content-Erstellung und Beziehungsaufbau. Er ist ideal, um thematische Autorität rund um bestimmte Produktkategorien aufzubauen, Rankings für kommerzielle Keywords zu verbessern und eine stetige Pipeline von Referring Domains zu schaffen. Für Ecommerce-Marken wirkt sich Linkaufbau zu Kategorie- und Produktseiten direkt auf umsatzgenerierende Rankings aus.",
          },
          {
            heading: "Wann digitale PR die Führung übernimmt",
            body: "Digitale PR konzentriert sich darauf, Medienberichterstattung und Links von hochautoritären Publikationen durch berichtenswerte Stories, Datenstudien und Expertenkommentare zu verdienen. Sie eignet sich am besten für Markenbekanntheit, das Verdienen von High-DR-Links im großen Stil und den Aufbau von Vertrauenssignalen. Die besten Ecommerce-Linkaufbau-Strategien kombinieren beide Ansätze, gezielte Outreach für kommerzielle Seiten und digitale PR für Markenautorität.",
          },
        ],
      },
      {
        type: "richText",
        badge: "Warum spezialisierter Linkaufbau",
        heading: "Warum Ecommerce-Shops spezialisierten Linkaufbau brauchen",
        subtitle: "Generische Linkaufbau-Agenturen behandeln jede Seite gleich. Ecommerce-Shops haben einzigartige Herausforderungen, die einen anderen Ansatz erfordern.",
        richTextBlocks: [
          {
            heading: "Was Ecommerce-Linkaufbau anders macht",
            body: "Ecommerce-Shops brauchen Links zu Kategorie- und Produktseiten, nicht nur zu Blogbeiträgen. Die Herausforderung besteht darin, dass diese kommerziellen Seiten inhärent schwieriger zu verlinken sind, weil sie transaktional und nicht informativ sind. Sie brauchen ein Team, das versteht, wie man unterstützenden Content erstellt, der Links verdient und Autorität über strategische interne Verlinkung an Ihre Geldseiten weiterleitet. Darüber hinaus muss Ecommerce-Linkaufbau saisonale Trends, Produkteinführungen und sich ständig verändernde Wettbewerbslandschaften berücksichtigen.",
          },
        ],
      },
      {
        type: "team",
        badge: "Das Team",
        heading: "Wer die Arbeit macht",
        teamLead: {
          name: "Fabian van Til",
          role: "Strategie & Innovation",
          bio: "Fabian leitet die strategische Planung aller Linkaufbau-Projekte. Mit über 8 Jahren E-Commerce-SEO-Erfahrung in Mode, Gesundheit, Beauty und Wohnen entwickelt er Strategien, die direkt auf Umsatzziele einzahlen.",
          image: "/images/framer/fabian-van-til-new.jpeg",
          linkedin: "https://www.linkedin.com/in/fabianvantil/",
        },
        teamMembers: [
          {
            name: "Martinijan Trajkovski",
            role: "Co-Founder & Head of Strategy",
            bio: "Martinijan verantwortet Linkakquise und digitale PR im großen Stil. Er baut Backlink-Profile auf, die bei wettbewerbsintensiven E-Commerce-Keywords in europäischen und US-Märkten den Unterschied machen. Über 9.000 gesicherte Links.",
            image: "/images/framer/CBAq5E76Hb1mj6ehAOixPYBjN1w.png",
            linkedin: "https://mk.linkedin.com/in/martinijan-trajkovski-7678b6bb",
          },
          {
            name: "Gjorgi Jovev",
            role: "Content, Linkaufbau & PR",
            bio: "Erstellt verlinkbare Content-Assets und koordiniert Linkaufbau und PR-Outreach. Spezialisiert auf Datenstudien, Leitfäden und redaktionelle Inhalte, die Links von autoritären Publikationen verdienen, plus digitale PR-Kampagnen.",
            image: "/images/framer/gjorgi-jovev.png",
            linkedin: "https://www.linkedin.com/in/gjorgi-jovev/",
          },
        ],
      },
      {
        type: "deliverables",
        badge: "Was Sie erhalten",
        heading: "Was Sie in den ersten 90 Tagen erhalten",
        deliverables: [
          { title: "Link-Gap-Analyse", description: "Vollständiges Wettbewerber-Backlink-Audit mit Chancen-Mapping" },
          { title: "Outreach-Kampagnen", description: "Gezielte Platzierungen in Ihren Nischen-Publikationen" },
          { title: "Content-Assets", description: "Verlinkbare Leitfäden, Datenstudien und Tools" },
          { title: "Monatliche Berichte", description: "Jeder verdiente Link, jede Metrik, jeden Monat" },
          { title: "Digitale PR-Strategie", description: "Berichtenswerte Aufhänger und Medien-Outreach-Plan" },
          { title: "Broken-Link-Reclamation", description: "Wettbewerber-Broken-Link-Audit und Outreach" },
          { title: "Partner-Link-Outreach", description: "Nutzung Ihrer bestehenden Geschäftsbeziehungen" },
          { title: "Internes Linking-Audit", description: "Maximierung des Autoritätsflusses zu Umsatzseiten" },
        ],
      },
    ],
    faqs: {
      items: [
        {
          question: "Was genau ist SEO-Linkaufbau?",
          answer:
            "SEO-Linkaufbau ist die Praxis, relevante, hochwertige Websites dazu zu bringen, auf Ihre Seiten zu verlinken - so, dass Sie f\u00FCr Ziel-Keywords besser ranken, mehr organischen Traffic erzielen und Vertrauen aufbauen, ohne Ihre Domain zu gef\u00E4hrden. Es ist fokussiert, zielgerichtet und auf Ihre gesamte SEO-Strategie abgestimmt. Unser [Leitfaden zu Off-Page-SEO f\u00FCr E-Commerce](/blog/off-page-seo-for-ecommerce) behandelt die Grundlagen im Detail.",
        },
        {
          question: "Welche Linkaufbau-Methoden nutzen Sie haupts\u00E4chlich?",
          answer:
            "Wir verwenden eine Mischung aus Content-basiertem Linkaufbau und digitaler PR, Ressourcen-/Listicle-Outreach, Broken-Link-Building, Partner-/Lieferantenkooperationen und sicheren redaktionellen Gastbeitr\u00E4gen. Der genaue Mix h\u00E4ngt von Ihrer Nische ab.",
        },
        {
          question: "Wie schnell sehen wir Ergebnisse?",
          answer:
            "Das h\u00E4ngt von Ihrer bestehenden Autorit\u00E4t, dem Wettbewerb und der [technischen SEO](/ecommerce-seo-services) ab. Typischerweise sehen Kunden innerhalb weniger Monate bedeutsame Bewegung bei Priorit\u00E4ts-Keywords, mit wachsendem Effekt, wenn Links und Content sich summieren. Wir setzen realistische Erwartungen, bevor wir starten.",
        },
        {
          question: "Garantieren Sie bestimmte DR- oder DA-Werte?",
          answer:
            "Nein. Domain-Metriken sind Indikatoren, keine Ziele. Wir fokussieren uns auf Links, die Rankings und Umsatz treiben. Ein DR-40-Link von einer relevanten Branchenpublikation \u00FCbertrifft oft einen DR-80-Link von einer generischen Seite.",
        },
        {
          question: "Wie pr\u00FCfen Sie Link-Platzierungen?",
          answer:
            "Jede Platzierung wird manuell auf Relevanz, organischen Traffic, Domain-Autorit\u00E4t und redaktionelle Qualit\u00E4t gepr\u00FCft. Wir verwenden niemals PBNs, Linkfarmen oder automatisierte Outreach. Ihre Markenreputation ist uns genauso wichtig wie Ihre Rankings.",
        },
        {
          question: "Funktioniert Linkaufbau speziell f\u00FCr Ecommerce?",
          answer:
            "Absolut. Ecommerce-Linkaufbau erfordert einen anderen Ansatz als SaaS oder lokale Unternehmen. Wir bauen Links zu Kategorie-Seiten, Produktseiten und unterst\u00FCtzendem Content auf, die kommerzielle Rankings und Ums\u00E4tze direkt beeinflussen. Entdecken Sie unsere [Backlink-Grundlagen f\u00FCr E-Commerce](/academy/backlink-fundamentals-for-ecommerce).",
        },
      ],
      miniCta: {
        heading: "Bereit, Autorit\u00E4t aufzubauen, die Umsatz druckt?",
        subtitle:
          "Wenn Sie es ernst meinen, Linkaufbau in einen Gewinnhebel f\u00FCr Ihre Ecommerce-Marke zu verwandeln, lassen Sie uns sprechen.",
      },
    },
  },
  fr: {
    hero: {
      badge: "Link Building",
      heading: "Link Building orient\u00E9 profit pour les marques ecommerce",
      subtitle:
        "Vous n\u2019avez pas besoin de backlinks al\u00E9atoires. Vous avez besoin d\u2019un link building qui fait cro\u00EEtre le chiffre d\u2019affaires, augmente la valorisation et transforme le SEO en levier de profit pr\u00E9visible.",
      ctaText: "R\u00E9server un appel strat\u00E9gique link building",
    },
    trustBar: "Plus de 20 entreprises nous font confiance",
    sections: [
      {
        type: "stats",
        badge: "R\u00E9sultats",
        heading: "Nos r\u00E9sultats en link building",
        subtitle: "De vraies augmentations de revenus, pas des m\u00E9triques de vanit\u00E9.",
        stats: [
          { value: "9 000", label: "Liens obtenus" },
          { value: "900+", label: "Sites partenaires" },
          { value: "500+", label: "Clients satisfaits" },
          { value: "8+", label: "Ann\u00E9es d\u2019exp\u00E9rience" },
        ],
      },
      {
        type: "benefits",
        badge: "La m\u00E9thodologie",
        heading: "Link building ecommerce : des collections au chiffre d\u2019affaires",
        subtitle:
          "Nous ne commen\u00E7ons pas par le DR - nous commen\u00E7ons par votre P&L.",
        benefits: [
          {
            title: "Link building bas\u00E9 sur le contenu",
            description:
              "Nous cr\u00E9ons des assets linkables - \u00E9tudes de donn\u00E9es, guides et outils - qui g\u00E9n\u00E8rent des placements naturels aupr\u00E8s des \u00E9diteurs de votre niche.",
          },
          {
            title: "Outreach RP digital",
            description:
              "Approche strat\u00E9gique de journalistes et r\u00E9dacteurs dans des publications que vos clients lisent r\u00E9ellement. Une vraie couverture, une vraie autorit\u00E9.",
            href: "/press-release-distribution",
          },
          {
            title: "Placement en ressources & listicles",
            description:
              "Nous faisons figurer vos produits et votre marque dans les listes \u00AB meilleurs de \u00BB, pages de ressources et roundups qui g\u00E9n\u00E8rent du trafic r\u00E9f\u00E9rent et de l\u2019\u00E9quit\u00E9 de liens.",
          },
          {
            title: "R\u00E9cup\u00E9ration de liens cass\u00E9s",
            description:
              "Nous identifions les liens cass\u00E9s pointant vers vos concurrents et redirigeons cette autorit\u00E9 vers vos pages. De l\u2019\u00E9quit\u00E9 de liens gratuite gr\u00E2ce aux erreurs des autres.",
          },
          {
            title: "Liens partenaires & fournisseurs",
            description:
              "Nous exploitons vos relations commerciales existantes - fournisseurs, distributeurs, partenaires - pour obtenir des liens contextuels auxquels Google fait confiance.",
          },
          {
            title: "Link building pr\u00EAt pour les LLM",
            description:
              "Les AI Overviews et answer boxes dominent les SERPs. Nous construisons des liens depuis des sources que les LLM citent, pour que votre marque apparaisse dans la recherche aliment\u00E9e par l\u2019IA.",
          },
        ],
      },
      {
        type: "process",
        badge: "Le processus",
        heading: "Un processus transparent auquel vous pouvez faire confiance",
        subtitle:
          "Arr\u00EAtez de deviner o\u00F9 va votre budget. Nous combinons strat\u00E9gie data-driven et outreach manuelle pour livrer des liens qui font vraiment bouger les choses.",
        process: [
          {
            number: "01",
            title: "Analyse du gap de liens concurrentiel",
            description:
              "Nous cartographions les profils de backlinks de vos concurrents, identifions d\u2019o\u00F9 ils tirent leur autorit\u00E9, et trouvons les opportunit\u00E9s qu\u2019ils manquent.",
          },
          {
            number: "02",
            title: "Strat\u00E9gie & cr\u00E9ation d\u2019assets",
            description:
              "Nous construisons des assets de contenu linkables et des campagnes d\u2019outreach adapt\u00E9es \u00E0 votre niche, vos produits et vos publications cibles.",
          },
          {
            number: "03",
            title: "Outreach manuelle & placement",
            description:
              "De vrais emails \u00E0 de vrais r\u00E9dacteurs. Pas de spam automatis\u00E9. Chaque placement est v\u00E9rifi\u00E9 pour la pertinence, l\u2019autorit\u00E9 et le potentiel de trafic.",
          },
          {
            number: "04",
            title: "Reporting & it\u00E9ration",
            description:
              "Rapports mensuels montrant chaque lien obtenu, les m\u00E9triques de domaine et l\u2019impact sur les rankings. Nous it\u00E9rons en fonction de ce qui fonctionne.",
          },
        ],
      },
      {
        type: "caseStudies",
        badge: "Études de cas",
        heading: "R\u00e9sultats clients de notre travail en link building",
        subtitle: "Boutiques r\u00e9elles, chiffres v\u00e9rifi\u00e9s. Voici le link building strat\u00e9gique en action.",
        caseStudies: [
          {
            badge: "Mode · Link Building",
            title: "150 domaines référents en 6 mois",
            image: "/images/framer/fyAPXyjHaJjly5rybkvJY6xZQkQ.png",
            metrics: [
              { value: "150+", label: "Nouveaux domaines référents" },
              { value: "+89 %", label: "Trafic organique" },
              { value: "6 mois", label: "Délai" },
            ],
            quote: "Le programme de link building d\u2019EcomSEO a transformé notre autorité de domaine et généré une hausse mesurable du chiffre d\u2019affaires en deux trimestres.",
            quoteAuthor: "Directeur marketing, marque de mode ecommerce",
            href: "/cases",
          },
          {
            badge: "B2B SaaS · Construction d\u2019autorité",
            title: "Domain Rating de 25 à 58",
            image: "/images/framer/dsId62uNnnWBWAr5Vi1Z5UqiQ.png",
            metrics: [
              { value: "DR 58", label: "Domain Rating" },
              { value: "+214 %", label: "Chiffre d\u2019affaires organique" },
              { value: "9 mois", label: "Délai" },
            ],
            quote: "Nous sommes passés d\u2019invisibles à la première page pour nos termes les plus compétitifs. Le ROI a été incroyable.",
            quoteAuthor: "CEO, plateforme ecommerce B2B",
            href: "/cases",
          },
        ],
        ctaText: "Voir toutes les études de cas",
        ctaHref: "/cases",
      },
      {
        type: "tips",
        badge: "Conseils d\u2019experts",
        heading: "7 conseils de link building de notre équipe",
        subtitle: "Après avoir obtenu plus de 9 000 liens pour des marques ecommerce, voici les tactiques les plus impactantes que nous recommandons.",
        tips: [
          {
            number: "01",
            title: "Priorisez la pertinence plutôt que le Domain Rating",
            body: "Un lien DR 35 d\u2019une publication pertinente dans votre secteur surpassera un lien DR 80 d\u2019un site générique à chaque fois. Google valorise la pertinence thématique plus que l\u2019autorité brute. Concentrez votre outreach sur les sites que vos clients lisent réellement.",
            href: "/academy/backlink-fundamentals-for-ecommerce",
            hrefLabel: "Guide des fondamentaux du backlinking",
          },
          {
            number: "02",
            title: "Construisez des liens vers les pages catégories, pas seulement l\u2019accueil",
            body: "La plupart des campagnes de link building ciblent la page d\u2019accueil. Mais vos pages catégories sont là où se trouve le chiffre d\u2019affaires. Créez des assets linkables qui pointent naturellement vers vos pages collection, guides comparatifs, études de données et roundups sectoriels.",
          },
          {
            number: "03",
            title: "Créez des assets linkables basés sur les données",
            body: "Les recherches originales, les enquêtes et les études de données génèrent 5 à 10 fois plus de liens que les articles invités génériques. Interrogez vos clients, analysez les tendances du secteur ou compilez des données propriétaires en rapports visuels que les journalistes et blogueurs veulent citer.",
          },
          {
            number: "04",
            title: "Exploitez vos relations commerciales existantes",
            body: "Les fournisseurs, distributeurs, partenaires et associations professionnelles avec lesquels vous travaillez déjà sont des opportunités faciles pour des liens contextuels. Demandez un listing revendeur, co-créez du contenu ou offrez un témoignage en échange d\u2019un lien.",
          },
          {
            number: "05",
            title: "Surveillez les nouveaux backlinks des concurrents chaque semaine",
            body: "Configurez des alertes pour les nouveaux backlinks de vos concurrents dans Ahrefs ou SEMrush. Quand un concurrent obtient un lien d\u2019une publication pertinente, c\u2019est un signal que le site est ouvert aux liens vers des boutiques comme la vôtre.",
            href: "/blog/off-page-seo-for-ecommerce",
            hrefLabel: "Guide SEO off-page",
          },
          {
            number: "06",
            title: "Récupérez les liens cassés pointant vers les concurrents",
            body: "Utilisez le rapport de backlinks cassés d\u2019Ahrefs pour trouver les liens pointant vers les pages 404 des concurrents. Contactez ces sites avec votre page équivalente en remplacement. De l\u2019équité de liens gratuite grâce à la négligence des autres.",
          },
          {
            number: "07",
            title: "Construisez des liens depuis des sources citées par les LLM",
            body: "Les AI Overviews et ChatGPT puisent dans des sources autorités. Faites mentionner votre marque sur des sources citées par Wikipédia, des sites .edu, des annuaires sectoriels et des publications majeures. Ces liens se multiplient dans la recherche traditionnelle et alimentée par l\u2019IA.",
          },
        ],
      },
      {
        type: "richText",
        badge: "Insights link building",
        heading: "Link Building vs RP digitales pour le ecommerce",
        subtitle: "Les deux génèrent des liens. Mais la stratégie, l\u2019exécution et les résultats diffèrent de manière significative pour les marques ecommerce.",
        richTextBlocks: [
          {
            heading: "Quand le link building est le bon choix",
            body: "Le link building traditionnel se concentre sur l\u2019acquisition de backlinks contextuels de sites pertinents par l\u2019outreach, la création de contenu et la construction de relations. Il est idéal pour construire une autorité thématique autour de catégories de produits spécifiques, améliorer les classements pour les mots-clés commerciaux et créer un pipeline constant de domaines référents. Pour les marques ecommerce, le link building vers les pages catégories et produits impacte directement les classements générateurs de revenus.",
          },
          {
            heading: "Quand les RP digitales prennent le relais",
            body: "Les RP digitales se concentrent sur l\u2019obtention de couverture médiatique et de liens de publications à haute autorité à travers des histoires médiatiques, des études de données et des commentaires d\u2019experts. Elles sont idéales pour la notoriété de marque, l\u2019obtention de liens high-DR à grande échelle et la construction de signaux de confiance. Les meilleures stratégies de link building ecommerce combinent les deux approches, outreach ciblée pour les pages commerciales et RP digitales pour l\u2019autorité de marque.",
          },
        ],
      },
      {
        type: "richText",
        badge: "Pourquoi un link building spécialisé",
        heading: "Pourquoi les boutiques ecommerce ont besoin d\u2019un link building spécialisé",
        subtitle: "Les agences de link building génériques traitent chaque site de la même façon. Les boutiques ecommerce ont des défis uniques qui exigent une approche différente.",
        richTextBlocks: [
          {
            heading: "Ce qui rend le link building ecommerce différent",
            body: "Les boutiques ecommerce ont besoin de liens vers les pages catégories et produits, pas seulement les articles de blog. Le défi est que ces pages commerciales sont inhérement plus difficiles à lier car elles sont transactionnelles, pas informationnelles. Vous avez besoin d\u2019une équipe qui comprend comment créer du contenu de soutien qui gagne des liens et transmet l\u2019autorité à vos pages de revenus via un maillage interne stratégique. De plus, le link building ecommerce doit tenir compte des tendances saisonnières, des lancements de produits et des paysages concurrentiels en constante évolution.",
          },
        ],
      },
      {
        type: "team",
        badge: "L\u2019équipe",
        heading: "Qui fait le travail",
        teamLead: {
          name: "Fabian van Til",
          role: "Stratégie & Innovation",
          bio: "Fabian d\u00e9finit la strat\u00e9gie link building de chaque client. 8+ ans d\u2019exp\u00e9rience en SEO e-commerce. Il con\u00e7oit des strat\u00e9gies de liens align\u00e9es sur les objectifs de chiffre d\u2019affaires.",
          image: "/images/framer/fabian-van-til-new.jpeg",
          linkedin: "https://www.linkedin.com/in/fabianvantil/",
        },
        teamMembers: [
          {
            name: "Martinijan Trajkovski",
            role: "Co-Founder & Head of Strategy",
            bio: "Maîtrise l\u2019acquisition de liens et les RP digitales à grande échelle. Construit des profils de backlinks qui font la différence pour les mots-clés e-commerce compétitifs. Plus de 9 000 liens obtenus.",
            image: "/images/framer/CBAq5E76Hb1mj6ehAOixPYBjN1w.png",
            linkedin: "https://mk.linkedin.com/in/martinijan-trajkovski-7678b6bb",
          },
          {
            name: "Gjorgi Jovev",
            role: "Contenu, Link Building & PR",
            bio: "Crée des assets de contenu linkables et coordonne les campagnes de link building et PR. Spécialisé dans les études de données, les guides et le contenu éditorial qui génère des liens, plus les campagnes de RP digitales.",
            image: "/images/framer/gjorgi-jovev.png",
            linkedin: "https://www.linkedin.com/in/gjorgi-jovev/",
          },
        ],
      },
      {
        type: "deliverables",
        badge: "Ce que vous recevez",
        heading: "Ce que vous obtenez dans les 90 premiers jours",
        deliverables: [
          { title: "Analyse du gap de liens", description: "Audit complet des backlinks concurrents avec mapping d\u2019opportunités" },
          { title: "Campagnes d\u2019outreach", description: "Placements ciblés dans vos publications de niche" },
          { title: "Assets de contenu", description: "Guides, études de données et outils linkables" },
          { title: "Rapports mensuels", description: "Chaque lien obtenu, chaque métrique suivie, chaque mois" },
          { title: "Stratégie de RP digitales", description: "Angles médiatiques et plan d\u2019outreach médias" },
          { title: "Récupération de liens cassés", description: "Audit des liens cassés concurrents et outreach" },
          { title: "Outreach liens partenaires", description: "Exploitation de vos relations commerciales existantes" },
          { title: "Audit du maillage interne", description: "Maximisation du flux d\u2019autorité vers les pages de revenus" },
        ],
      },
    ],
    faqs: {
      items: [
        {
          question: "Qu\u2019est-ce que le link building SEO exactement ?",
          answer:
            "Le link building SEO consiste \u00E0 obtenir des liens de sites web pertinents et de haute qualit\u00E9 vers vos pages, de mani\u00E8re \u00E0 mieux vous positionner sur vos mots-cl\u00E9s cibles, g\u00E9n\u00E9rer plus de trafic organique et b\u00E2tir la confiance - sans mettre votre domaine en danger. C\u2019est cibl\u00E9, intentionnel et align\u00E9 avec votre strat\u00E9gie SEO globale. Notre [guide d\u2019off-page SEO pour e-commerce](/blog/off-page-seo-for-ecommerce) couvre les fondamentaux en d\u00E9tail.",
        },
        {
          question: "Quelles sont les principales m\u00E9thodes de link building que vous utilisez ?",
          answer:
            "Nous utilisons un mix de link building bas\u00E9 sur le contenu et RP digital, outreach ressources/listicles, broken link building, collaborations partenaires/fournisseurs et guest posting \u00E9ditorial s\u00E9curis\u00E9. Le mix exact d\u00E9pend de votre niche.",
        },
        {
          question: "En combien de temps verrons-nous des r\u00E9sultats ?",
          answer:
            "Cela d\u00E9pend de votre autorit\u00E9 de d\u00E9part, de la concurrence et du [SEO technique](/ecommerce-seo-services). G\u00E9n\u00E9ralement, les clients voient un mouvement significatif sur les termes prioritaires en quelques mois, avec des gains croissants \u00E0 mesure que les liens et le contenu s\u2019accumulent. Nous fixerons des attentes r\u00E9alistes avant de commencer.",
        },
        {
          question: "Garantissez-vous des scores DR ou DA sp\u00E9cifiques ?",
          answer:
            "Non. Les m\u00E9triques de domaine sont des indicateurs, pas des objectifs. Nous nous concentrons sur les liens qui g\u00E9n\u00E8rent des rankings et du chiffre d\u2019affaires. Un lien DR 40 d\u2019une publication sectorielle pertinente surpasse souvent un lien DR 80 d\u2019un site g\u00E9n\u00E9rique.",
        },
        {
          question: "Comment v\u00E9rifiez-vous les placements de liens ?",
          answer:
            "Chaque placement est manuellement v\u00E9rifi\u00E9 pour la pertinence, le trafic organique, l\u2019autorit\u00E9 de domaine et la qualit\u00E9 \u00E9ditoriale. Nous n\u2019utilisons jamais de PBN, de fermes de liens ou d\u2019outreach automatis\u00E9e. Votre r\u00E9putation de marque est aussi importante pour nous que vos rankings.",
        },
        {
          question: "Le link building fonctionne-t-il sp\u00E9cifiquement pour le ecommerce ?",
          answer:
            "Absolument. Le link building ecommerce n\u00E9cessite une approche diff\u00E9rente du SaaS ou des entreprises locales. Nous construisons des liens vers les pages de cat\u00E9gories, les pages produits et le contenu de soutien qui impacte directement les rankings commerciaux et le chiffre d\u2019affaires. D\u00E9couvrez nos [fondamentaux du backlinking pour e-commerce](/academy/backlink-fundamentals-for-ecommerce).",
        },
      ],
      miniCta: {
        heading: "Pr\u00EAt \u00E0 construire une autorit\u00E9 qui g\u00E9n\u00E8re du chiffre d\u2019affaires ?",
        subtitle:
          "Si vous \u00EAtes s\u00E9rieux dans votre volont\u00E9 de transformer le link building en levier de profit pour votre marque ecommerce, parlons-en.",
      },
    },
  },
  es: {
    hero: {
      badge: "Link Building",
      heading: "Link Building orientado al beneficio para marcas ecommerce",
      subtitle:
        "No necesitas m\u00E1s backlinks aleatorios. Necesitas link building que multiplique ingresos, aumente la valoraci\u00F3n y convierta el SEO en una palanca de beneficio predecible.",
      ctaText: "Reservar llamada de estrategia de link building",
    },
    trustBar: "M\u00E1s de 20 empresas conf\u00EDan en nosotros",
    sections: [
      {
        type: "stats",
        badge: "Resultados",
        heading: "Resultados que hablan por s\u00ED mismos",
        subtitle: "Aumentos reales de ingresos, no solo m\u00E9tricas de vanidad.",
        stats: [
          { value: "9.000", label: "Enlaces conseguidos" },
          { value: "900+", label: "Sitios asociados" },
          { value: "500+", label: "Clientes satisfechos" },
          { value: "8+", label: "A\u00F1os de experiencia" },
        ],
      },
      {
        type: "benefits",
        badge: "La metodolog\u00EDa",
        heading: "Link building ecommerce: de colecciones a ingresos",
        subtitle:
          "No empezamos por el DR - empezamos por tu cuenta de resultados.",
        benefits: [
          {
            title: "Link building basado en contenido",
            description:
              "Creamos activos enlazables - estudios de datos, gu\u00EDas y herramientas - que generan colocaciones naturales de publishers de tu nicho.",
          },
          {
            title: "Outreach de RP digital",
            description:
              "Contacto estrat\u00E9gico con periodistas y editores en publicaciones que tus clientes realmente leen. Cobertura real, autoridad real.",
            href: "/press-release-distribution",
          },
          {
            title: "Colocaci\u00F3n en recursos y listicles",
            description:
              "Conseguimos que tus productos y marca aparezcan en listas \u00ABmejores de\u00BB, p\u00E1ginas de recursos y roundups que generan tr\u00E1fico referido y equidad de enlaces.",
          },
          {
            title: "Recuperaci\u00F3n de enlaces rotos",
            description:
              "Identificamos enlaces rotos que apuntan a competidores y redirigimos esa autoridad a tus p\u00E1ginas. Equidad de enlaces gratuita gracias a los errores de otros.",
          },
          {
            title: "Enlaces de socios y proveedores",
            description:
              "Aprovechamos tus relaciones comerciales existentes - proveedores, distribuidores, socios - para conseguir enlaces contextuales en los que Google conf\u00EDa.",
          },
          {
            title: "Link building preparado para LLM",
            description:
              "Los AI Overviews y answer boxes dominan las SERPs. Construimos enlaces desde fuentes que los LLM citan, asegurando que tu marca aparezca en la b\u00FAsqueda potenciada por IA.",
          },
        ],
      },
      {
        type: "process",
        badge: "El proceso",
        heading: "Un proceso transparente en el que puedes confiar",
        subtitle:
          "Deja de adivinar d\u00F3nde va tu presupuesto. Combinamos estrategia basada en datos con outreach manual para entregar enlaces que realmente mueven la aguja.",
        process: [
          {
            number: "01",
            title: "An\u00E1lisis de gap de enlaces competitivo",
            description:
              "Mapeamos los perfiles de backlinks de tus competidores, identificamos de d\u00F3nde obtienen autoridad y encontramos oportunidades que est\u00E1n dejando pasar.",
          },
          {
            number: "02",
            title: "Estrategia y creaci\u00F3n de activos",
            description:
              "Construimos activos de contenido enlazables y campa\u00F1as de outreach adaptadas a tu nicho, productos y publicaciones objetivo.",
          },
          {
            number: "03",
            title: "Outreach manual y colocaci\u00F3n",
            description:
              "Emails reales a editores reales. Sin spam automatizado. Cada colocaci\u00F3n se verifica por relevancia, autoridad y potencial de tr\u00E1fico.",
          },
          {
            number: "04",
            title: "Reporting e iteraci\u00F3n",
            description:
              "Informes mensuales mostrando cada enlace obtenido, m\u00E9tricas de dominio e impacto en rankings. Iteramos en funci\u00F3n de lo que realmente funciona.",
          },
        ],
      },
      {
        type: "caseStudies",
        badge: "Casos de estudio",
        heading: "Resultados de clientes de nuestro trabajo en link building",
        subtitle: "Ejemplos reales de c\u00f3mo nuestras campa\u00f1as de link building han impulsado el crecimiento org\u00e1nico.",
        caseStudies: [
          {
            badge: "Moda · Link Building",
            title: "150 dominios referentes en 6 meses",
            image: "/images/framer/fyAPXyjHaJjly5rybkvJY6xZQkQ.png",
            metrics: [
              { value: "150+", label: "Nuevos dominios referentes" },
              { value: "+89 %", label: "Tráfico orgánico" },
              { value: "6 meses", label: "Plazo" },
            ],
            quote: "El programa de link building de EcomSEO transformó nuestra autoridad de dominio y generó un aumento medible de ingresos en dos trimestres.",
            quoteAuthor: "Director de marketing, marca de moda ecommerce",
            href: "/cases",
          },
          {
            badge: "B2B SaaS · Construcción de autoridad",
            title: "Domain Rating de 25 a 58",
            image: "/images/framer/dsId62uNnnWBWAr5Vi1Z5UqiQ.png",
            metrics: [
              { value: "DR 58", label: "Domain Rating" },
              { value: "+214 %", label: "Ingresos orgánicos" },
              { value: "9 meses", label: "Plazo" },
            ],
            quote: "Pasamos de ser invisibles a posicionarnos en la primera página para nuestros términos más competitivos. El ROI ha sido increíble.",
            quoteAuthor: "CEO, plataforma ecommerce B2B",
            href: "/cases",
          },
        ],
        ctaText: "Ver todos los casos de estudio",
        ctaHref: "/cases",
      },
      {
        type: "tips",
        badge: "Consejos de expertos",
        heading: "7 consejos de link building de nuestro equipo",
        subtitle: "Después de conseguir más de 9.000 enlaces para marcas ecommerce, estas son las tácticas de mayor impacto que recomendamos.",
        tips: [
          {
            number: "01",
            title: "Prioriza la relevancia sobre el Domain Rating",
            body: "Un enlace DR 35 de una publicación relevante en tu sector superará a un enlace DR 80 de un sitio genérico siempre. Google valora la relevancia temática más que la autoridad bruta. Enfoca tu outreach en sitios que tus clientes realmente leen.",
            href: "/academy/backlink-fundamentals-for-ecommerce",
            hrefLabel: "Guía de fundamentos de backlinks",
          },
          {
            number: "02",
            title: "Construye enlaces hacia páginas de categoría, no solo la home",
            body: "La mayoría de las campañas de link building apuntan a la home. Pero tus páginas de categoría son donde está el ingreso. Crea activos enlazables que apunten naturalmente a tus páginas de colección, guías comparativas, estudios de datos y roundups sectoriales.",
          },
          {
            number: "03",
            title: "Crea activos enlazables basados en datos",
            body: "Las investigaciones originales, encuestas y estudios de datos generan de 5 a 10 veces más enlaces que los guest posts genéricos. Encuesta a tus clientes, analiza tendencias del sector o compila datos propietarios en informes visuales que periodistas y bloggers quieran citar.",
          },
          {
            number: "04",
            title: "Aprovecha tus relaciones comerciales existentes",
            body: "Proveedores, distribuidores, socios y asociaciones sectoriales con los que ya trabajas son oportunidades fáciles para enlaces contextuales. Pide un listado de distribuidor, co-crea contenido u ofrece un testimonio a cambio de un enlace.",
          },
          {
            number: "05",
            title: "Monitoriza los nuevos backlinks de competidores semanalmente",
            body: "Configura alertas para nuevos backlinks de tus competidores en Ahrefs o SEMrush. Cuando un competidor consigue un enlace de una publicación relevante, es una señal de que el sitio está abierto a enlazar tiendas como la tuya.",
            href: "/blog/off-page-seo-for-ecommerce",
            hrefLabel: "Guía de SEO off-page",
          },
          {
            number: "06",
            title: "Reclama enlaces rotos que apuntan a competidores",
            body: "Usa el informe de backlinks rotos de Ahrefs para encontrar enlaces apuntando a páginas 404 de competidores. Contacta esos sitios con tu página equivalente como reemplazo. Equidad de enlaces gratuita gracias a la negligencia de otros.",
          },
          {
            number: "07",
            title: "Construye enlaces desde fuentes que los LLM citan",
            body: "Los AI Overviews y ChatGPT extraen de fuentes autorizadas. Haz que tu marca aparezca en fuentes citadas por Wikipedia, sitios .edu, directorios sectoriales y publicaciones importantes. Estos enlaces se multiplican tanto en búsqueda tradicional como impulsada por IA.",
          },
        ],
      },
      {
        type: "richText",
        badge: "Insights de link building",
        heading: "Link Building vs RP digitales para ecommerce",
        subtitle: "Ambos generan enlaces. Pero la estrategia, ejecución y resultados difieren de formas importantes para las marcas ecommerce.",
        richTextBlocks: [
          {
            heading: "Cuándo el link building es la opción correcta",
            body: "El link building tradicional se centra en adquirir backlinks contextuales de sitios relevantes a través de outreach, creación de contenido y construcción de relaciones. Es ideal para construir autoridad temática alrededor de categorías de productos específicas, mejorar rankings para keywords comerciales y crear un pipeline constante de dominios referentes. Para marcas ecommerce, el link building hacia páginas de categoría y producto impacta directamente en rankings generadores de ingresos.",
          },
          {
            heading: "Cuándo las RP digitales toman el liderazgo",
            body: "Las RP digitales se centran en obtener cobertura mediática y enlaces de publicaciones de alta autoridad a través de historias noticiosas, estudios de datos y comentarios de expertos. Son ideales para el reconocimiento de marca, la obtención de enlaces high-DR a escala y la construcción de señales de confianza. Las mejores estrategias de link building ecommerce combinan ambos enfoques, outreach dirigida para páginas comerciales y RP digitales para autoridad de marca.",
          },
        ],
      },
      {
        type: "richText",
        badge: "Por qué link building especializado",
        heading: "Por qué las tiendas ecommerce necesitan link building especializado",
        subtitle: "Las agencias genéricas de link building tratan cada sitio igual. Las tiendas ecommerce tienen desafíos únicos que exigen un enfoque diferente.",
        richTextBlocks: [
          {
            heading: "Qué hace diferente al link building para ecommerce",
            body: "Las tiendas ecommerce necesitan enlaces a páginas de categoría y de producto, no solo a posts de blog. El desafío es que estas páginas comerciales son inherentemente más difíciles de enlazar porque son transaccionales, no informacionales. Necesitas un equipo que entienda cómo crear contenido de apoyo que gane enlaces y transfiera autoridad a tus páginas de dinero mediante enlazado interno estratégico. Además, el link building ecommerce debe considerar tendencias estacionales, lanzamientos de productos y paisajes competitivos en constante cambio.",
          },
        ],
      },
      {
        type: "team",
        badge: "El equipo",
        heading: "Qui\u00e9n hace el trabajo",
        teamLead: {
          name: "Fabian van Til",
          role: "Estrategia e Innovación",
          bio: "Fabian dirige la estrategia de todos los proyectos con clientes. 8+ a\u00f1os de experiencia en SEO ecommerce. Dise\u00f1a estrategias de link building alineadas con objetivos de ingresos.",
          image: "/images/framer/fabian-van-til-new.jpeg",
          linkedin: "https://www.linkedin.com/in/fabianvantil/",
        },
        teamMembers: [
          {
            name: "Martinijan Trajkovski",
            role: "Co-Founder & Head of Strategy",
            bio: "Martinijan lidera la adquisici\u00f3n de enlaces y las RP digitales a escala. Construye perfiles de backlinks que marcan la diferencia para keywords competitivas de ecommerce. M\u00e1s de 9.000 enlaces conseguidos.",
            image: "/images/framer/CBAq5E76Hb1mj6ehAOixPYBjN1w.png",
            linkedin: "https://mk.linkedin.com/in/martinijan-trajkovski-7678b6bb",
          },
          {
            name: "Gjorgi Jovev",
            role: "Contenido, Link Building y PR",
            bio: "Crea activos de contenido enlazables y coordina campañas de link building y PR. Especializado en estudios de datos, guías y contenido editorial que gana enlaces de publicaciones autorizadas, más campañas de PR digital.",
            image: "/images/framer/gjorgi-jovev.png",
            linkedin: "https://www.linkedin.com/in/gjorgi-jovev/",
          },
        ],
      },
      {
        type: "deliverables",
        badge: "Lo que recibes",
        heading: "Lo que obtienes en los primeros 90 días",
        deliverables: [
          { title: "Análisis de gap de enlaces", description: "Auditoría completa de backlinks de competidores con mapeo de oportunidades" },
          { title: "Campañas de outreach", description: "Colocaciones dirigidas en tus publicaciones de nicho" },
          { title: "Activos de contenido", description: "Guías, estudios de datos y herramientas enlazables" },
          { title: "Informes mensuales", description: "Cada enlace ganado, cada métrica rastreada, cada mes" },
          { title: "Estrategia de RP digitales", description: "Ángulos noticiosos y plan de outreach mediático" },
          { title: "Recuperación de enlaces rotos", description: "Auditoría de enlaces rotos de competidores y outreach" },
          { title: "Outreach de enlaces de socios", description: "Aprovechamiento de tus relaciones comerciales existentes" },
          { title: "Auditoría de enlazado interno", description: "Maximización del flujo de autoridad hacia páginas de ingresos" },
        ],
      },
    ],
    faqs: {
      items: [
        {
          question: "\u00BFQu\u00E9 es exactamente el link building SEO?",
          answer:
            "El link building SEO es la pr\u00E1ctica de conseguir que sitios web relevantes y de alta calidad enlacen a tus p\u00E1ginas de forma que te ayude a posicionar mejor para tus palabras clave objetivo, generar m\u00E1s tr\u00E1fico org\u00E1nico y construir confianza - sin poner tu dominio en riesgo. Es enfocado, intencional y alineado con tu estrategia SEO global. Nuestra [gu\u00EDa de off-page SEO para e-commerce](/blog/off-page-seo-for-ecommerce) cubre los fundamentos en detalle.",
        },
        {
          question: "\u00BFCu\u00E1les son los principales m\u00E9todos de link building que utilizan?",
          answer:
            "Utilizamos una combinaci\u00F3n de link building basado en contenido y RP digital, outreach de recursos/listicles, broken link building, colaboraciones con socios/proveedores y guest posting editorial seguro. La combinaci\u00F3n exacta depende de tu nicho.",
        },
        {
          question: "\u00BFCu\u00E1n r\u00E1pido veremos resultados?",
          answer:
            "Depende de tu autoridad actual, la competitividad y el [SEO t\u00E9cnico](/ecommerce-seo-services). Normalmente, los clientes empiezan a ver movimiento significativo en t\u00E9rminos prioritarios en pocos meses, con ganancias crecientes a medida que los enlaces y el contenido se acumulan. Estableceremos expectativas realistas antes de empezar.",
        },
        {
          question: "\u00BFGarantizan puntuaciones espec\u00EDficas de DR o DA?",
          answer:
            "No. Las m\u00E9tricas de dominio son indicadores, no objetivos. Nos enfocamos en enlaces que impulsan rankings e ingresos. Un enlace DR 40 de una publicaci\u00F3n sectorial relevante a menudo supera a un enlace DR 80 de un sitio gen\u00E9rico.",
        },
        {
          question: "\u00BFC\u00F3mo verifican las colocaciones de enlaces?",
          answer:
            "Cada colocaci\u00F3n se revisa manualmente por relevancia, tr\u00E1fico org\u00E1nico, autoridad de dominio y calidad editorial. Nunca usamos PBNs, granjas de enlaces ni outreach automatizado. Tu reputaci\u00F3n de marca es tan importante para nosotros como tus rankings.",
        },
        {
          question: "\u00BFFunciona el link building espec\u00EDficamente para ecommerce?",
          answer:
            "Absolutamente. El link building para ecommerce requiere un enfoque diferente al de SaaS o negocios locales. Construimos enlaces hacia p\u00E1ginas de categor\u00EDas, p\u00E1ginas de productos y contenido de apoyo que impacta directamente en los rankings comerciales y los ingresos. Explora nuestros [fundamentos de backlinks para e-commerce](/academy/backlink-fundamentals-for-ecommerce).",
        },
      ],
      miniCta: {
        heading: "\u00BFListo para construir autoridad que genera ingresos?",
        subtitle:
          "Si te tomas en serio convertir el link building en una palanca de beneficio para tu marca ecommerce, hablemos.",
      },
    },
  },
  it: {
    hero: {
      badge: "Link Building",
      heading: "Link Building orientato al profitto per brand ecommerce",
      subtitle:
        "Non hai bisogno di pi\u00F9 backlink casuali. Hai bisogno di link building che moltiplica il fatturato, aumenta la valutazione e trasforma la SEO in una leva di profitto prevedibile.",
      ctaText: "Prenota una call strategica di link building",
    },
    trustBar: "Oltre 20 aziende si fidano di noi",
    sections: [
      {
        type: "stats",
        badge: "Risultati",
        heading: "Il nostro track record nel link building",
        subtitle: "Aumenti reali di fatturato, non solo metriche di vanit\u00E0.",
        stats: [
          { value: "9.000", label: "Link ottenuti" },
          { value: "900+", label: "Siti partner" },
          { value: "500+", label: "Clienti soddisfatti" },
          { value: "8+", label: "Anni di esperienza" },
        ],
      },
      {
        type: "benefits",
        badge: "La metodologia",
        heading: "Link building ecommerce: dalle collezioni al fatturato",
        subtitle:
          "Non partiamo dal DR - partiamo dal tuo conto economico.",
        benefits: [
          {
            title: "Link building basato sui contenuti",
            description:
              "Creiamo asset linkabili - studi di dati, guide e tool - che guadagnano posizionamenti naturali da publisher della tua nicchia.",
          },
          {
            title: "Outreach di digital PR",
            description:
              "Contatto strategico con giornalisti e redattori di pubblicazioni che i tuoi clienti leggono davvero. Copertura reale, autorit\u00E0 reale.",
            href: "/press-release-distribution",
          },
          {
            title: "Posizionamento in risorse e listicle",
            description:
              "Facciamo apparire i tuoi prodotti e il tuo brand nelle liste \u201Cmigliori di\u201D, nelle pagine risorse e nei roundup che generano traffico referral ed equity di link.",
          },
          {
            title: "Recupero di link rotti",
            description:
              "Identifichiamo link rotti che puntano ai competitor e reindirizziamo quell\u2019autorit\u00E0 verso le tue pagine. Equity di link gratuita dagli errori altrui.",
          },
          {
            title: "Link da partner e fornitori",
            description:
              "Sfruttiamo le tue relazioni commerciali esistenti - fornitori, distributori, partner - per ottenere link contestuali di cui Google si fida.",
          },
          {
            title: "Link building pronto per gli LLM",
            description:
              "AI Overviews e answer box dominano le SERP. Costruiamo link da fonti citate dagli LLM, assicurando che il tuo brand appaia nella ricerca alimentata dall\u2019IA.",
          },
        ],
      },
      {
        type: "process",
        badge: "Il processo",
        heading: "Un processo trasparente di cui fidarti",
        subtitle:
          "Smetti di indovinare dove va il tuo budget. Combiniamo strategia data-driven con outreach manuale per fornire link che fanno davvero la differenza.",
        process: [
          {
            number: "01",
            title: "Analisi del gap di link competitivo",
            description:
              "Mappiamo i profili di backlink dei tuoi competitor, identifichiamo dove ottengono autorit\u00E0 e troviamo opportunit\u00E0 che stanno perdendo.",
          },
          {
            number: "02",
            title: "Strategia e creazione di asset",
            description:
              "Costruiamo asset di contenuto linkabili e campagne di outreach su misura per la tua nicchia, i tuoi prodotti e le pubblicazioni target.",
          },
          {
            number: "03",
            title: "Outreach manuale e posizionamento",
            description:
              "Email reali a redattori reali. Nessuno spam automatizzato. Ogni posizionamento \u00E8 verificato per rilevanza, autorit\u00E0 e potenziale di traffico.",
          },
          {
            number: "04",
            title: "Reporting e iterazione",
            description:
              "Report mensili con ogni link ottenuto, metriche di dominio e impatto sui ranking. Iteriamo in base a ci\u00F2 che funziona.",
          },
        ],
      },
      {
        type: "caseStudies",
        badge: "Casi studio",
        heading: "Risultati clienti dal nostro lavoro in link building",
        subtitle: "Esempi concreti di come il link building strategico ha generato crescita organica per i nostri clienti.",
        caseStudies: [
          {
            badge: "Moda · Link Building",
            title: "150 domini referenti in 6 mesi",
            image: "/images/framer/fyAPXyjHaJjly5rybkvJY6xZQkQ.png",
            metrics: [
              { value: "150+", label: "Nuovi domini referenti" },
              { value: "+89 %", label: "Traffico organico" },
              { value: "6 mesi", label: "Periodo" },
            ],
            quote: "Il programma di link building di EcomSEO ha trasformato la nostra autorità di dominio e generato un aumento misurabile del fatturato in due trimestri.",
            quoteAuthor: "Direttore marketing, brand moda ecommerce",
            href: "/cases",
          },
          {
            badge: "B2B SaaS · Costruzione autorità",
            title: "Domain Rating da 25 a 58",
            image: "/images/framer/dsId62uNnnWBWAr5Vi1Z5UqiQ.png",
            metrics: [
              { value: "DR 58", label: "Domain Rating" },
              { value: "+214 %", label: "Fatturato organico" },
              { value: "9 mesi", label: "Periodo" },
            ],
            quote: "Siamo passati dall\u2019invisibilità alla prima pagina per i nostri termini più competitivi. Il ROI è stato incredibile.",
            quoteAuthor: "CEO, piattaforma ecommerce B2B",
            href: "/cases",
          },
        ],
        ctaText: "Vedi tutti i casi studio",
        ctaHref: "/cases",
      },
      {
        type: "tips",
        badge: "Consigli degli esperti",
        heading: "7 consigli di link building dal nostro team",
        subtitle: "Dopo aver ottenuto oltre 9.000 link per brand ecommerce, queste sono le tattiche di maggiore impatto che raccomandiamo.",
        tips: [
          {
            number: "01",
            title: "Dai priorità alla rilevanza rispetto al Domain Rating",
            body: "Un link DR 35 da una pubblicazione rilevante nel tuo settore supererà un link DR 80 da un sito generico ogni volta. Google valorizza la rilevanza tematica più dell\u2019autorità pura. Concentra la tua outreach sui siti che i tuoi clienti leggono davvero.",
            href: "/academy/backlink-fundamentals-for-ecommerce",
            hrefLabel: "Guida ai fondamentali dei backlink",
          },
          {
            number: "02",
            title: "Costruisci link verso le pagine categoria, non solo la homepage",
            body: "La maggior parte delle campagne di link building punta alla homepage. Ma le tue pagine categoria sono dove si genera il fatturato. Crea asset linkabili che puntino naturalmente alle tue pagine collezione, guide comparative, studi di dati e roundup settoriali.",
          },
          {
            number: "03",
            title: "Crea asset linkabili basati sui dati",
            body: "Ricerche originali, sondaggi e studi di dati guadagnano da 5 a 10 volte più link dei guest post generici. Sonda i tuoi clienti, analizza i trend del settore o compila dati proprietari in report visivi che giornalisti e blogger vogliono citare.",
          },
          {
            number: "04",
            title: "Sfrutta le tue relazioni commerciali esistenti",
            body: "Fornitori, distributori, partner e associazioni di settore con cui lavori già sono opportunità facili per link contestuali. Chiedi un listing rivenditore, co-crea contenuti o offri una testimonianza in cambio di un link.",
          },
          {
            number: "05",
            title: "Monitora i nuovi backlink dei competitor settimanalmente",
            body: "Imposta avvisi per i nuovi backlink dei tuoi competitor in Ahrefs o SEMrush. Quando un competitor ottiene un link da una pubblicazione rilevante, è un segnale che il sito è aperto a linkare store come il tuo.",
            href: "/blog/off-page-seo-for-ecommerce",
            hrefLabel: "Guida SEO off-page",
          },
          {
            number: "06",
            title: "Recupera i link rotti che puntano ai competitor",
            body: "Usa il report dei backlink rotti di Ahrefs per trovare link che puntano a pagine 404 dei competitor. Contatta quei siti con la tua pagina equivalente come sostituzione. Equity di link gratuita dalla negligenza altrui.",
          },
          {
            number: "07",
            title: "Costruisci link da fonti citate dagli LLM",
            body: "AI Overviews e ChatGPT attingono da fonti autorevoli. Fai menzionare il tuo brand su fonti citate da Wikipedia, siti .edu, directory di settore e pubblicazioni importanti. Questi link si moltiplicano sia nella ricerca tradizionale che in quella alimentata dall\u2019IA.",
          },
        ],
      },
      {
        type: "richText",
        badge: "Insight sul link building",
        heading: "Link Building vs Digital PR per l\u2019ecommerce",
        subtitle: "Entrambi guadagnano link. Ma strategia, esecuzione e risultati differiscono in modi importanti per i brand ecommerce.",
        richTextBlocks: [
          {
            heading: "Quando il link building è la scelta giusta",
            body: "Il link building tradizionale si concentra sull\u2019acquisizione di backlink contestuali da siti rilevanti attraverso outreach, creazione di contenuti e costruzione di relazioni. È ideale per costruire autorità tematica intorno a categorie di prodotti specifiche, migliorare i ranking per keyword commerciali e creare un pipeline costante di domini referenti. Per i brand ecommerce, il link building verso pagine categoria e prodotto impatta direttamente sui ranking generatori di fatturato.",
          },
          {
            heading: "Quando le digital PR prendono il comando",
            body: "Le digital PR si concentrano sull\u2019ottenere copertura mediatica e link da pubblicazioni ad alta autorità attraverso storie notiziabili, studi di dati e commenti di esperti. Sono ideali per la brand awareness, l\u2019ottenimento di link high-DR su larga scala e la costruzione di segnali di fiducia. Le migliori strategie di link building ecommerce combinano entrambi gli approcci, outreach mirata per le pagine commerciali e digital PR per l\u2019autorità del brand.",
          },
        ],
      },
      {
        type: "richText",
        badge: "Perché un link building specializzato",
        heading: "Perché gli store ecommerce hanno bisogno di link building specializzato",
        subtitle: "Le agenzie di link building generiche trattano ogni sito allo stesso modo. Gli store ecommerce hanno sfide uniche che richiedono un approccio diverso.",
        richTextBlocks: [
          {
            heading: "Cosa rende diverso il link building per ecommerce",
            body: "Gli store ecommerce hanno bisogno di link verso pagine categoria e pagine prodotto, non solo post del blog. La sfida è che queste pagine commerciali sono intrinsecamente più difficili da linkare perché sono transazionali, non informazionali. Serve un team che capisca come creare contenuti di supporto che guadagnino link e trasferiscano autorità alle tue pagine di fatturato attraverso un linking interno strategico. Inoltre, il link building ecommerce deve tenere conto di trend stagionali, lanci di prodotto e panorami competitivi in costante evoluzione.",
          },
        ],
      },
      {
        type: "team",
        badge: "Il team",
        heading: "Chi fa il lavoro",
        teamLead: {
          name: "Fabian van Til",
          role: "Strategia & Innovazione",
          bio: "Fabian definisce la strategia di ogni progetto cliente. 8+ anni di esperienza in SEO e-commerce. Progetta strategie di link building allineate agli obiettivi di fatturato.",
          image: "/images/framer/fabian-van-til-new.jpeg",
          linkedin: "https://www.linkedin.com/in/fabianvantil/",
        },
        teamMembers: [
          {
            name: "Martinijan Trajkovski",
            role: "Co-Founder & Head of Strategy",
            bio: "Martinijan gestisce l\u2019acquisizione di link e le digital PR su larga scala. Costruisce profili di backlink che fanno la differenza per keyword e-commerce competitive. Oltre 9.000 link ottenuti.",
            image: "/images/framer/CBAq5E76Hb1mj6ehAOixPYBjN1w.png",
            linkedin: "https://mk.linkedin.com/in/martinijan-trajkovski-7678b6bb",
          },
          {
            name: "Gjorgi Jovev",
            role: "Contenuti, Link Building & PR",
            bio: "Gjorgi crea asset di contenuto linkabili e coordina campagne di link building e PR. Specializzato in studi di dati, guide e contenuto editoriale che guadagna link da pubblicazioni autorevoli, più campagne di digital PR.",
            image: "/images/framer/gjorgi-jovev.png",
            linkedin: "https://www.linkedin.com/in/gjorgi-jovev/",
          },
        ],
      },
      {
        type: "deliverables",
        badge: "Cosa ottieni",
        heading: "Cosa ottieni nei primi 90 giorni",
        deliverables: [
          { title: "Analisi del gap di link", description: "Audit completo dei backlink dei competitor con mappatura delle opportunità" },
          { title: "Campagne di outreach", description: "Posizionamenti mirati nelle tue pubblicazioni di nicchia" },
          { title: "Asset di contenuto", description: "Guide, studi di dati e tool linkabili" },
          { title: "Report mensili", description: "Ogni link ottenuto, ogni metrica monitorata, ogni mese" },
          { title: "Strategia di digital PR", description: "Angoli notiziabili e piano di outreach mediatico" },
          { title: "Recupero link rotti", description: "Audit dei link rotti dei competitor e outreach" },
          { title: "Outreach link partner", description: "Sfruttamento delle tue relazioni commerciali esistenti" },
          { title: "Audit del linking interno", description: "Massimizzazione del flusso di autorità verso le pagine di fatturato" },
        ],
      },
    ],
    faqs: {
      items: [
        {
          question: "Cos\u2019\u00E8 esattamente il link building SEO?",
          answer:
            "Il link building SEO \u00E8 la pratica di ottenere link da siti web rilevanti e di alta qualit\u00E0 verso le tue pagine, in modo da posizionarti meglio per le keyword target, generare pi\u00F9 traffico organico e costruire fiducia - senza mettere a rischio il tuo dominio. \u00C8 focalizzato, intenzionale e allineato con la tua strategia SEO complessiva. La nostra [guida all\u2019off-page SEO per e-commerce](/blog/off-page-seo-for-ecommerce) copre i fondamentali in dettaglio.",
        },
        {
          question: "Quali sono i principali metodi di link building che utilizzate?",
          answer:
            "Utilizziamo un mix di link building basato sui contenuti e digital PR, outreach per risorse/listicle, broken link building, collaborazioni con partner/fornitori e guest posting editoriale sicuro. Il mix esatto dipende dalla tua nicchia.",
        },
        {
          question: "Quanto velocemente vedremo risultati?",
          answer:
            "Dipende dalla tua autorit\u00E0 di partenza, dalla competitivit\u00E0 e dalla [SEO tecnica](/ecommerce-seo-services). In genere, i clienti iniziano a vedere movimenti significativi sui termini prioritari entro pochi mesi, con guadagni crescenti man mano che link e contenuti si accumulano. Fisseremo aspettative realistiche prima di iniziare.",
        },
        {
          question: "Garantite punteggi DR o DA specifici?",
          answer:
            "No. Le metriche di dominio sono indicatori, non obiettivi. Ci concentriamo su link che generano ranking e fatturato. Un link DR 40 da una pubblicazione di settore rilevante spesso supera un link DR 80 da un sito generico.",
        },
        {
          question: "Come verificate i posizionamenti dei link?",
          answer:
            "Ogni posizionamento viene verificato manualmente per rilevanza, traffico organico, autorit\u00E0 di dominio e qualit\u00E0 editoriale. Non utilizziamo mai PBN, link farm o outreach automatizzato. La reputazione del tuo brand \u00E8 importante per noi quanto i tuoi ranking.",
        },
        {
          question: "Il link building funziona specificamente per l\u2019ecommerce?",
          answer:
            "Assolutamente. Il link building per ecommerce richiede un approccio diverso rispetto a SaaS o business locali. Costruiamo link verso pagine di categoria, pagine prodotto e contenuti di supporto che impattano direttamente sui ranking commerciali e sul fatturato. Scopri i nostri [fondamentali di backlinking per e-commerce](/academy/backlink-fundamentals-for-ecommerce).",
        },
      ],
      miniCta: {
        heading: "Pronto a costruire autorit\u00E0 che genera fatturato?",
        subtitle:
          "Se sei serio nel voler trasformare il link building in una leva di profitto per il tuo brand ecommerce, parliamone.",
      },
    },
  },
  nl: {
    hero: {
      badge: "Linkbuilding bureau voor webshops",
      heading: "Linkbuilding uitbesteden voor je webshop",
      subtitle: "EcomSEO is een linkbuilding bureau dat uitsluitend voor webshops werkt. We zorgen voor links van relevante websites, zodat je categoriepagina’s hoger komen in Google op zoekwoorden waarop mensen kopen.",
      ctaText: "Boek een gratis strategiegesprek",
      ctaHref: "/demo",
    },
    trustBar: "Voor webshops op Shopify, WooCommerce, Magento, BigCommerce en Lightspeed",
    sections: [
      {
        type: "richText",
        badge: "Wat we doen",
        heading: "Wat doet een linkbuilding bureau?",
        richTextBlocks: [
          { heading: "Kort antwoord", body: "Een linkbuilding bureau zorgt dat andere websites naar jouw webshop linken. Google ziet zo’n link als een aanbeveling. Het bureau onderzoekt welke links je concurrenten hebben, kiest geschikte websites, maakt de content, regelt de plaatsing en controleert het resultaat." },
          { heading: "Waarom linkbuilding voor webshops anders is", body: "Bijna niemand linkt uit zichzelf naar een categorie- of productpagina. Toch zijn dat de pagina’s waar je aan verdient. Daarom bouwen we links op twee manieren: direct naar je categorieën waar dat natuurlijk past, en naar koopgidsen die de waarde via interne links doorgeven aan je categorieën." },
          { heading: "Zelf doen of uitbesteden?", body: "Links van je leveranciers, merken en brancheverenigingen kun je prima zelf regelen. Onze [uitleg over backlinks voor webshops](/academy/backlink-fundamentals-for-ecommerce) helpt je op weg. Uitbesteden wordt logisch als je concurrenten elke maand links opbouwen en jij geen tijd of netwerk hebt om dat bij te houden." },
        ],
      },
      {
        type: "benefits",
        badge: "Eerst dit",
        heading: "Wanneer linkbuilding zin heeft, en wanneer nog niet",
        subtitle: "Links versterken wat er al staat. Daarom kijken we eerst of je webshop er klaar voor is.",
        benefits: [
          { title: "Wel: je staat net buiten de top 10", description: "Je categorieën zijn goed opgebouwd en staan op pagina 2, maar concurrenten met meer links blijven boven je staan. Hier maken goede links het verschil." },
          { title: "Wel: je markt is competitief", description: "Op pagina 1 staan ketens en grote webshops met een sterk linkprofiel. Alleen betere teksten zijn dan niet genoeg." },
          { title: "Nog niet: je techniek zit in de weg", description: "Als Google je belangrijkste pagina’s niet goed kan lezen of indexeren, gaat de waarde van nieuwe links verloren. Dan lossen we dat eerst op." },
          { title: "Nog niet: je categorieën zijn leeg", description: "Een categorie met alleen een productraster geeft een andere website weinig reden om te linken. Dan beginnen we met de pagina zelf." },
        ],
      },
      {
        type: "benefits",
        badge: "Soorten links",
        heading: "Welke links we voor webshops opbouwen",
        benefits: [
          { title: "Redactionele artikelen", description: "Artikelen op websites en blogs die jouw klanten lezen, met een link die in de tekst past." },
          { title: "Links van leveranciers en merken", description: "Verkoop je merken van anderen? Dan hoort je webshop vaak op hun lijst met verkooppunten te staan. Dit zijn meestal de snelste relevante links." },
          { title: "Koopgidsen en lijstjes", description: "We zorgen dat je producten worden meegenomen in bestaande vergelijkingen en ‘beste van’-artikelen in jouw branche." },
          { title: "Digitale PR", description: "Een onderzoek, cijfers of een nieuwswaardig verhaal waar journalisten over willen schrijven.", href: "/press-release-distribution" },
          { title: "Kapotte links herstellen", description: "We zoeken links die nu naar een verdwenen pagina wijzen, bij jou of bij een concurrent, en stellen jouw pagina voor als vervanging." },
          { title: "Vermeldingen voor AI-antwoorden", description: "ChatGPT en AI Overviews halen hun antwoorden uit bestaande bronnen. We letten daarom ook op vermeldingen op websites die zij aanhalen." },
        ],
      },
      {
        type: "tips",
        badge: "Kwaliteit",
        heading: "Zo beoordelen we een website voordat we een link plaatsen",
        subtitle: "Elke website wordt met de hand gecontroleerd. Deze vijf punten kun je ook gebruiken om een ander bureau te beoordelen.",
        tips: [
          { number: "01", title: "Past de website bij je branche?", body: "Een kleinere website over wonen is voor een lampenwinkel meer waard dan een grote website die over alles schrijft." },
          { number: "02", title: "Heeft de website echte bezoekers?", body: "We kijken of de website zelf verkeer uit Google krijgt. Een hoge score zonder bezoekers is een waarschuwing." },
          { number: "03", title: "Naar wie linkt de website nog meer?", body: "Staat een website vol met links naar casino’s en leningen, dan slaan we hem over." },
          { number: "04", title: "Klopt de linktekst?", body: "We wisselen je merknaam, je webadres en gewone omschrijvingen af. Steeds hetzelfde zoekwoord als linktekst ziet er onnatuurlijk uit en is een risico." },
          { number: "05", title: "Naar welke pagina gaat de link?", body: "We kiezen de doelpagina vooraf, op basis van omzetkans en huidige positie.", href: "/academy/competitor-backlink-analysis", hrefLabel: "Zo bekijk je de links van concurrenten" },
        ],
      },
      {
        type: "caseStudies",
        badge: "Resultaten",
        heading: "Nederlandse webshops waar links onderdeel van het plan waren",
        subtitle: "In beide projecten combineerden we links met techniek, categorieën en content. Het resultaat komt van het geheel, niet van links alleen.",
        caseStudies: [
          {
            badge: "Verlichting",
            title: "Nieuwe categorieën, met links van Nederlandse woonwebsites",
            metrics: [
              { value: "15+", label: "links van Nederlandse woon- en designwebsites" },
              { value: "100+", label: "commerciële zoekwoorden op pagina 1" },
            ],
            href: "/cases/dutch-lighting-store",
          },
          {
            badge: "Gezondheid & supplementen",
            title: "Van 159 naar 1.729 zoekwoorden in 12 maanden",
            metrics: [
              { value: "+987%", label: "zoekwoorden in Google" },
              { value: "+715%", label: "posities 4 t/m 10" },
            ],
            href: "/cases/dutch-health-brand",
          },
        ],
      },
      {
        type: "process",
        badge: "Werkwijze",
        heading: "Zo werkt linkbuilding uitbesteden bij EcomSEO",
        process: [
          { number: "01", title: "Analyse", description: "We vergelijken jouw links met die van de webshops die nu boven je staan. Zo zie je hoeveel links je mist en van welk soort websites." },
          { number: "02", title: "Doelpagina’s kiezen", description: "We bepalen welke categorieën als eerste links krijgen en controleren of die pagina’s er klaar voor zijn." },
          { number: "03", title: "Outreach en plaatsing", description: "We benaderen websites, maken de content en controleren elke plaatsing. Je ziet de kosten voordat er iets online gaat." },
          { number: "04", title: "Rapportage", description: "Elke maand krijg je een overzicht van de geplaatste links, de pagina’s waar ze naartoe gaan en wat er met je posities gebeurt." },
        ],
      },
      {
        type: "richText",
        badge: "Kosten",
        heading: "Wat kost linkbuilding uitbesteden?",
        richTextBlocks: [
          { heading: "Hoe onze prijs is opgebouwd", body: "Je betaalt een maandelijks bedrag voor ons werk, plus de werkelijke kosten van de plaatsingen. Die kosten zie je vooraf. Linkbuilding is bij ons onderdeel van een breder SEO-traject. Onze trajecten beginnen vanaf €2.500 per maand, en linkbuilding zit in de uitgebreidere trajecten. Bekijk [wat er per traject in zit](/pricing)." },
          { heading: "Wat het bedrag bepaalt", body: "Drie dingen maken het verschil: hoeveel links je concurrenten hebben, hoe duur plaatsingen in jouw branche zijn en in hoeveel landen je verkoopt." },
          { heading: "Waarom goedkope linkpakketten duur kunnen uitpakken", body: "Een pakket met tientallen links voor een vast laag bedrag bestaat vaak uit websites zonder bezoekers. Google kan zulke links negeren, en bij duidelijke linkspam kan je webshop posities verliezen. Een paar relevante links zijn dan meer waard." },
        ],
      },
      {
        type: "team",
        badge: "Het team",
        heading: "Wie doet het werk",
        teamLead: {
          name: "Fabian van Til",
          role: "Strategie & Innovatie",
          bio: "Fabian leidt de strategische richting van alle klantprojecten en zorgt dat linkbuilding aansluit op je omzetdoelen.",
          image: "/images/framer/fabian-van-til-new.jpeg",
          linkedin: "https://www.linkedin.com/in/fabianvantil/",
        },
        teamMembers: [
          {
            name: "Martinijan Trajkovski",
            role: "Co-Founder & Head of Strategy",
            bio: "Martinijan is gespecialiseerd in linkbuilding en digitale PR. Hij bouwt linkprofielen voor webshops in competitieve markten.",
            image: "/images/framer/CBAq5E76Hb1mj6ehAOixPYBjN1w.png",
            linkedin: "https://mk.linkedin.com/in/martinijan-trajkovski-7678b6bb",
          },
          {
            name: "Gjorgi Jovev",
            role: "Content, Linkbuilding & PR",
            bio: "Gjorgi creëert linkwaardige content-assets en coördineert linkbuilding- en PR-campagnes. Hij is gespecialiseerd in datastudies, gidsen en redactionele content die links verdient van gezaghebbende publicaties, plus digitale PR-campagnes.",
            image: "/images/framer/gjorgi-jovev.png",
            linkedin: "https://www.linkedin.com/in/gjorgi-jovev/",
          },
        ],
      },
      {
        type: "links",
        badge: "Verder lezen",
        heading: "Meer over SEO voor webshops",
        links: [
          { title: "E-commerce SEO bureau", description: "Techniek, categorieën, content en links in één traject.", href: "/ecommerce-seo" },
          { title: "Off-page SEO voor e-commerce", description: "Hoe links en vermeldingen je webshop helpen.", href: "/blog/off-page-seo-for-ecommerce" },
          { title: "Kosten van e-commerce SEO", description: "Welke prijsmodellen er zijn en waar je op let.", href: "/blog/ecommerce-seo-pricing" },
        ],
      },
    ],
    faqs: {
      items: [
        { question: "Wat is linkbuilding?", answer: "Linkbuilding is het verkrijgen van links van andere websites naar jouw website. Zoekmachines gebruiken die links om te bepalen hoe betrouwbaar en belangrijk een pagina is. Een link van een relevante website met echte bezoekers telt zwaarder dan veel links van willekeurige websites." },
        { question: "Hoeveel links heeft mijn webshop nodig?", answer: "Dat hangt af van je concurrenten. We kijken naar de pagina’s die nu op pagina 1 staan en vergelijken hun links met die van jou. Voor een niche kunnen enkele goede links genoeg zijn. In een markt met grote ketens is het een doorlopend traject." },
        { question: "Hoe snel zie ik resultaat van linkbuilding?", answer: "Reken op enkele maanden voordat je duidelijke beweging ziet. Google moet de links eerst vinden en verwerken. Pagina’s die al op pagina 2 staan reageren meestal sneller dan nieuwe pagina’s." },
        { question: "Is linkbuilding veilig volgens de richtlijnen van Google?", answer: "Google treedt op tegen links die alleen bedoeld zijn om posities te manipuleren. We gebruiken daarom geen linkfarms, privénetwerken of geautomatiseerde outreach, en kiezen websites op relevantie en echte bezoekers. Een garantie dat er nooit risico is, kan geen enkel bureau geven." },
        { question: "Garanderen jullie een bepaalde DR of DA?", answer: "Nee. DR en DA zijn scores van SEO-tools, niet van Google. We gebruiken ze als hulpmiddel, maar kijken eerst naar relevantie en bezoekers." },
        { question: "Kunnen jullie links naar mijn categoriepagina’s bouwen?", answer: "Ja, als de link past in de tekst en de lezer er iets aan heeft. Waar dat niet natuurlijk is, linken we naar een koopgids die je lezers doorstuurt naar de categorie." },
      ],
      miniCta: {
        heading: "Benieuwd hoeveel links je concurrenten hebben?",
        subtitle: "Boek een gratis strategiegesprek. We vergelijken je linkprofiel met de webshops die nu boven je staan.",
        ctaHref: "/demo",
        ctaText: "Boek een gratis strategiegesprek",
      },
    },
  },
};
