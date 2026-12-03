export const PARTNER_OVERVIEW = {
  name: "Partners",
  href: "/partners/",
  navLabel: "Overview",
} as const;

export const PARTNER_GROUPS = [
  {
    name: "Buyers",
    href: "/partners/buyers/",
    oneLiner: "For future homeowners: residences shared by personal introduction.",
    ctaLabel: "Register your interest",
    ctaHref: "/private-access/",
    purposeSlug: "residences",
    contactContext:
      "Register your interest to be considered for personal introductions to Crystal Estates residences.",
    contactPrompts: [
      "A little about you",
      "What draws you to a Crystal Estates residence",
      "How you would like us to reach you",
    ],
  },
  {
    name: "Brokers",
    href: "/partners/brokers/",
    oneLiner: "Introductions to homes, development sites and future homeowners, handled privately.",
    ctaLabel: "Introduce a property",
    ctaHref: "/partners/brokers/",
    purposeSlug: "broker",
    contactContext:
      "Brokers often know a property long before it is listed. We welcome introductions to single-family rebuild and infill opportunities, apartment and condominium sites, and land for weekend-home communities.",
    contactPrompts: [
      "Your brokerage and market",
      "The type of opportunities you see",
      "How you prefer to work with developers",
    ],
  },
  {
    name: "Landowners",
    href: "/landowners/",
    oneLiner:
      "If you own an existing home, a lot or land with real character, we welcome a private conversation about its future.",
    ctaLabel: "Introduce a property",
    ctaHref: "/landowners/",
    purposeSlug: "land",
    contactContext:
      "If you own an existing home, a lot or land with real character, we welcome an unhurried conversation about its setting, history and future.",
    contactPrompts: [
      "General location and approximate size",
      "How you are connected to the property",
      "What you would like to see happen there",
    ],
  },
  {
    name: "Development Partners",
    href: "/partners/development/",
    oneLiner:
      "Architects, general contractors, engineers, compliance and permitting consultants, and landscape and interior designers.",
    ctaLabel: "Introduce your practice",
    ctaHref: "/partners/development/",
    purposeSlug: "development",
    contactContext:
      "We work with architects, general contractors, engineers, compliance and permitting consultants, and landscape and interior designers whose work is quiet, precise and humane.",
    contactPrompts: [
      "Your firm, discipline and a link to your work",
      "The scale and type of work you deliver",
      "Regions where you work",
    ],
  },
  {
    name: "Investors",
    href: "/contact/?purpose=investment",
    oneLiner:
      "For partners who value patience, discipline and a long view of what lasting places require.",
    ctaLabel: "Contact us",
    ctaHref: "/contact/?purpose=investment",
    purposeSlug: "investment",
    contactContext:
      "We work with partners who share a long view. An introduction is a starting point for mutual understanding, not an offering.",
    contactPrompts: [
      "Who you are and the perspective you bring",
      "The kinds of partnerships you pursue",
      "Anything you would like to understand about us",
    ],
  },
] as const;

export const OTHER_PURPOSE = {
  slug: "other",
  label: "Other",
  context: "If your reason for writing does not fit neatly elsewhere, we are glad to hear from you.",
  prompts: ["Who you are", "What you would like to discuss"],
} as const;

export const CONTACT_PURPOSES = [
  ...PARTNER_GROUPS.map((group) => ({
    slug: group.purposeSlug,
    label: group.name,
    context: group.contactContext,
    prompts: group.contactPrompts,
  })),
  OTHER_PURPOSE,
] as const;

export type PurposeSlug = (typeof CONTACT_PURPOSES)[number]["slug"];

const LEGACY_PURPOSE_ALIASES: Record<string, string> = {
  architecture: "development",
  construction: "development",
};

export function findContactPurpose(slug: string | null | undefined) {
  if (!slug) return undefined;
  const normalized = LEGACY_PURPOSE_ALIASES[slug] ?? slug;
  return CONTACT_PURPOSES.find((purpose) => purpose.slug === normalized || purpose.label === slug);
}

export function getPartnerGroup(href: string) {
  const group = PARTNER_GROUPS.find((item) => item.href === href);
  if (!group) throw new Error(`No partner group is configured for ${href}.`);
  return group;
}
