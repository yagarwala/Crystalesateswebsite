export type JournalCite = number[];

export type JournalParagraph = {
  type: "paragraph";
  variant?: "lead" | "brand" | "disclaimer";
  text: string;
  cite?: JournalCite;
  links?: { text: string; href: string }[];
};

export type JournalHeading = {
  type: "heading";
  level: 2;
  id: string;
  text: string;
};

export type JournalTable = {
  type: "table";
  variant?: "glance";
  columns: string[];
  rows: string[][];
  caption?: string;
  cite?: JournalCite;
};

export type JournalStats = {
  type: "stats";
  items: { value: string; label: string; note: string }[];
};

export type JournalTimeline = {
  type: "timeline";
  caption?: string;
  steps: {
    label: string;
    monthStart: number;
    monthEnd: number;
    months: string;
    text: string;
  }[];
};

export type JournalChecklist = {
  type: "checklist";
  items: string[];
};

export type JournalCallout = {
  type: "callout";
  tone?: "info";
  title: string;
  items: { label: string; text: string; cite?: JournalCite }[];
  note?: string;
};

export type JournalFaq = {
  type: "faq";
  items: { question: string; answer: string }[];
};

export type JournalBlock =
  | JournalParagraph
  | JournalHeading
  | JournalTable
  | JournalStats
  | JournalTimeline
  | JournalChecklist
  | JournalCallout
  | JournalFaq;

export type JournalArticle = {
  title: string;
  titleTag: string;
  metaDescription: string;
  slug: string;
  canonicalPath: string;
  datePublished: string;
  author: string;
  subtitle: string;
  excerpt: string;
  blocks: JournalBlock[];
  sources: { id: number; label: string; url: string }[];
};
