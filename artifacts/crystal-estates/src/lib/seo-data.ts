import { JOURNAL_ARTICLES } from "../content/journal";
import {
  getPartnerGroup,
  PARTNER_GROUPS,
  PARTNER_OVERVIEW,
} from "./site-data";

const LANDOWNER_ARTICLE = JOURNAL_ARTICLES.find((article) => article.slug === "landowner-joint-venture-california");

export const SITE_ORIGIN = "https://crystalestates.us";
export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
export const SOCIAL_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;
export const SOCIAL_IMAGE_ALT = "Crystal Estates · Exceptional Places. Effortless Living.";
export const STANDARD_DESCRIPTION =
  "Crystal Estates (Crystal Estates Development LLC) is a design-led California real estate development company founded in 2026 by Yuvraj Agarwala and Oliver Spina. It creates thoughtfully designed homes and residential communities, from new single-family homes built in place of existing houses to apartments, condominiums and gated weekend-home communities, bringing together architecture, nature and effortless ownership. It is not affiliated with other companies named Crystal Estates, including the San Jose brokerage at crystalestates.net.";
const FAQ_STANDARD_DESCRIPTION = STANDARD_DESCRIPTION.slice(
  0,
  STANDARD_DESCRIPTION.indexOf(" It is not affiliated"),
);

export type FaqItem = {
  question: string;
  answer: string;
  linkText?: string;
  linkHref?: string;
  trailingLinkText?: string;
  trailingLinkHref?: string;
};

export const FAQ_ITEMS = [
  {
    question: "What is Crystal Estates?",
    answer: FAQ_STANDARD_DESCRIPTION,
  },
  {
    question: "What does Crystal Estates develop?",
    answer:
      "Thoughtfully designed homes in three forms: new single-family homes built in place of existing houses; apartments and condominiums; and gated weekend-home communities in settings of natural beauty. Each is planned as a whole with its landscape.",
  },
  {
    question: "Is Crystal Estates connected to other companies with the same name?",
    answer:
      "No. Crystal Estates at crystalestates.us is an independent company. It is not affiliated with other businesses called Crystal Estates, including the real estate brokerage in San Jose.",
  },
  {
    question: "Where does Crystal Estates develop?",
    answer:
      "In California. We choose each site on its own merits: its setting, its neighborhood and what it can become. Specific places are shared once a site is secured.",
  },
  {
    question: "What does \"privately introduced\" mean?",
    answer:
      "Residences are shared through personal introductions and carefully managed releases, not public listing. Registering interest on the Private Access page is free and commits you to nothing.",
    linkText: "Private Access page",
    linkHref: "/private-access/",
  },
  {
    question: "How do you work with landowners and homeowners?",
    answer:
      "There is no single structure. Depending on the property and the owner's goals, it may be an outright acquisition; a joint venture, where the property is contributed to a shared project and the owner takes part in its outcome; or another structure we agree together. Each arrangement is specific to the site, agreed in writing, and reviewed by the owner's own advisors.",
    linkText: "joint venture",
    linkHref: "/landowners/",
  },
  {
    question: "What kind of property do you look for?",
    answer:
      "Existing single-family homes on good lots, including older houses ready for a new chapter; sites suited to apartments or condominiums; and land with natural character, such as mature trees, views, vineyards or orchards, for weekend-home communities. If a property is not right for what we develop, we say so.",
  },
  {
    question: "Do you work with brokers?",
    answer:
      "Yes. We welcome introductions to rebuild and infill opportunities, development sites and future homeowners. See our page for brokers.",
    linkText: "page for brokers",
    linkHref: "/partners/brokers/",
  },
  {
    question: "What do the images on this website show?",
    answer:
      "They are illustrative of our design direction: the light, materials and landscape we design around.",
  },
  {
    question: "Who are the founders?",
    answer:
      "Yuvraj Agarwala and Oliver Spina. Born and raised in Los Angeles, Oliver studied Real Estate Development at the University of Southern California. He began in residential property with three years at St Arthur Homes in the United Kingdom, co-founded FST Property Group, a land acquisitions business working across Florida and Illinois, and later interned at Serac Group, a UK property technology company. He brings hands-on experience in sourcing land, negotiating with owners and closing transactions across the United States and United Kingdom. Yuvraj's background spans construction technology, real estate investment and his family's real estate business in India.",
  },
  {
    question: "What is the Affiliated Experience section?",
    answer:
      "It shows projects and companies our founders have worked with before Crystal Estates, including family residential developments in India and Tanzania, land transactions in the United States, and construction technology. Each belongs to the company named on it; none is a development of Crystal Estates Development LLC, which develops in California.",
    trailingLinkText: "Affiliated Experience",
    trailingLinkHref: "/experience/",
  },
  {
    question: "How do I contact Crystal Estates?",
    answer:
      "Write to admin@crystalestates.us, or use the contact page. We read every note ourselves.",
    linkText: "contact page",
    linkHref: "/contact/",
  },
] as const satisfies readonly FaqItem[];

