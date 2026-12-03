import { EXPERIENCE_IMAGES, type ExperienceImage } from "./experience-images";

export const FOOTNOTE_SHORT =
  "Projects of the companies named. Not developments of Crystal Estates Development LLC.";
export const FOOTNOTE_FULL =
  "Affiliated experience: projects of the companies named, shown to reflect our founders' prior roles and family business. Crystal Estates Development LLC develops in California and does not own, market or offer any of these projects.";

export type CountryCode = "in" | "tz" | "us";
export type ExperienceTag =
  | "Residential Development"
  | "Land Transactions"
  | "Construction Technology"
  | "PropTech";

export const EXPERIENCE_FILTERS = [
  "All",
  "Residential Development",
  "Land Transactions",
  "Construction Technology",
  "PropTech",
] as const;

export type ExperienceFilter = (typeof EXPERIENCE_FILTERS)[number];

export type ExperienceCard = {
  slug: string;
  order: number;
  tag: ExperienceTag;
  country: CountryCode;
  location: string;
  name: string;
  roleLine: string;
  fact: string;
  image: ExperienceImage;
  alt: string;
  href: string;
};

const img = EXPERIENCE_IMAGES;

export const EXPERIENCE_CARDS: ExperienceCard[] = [
  {
    slug: "crystal-manor",
    order: 1,
    tag: "Residential Development",
    country: "in",
    location: "Guwahati, Northeast India",
    name: "Crystal Manor",
    roleLine: "Family development · Yuvraj Agarwala",
    fact: "32 four-bedroom residences and 22 penthouses · Sold out",
    image: img["crystal-manor-card"],
    alt: "Crystal Manor, a cream residential tower with a copper mansard roof at sunset, Guwahati",
    href: "/experience/crystal-manor/",
  },
  {
    slug: "summers-orchid-nirvana",
    order: 2,
    tag: "Residential Development",
    country: "in",
    location: "Bengaluru, India (Silicon Valley of India)",
    name: "Summers @ Orchid Nirvana",
    roleLine: "Joint development with Goyal & Co · Yuvraj Agarwala",
    fact: "14 acres · Plotted community",
    image: img["summers-orchid-nirvana-card"],
    alt: "Summers @ Orchid Nirvana, a plotted residential community in Devanahalli, Bengaluru",
    href: "/experience/summers-orchid-nirvana/",
  },
  {
    slug: "land-southwest-florida",
    order: 3,
    tag: "Land Transactions",
    country: "us",
    location: "Southwest Florida",
    name: "Waterfront land, Southwest Florida",
    roleLine: "Oliver Spina",
    fact: "0.5 acres · $155,000",
    image: img["land-southwest-florida-card"],
    alt: "Aerial view of a waterfront lot between homes in Southwest Florida",
    href: "/experience/land-transactions/#southwest-florida",
  },
  {
    slug: "clancy-global",
    order: 4,
    tag: "Construction Technology",
    country: "in",
    location: "Mumbai, India",
    name: "Clancy Global",
    roleLine: "Founder's associate · Yuvraj Agarwala",
    fact: "A 400,000 sq ft digital twin",
    image: img["clancy-global-card"],
    alt: "5D BIM simulation of a building with schedule and cost dashboard, Clancy Global",
    href: "/experience/clancy-global/",
  },
  {
    slug: "divine-serenity",
    order: 5,
    tag: "Residential Development",
    country: "tz",
    location: "Dar es Salaam, Tanzania",
    name: "Divine Serenity",
    roleLine: "Family investment · Yuvraj Agarwala",
    fact: "136 beachside residences in Masaki",
    image: img["divine-serenity-card"],
    alt: "Divine Serenity residences in Masaki, Dar es Salaam",
    href: "/experience/divine-serenity/",
  },
  {
    slug: "land-chicago",
    order: 6,
    tag: "Land Transactions",
    country: "us",
    location: "Chicago, Illinois",
    name: "Infill land, Chicago",
    roleLine: "Oliver Spina",
    fact: "0.6 acres · $50,000",
    image: img["land-chicago-card"],
    alt: "Vacant infill lot between brick and greystone buildings in Chicago",
    href: "/experience/land-transactions/#chicago",
  },
  {
    slug: "alt-drx",
    order: 7,
    tag: "PropTech",
    country: "in",
    location: "Bengaluru, India",
    name: "ALT DRX",
    roleLine: "Yuvraj Agarwala",
    fact: "Real estate ownership, one square foot at a time",
    image: img["alt-drx-card"],
    alt: "ALT DRX platform homepage",
    href: "/experience/alt-drx/",
  },
  {
    slug: "land-upstate-south-carolina",
    order: 8,
    tag: "Land Transactions",
    country: "us",
    location: "Upstate South Carolina",
    name: "Residential land, Upstate South Carolina",
    roleLine: "Oliver Spina",
    fact: "1.2 acres · $75,000",
    image: img["land-upstate-south-carolina-card"],
    alt: "Aerial view of a wooded residential lot in an Upstate South Carolina cul-de-sac",
    href: "/experience/land-transactions/#upstate-south-carolina",
  },
];

