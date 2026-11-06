import { useEffect } from "react";

export const CONTACT_EMAIL = "admin@crystalestates.us";
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export const img = (name: string) => `${BASE}/images/${name}`;

export const STUDY_CAPTION = "Architectural study · An expression of our vision.";

export const NAV = [
  { href: "/about", label: "About" },
  { href: "/approach", label: "Approach" },
  { href: "/founders", label: "Founders" },
  { href: "/private-access", label: "Private Access" },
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
      "Brokers often know a place long before it is listed. We welcome introductions to land and opportunities that fit an intimate, design-led retreat.",
    prompts: ["Your brokerage and market", "The type of opportunities you see", "How you prefer to work with developers"],
  },
  {
    slug: "residences",
    label: "Future Residences",
    context:
      "Our first developments are still being shaped. You are welcome to introduce yourself and be considered for future personal introductions.",
    prompts: ["A little about you", "What draws you to a retreat in Southern California", "How you would like us to reach you"],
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

export function useSeo(title: string, description: string) {
  useEffect(() => {
    const full = title.includes("Crystal Estates") ? title : `${title} · Crystal Estates`;
    document.title = full;
    setMeta("name", "description", description);
    setMeta("property", "og:title", full);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", window.location.href);
    setMeta("name", "twitter:title", full);
    setMeta("name", "twitter:description", description);
  }, [title, description]);
}
