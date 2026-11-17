import {
  getPartnerGroup,
  PARTNER_GROUPS,
  PARTNER_OVERVIEW,
} from "./site-data";

export const SITE_ORIGIN = "https://crystalestates.us";
export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
export const SOCIAL_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;
export const SOCIAL_IMAGE_ALT = "Crystal Estates · Exceptional Places. Effortless Living.";

export type FaqItem = {
  question: string;
  answer: string;
  linkText?: string;
  linkHref?: string;
};

export const FAQ_ITEMS = [
  {
    question: "What is Crystal Estates?",
    answer:
      "Crystal Estates (Crystal Estates Development LLC) is a design-led real estate development company founded in California in 2026 by Yuvraj Agarwala and Oliver Spina. It develops thoughtfully designed residences and communities that bring together architecture, nature and effortless ownership, beginning in Southern California and, where the right opportunity arises, the San Francisco Bay Area.",
  },
  {
    question: "What does Crystal Estates develop?",
    answer:
      "Thoughtfully designed residences and communities, planned as a whole with their landscape. Some may be second homes within an easy drive of the city; others may be places to live every day.",
  },
  {
    question: "Is Crystal Estates connected to other companies with the same name?",
    answer:
      "No. Crystal Estates at crystalestates.us is an independent company. It is not affiliated with other businesses called Crystal Estates, including the real estate brokerage in San Jose.",
  },
  {
    question: "Where will Crystal Estates build?",
    answer:
      "We are beginning in Southern California, around Los Angeles and San Diego, and will consider the San Francisco Bay Area where the right opportunity arises. We share specific places once a site is secured.",
  },
  {
    question: "How are residences made available?",
    answer:
      "By personal introduction rather than public listing. You can register your interest on the Private Access page, and we will write to you personally.",
    linkText: "Private Access page",
    linkHref: "/private-access/",
  },
  {
    question: "What does \"invite-only\" mean?",
    answer:
      "Residences are shared through personal introductions and carefully managed releases, rather than broad public marketing. Registering interest is free and does not commit you to anything.",
  },
  {
    question: "How does working with a landowner work?",
    answer:
      "There is no single structure. Depending on the land and the owner's goals, it may be a joint venture, where the land is contributed to a shared project and the owner takes part in its outcome; an outright acquisition; or another structure we agree together. Each arrangement is specific to the site, agreed in writing, and reviewed by the landowner's own advisors.",
    linkText: "joint venture",
    linkHref: "/landowners/",
  },
  {
    question: "What kind of land are you looking for?",
    answer:
      "Land with natural character, such as mature trees, views, gentle topography, vineyards or orchards, in Southern California or, where the right opportunity arises, the San Francisco Bay Area. If a site is not right for what we develop, we will say so.",
  },
  {
    question: "Do you work with brokers?",
    answer:
      "Yes. If you know of land suited to a thoughtfully designed residential development, we welcome an introduction. See our page for brokers.",
    linkText: "page for brokers",
    linkHref: "/partners/brokers/",
  },
  {
    question: "Are the images on the website real projects?",
    answer:
      "No. The imagery illustrates our design direction. It does not depict a current Crystal Estates development.",
  },
  {
    question: "Who are the founders?",
    answer:
      "Yuvraj Agarwala and Oliver Spina. Oliver was born and raised in Los Angeles and has studied Real Estate Development at the University of Southern California. Yuvraj's background spans construction technology, real estate investment and his family's real estate business in India.",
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
  | "not-found";

type SeoPage = {
  path: string | null;
  title: string;
  description: string;
  breadcrumb?: string;
  breadcrumbParent?: { name: string; path: string };
  robots?: "index, follow" | "noindex, follow";
};

export const SEO_PAGES: Record<SeoPageKey, SeoPage> = {
  home: {
    path: "/",
    title: "Crystal Estates · Design-Led Real Estate Development",
    description:
      "Design-led real estate development in California: thoughtfully designed residences and communities. Exceptional Places. Effortless Living.",
  },
  about: {
    path: "/about/",
    title: "About Crystal Estates · A More Considered Way of Living",
    description:
      "Crystal Estates develops residences and communities around light, landscape, material and privacy, beginning in Southern California.",
    breadcrumb: "About",
  },
  approach: {
    path: "/approach/",
    title: "Our Approach to Design-Led Development · Crystal Estates",
    description:
      "Five stages guide how Crystal Estates works: understand the place, design for people, plan the whole setting, build with discipline.",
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
    title: "Ecosystem Partners · Crystal Estates",
    description:
      "Crystal Estates builds productive, transparent relationships with landowners, investors, architects, contractors, brokers and homeowners.",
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
      "For luxury brokers: introduce land, opportunities or future homeowners to Crystal Estates. Every introduction is handled privately.",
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
    title: "Private Access to Future Residences · Crystal Estates",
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
    title: "Working With Landowners in California · Crystal Estates",
    description:
      "For California landowners: a joint venture, an acquisition or another structure suited to your land. Begin a private conversation with Crystal Estates.",
    breadcrumb: getPartnerGroup("/landowners/").name,
    breadcrumbParent: { name: PARTNER_OVERVIEW.name, path: PARTNER_OVERVIEW.href },
  },
  faq: {
    path: "/faq/",
    title: "Questions About Crystal Estates · FAQ",
    description:
      "Plain answers about Crystal Estates: who we are, what and where we develop, how we work with landowners, and how future residences will be shared.",
    breadcrumb: "FAQ",
  },
  privacy: {
    path: "/privacy/",
    title: "Privacy Policy (Draft) · Crystal Estates",
    description:
      "How Crystal Estates handles the personal information you send through this website. Draft for legal review.",
    breadcrumb: "Privacy",
    robots: "noindex, follow",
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
    description:
      "Crystal Estates (Crystal Estates Development LLC) is a design-led real estate development company founded in California in 2026 by Yuvraj Agarwala and Oliver Spina. It develops thoughtfully designed residences and communities that bring together architecture, nature and effortless ownership, beginning in Southern California and, where the right opportunity arises, the San Francisco Bay Area. It is not affiliated with other companies named Crystal Estates, including the San Jose brokerage at crystalestates.net.",
    foundingDate: "2026",
    foundingLocation: {
      "@type": "Place",
      name: "California, United States",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Southern California" },
      { "@type": "AdministrativeArea", name: "San Francisco Bay Area" },
    ],
    knowsAbout: [
      "design-led residential development",
      "landowner joint ventures",
      "residential communities",
      "design-led residences",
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
      email: "Oliver@crystalestates.us",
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
<meta property="og:image" content="${SOCIAL_IMAGE}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${escapeHtml(SOCIAL_IMAGE_ALT)}" />
<meta property="og:locale" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${escapeHtml(pageData.title)}" />
<meta name="twitter:description" content="${escapeHtml(pageData.description)}" />
<meta name="twitter:image" content="${SOCIAL_IMAGE}" />
<script id="crystal-structured-data" type="application/ld+json">${jsonLd}</script>
<!-- CRYSTAL_SEO_HEAD_END -->`;
}

export function serializeStructuredData(page: SeoPageKey): string {
  return JSON.stringify(structuredData(page)).replace(/</g, "\\u003c");
}
