import { DrawLine, Rise } from "@/components/motion";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHead, wrap } from "@/components/site";
import { useSeo } from "@/lib/site";

export default function PartnerDevelopment() {
  useSeo("partner-development");
  return (
    <>
      <PageHead
        eyebrow="Development Partners"
        title="The people we hope to build with."
        intro={
          <p>
            We are assembling a small circle of collaborators: architects,
            general contractors, engineers, compliance and permitting
            consultants, and landscape and interior designers.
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
                Tell us about your practice and the work you would like us to
                see. We read every note ourselves and will be in touch when
                there is a fit with a site.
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
                messagePlaceholder="Tell us about your practice and the work you would like us to see."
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
