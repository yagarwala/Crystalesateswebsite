import { useEffect, useState } from "react";
import { useSearch } from "wouter";
import { PageHead, wrap } from "@/components/site";
import { InquiryForm } from "@/components/inquiry-form";
import { CONTACT_EMAIL, FOUNDERS, PURPOSES, findPurpose, useSeo, type PurposeSlug } from "@/lib/site";

export default function Contact() {
  useSeo("contact");
  const search = useSearch();
  const fromQuery = findPurpose(new URLSearchParams(search).get("purpose"))?.slug;
  const [purpose, setPurpose] = useState<PurposeSlug>("other");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (fromQuery) {
      setPurpose(fromQuery);
      setTouched(true);
    } else {
      setPurpose("other");
      setTouched(false);
    }
  }, [fromQuery]);

  const p = findPurpose(purpose)!;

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
          <div className="lg:col-span-5">
            <div key={purpose} className="page-in" aria-live="polite">
              <p className="eyebrow text-gold-deep">{touched ? p.label : "Your introduction"}</p>
              <p className="mt-6 font-display text-[1.55rem] font-light leading-snug text-patina sm:text-[1.8rem]" data-testid="text-purpose-context">
                {touched ? p.context : "Choose the subject that fits best, then share what would be helpful for us to know."}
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
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="bg-sand p-7 sm:p-12 lg:sticky lg:top-28">
              <InquiryForm
                formType="contact"
                purpose={purpose}
                onPurposeChange={(next) => {
                  if (next) {
                    setPurpose(next);
                    setTouched(true);
                  }
                }}
                messageLabel="Message"
                messagePlaceholder={p.prompts.join(" · ")}
                messageRequired
                submitLabel="Send your inquiry"
                testId="form-contact"
              />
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
