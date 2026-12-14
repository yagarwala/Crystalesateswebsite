import landownerJointVenture from "./landowner-joint-venture-california.json";
import type { JournalArticle } from "./types";

/** Add an article by importing its JSON and appending it here. */
export const JOURNAL_ARTICLES: JournalArticle[] = [landownerJointVenture as JournalArticle];

export function getJournalArticle(slug: string) {
  return JOURNAL_ARTICLES.find((article) => article.slug === slug);
}

export function formatJournalDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
