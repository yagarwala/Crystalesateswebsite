import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { PageHead, wrap } from "@/components/site";
import { JOURNAL_ARTICLES, formatJournalDate } from "@/content/journal";
import { useSeo } from "@/lib/site";

export default function JournalIndex() {
  useSeo("journal");
  return (
    <>
      <PageHead eyebrow="Journal" title="The journal." testId="text-journal-heading" />
      <section className="on-ivory bg-ivory">
        <div className={`${wrap} py-10 lg:py-12`}>
          <ul className="max-w-3xl border-b border-patina/15">
            {JOURNAL_ARTICLES.map((article) => (
              <li key={article.slug} className="border-t border-patina/15 py-8">
                <p className="eyebrow text-gold-deep">
                  <time dateTime={article.datePublished}>{formatJournalDate(article.datePublished)}</time>
                </p>
                <h2 className="name mt-3 text-[1.7rem] text-patina">
                  <Link href={article.canonicalPath} className="link-quiet">
                    {article.title}
                  </Link>
                </h2>
                <p className="copy mt-3 text-ink/75">{article.excerpt}</p>
                <Link href={article.canonicalPath} className="link-quiet link-text mt-5 inline-flex items-center gap-2 pb-1 text-patina">
                  Read the article <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
