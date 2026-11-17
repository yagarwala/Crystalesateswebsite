import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { DrawLine, Rise } from "@/components/motion";
import { PageHead, wrap } from "@/components/site";
import { PARTNER_GROUPS, PARTNER_OVERVIEW, useSeo } from "@/lib/site";

export default function Partners() {
  useSeo("partners");
  return (
    <>
      <PageHead
        eyebrow={PARTNER_OVERVIEW.name}
        title="Good places are made by many hands."
        intro={
          <p>
            We build productive, transparent relationships with landowners,
            investors, architects, contractors, brokers and homeowners.
          </p>
        }
      />
      <section className="on-ivory bg-ivory">
        <div className={`${wrap} py-16 lg:py-24`}>
          <div className="grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {PARTNER_GROUPS.map((partner, index) => (
              <Rise key={partner.name} delay={index * 0.06}>
                <article className="h-full">
                  <DrawLine />
                  <h2 className="mt-6 font-display text-[1.8rem] font-light leading-tight text-patina">
                    {partner.name}
                  </h2>
                  <p className="mt-3 min-h-[3.5rem] max-w-sm leading-relaxed text-ink/70">
                    {partner.oneLiner}
                  </p>
                  <Link
                    href={partner.href}
                    className="link-quiet mt-6 inline-flex items-center gap-2 pb-1 text-[0.88rem] text-patina"
                    data-testid={`link-partner-${partner.name.toLowerCase().replaceAll(" ", "-")}`}
                  >
                    Introduce yourself
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  </Link>
                </article>
              </Rise>
            ))}
          </div>
          <div className="mt-20 max-w-3xl border-t border-patina/20 pt-8">
            <p className="font-display text-[clamp(1.55rem,3vw,2.2rem)] font-light leading-snug text-patina">
              However you would like to work with us, we begin with a
              conversation, not a pitch.
            </p>
            <Link
              href="/contact/"
              className="link-quiet mt-6 inline-flex items-center gap-2 pb-1 text-[0.9rem] text-patina"
              data-testid="link-partners-contact"
            >
              Contact Crystal Estates
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
