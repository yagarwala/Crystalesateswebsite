import { useEffect } from "react";

export const CONTACT_EMAIL = "admin@crystalestates.us";
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export const brand = (name: string) => `${BASE}/brand/${name}`;

export const BRAND_CAPTION = "Brand study · The Crystal Estates mark rendered in stone and bronze. A concept, not an existing office or development.";

export const FOUNDERS = [
  {
    id: "oliver",
    name: "Oliver Spina",
    email: "Oliver@crystalestates.us",
    portrait: "oliver-portrait.webp",
    w: 626,
    h: 834,
    alt: "Portrait of Oliver Spina, co-founder of Crystal Estates, in a dark suit and tie",
    focus: "Acquisitions · Markets · Disciplined execution",
    summary:
      "Born and raised in Los Angeles. Oliver's background is in land acquisitions and residential property, from vacant-land deals in Florida and Illinois to UK residential work, and he is studying Real Estate Development at USC.",
    bio: "Oliver Spina was born and raised in Los Angeles, where an early curiosity about how places are made became a working interest in property. Beginning in ninth grade, he spent three years involved in UK residential property at St Arthur Homes, gaining early exposure to how homes are sourced, assessed and brought to market. While still in high school, he co-founded FST Property Group, focused on vacant-land acquisitions in Florida and Illinois. There he worked across sourcing, seller negotiation, purchase agreements, buyer relationships and closings, and helped build the acquisition team and its technology workflows. He later completed a proptech internship with Serac Group in the UK, and is currently pursuing a bachelor's degree in Real Estate Development at USC.",
    more: "At Crystal Estates, Oliver focuses on acquisitions, understanding markets and disciplined execution: finding land with genuine character and making sure every step toward it is handled with care.",
  },
  {
    id: "yuvraj",
    name: "Yuvraj Agarwala",
    email: "yuvraj@crystalestates.us",
    portrait: "yuvraj-portrait.webp",
    w: 562,
    h: 750,
    alt: "Portrait of Yuvraj Agarwala, co-founder of Crystal Estates, in a dark suit by a city window",
    focus: "Strategy · Modelling · Technology",
    summary:
      "An entrepreneur since twelve, Yuvraj works across construction technology, financial modelling and strategy, including building a BIM digital twin for a large residential development and growing up around his family's development work in India.",
    bio: "Yuvraj Agarwala's entrepreneurial path began at twelve, when he started studying and participating in Indian stock markets. He went on to explore a range of industries and exited an early venture at sixteen. His work since has moved between entrepreneurship, construction technology, investment, financial modelling, strategy and technology operations. At Clancy Global, he worked closely with the founder on strategy, investor research, financial analysis, marketing and emerging technology, and built a BIM digital twin of a 400,000 sq ft residential development. At ALT DRX, a fractional ownership platform, he contributed to marketing, customer acquisition and financing partnerships. He has also grown up around his family's acquisitions, development and joint-venture activity in India.",
    more: "Yuvraj approaches problems from first principles and across disciplines. At Crystal Estates, he focuses on strategy, modelling and the use of technology to support thoughtful development decisions.",
  },
] as const;

export type Founder = (typeof FOUNDERS)[number];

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