export type Fact = { label: string; value: string };
export type NamedLink = { label: string; href: string; external?: boolean };
export type CaptionImage = { image: ExperienceImage; alt: string };

export type BrochureBlock = {
  pdf: string;
  sizeLabel: string;
  caption: string;
  thumbs: CaptionImage[];
};

export type ProjectDetail = {
  slug: string;
  hero: ExperienceImage;
  heroAlt: string;
  tag: ExperienceTag;
  country: CountryCode;
  location: string;
  name: string;
  subtitle: string;
  overview: string;
  facts: Fact[];
  mark:
    | { kind: "logo"; image: ExperienceImage; alt: string; caption: string }
    | { kind: "typeset"; name: string; caption: string };
  role: string;
  brings: string;
  amenities?: string[];
  features?: string[];
  capabilities?: { heading: string; items: string[] };
  gallery?: CaptionImage[];
  youtube?: boolean;
  brochure?: BrochureBlock;
  documents?: { href: string; label: string; sizeLabel: string }[];
  links: NamedLink[];
  browserFrame?: boolean;
};

export const PROJECTS: Record<string, ProjectDetail> = {
  "crystal-manor": {
    slug: "crystal-manor",
    hero: img["crystal-manor-hero"],
    heroAlt: "Crystal Manor at sunset, a cream residential tower with a copper mansard roof and rooftop trees, Guwahati",
    tag: "Residential Development",
    country: "in",
    location: "Guwahati, Northeast India",
    name: "Crystal Manor",
    subtitle: "A creation of Nav Nirman Developers, Guwahati",
    overview:
      "Crystal Manor is the flagship residential project of Yuvraj's family: 32 four-bedroom residences and 22 penthouses on R.G. Baruah Road, in the center of Guwahati, the largest city in Northeast India. A podium clubhouse, open terraces facing four directions and landscaped grounds sit within a classically proportioned building. The project is sold out.",
    facts: [
      { label: "Developer", value: "Nav Nirman Developers" },
      { label: "Location", value: "R.G. Baruah Road, Guwahati, Assam, India" },
      { label: "Residences", value: "32 four-bedroom residences and 22 penthouses" },
      { label: "Four-bedroom sizes", value: "About 2,300 to 2,800 sq ft" },
      { label: "Site", value: "1.4 acres" },
      { label: "Status", value: "Sold out" },
      { label: "Estimated project revenue", value: "$75 million" },
      { label: "Registration", value: "RERAA KM 77 OF 2022-2023" },
    ],
    mark: { kind: "typeset", name: "Nav Nirman Developers", caption: "Courtesy of Nav Nirman Developers" },
    role: "Crystal Manor is a project of Yuvraj's family business. Working within it, Yuvraj saw a residential building of this standard taken from approvals through construction and sales to a sold-out release, and how its structure, services and shared spaces come together.",
    brings:
      "A working understanding of how apartments, condominiums and penthouses are planned, built and sold at a high standard: structure, building services, shared amenities and the care of a building after handover. It informs the apartment and condominium residences we develop in California.",
    amenities: [
      "Temperature-controlled pool with Jacuzzi",
      "Spa and steam room",
      "Gym",
      "Tennis and badminton courts",
      "Theater room",
      "Library",
      "Billiards and indoor games",
      "Double-height banquet hall and entrance lobby",
      "Cafeteria",
      "Yoga and meditation deck",
      "Pool party deck",
      "Four open terraces",
      "Children's pool and play area",
      "Rainwater harvesting and water treatment",
    ],
    youtube: true,
    brochure: {
      pdf: "/brochures/crystal-manor-brochure.pdf",
      sizeLabel: "PDF, 6.8 MB",
      caption: "Courtesy of Nav Nirman Developers.",
      thumbs: [
        { image: img["crystal-manor-brochure-1"], alt: "Crystal Manor brochure: the tower at night" },
        { image: img["crystal-manor-brochure-2"], alt: "Crystal Manor brochure: An elevation towards the seventh heaven" },
      ],
    },
    links: [
      {
        label: "Watch the film on YouTube",
        href: "https://www.youtube.com/watch?v=uLtT2VnqIOg&t=88s",
        external: true,
      },
    ],
  },
  "summers-orchid-nirvana": {
    slug: "summers-orchid-nirvana",
    hero: img["summers-orchid-nirvana-hero"],
    heroAlt: "Summers @ Orchid Nirvana, Devanahalli, North Bengaluru",
    tag: "Residential Development",
    country: "in",
    location: "Bengaluru, India (Silicon Valley of India)",
    name: "Summers @ Orchid Nirvana",
    subtitle: "A joint development with Goyal & Co, Devanahalli, North Bengaluru",
    overview:
      "Summers @ Orchid Nirvana is a plotted residential community on NH44 in Devanahalli, close to Kempegowda International Airport, in the corridor where much of Bengaluru's growth is concentrated. It is a joint development between Goyal & Co and Yuvraj's family, on 14 acres of the family's land. Homeowners choose a plot within a planned community of parks, open space and shared amenities, then build their own home.",
    facts: [
      { label: "Developer", value: "Goyal & Co, in joint development with the landowning family" },
      { label: "Location", value: "NH44, Devanahalli, Bengaluru, Karnataka, India" },
      { label: "Land", value: "14 acres of family land" },
      { label: "Format", value: "Plotted residential community" },
      { label: "Launch", value: "April 2026" },
      { label: "Completion", value: "2031" },
      { label: "Estimated annualized project revenue", value: "$110 million" },
      { label: "Registration", value: "PRM/KA/RERA/1250/303/PR/310326/008559" },
    ],
    mark: { kind: "logo", image: img["goyal-co"], alt: "Goyal & Co", caption: "Courtesy of Goyal & Co" },
    role: "Yuvraj took part in the project from its early stages: the acquisition planning for the family's land, design and planning with the civil engineering and architectural teams, and the structuring of the joint development between Goyal & Co and his family's group.",
    brings:
      "Firsthand knowledge of how a landowner joint development is structured, so the owner takes part in the outcome — the same model we offer homeowners and landowners in California. And a clear sense of how a large community is planned around open space and amenities that people use, which informs our gated weekend-home communities.",
    amenities: [
      "Swimming pool",
      "Steam room",
      "Gym and yoga",
      "Lounge and café",
      "Mini theater",
      "Indoor games zone",
      "Futsal court",
      "Padel court",
      "Pickleball court",
      "Badminton court",
      "Multipurpose court",
      "Junior's play court",
      "Skating rink",
      "Forest trail",
      "Butterfly garden",
      "Organic farm",
      "Camping zone and bonfire",
      "Celebration lawn",
      "Reflexology path",
      "Hammock corner",
      "Pause Pavilion",
      "Wisdom Circle",
      "Hobby hub",
      "Nature's Retreat",
      "Paw Groove pet area",
    ],
    gallery: [
      { image: img["summers-aerial"], alt: "Aerial of the Summers @ Orchid Nirvana plotted community among trees" },
      { image: img["summers-site-plan"], alt: "Site plan of Summers @ Orchid Nirvana" },
    ],
    documents: [
      {
        href: "/brochures/summers-orchid-nirvana-location-flyer.pdf",
        label: "Location flyer",
        sizeLabel: "PDF, 2.2 MB",
      },
    ],
    links: [
      {
        label: "Visit the project site",
        href: "https://goyalco.com/project/residential/summers-orchid-nirvana/",
        external: true,
      },
    ],
  },
  "divine-serenity": {
    slug: "divine-serenity",
    hero: img["divine-serenity-hero"],
    heroAlt: "Divine Serenity residences in Masaki, Dar es Salaam",
    tag: "Residential Development",
    country: "tz",
    location: "Dar es Salaam, Tanzania",
    name: "Divine Serenity",
    subtitle: "Beachside residences in Masaki, Dar es Salaam",
    overview:
      "Divine Serenity is a residential development on Haile Selassie Road in Masaki, near Coco Beach and Oyster Bay. It brings together 136 residences, from two- and three-bedroom apartments to duplexes and penthouses, with sea and city views, landscaped courtyards, hanging gardens, an infinity pool and an elevated jogging track. It is developed by Divine Steels Limited, part of Navdurga Group. Yuvraj's family is an investor in the project.",
    facts: [
      { label: "Developer", value: "Divine Steels Limited (Navdurga Group)" },
      { label: "Location", value: "Haile Selassie Road, Masaki, Dar es Salaam, Tanzania" },
      { label: "Residences", value: "136" },
      { label: "Configurations", value: "Two- and three-bedroom residences, duplexes and penthouses" },
      { label: "Family connection", value: "Investment by Yuvraj's family" },
    ],
    mark: { kind: "logo", image: img["divine-steels"], alt: "Divine Steels Limited", caption: "Courtesy of Divine Steels Limited" },
    role: "Through his family's investment, Yuvraj was personally involved in Divine Serenity and followed it closely, learning the full process of taking a residential project from land to market in a new country.",
    brings:
      "A view of residential development from the investor's side of the table: how projects are capitalized, priced and brought to market. It shapes how we work with partners on our own projects.",
    features: [
      "Central courtyard",
      "Buffer greens and terrace garden",
      "Infinity swimming pool",
      "Elevated jogging track",
      "Padel court",
      "Private gardens",
      "Fitness center",
      "Restaurant and curated retail",
      "Children's play area",
      "Banquet hall",
    ],
    gallery: [
      { image: img["divine-serenity-front"], alt: "Front elevation of Divine Serenity, Masaki" },
    ],
    brochure: {
      pdf: "/brochures/divine-serenity-brochure.pdf",
      sizeLabel: "PDF, 5.7 MB",
      caption: "Courtesy of Divine Steels Limited.",
      thumbs: [{ image: img["divine-serenity-brochure-1"], alt: "Divine Serenity brochure cover" }],
    },
    documents: [
      {
        href: "/brochures/divine-serenity-floor-plans.pdf",
        label: "Floor plans",
        sizeLabel: "PDF, 7.4 MB",
      },
    ],
    links: [{ label: "Visit the project site", href: "https://divineserenitydar.com/", external: true }],
  },
  "clancy-global": {
    slug: "clancy-global",
    hero: img["clancy-global-hero"],
    heroAlt: "Clancy Global 5D BIM simulation: a building model linked to schedule and cost",
    tag: "Construction Technology",
    country: "in",
    location: "Mumbai, India",
    name: "Clancy Global",
    subtitle: "BIM, project management and MEP consulting engineers",
    overview:
      "Clancy Global is a consulting engineering firm based in Mumbai that brings building information modeling (BIM), project management and mechanical, electrical and plumbing design together as one team. By its own account, it has delivered more than 1,067 projects and engineered about 406 million sq ft, across healthcare, education, culture and residential towers.",
    facts: [
      { label: "Company", value: "Clancy Global" },
      { label: "Headquarters", value: "Mumbai, India" },
      { label: "Role", value: "Founder's associate (Yuvraj Agarwala)" },
      { label: "Focus", value: "BIM, digital twins, project management, MEP engineering" },
    ],
    mark: { kind: "logo", image: img["clancy-global-logo"], alt: "Clancy Global", caption: "Courtesy of Clancy Global" },
    role: "Yuvraj worked at Clancy Global as founder's associate, where he learned across the full range of technology implementation in construction: two-way communication between site and model, and the deep integration of digital twins into how a building is planned, built and run. He also built a 400,000 sq ft digital twin himself, learning the elements of construction and advanced planning from first principles.",
    brings:
      "A strong foothold in construction technology. Digital twins and BIM coordination let us test cost, schedule and design on screen before construction begins, and prefabricated and offsite components raise quality and shorten build time where they suit the design. We plan with these tools from the first sketch.",
    capabilities: {
      heading: "What a digital twin enables",
      items: [
        "Bills of materials (BOM) co-generated from the model and kept current with every change",
        "Bills of quantities (BOQ) from 3D quantity take-offs, linked to the schedule and to billing",
        "In-model clash detection, including sleeves, supports and cut-outs, resolved before construction",
        "4D scheduling: quantities linked to the Gantt schedule, tracking planned against actual through to as-built",
        "5D cost tracking against budget, with a forecast at completion",
        "Two-way site-to-model updates: one source of truth, with geo-located comments and issues raised directly from the model",
        "Environmental simulations, including energy modeling, daylight, wind and thermal comfort",
        "Facade simulations for performance and appearance",
        "Predictive maintenance from an as-built digital twin connected to the building management system, planned across the asset's lifecycle",
        "Prefab empowerment: tagged kits of parts fabricated offsite or in an on-site workshop from the model's bill of materials, with procurement, delivery and assembly coordinated",
      ],
    },
    gallery: [
      { image: img["digital-twin"], alt: "A building shown half rendered and half as a digital-twin wireframe" },
      { image: img["clancy-mep-hvac"], alt: "Clancy Global HVAC digital model, with air handling and exhaust systems" },
      { image: img["clancy-mep-plumbing"], alt: "Clancy Global plumbing digital model, with water, waste and rainwater systems" },
    ],
    links: [{ label: "Visit Clancy Global", href: "https://clancy-global.com/", external: true }],
  },
  "alt-drx": {
    slug: "alt-drx",
    hero: img["alt-drx-hero"],
    heroAlt: "ALT DRX platform homepage",
    tag: "PropTech",
    country: "in",
    location: "Bengaluru, India",
    name: "ALT DRX",
    subtitle: "Fractional, tokenized real estate ownership",
    overview:
      "ALT DRX is a Bengaluru-based digital real estate platform that lets people own real estate one square foot at a time, from about ₹10,000. Each square foot is held as a tokenized digital asset. According to its website, the platform has been admitted to the IFSCA regulatory sandbox at GIFT City, India, and is licensed as a token service provider by the Qatar Financial Centre.",
    facts: [
      { label: "Company", value: "ALT DRX" },
      { label: "Headquarters", value: "Bengaluru, India" },
      { label: "Focus", value: "Fractional and tokenized real estate ownership" },
      { label: "Yuvraj's work", value: "Growth and financing partnerships" },
    ],
    mark: { kind: "logo", image: img["alt-drx-logo"], alt: "ALT DRX", caption: "Courtesy of ALT DRX" },
    role: "Yuvraj worked on growth initiatives and explored financing partnerships with banks and other financial institutions, gaining direct exposure to how fractional ownership and tokenized real estate are structured and financed.",
    brings:
      "Fluency in how modern real estate is financed, divided and held: fractional ownership, tokenization and lender structures. It helps us shape ownership that is simpler and more transparent for the people who live in our homes.",
    gallery: [{ image: img["alt-drx-listings"], alt: "ALT DRX listings view" }],
    browserFrame: true,
    links: [{ label: "Visit ALT DRX", href: "https://www.altdrx.com/", external: true }],
  },
};

