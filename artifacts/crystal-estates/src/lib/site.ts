import { useEffect } from "react";
import {
  canonicalUrl,
  currentPageUrl,
  SEO_PAGES,
  serializeStructuredData,
  type SeoPageKey,
} from "./seo-data";

export const CONTACT_EMAIL = "admin@crystalestates.us";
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
    focus: "Strategy · Modelling · Technology",
    summary:
      "Yuvraj brings experience across real estate, construction technology and development strategy. His work spans Clancy Global, real estate investment platform ALT DRX, and his family’s real estate business in India, where he has contributed to structuring acquisitions and development joint ventures.",
    bio: "Yuvraj’s experience spans construction technology, real estate investment and development strategy. At Clancy Global, a construction technology firm, he worked directly with the founder across business strategy, financial modelling, valuations and investor research. At ALT DRX, a fractional real estate investment platform, he contributed to growth initiatives and explored financing partnerships with financial institutions. Through his family’s real estate business in India, he has worked on structuring property acquisitions and development joint ventures. He brings this perspective to Crystal Estates with a focus on thoughtful development, disciplined commercial decisions and lasting partnerships.",
    more: "Yuvraj approaches problems from first principles and across disciplines. At Crystal Estates, he focuses on strategy, modelling and the use of technology to support thoughtful development decisions.",
  },
  {
    id: "oliver",
    name: "Oliver Spina",
    email: "Oliver@crystalestates.us",
    linkedin: "https://www.linkedin.com/in/oliver-spina/",
    portrait: "oliver-portrait.webp",
    w: 626,
    h: 834,
    alt: "Portrait of Oliver Spina, co-founder of Crystal Estates, in a dark suit and tie",
    focus: "Acquisitions · Markets · Disciplined execution",
    summary:
      "Born and raised in Los Angeles, Oliver brings experience in real estate acquisitions and residential property across the United States and United Kingdom. He has studied Real Estate Development at the University of Southern California, combining his academic background with hands-on experience in identifying and pursuing real estate opportunities.",
    bio: "Born and raised in Los Angeles, Oliver brings experience in real estate acquisitions and residential property across the United States and United Kingdom. He has studied Real Estate Development at the University of Southern California, combining his academic background with hands-on experience in identifying and pursuing real estate opportunities.",
    more: "At Crystal Estates, Oliver focuses on acquisitions, understanding markets and disciplined execution: finding land with genuine character and making sure every step toward it is handled with care.",
  },
] as const;

export type Founder = (typeof FOUNDERS)[number];

export const NAV = [
  { href: "/about/", label: "About" },
  { href: "/approach/", label: "Approach" },
  { href: "/partners/", label: "Ecosystem Partners" },
  { href: "/founders/", label: "Founders" },
  { href: "/private-access/", label: "Private Access" },
] as const;

export const PARTNER_NAV = [
  { href: "/partners/", label: "Overview" },
  { href: "/partners/buyers/", label: "Buyers" },
  { href: "/partners/brokers/", label: "Brokers" },
  { href: "/landowners/", label: "Landowners" },
  { href: "/partners/development/", label: "Development Partners" },
] as const;

/**
 * Inquiry purposes. The slug is the public URL query value (/contact?purpose=land).
 * To add a delivery integration later (e.g. a form endpoint or CRM), reuse
 * `buildInquiry` below as the single source of subject/body content.
 */
export const PURPOSES = [
  {
    slug: "land",
    label: "Land / Development Opportunity",
    context:
      "If you hold land or know of a site with real character, we would value an early, unhurried conversation about its setting, history and what you hope for it.",
    prompts: ["General location and approximate size", "How you are connected to the land", "What you would hope to see happen there"],
  },
  {
    slug: "investment",
    label: "Investment or Partnership",
    context:
      "We are forming relationships with partners who share a long view. An introduction is a starting point for mutual understanding, not an offering.",
    prompts: ["Who you are and the perspective you bring", "The kinds of partnerships you pursue", "Anything you would like to understand about us"],
  },
  {
    slug: "architecture",
    label: "Architecture / Design",
    context:
      "Architecture is at the centre of how we think. We would like to meet architects, landscape designers and interior studios whose work is quiet, material and humane.",
    prompts: ["Your studio and a link to your work", "Projects or ideas that matter to you", "How you like to collaborate"],
  },
  {
    slug: "construction",
    label: "Construction / Delivery",
    context:
      "Good design depends on careful delivery. We welcome builders, consultants and technology partners who value precision and transparent collaboration.",
    prompts: ["Your firm and its focus", "The scale and type of work you deliver", "Regions where you operate"],
  },
  {
    slug: "broker",
    label: "Broker Introduction",
    context:
      "Brokers often know a place long before it is listed. We welcome introductions to land and opportunities suited to thoughtfully designed residential development.",
    prompts: ["Your brokerage and market", "The type of opportunities you see", "How you prefer to work with developers"],
  },
  {
    slug: "residences",
    label: "Future Residences",
    context:
      "Our first developments are still being shaped. You are welcome to introduce yourself and be considered for future personal introductions.",
    prompts: ["A little about you", "What draws you to a Crystal Estates residence", "How you would like us to reach you"],
  },
  {
    slug: "other",
    label: "Other",
    context: "If your reason for writing does not fit neatly anywhere else, we would still like to hear from you.",
    prompts: ["Who you are", "What you would like to discuss"],
  },
] as const;

export type PurposeSlug = (typeof PURPOSES)[number]["slug"];

export function findPurpose(slug: string | null | undefined) {
  return PURPOSES.find((p) => p.slug === slug || p.label === slug);
}

export function buildInquiry(slug: PurposeSlug) {
  const p = findPurpose(slug) ?? PURPOSES[PURPOSES.length - 1];
  const subject = `Crystal Estates · ${p.label}`;
  const body = [
    "Hello Oliver and Yuvraj,",
    "",
    `I am writing regarding: ${p.label}.`,
    "",
    ...p.prompts.map((q) => `${q}:\n`),
    "",
    "Kind regards,",
    "",
  ].join("\n");
  return { subject, body };
}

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
    setMeta("name", "twitter:title", metadata.title);
    setMeta("name", "twitter:description", metadata.description);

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
