import { ArrowLink, PageHead, wrap } from "@/components/site";
import { DrawLine, Rise } from "@/components/motion";
import { useSeo } from "@/lib/site";
import { getPartnerGroup } from "@/lib/site-data";

const partnerGroup = getPartnerGroup("/partners/buyers/");

export default function PartnerBuyers() {
  useSeo("partner-buyers");
  return (
    <>
      <PageHead
        eyebrow={partnerGroup.name}
        title="For future homeowners."
        intro={
          <p>
            Crystal Estates residences are shared by personal introduction, not
            public listing.
          </p>
        }
      />
      <section className="on-ivory bg-ivory">
        <div className={`${wrap} grid gap-16 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24`}>
          <Rise className="lg:col-span-5">
            <DrawLine />
            <h2 className="mt-6 font-display text-[clamp(1.8rem,3.5vw,2.7rem)] font-light leading-tight text-patina">
              What we design for
            </h2>
            <p className="mt-5 text-[1.02rem] leading-[1.8] text-ink/75">
              Homes shaped by architecture, nature and effortless ownership: single-family homes, apartment and condominium residences, and weekend homes in gated communities. For some, a place to live every day; for others, a beautiful second home, effortless to own.
            </p>
          </Rise>
          <Rise delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <DrawLine />
            <h2 className="mt-6 font-display text-[clamp(1.8rem,3.5vw,2.7rem)] font-light leading-tight text-patina">
              How introductions work
            </h2>
            <p className="mt-5 text-[1.02rem] leading-[1.8] text-ink/75">
              Registering interest is free and commits you to nothing. We will
              write to you personally when there is something meaningful to
              share.
            </p>
            <div className="mt-8">
              <ArrowLink href="/private-access/" testId="link-buyers-private-access">
                Register through Private Access
              </ArrowLink>
            </div>
          </Rise>
        </div>
      </section>
    </>
  );
}