export type SeoPageKey =
  | "home"
  | "about"
  | "approach"
  | "founders"
  | "partners"
  | "partner-buyers"
  | "partner-brokers"
  | "partner-development"
  | "private-access"
  | "contact"
  | "landowners"
  | "faq"
  | "privacy"
  | "experience"
  | "experience-crystal-manor"
  | "experience-summers"
  | "experience-divine"
  | "experience-clancy"
  | "experience-land"
  | "journal"
  | "journal-landowner"
  | "not-found";

type SeoPage = {
  path: string | null;
  title: string;
  description: string;
  breadcrumb?: string;
  breadcrumbParent?: { name: string; path: string };
  robots?: "index, follow" | "noindex, follow";
  ogImage?: string;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
};

export const SEO_PAGES: Record<SeoPageKey, SeoPage> = {
  home: {
    path: "/",
    title: "Crystal Estates · Real Estate Development in California",
    description:
      "Crystal Estates is a design-led California real estate development company creating thoughtfully designed homes and residential communities.",
  },
  about: {
    path: "/about/",
    title: "About Crystal Estates · A More Considered Way of Living",
    description:
      "Crystal Estates creates homes and residential communities in California around light, landscape, material and privacy.",
    breadcrumb: "About",
  },
  approach: {
    path: "/approach/",
    title: "Our Approach to Design-Led Development · Crystal Estates",
    description:
      "Five stages guide how Crystal Estates works: understand the place, design for people, plan the whole setting, develop with discipline, plan for ownership.",
    breadcrumb: "Approach",
  },
  founders: {
    path: "/founders/",
    title: "Founders Yuvraj Agarwala & Oliver Spina · Crystal Estates",
    description:
      "Crystal Estates was founded in California in 2026 by Yuvraj Agarwala and Oliver Spina. Meet the founders and how each contributes to the company.",
    breadcrumb: "Founders",
  },
  partners: {
    path: "/partners/",
    title: "Partners · Crystal Estates",
    description:
      "Crystal Estates builds productive, transparent relationships with buyers, brokers, landowners, development partners and investors.",
    breadcrumb: PARTNER_OVERVIEW.name,
  },
  "partner-buyers": {
    path: "/partners/buyers/",
    title: "For Future Homeowners · Crystal Estates",
    description:
      "For future homeowners: Crystal Estates residences are shared by personal introduction, not public listing. Register your interest through Private Access.",
    breadcrumb: getPartnerGroup("/partners/buyers/").name,
    breadcrumbParent: { name: PARTNER_OVERVIEW.name, path: PARTNER_OVERVIEW.href },
  },
  "partner-brokers": {
    path: "/partners/brokers/",
    title: "For Brokers · Introductions & Referrals · Crystal Estates",
    description:
      "For brokers: introduce single-family rebuild and infill opportunities, development sites or future homeowners to Crystal Estates, handled privately.",
    breadcrumb: getPartnerGroup("/partners/brokers/").name,
    breadcrumbParent: { name: PARTNER_OVERVIEW.name, path: PARTNER_OVERVIEW.href },
  },
  "partner-development": {
    path: "/partners/development/",
    title: "Development Partners · Crystal Estates",
    description:
      "For architects, general contractors, engineers, compliance and permitting consultants, and landscape and interior designers.",
    breadcrumb: getPartnerGroup("/partners/development/").name,
    breadcrumbParent: { name: PARTNER_OVERVIEW.name, path: PARTNER_OVERVIEW.href },
  },
  "private-access": {
    path: "/private-access/",
    title: "Private Access to Crystal Estates Residences",
    description:
      "Crystal Estates residences are shared by personal introduction and carefully managed releases. Register your interest in a private introduction.",
    breadcrumb: "Private Access",
  },
  contact: {
    path: "/contact/",
    title: "Contact Crystal Estates · Partners & Residences",
    description:
      "Write to Crystal Estates as a buyer, broker, landowner, development partner or investor. Every note is read by the founders.",
    breadcrumb: "Contact",
  },
  landowners: {
    path: "/landowners/",
    title: "Landowners & Homeowners in California · Crystal Estates",
    description:
      "For California homeowners and landowners: a sale, a joint venture or another structure suited to your property. Begin a private conversation.",
    breadcrumb: getPartnerGroup("/landowners/").name,
    breadcrumbParent: { name: PARTNER_OVERVIEW.name, path: PARTNER_OVERVIEW.href },
  },
  faq: {
    path: "/faq/",
    title: "Questions About Crystal Estates · FAQ",
    description:
      "Plain answers about Crystal Estates: who we are, what and where we develop, how we work with property owners, and how residences are shared.",
    breadcrumb: "FAQ",
  },
  experience: {
    path: "/experience/",
    title: "Affiliated Experience · Crystal Estates",
    description:
      "Residential development, land transactions and construction technology experience that Crystal Estates' founders bring to every California project.",
    breadcrumb: "Affiliated Experience",
    ogImage: `${SITE_ORIGIN}/images/experience/crystal-manor-hero.webp`,
    ogImageAlt: "Crystal Manor at sunset, Guwahati",
    ogImageWidth: 1600,
    ogImageHeight: 900,
  },
  "experience-crystal-manor": {
    path: "/experience/crystal-manor/",
    title: "Crystal Manor, Guwahati · Affiliated Experience · Crystal Estates",
    description:
      "Crystal Manor, a sold-out residential development by Nav Nirman Developers in Guwahati, Northeast India: 32 four-bedroom residences and 22 penthouses.",
    breadcrumb: "Crystal Manor",
    breadcrumbParent: { name: "Affiliated Experience", path: "/experience/" },
    ogImage: `${SITE_ORIGIN}/images/experience/crystal-manor-hero.webp`,
    ogImageAlt: "Crystal Manor at sunset, a cream residential tower with a copper mansard roof and rooftop trees, Guwahati",
    ogImageWidth: 1600,
    ogImageHeight: 900,
  },
  "experience-summers": {
    path: "/experience/summers-orchid-nirvana/",
    title: "Summers @ Orchid Nirvana, Bengaluru · Affiliated Experience · Crystal Estates",
    description:
      "A plotted residential community in Devanahalli, North Bengaluru, developed jointly by Goyal & Co on 14 acres of land owned by the family of Crystal Estates co-founder Yuvraj Agarwala.",
    breadcrumb: "Summers @ Orchid Nirvana",
    breadcrumbParent: { name: "Affiliated Experience", path: "/experience/" },
    ogImage: `${SITE_ORIGIN}/images/experience/summers-orchid-nirvana-hero.webp`,
    ogImageAlt: "Summers @ Orchid Nirvana, Devanahalli, North Bengaluru",
    ogImageWidth: 1280,
    ogImageHeight: 620,
  },
  "experience-divine": {
    path: "/experience/divine-serenity/",
    title: "Divine Serenity, Dar es Salaam · Affiliated Experience · Crystal Estates",
    description:
      "Divine Serenity, beachside residences in Masaki, Dar es Salaam, by Divine Steels Limited, in which the family of Crystal Estates co-founder Yuvraj Agarwala has invested.",
    breadcrumb: "Divine Serenity",
    breadcrumbParent: { name: "Affiliated Experience", path: "/experience/" },
    ogImage: `${SITE_ORIGIN}/images/experience/divine-serenity-hero.webp`,
    ogImageAlt: "Divine Serenity residences in Masaki, Dar es Salaam",
    ogImageWidth: 1600,
    ogImageHeight: 900,
  },
  "experience-clancy": {
    path: "/experience/clancy-global/",
    title: "Clancy Global · Construction Technology · Crystal Estates",
    description:
      "How Yuvraj Agarwala's work at Clancy Global, a BIM and engineering consultancy, and the 400,000 sq ft digital twin he built shape Crystal Estates' approach to development.",
    breadcrumb: "Clancy Global",
    breadcrumbParent: { name: "Affiliated Experience", path: "/experience/" },
    ogImage: `${SITE_ORIGIN}/images/experience/clancy-global-hero.webp`,
    ogImageAlt: "Clancy Global 5D BIM simulation: a building model linked to schedule and cost",
    ogImageWidth: 1600,
    ogImageHeight: 741,
  },
  "experience-land": {
    path: "/experience/land-transactions/",
    title: "Land Transactions · Oliver Spina · Crystal Estates",
    description:
      "Off-market land transactions in Southwest Florida, Chicago and Upstate South Carolina sourced and facilitated by Crystal Estates co-founder Oliver Spina.",
    breadcrumb: "Land Transactions",
    breadcrumbParent: { name: "Affiliated Experience", path: "/experience/" },
    ogImage: `${SITE_ORIGIN}/images/experience/land-southwest-florida.webp`,
    ogImageAlt: "Aerial view of a waterfront lot in Southwest Florida",
    ogImageWidth: 1100,
    ogImageHeight: 618,
  },
  privacy: {
    path: "/privacy/",
    title: "Privacy Policy (Draft) · Crystal Estates",
    description:
      "How Crystal Estates handles the personal information you send through this website. Draft for legal review.",
    breadcrumb: "Privacy",
    robots: "noindex, follow",
  },
  journal: {
    path: "/journal/",
    title: "Journal · Crystal Estates",
    description: "Essays from Crystal Estates for California landowners and partners.",
    breadcrumb: "Journal",
  },
  "journal-landowner": {
    path: "/journal/landowner-joint-venture-california/",
    title: LANDOWNER_ARTICLE?.titleTag ?? "Journal · Crystal Estates",
    description: LANDOWNER_ARTICLE?.metaDescription ?? "",
    breadcrumb: LANDOWNER_ARTICLE?.title ?? "Journal",
    breadcrumbParent: { name: "Journal", path: "/journal/" },
  },
  "not-found": {
    path: null,
    title: "Page Not Found · Crystal Estates",
    description: "This page could not be found. Return to Crystal Estates.",
    robots: "noindex, follow",
  },
};

