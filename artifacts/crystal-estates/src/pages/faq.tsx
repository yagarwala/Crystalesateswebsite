import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { PageHead, wrap } from "@/components/site";
import { FAQ_ITEMS, type FaqItem } from "@/lib/seo-data";
import { useSeo } from "@/lib/site";

function Answer({ item }: { item: FaqItem }) {
  if (!item.linkText || !item.linkHref) return item.answer;
  const index = item.answer.indexOf(item.linkText);
  if (index < 0) return item.answer;

  return (
    <>
      {item.answer.slice(0, index)}
      <Link className="link-quiet text-patina" href={item.linkHref}>
        {item.linkText}
      </Link>
      {item.answer.slice(index + item.linkText.length)}
    </>
  );
}

export default function Faq() {
  useSeo("faq");

  return (
    <>
      <PageHead eyebrow="FAQ" title="Questions, answered plainly." />
      <section className="on-ivory bg-ivory">
        <div className={`${wrap} py-16 lg:py-24`}>
          <div className="faq-list max-w-4xl">
            {FAQ_ITEMS.map((item, index) => (
              <details
                key={item.question}
                className="faq-item group border-t border-patina/20 py-6"
                data-testid={`faq-item-${index + 1}`}
              >
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 font-display text-[clamp(1.35rem,2.8vw,1.8rem)] font-light leading-snug text-patina focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-deep">
                  <span>{item.question}</span>
                  <span aria-hidden className="shrink-0 text-[1.2rem] transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-3xl pr-4 text-[1rem] leading-[1.8] text-ink/75 sm:pr-10">
                  <Answer item={item} />
                  {"trailingLinkHref" in item && item.trailingLinkHref && "trailingLinkText" in item && item.trailingLinkText && (
                    <>
                      {" "}
                      <Link className="link-quiet text-patina" href={item.trailingLinkHref}>
                        {item.trailingLinkText}
                      </Link>
                    </>
                  )}
                </p>
              </details>
            ))}
            <div className="border-t border-patina/20 py-7">
              <Link href="/contact/" className="link-quiet inline-flex items-center gap-2 text-[0.92rem] text-patina" data-testid="link-faq-contact">
                Contact us <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
