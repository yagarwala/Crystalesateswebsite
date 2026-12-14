import { Fragment, type ReactNode } from "react";
import { Link } from "wouter";
import { Check } from "lucide-react";
import type { JournalArticle, JournalBlock, JournalCite } from "@/content/journal/types";
import { formatJournalDate } from "@/content/journal";
import { wrap } from "@/components/site";

function Cites({ cite }: { cite?: JournalCite }) {
  if (!cite?.length) return null;
  return (
    <sup className="ml-1 whitespace-nowrap text-[0.72em] tracking-normal">
      {cite.map((id, index) => (
        <Fragment key={id}>
          {index > 0 ? <span className="text-ink/40">, </span> : null}
          <a href={`#source-${id}`} className="text-gold-deep no-underline hover:underline">
            {id}
          </a>
        </Fragment>
      ))}
    </sup>
  );
}

function ParagraphText({ text, links }: { text: string; links?: { text: string; href: string }[] }) {
  if (!links?.length) return text;
  const nodes: ReactNode[] = [];
  let rest = text;
  let key = 0;
  while (rest.length) {
    let at = -1;
    let href = "";
    for (const link of links) {
      const index = rest.indexOf(link.href);
      if (index >= 0 && (at < 0 || index < at)) {
        at = index;
        href = link.href;
      }
    }
    if (at < 0) {
      nodes.push(rest);
      break;
    }
    if (at > 0) nodes.push(rest.slice(0, at));
    nodes.push(
      <Link key={key++} href={href} className="link-quiet text-patina">
        {href}
      </Link>,
    );
    rest = rest.slice(at + href.length);
  }
  return <>{nodes}</>;
}

