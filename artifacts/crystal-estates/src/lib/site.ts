import { useEffect } from "react";
import {
  canonicalUrl,
  currentPageUrl,
  SEO_PAGES,
  serializeStructuredData,
  type SeoPageKey,
} from "./seo-data";
import {
  CONTACT_PURPOSES,
  findContactPurpose,
  PARTNER_GROUPS,
  PARTNER_OVERVIEW,
  type PurposeSlug,
} from "./site-data";

export { CONTACT_PURPOSES, PARTNER_GROUPS, PARTNER_OVERVIEW } from "./site-data";
export type { PurposeSlug } from "./site-data";

export const CONTACT_EMAIL = "admin@crystalestates.us";
export const COMPANY_LINKEDIN = "https://www.linkedin.com/company/crystal-estatesla/";
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export const brand = (name: string) => `${BASE}/brand/${name}`;

export const FOUNDERS = [
  {
    id: "yuvraj",
    name: "Yuvraj Agarwala",
    email: "yuvraj@crystalestates.us",
    linkedin: "https://www.linkedin.com/in/yuvraj-agarwala-b376572a5/",
    portrait: "yuvraj-portrait.webp",
    w: 562,
    h: 750,
    alt: "Portrait of Yuvraj Agarwala, co-founder of Crystal Estates, in a dark suit by a city window",
    focus: "Strategy · Modeling · Technology",
    summary: "Strategy, modeling and construction technology.",
    bio: "Yuvraj's experience spans construction technology, real estate investment and development strategy. At Clancy Global, a BIM and engineering consultancy, he worked as founder's associate across business strategy, financial modeling and the implementation of construction technology, and built a 400,000 sq ft digital twin himself. Through his family's real estate business in India, he has worked on property acquisitions and development joint ventures. He brings this perspective to Crystal Estates with a focus on thoughtful development, disciplined commercial decisions and lasting partnerships.",
    more: "Yuvraj approaches problems from first principles and across disciplines. At Crystal Estates, he focuses on strategy, modeling and the use of technology to support thoughtful development decisions.",
  },
  {
    id: "oliver",
    name: "Oliver Spina",
    email: "oliver@crystalestates.us",
    linkedin: "https://www.linkedin.com/in/oliver-spina/",
    portrait: "oliver-portrait.webp",
    w: 626,
    h: 834,
    alt: "Portrait of Oliver Spina, co-founder of Crystal Estates, in a dark suit and tie",
    focus: "Acquisitions · Markets · Disciplined execution",
    summary: "Acquisitions, markets and disciplined execution.",
    bio: "Born and raised in Los Angeles, Oliver studied Real Estate Development at the University of Southern California. He began in residential property with three years at St Arthur Homes in the United Kingdom, co-founded FST Property Group, a land acquisitions business working across Florida and Illinois, and later interned at Serac Group, a UK property technology company. He brings hands-on experience in sourcing land, negotiating with owners and closing transactions across the United States and United Kingdom.",
    more: "At Crystal Estates, Oliver focuses on acquisitions, understanding markets and disciplined execution: finding properties with genuine character and making sure every step toward them is handled with care.",
  },
] as const;

export type Founder = (typeof FOUNDERS)[number];

export const JOURNAL_NAV = { href: "/journal/", label: "Journal" } as const;

export const NAV_GROUPS = [
  {
    id: "about",
    label: "About",
    links: [
      { href: "/about/", label: "About Crystal Estates" },
      { href: "/approach/", label: "Our Approach" },
      { href: "/founders/", label: "Founders" },
      { href: JOURNAL_NAV.href, label: JOURNAL_NAV.label },
    ],
  },
  {
    id: "partners",
    label: PARTNER_OVERVIEW.name,
    links: [
      { href: PARTNER_OVERVIEW.href, label: PARTNER_OVERVIEW.navLabel },
      { href: "/landowners/", label: "Landowners" },
      { href: "/partners/brokers/", label: "Brokers" },
      { href: "/partners/development/", label: "Development Partners" },
      { href: "/contact/?purpose=investment", label: "Investors" },
      { href: "/private-access/", label: "Buyers" },
    ],
  },
] as const;

export const EXPERIENCE_NAV = { href: "/experience/", label: "Affiliated Experience" } as const;
export const NAV = [{ href: "/contact/", label: "Contact" }] as const;
export const PRIVATE_ACCESS_LINK = { href: "/private-access/", label: "Private Access" } as const;
export const FOOTER_NAV = [
  { href: "/about/", label: "About" },
  { href: "/approach/", label: "Our Approach" },
  { href: "/founders/", label: "Founders" },
  { href: EXPERIENCE_NAV.href, label: EXPERIENCE_NAV.label },
  { href: JOURNAL_NAV.href, label: JOURNAL_NAV.label },
  { href: PARTNER_OVERVIEW.href, label: PARTNER_OVERVIEW.name },
  { href: "/landowners/", label: "Landowners" },
  { href: "/partners/brokers/", label: "Brokers" },
  { href: "/partners/development/", label: "Development Partners" },
  { href: "/contact/?purpose=investment", label: "Investors" },
  { href: "/private-access/", label: "Private Access" },
  { href: "/contact/", label: "Contact" },
  { href: "/faq/", label: "FAQ" },
  { href: "/privacy/", label: "Privacy" },
] as const;

/**
 * Inquiry purposes. The slug is the public URL query value (/contact/?purpose=land).
 */
export const PURPOSES = CONTACT_PURPOSES;
export const findPurpose = findContactPurpose;

export function mailto(subject: string, body?: string) {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${CONTACT_EMAIL}?${params.join("&")}`;
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function useSeo(page: SeoPageKey) {
  useEffect(() => {
    const metadata = SEO_PAGES[page];
    const pageUrl = currentPageUrl(page, window.location.pathname);
    document.title = metadata.title;
    setMeta("name", "description", metadata.description);
    setMeta("name", "robots", metadata.robots ?? "index, follow");
    setMeta("property", "og:title", metadata.title);
    setMeta("property", "og:description", metadata.description);
    setMeta("property", "og:url", pageUrl);
    setMeta("property", "og:image", metadata.ogImage ?? "https://crystalestates.us/og-image.jpg");
    setMeta("name", "twitter:title", metadata.title);
    setMeta("name", "twitter:description", metadata.description);
    setMeta("name", "twitter:image", metadata.ogImage ?? "https://crystalestates.us/og-image.jpg");

    const canonical = canonicalUrl(page);
    const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      const canonicalLink = existingCanonical ?? document.createElement("link");
      canonicalLink.rel = "canonical";
      canonicalLink.href = canonical;
      if (!existingCanonical) document.head.appendChild(canonicalLink);
    } else {
      existingCanonical?.remove();
    }

    let structuredDataScript = document.head.querySelector<HTMLScriptElement>(
      "#crystal-structured-data",
    );
    if (!structuredDataScript) {
      structuredDataScript = document.createElement("script");
      structuredDataScript.id = "crystal-structured-data";
      structuredDataScript.type = "application/ld+json";
      document.head.appendChild(structuredDataScript);
    }
    structuredDataScript.textContent = serializeStructuredData(page);
  }, [page]);
}