const ROUTE_TO_PAGE: Record<string, SeoPageKey> = {
  "/": "home",
  "/index.html": "home",
  "/about": "about",
  "/approach": "approach",
  "/founders": "founders",
  "/partners": "partners",
  "/partners/buyers": "partner-buyers",
  "/partners/brokers": "partner-brokers",
  "/partners/development": "partner-development",
  "/private-access": "private-access",
  "/contact": "contact",
  "/landowners": "landowners",
  "/faq": "faq",
  "/privacy": "privacy",
  "/experience": "experience",
  "/experience/crystal-manor": "experience-crystal-manor",
  "/experience/summers-orchid-nirvana": "experience-summers",
  "/experience/divine-serenity": "experience-divine",
  "/experience/clancy-global": "experience-clancy",
  "/experience/land-transactions": "experience-land",
  "/journal": "journal",
  "/journal/landowner-joint-venture-california": "journal-landowner",
  "/404": "not-found",
};

export function resolveSeoPageKey(pathname: string): SeoPageKey {
  const path = pathname.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";
  return ROUTE_TO_PAGE[path] ?? "not-found";
}

export function canonicalUrl(page: SeoPageKey): string | null {
  const path = SEO_PAGES[page].path;
  return path ? `${SITE_ORIGIN}${path}` : null;
}

