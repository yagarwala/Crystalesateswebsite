import { useEffect, useState } from "react";
import { useSearch } from "wouter";
import { ArrowRight } from "lucide-react";
import { PageHead, wrap } from "@/components/site";
import { CONTACT_EMAIL, FOUNDERS, PURPOSES, buildInquiry, findPurpose, mailto, useSeo, type PurposeSlug } from "@/lib/site";

export default function Contact() {
  useSeo(
    "Contact",
    "Begin the conversation with Crystal Estates about land opportunities, partnerships, design, delivery, brokerage or future residences.",
  );
  const search = useSearch();
  const fromQuery = findPurpose(new URLSearchParams(search).get("purpose"))?.slug;
  const [purpose, setPurpose] = useState<PurposeSlug>(fromQuery ?? "other");
  const [touched, setTouched] = useState(Boolean(fromQuery));

  useEffect(() => {
    if (fromQuery) {
      setPurpose(fromQuery);
      setTouched(true);
    }
  }, [fromQuery]);

  const p = findPurpose(purpose)!;
  const { subject, body } = buildInquiry(purpose);

  return (
    <>
      <PageHead
        eyebrow="Contact"
        title="Begin the conversation."
        intro={
          <>
            <p>
              Whether you are considering a land opportunity, a potential partnership, or future residence ownership, we welcome thoughtful introductions.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="link-quiet email-wrap mt-8 inline-block pb-1 font-display text-[1.6rem] text-gold sm:text-[2rem]" data-testid="link-contact-email">
              {CONTACT_EMAIL}
            </a>
          </>
        }
      />
      <section className="on-ivory bg-ivory">
        <div className={`${wrap} grid gap-16 py-24 lg:grid-cols-12 lg:py-32`}>
          <fieldset className="lg:col-span-5">
            <legend className="eyebrow text-gold-deep">What would you like to discuss?</legend>
            <div className="mt-8 flex flex-col">
              {PURPOSES.map((o) => {
                const checked = touched && purpose === o.slug;
                return (
                  <label
                    key={o.slug}
                    className={`group flex cursor-pointer items-center gap-5 border-t border-patina/15 py-4 transition-colors duration-300 last:border-b has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold-deep ${
                      checked ? "text-patina" : "text-ink/60 hover:text-ink"
                    }`}
                    data-testid={`option-purpose-${o.slug}`}
                  >
                    <input
                      type="radio"
                      name="purpose"
                      value={o.slug}
                      checked={checked}
                      onChange={() => {
                        setPurpose(o.slug);
                        setTouched(true);
                      }}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${checked ? "border-patina" : "border-ink/30"}`}
                    >
                      <span className={`h-2 w-2 rounded-full bg-patina transition-transform duration-300 ${checked ? "scale-100" : "scale-0"}`} />
                    </span>
                    <span className="font-display text-[1.3rem] leading-tight sm:text-[1.45rem]">{o.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="bg-sand p-7 sm:p-12 lg:sticky lg:top-28" aria-live="polite">
              <div key={purpose} className="page-in">
                <p className="eyebrow text-gold-deep">{touched ? p.label : "Your introduction"}</p>
                <p className="mt-6 font-display text-[1.55rem] font-light leading-snug text-patina sm:text-[1.8rem]" data-testid="text-purpose-context">
                  {touched ? p.context : "Choose the subject that fits best, and we will prepare a short email draft for you to complete in your own words."}
                </p>
                <p className="mt-8 text-[0.9rem] text-ink/70">It helps to include:</p>
                <ul className="mt-3 space-y-2">
                  {p.prompts.map((q) => (
                    <li key={q} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink/80">
                      <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-gold-deep" />
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={mailto(subject, body)}
                className="cta-arrow mt-10 flex w-full items-center justify-between gap-5 bg-patina px-6 py-4 text-[0.88rem] tracking-[0.06em] text-ivory transition-colors hover:bg-patina-deep sm:w-auto sm:inline-flex"
                data-testid="link-email-crystal"
                aria-describedby="mail-note"
              >
                Email Crystal Estates <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              </a>
              <p id="mail-note" className="mt-4 text-[0.8rem] leading-relaxed text-ink/60">
                Opens your email app with a draft addressed to {CONTACT_EMAIL}. Nothing is sent until you choose to send it.
              </p>
              <p className="mt-2 break-words text-[0.75rem] text-ink/45">Subject: {subject}</p>
            </div>
            <div className="mt-12">
              <p className="eyebrow text-gold-deep">Or write to a founder directly</p>
              <ul className="mt-5">
                {FOUNDERS.map((f) => (
                  <li key={f.id} className="flex flex-col gap-1 border-t border-patina/15 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                    <span className="font-display text-[1.2rem] text-patina">{f.name}</span>
                    <a href={`mailto:${f.email}`} className="link-quiet email-wrap pb-0.5 text-[0.92rem] text-patina" data-testid={`link-contact-${f.id}`}>
                      {f.email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