export const PROJECT_ORDER = [
  "crystal-manor",
  "summers-orchid-nirvana",
  "land-transactions",
  "clancy-global",
  "divine-serenity",
  "alt-drx",
] as const;

export type ProjectSlug = (typeof PROJECT_ORDER)[number];

export const PROJECT_NAV: { slug: ProjectSlug; href: string; name: string }[] = [
  { slug: "crystal-manor", href: "/experience/crystal-manor/", name: "Crystal Manor" },
  { slug: "summers-orchid-nirvana", href: "/experience/summers-orchid-nirvana/", name: "Summers @ Orchid Nirvana" },
  { slug: "land-transactions", href: "/experience/land-transactions/", name: "Land Transactions" },
  { slug: "clancy-global", href: "/experience/clancy-global/", name: "Clancy Global" },
  { slug: "divine-serenity", href: "/experience/divine-serenity/", name: "Divine Serenity" },
  { slug: "alt-drx", href: "/experience/alt-drx/", name: "ALT DRX" },
];

export function neighbors(slug: ProjectSlug) {
  const index = PROJECT_NAV.findIndex((item) => item.slug === slug);
  const prev = PROJECT_NAV[(index - 1 + PROJECT_NAV.length) % PROJECT_NAV.length];
  const next = PROJECT_NAV[(index + 1) % PROJECT_NAV.length];
  return { prev, next };
}

