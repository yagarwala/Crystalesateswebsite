import { DrawLine, Rise } from "@/components/motion";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHead, wrap } from "@/components/site";
import { useSeo } from "@/lib/site";
import { getPartnerGroup } from "@/lib/site-data";

const partnerGroup = getPartnerGroup("/partners/brokers/");

export default function PartnerBrokers() {
  useSeo("partner-brokers");
  return (
    <>
      <PageHead
        eyebrow={partnerGroup.name}
        title="Introductions, handled with care."
        intro={
          <p>
            Brokers often know a place, or a person, long before anything is
            listed. We welcome introductions to land, opportunities and future
            homeowners.
          </p>
        }
      />
      <section className="on-ivory bg-ivory">
        <div className={`${wrap} grid gap-16 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24`}>
          <div className="space-y-12 lg:col-span-5">
            <Rise>
              <DrawLine />
              <h2 className="mt-6 font-display text-[clamp(1.8rem,3.5vw,2.7rem)] font-light leading-tight text-patina">
                What we welcome
              </h2>
              <p className="mt-5 text-[1.02rem] leading-[1.8] text-ink/75">
                Land with natural character in Southern California or, where
                the right opportunity arises, the San Francisco Bay Area;
                off-market opportunities; and clients who may one day want a
                Crystal Estates residence.
              </p>
            </Rise>
            <Rise delay={0.08}>
              <DrawLine />
              <h2 className="mt-6 font-display text-[clamp(1.8rem,3.5vw,2.7rem)] font-light leading-tight text-patina">
                How we work with brokers
              </h2>
              <p className="mt-5 text-[1.02rem] leading-[1.8] text-ink/75">
                Every introduction is treated privately. Any referral
                arrangement is discussed openly and agreed in writing before
                details are shared.
              </p>
            </Rise>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.7rem)] font-light leading-tight text-patina">
              Begin an introduction
            </h2>
            <div className="mt-8">
              <InquiryForm
                formType="broker"
                messageLabel="A little about the introduction"
                messagePlaceholder="Tell us about the land, opportunity or future homeowner."
                messageRequired
                submitLabel="Send an introduction"
                testId="form-broker"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