export function currentPageUrl(page: SeoPageKey, pathname: string): string {
  const canonical = canonicalUrl(page);
  if (canonical) return canonical;

  const path = pathname.split(/[?#]/, 1)[0];
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_ORIGIN}${normalized === "/" ? "/" : `${normalized.replace(/\/+$/, "")}/`}`;
}

export function structuredData(page: SeoPageKey) {
  const organization = {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "Crystal Estates",
    legalName: "Crystal Estates Development LLC",
    url: `${SITE_ORIGIN}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_ORIGIN}/brand/c-160.png`,
      width: 155,
      height: 160,
    },
    image: SOCIAL_IMAGE,
    slogan: "Exceptional Places. Effortless Living.",
    alternateName: "Crystal Estates Development",
    description: STANDARD_DESCRIPTION,
    foundingDate: "2026-11-03",
    foundingLocation: {
      "@type": "Place",
      name: "California, United States",
    },
    areaServed: [{ "@type": "State", name: "California" }],
    address: {
      "@type": "PostalAddress",
      addressRegion: "CA",
      addressCountry: "US",
    },
    sameAs: [
      "https://www.crunchbase.com/organization/crystal-estates",
      "https://www.linkedin.com/company/crystal-estatesla/",
    ],
    knowsAbout: [
      "single-family home rebuilding",
      "apartment and condominium development",
      "gated weekend-home communities",
      "design-led residential development",
      "landowner joint ventures",
    ],
    email: "admin@crystalestates.us",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer inquiries",
      email: "admin@crystalestates.us",
      areaServed: "US-CA",
      availableLanguage: "English",
    },
    founder: [
      { "@id": `${SITE_ORIGIN}/founders/#yuvraj-agarwala` },
      { "@id": `${SITE_ORIGIN}/founders/#oliver-spina` },
    ],
    disambiguatingDescription:
      "Not affiliated with other companies named Crystal Estates, including the San Jose real estate brokerage at crystalestates.net.",
  };

  const graph: Record<string, unknown>[] = [
    organization,
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_ORIGIN}/`,
      name: "Crystal Estates",
      publisher: { "@id": ORGANIZATION_ID },
      inLanguage: "en-US",
    },
    {
      "@type": "Person",
      "@id": `${SITE_ORIGIN}/founders/#yuvraj-agarwala`,
      name: "Yuvraj Agarwala",
      jobTitle: "Co-founder",
      worksFor: { "@id": ORGANIZATION_ID },
      image: `${SITE_ORIGIN}/brand/yuvraj-portrait.webp`,
      email: "yuvraj@crystalestates.us",
      sameAs: "https://www.linkedin.com/in/yuvraj-agarwala-b376572a5/",
    },
    {
      "@type": "Person",
      "@id": `${SITE_ORIGIN}/founders/#oliver-spina`,
      name: "Oliver Spina",
      jobTitle: "Co-founder",
      worksFor: { "@id": ORGANIZATION_ID },
      image: `${SITE_ORIGIN}/brand/oliver-portrait.webp`,
      email: "oliver@crystalestates.us",
      sameAs: "https://www.linkedin.com/in/oliver-spina/",
    },
  ];

  const pageData = SEO_PAGES[page];
  const pageUrl = canonicalUrl(page);
  if (page !== "home" && page !== "not-found" && pageData.breadcrumb && pageUrl) {
    const breadcrumbItems = [
      { name: "Home", path: "/" },
      ...(pageData.breadcrumbParent
        ? [pageData.breadcrumbParent]
        : []),
      { name: pageData.breadcrumb, path: pageData.path! },
    ];
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: `${SITE_ORIGIN}${crumb.path}`,
      })),
    });
  }

  if (page === "journal-landowner" && pageUrl && LANDOWNER_ARTICLE) {
    graph.push({
      "@type": "Article",
      headline: LANDOWNER_ARTICLE.title,
      datePublished: LANDOWNER_ARTICLE.datePublished,
      author: { "@type": "Organization", name: "Crystal Estates", "@id": ORGANIZATION_ID },
      publisher: { "@id": ORGANIZATION_ID },
      mainEntityOfPage: pageUrl,
    });
    const faq = LANDOWNER_ARTICLE.blocks.find((block) => block.type === "faq");
    if (faq && faq.type === "faq") {
      graph.push({
        "@type": "FAQPage",
        mainEntity: faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      });
    }
  }

  if (page === "faq") {
    graph.push({
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    });
  }

  if (page === "experience" && pageUrl) {
    const detailUrls = [
      ["/experience/crystal-manor/", "Crystal Manor"],
      ["/experience/summers-orchid-nirvana/", "Summers @ Orchid Nirvana"],
      ["/experience/divine-serenity/", "Divine Serenity"],
      ["/experience/clancy-global/", "Clancy Global"],
      ["/experience/land-transactions/", "Land Transactions"],
    ] as const;
    graph.push({
      "@type": "CollectionPage",
      url: pageUrl,
      name: "Affiliated Experience",
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORGANIZATION_ID },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: detailUrls.length,
        itemListElement: detailUrls.map(([path, name], index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: `${SITE_ORIGIN}${path}`,
        })),
      },
    });
  }

  const experienceAbout: Partial<Record<SeoPageKey, Record<string, unknown> | Record<string, unknown>[]>> = {
    "experience-crystal-manor": {
      "@type": "Place",
      name: "Crystal Manor",
      address: { "@type": "PostalAddress", addressLocality: "Guwahati", addressRegion: "Assam", addressCountry: "IN" },
    },
    "experience-summers": {
      "@type": "Place",
      name: "Summers @ Orchid Nirvana",
      address: { "@type": "PostalAddress", addressLocality: "Devanahalli", addressRegion: "Karnataka", addressCountry: "IN" },
    },
    "experience-divine": {
      "@type": "Place",
      name: "Divine Serenity",
      address: { "@type": "PostalAddress", addressLocality: "Dar es Salaam", addressCountry: "TZ" },
    },
    "experience-clancy": {
      "@type": "Organization",
      name: "Clancy Global",
      url: "https://clancy-global.com/",
    },
    "experience-land": [
      { "@type": "Place", name: "Southwest Florida", address: { "@type": "PostalAddress", addressRegion: "FL", addressCountry: "US" } },
      { "@type": "Place", name: "Chicago", address: { "@type": "PostalAddress", addressLocality: "Chicago", addressRegion: "IL", addressCountry: "US" } },
      { "@type": "Place", name: "Upstate South Carolina", address: { "@type": "PostalAddress", addressRegion: "SC", addressCountry: "US" } },
    ],
  };

  if (page.startsWith("experience-") && pageUrl && experienceAbout[page]) {
    graph.push({
      "@type": "WebPage",
      url: pageUrl,
      name: pageData.title,
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORGANIZATION_ID },
      about: experienceAbout[page],
    });
  }

  if (page === "partners") {
    graph.push({
      "@type": "ItemList",
      name: PARTNER_OVERVIEW.name,
      numberOfItems: PARTNER_GROUPS.length,
      itemListElement: PARTNER_GROUPS.map((group, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: group.name,
        item: `${SITE_ORIGIN}${group.href}`,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function renderSeoHead(page: SeoPageKey): string {
  const pageData = SEO_PAGES[page];
  const image = pageData.ogImage ?? SOCIAL_IMAGE;
  const imageAlt = pageData.ogImageAlt ?? SOCIAL_IMAGE_ALT;
  const imageWidth = pageData.ogImageWidth ?? 1200;
  const imageHeight = pageData.ogImageHeight ?? 630;
  const canonical = canonicalUrl(page);
  const canonicalTags = canonical
    ? `<link rel="canonical" href="${escapeHtml(canonical)}" />\n<meta property="og:url" content="${escapeHtml(canonical)}" />`
    : "";
  const jsonLd = JSON.stringify(structuredData(page), null, 2).replace(/</g, "\\u003c");

  return `<!-- CRYSTAL_SEO_HEAD_START -->
<title>${escapeHtml(pageData.title)}</title>
<meta name="description" content="${escapeHtml(pageData.description)}" />
<meta name="robots" content="${pageData.robots ?? "index, follow"}" />
${canonicalTags}
<meta property="og:title" content="${escapeHtml(pageData.title)}" />
<meta property="og:description" content="${escapeHtml(pageData.description)}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Crystal Estates" />
<meta property="og:image" content="${escapeHtml(image)}" />
<meta property="og:image:width" content="${imageWidth}" />
<meta property="og:image:height" content="${imageHeight}" />
<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />
<meta property="og:locale" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${escapeHtml(pageData.title)}" />
<meta name="twitter:description" content="${escapeHtml(pageData.description)}" />
<meta name="twitter:image" content="${escapeHtml(image)}" />
<script id="crystal-structured-data" type="application/ld+json">${jsonLd}</script>
<!-- CRYSTAL_SEO_HEAD_END -->`;
}

export function serializeStructuredData(page: SeoPageKey): string {
  return JSON.stringify(structuredData(page)).replace(/</g, "\\u003c");
}
