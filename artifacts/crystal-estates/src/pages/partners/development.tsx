import { DrawLine, Rise } from "@/components/motion";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHead, wrap } from "@/components/site";
import { useSeo } from "@/lib/site";
import { getPartnerGroup } from "@/lib/site-data";

const partnerGroup = getPartnerGroup("/partners/development/");

export default function PartnerDevelopment() {
  useSeo("partner-development");
  return (
    <>
      <PageHead
        eyebrow={partnerGroup.name}
        title="The people we build with."
        intro={
          <p>
            We work with a considered group of architects, general contractors,
            engineers, compliance and permitting consultants, and landscape
            and interior designers.
          </p>
        }
      />
      <section className="on-ivory bg-ivory">
        <div className={`${wrap} grid gap-16 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24`}>
          <div className="space-y-12 lg:col-span-5">
            <Rise>
              <DrawLine />
              <h2 className="mt-6 font-display text-[clamp(1.8rem,3.5vw,2.7rem)] font-light leading-tight text-patina">
                What we look for
              </h2>
              <p className="mt-5 text-[1.02rem] leading-[1.8] text-ink/75">
                Care for place, clear communication, and work you are proud to
                show.
              </p>
            </Rise>
            <Rise delay={0.08}>
              <DrawLine />
              <h2 className="mt-6 font-display text-[clamp(1.8rem,3.5vw,2.7rem)] font-light leading-tight text-patina">
                How it begins
              </h2>
              <p className="mt-5 text-[1.02rem] leading-[1.8] text-ink/75">
                Tell us about your practice and share work that reflects it.
                We read every note ourselves and respond when there is a fit
                with a site.
              </p>
            </Rise>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.7rem)] font-light leading-tight text-patina">
              Introduce your practice
            </h2>
            <div className="mt-8">
              <InquiryForm
                formType="partner"
                messageLabel="About your practice and work"
                messagePlaceholder="Tell us about your practice and share work that reflects it."
                messageRequired
                submitLabel="Send an introduction"
                testId="form-development-partner"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