function TableBlock({ block }: { block: Extract<JournalBlock, { type: "table" }> }) {
  return (
    <figure className="my-8">
      <div className="overflow-x-auto">
        <table className={`w-full min-w-[36rem] border-collapse text-left text-[0.95rem] ${block.variant === "glance" ? "min-w-[42rem]" : ""}`}>
          <thead>
            <tr className="border-b border-patina/30">
              {block.columns.map((column) => (
                <th key={column} scope="col" className="eyebrow px-3 py-3 text-gold-deep">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row.join("|")} className="border-b border-patina/12 align-top">
                {row.map((cell, index) => (
                  <td key={`${index}-${cell}`} className={`px-3 py-3.5 leading-snug text-ink/80 ${index === 0 ? "font-medium text-patina" : ""}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.caption && (
        <figcaption className="fine mt-3 max-w-3xl text-ink/55">
          {block.caption}
          <Cites cite={block.cite} />
        </figcaption>
      )}
    </figure>
  );
}

function BlockView({ block }: { block: JournalBlock }) {
  switch (block.type) {
    case "heading":
      return (
        <h2 id={block.id} className="section-title mt-14 text-patina scroll-mt-28">
          {block.text}
        </h2>
      );
    case "paragraph": {
      const body = (
        <>
          <ParagraphText text={block.text} links={block.links} />
          <Cites cite={block.cite} />
        </>
      );
      if (block.variant === "lead") {
        return <p className="deck mt-8 max-w-3xl text-ink/85">{body}</p>;
      }
      if (block.variant === "brand") {
        return <p className="mt-12 font-display text-[1.35rem] font-light italic text-patina">{body}</p>;
      }
      if (block.variant === "disclaimer") {
        return <p className="fine mt-4 max-w-3xl text-ink/50">{body}</p>;
      }
      return <p className="copy mt-5 max-w-3xl text-ink/80">{body}</p>;
    }
    case "stats":
      return (
        <div className="my-8 grid gap-4 sm:grid-cols-3">
          {block.items.map((item) => (
            <div key={item.label} className="border border-patina/15 bg-[#fbf8f3] px-5 py-6">
              <p className="font-display text-[2rem] font-light leading-none text-patina">{item.value}</p>
              <p className="mt-3 text-[0.95rem] text-ink">{item.label}</p>
              <p className="fine mt-2 text-ink/55">{item.note}</p>
            </div>
          ))}
        </div>
      );
    case "table":
      return <TableBlock block={block} />;
    case "timeline":
      return (
        <figure className="my-8">
          <ol className="relative border-l border-patina/20 pl-6">
            {block.steps.map((step) => (
              <li key={step.label} className="relative pb-7 last:pb-0">
                <span aria-hidden className="absolute -left-[1.72rem] top-1.5 h-2.5 w-2.5 rounded-full border border-gold-deep bg-ivory" />
                <p className="eyebrow text-gold-deep">{step.months}</p>
                <h3 className="name mt-1 text-patina">{step.label}</h3>
                <p className="copy mt-2 text-ink/75">{step.text}</p>
              </li>
            ))}
          </ol>
          {block.caption && <figcaption className="fine mt-4 text-ink/55">{block.caption}</figcaption>}
        </figure>
      );
    case "checklist":
      return (
        <ul className="my-6 max-w-3xl border-b border-patina/15">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 border-t border-patina/15 py-3 text-[1rem] leading-snug text-ink/80">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.5} aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <aside className="my-8 max-w-3xl bg-sand px-6 py-6 sm:px-8">
          <h3 className="name text-patina">{block.title}</h3>
          <div className="mt-5 space-y-5">
            {block.items.map((item) => (
              <div key={item.label}>
                <p className="eyebrow text-gold-deep">{item.label}</p>
                <p className="copy mt-2 text-ink/80">
                  {item.text}
                  <Cites cite={item.cite} />
                </p>
              </div>
            ))}
          </div>
          {block.note && <p className="fine mt-5 text-ink/55">{block.note}</p>}
        </aside>
      );
    case "faq":
      return (
        <div className="mt-6 max-w-3xl border-b border-patina/20">
          {block.items.map((item) => (
            <details key={item.question} className="group border-t border-patina/20 py-4">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 font-display text-[1.25rem] font-light leading-snug text-patina">
                <span>{item.question}</span>
                <span aria-hidden className="shrink-0 text-[1.1rem] transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="copy mt-3 text-ink/75">{item.answer}</p>
            </details>
          ))}
        </div>
      );
    default:
      return null;
  }
}

export function JournalArticleView({ article }: { article: JournalArticle }) {
  return (
    <article className="on-ivory bg-ivory">
      <header className="bg-patina text-ivory">
        <div className={`${wrap} pb-12 pt-28 lg:pb-14 lg:pt-32`}>
          <p className="eyebrow text-gold">Journal</p>
          <p className="mt-4 text-[0.82rem] tracking-[0.04em] text-ivory/70">
            <time dateTime={article.datePublished}>{formatJournalDate(article.datePublished)}</time>
            <span aria-hidden> · </span>
            {article.author}
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.15rem,4.2vw,3.5rem)] font-light leading-[1.12]">
            {article.title}
          </h1>
          <p className="deck mt-5 max-w-2xl text-ivory/80">{article.subtitle}</p>
        </div>
      </header>
      <div className={`${wrap} py-10 lg:py-12`}>
        <div className="max-w-3xl">
          {article.blocks.map((block, index) => (
            <BlockView key={index} block={block} />
          ))}
        </div>
        <section aria-labelledby="sources-heading" className="mt-16 max-w-3xl border-t border-patina/20 pt-8">
          <h2 id="sources-heading" className="eyebrow text-gold-deep">Sources</h2>
          <ol className="mt-5 space-y-3">
            {article.sources.map((source) => (
              <li key={source.id} id={`source-${source.id}`} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-2 text-[0.92rem] leading-snug text-ink/75 scroll-mt-28">
                <span className="text-gold-deep">{source.id}</span>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="link-quiet text-patina">
                  {source.label}
                </a>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
