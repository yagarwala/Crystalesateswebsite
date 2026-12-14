import { JournalArticleView } from "@/components/journal-article";
import { getJournalArticle } from "@/content/journal";
import { useSeo } from "@/lib/site";

export default function LandownerJointVentureArticle() {
  useSeo("journal-landowner");
  const article = getJournalArticle("landowner-joint-venture-california");
  if (!article) return null;
  return <JournalArticleView article={article} />;
}