export const YOUTUBE_POSTER = img["crystal-manor-video-poster"];
export const DIVINE_WORDMARK = img["divine-serenity-wordmark"];

export const LAND_STUDIES = [
  {
    id: "southwest-florida",
    title: "Southwest Florida",
    location: "Southwest Florida",
    image: img["land-southwest-florida"],
    alt: "Aerial view of a waterfront lot in Southwest Florida",
    value: "$155,000",
    size: "0.5 acres",
    text: "An off-market waterfront parcel in Southwest Florida, sourced through direct-to-owner outreach. Oliver coordinated with the seller and carried the transaction through to execution.",
  },
  {
    id: "chicago",
    title: "Chicago, Illinois",
    location: "Chicago, Illinois",
    image: img["land-chicago"],
    alt: "Vacant infill lot between brick and greystone buildings in Chicago",
    value: "$50,000",
    size: "0.6 acres",
    text: "An infill parcel in Chicago, identified through targeted acquisitions outreach. Oliver facilitated it from the first negotiations through deal coordination.",
  },
  {
    id: "upstate-south-carolina",
    title: "Upstate South Carolina",
    location: "Upstate South Carolina",
    image: img["land-upstate-south-carolina"],
    alt: "Aerial view of a wooded residential lot in an Upstate South Carolina cul-de-sac",
    value: "$75,000",
    size: "1.2 acres",
    text: "A residential parcel in Upstate South Carolina, identified through off-market sourcing. Oliver led the seller negotiations and coordinated the buyer through to completion.",
  },
] as const;
