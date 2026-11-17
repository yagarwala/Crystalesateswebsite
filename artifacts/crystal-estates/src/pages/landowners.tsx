import { PageHead, wrap } from "@/components/site";
import { DrawLine } from "@/components/motion";
import { CONTACT_EMAIL, useSeo } from "@/lib/site";
import { InquiryForm } from "@/components/inquiry-form";
import { getPartnerGroup } from "@/lib/site-data";

const partnerGroup = getPartnerGroup("/landowners/");

export default function Landowners() {
  useSeo("landowners");

  return (
    <>
      <PageHead
        eyebrow={partnerGroup.name}
        title="For landowners"
        intro={
          <p>
            If you own land with real character in Southern California or the San Francisco Bay Area, we welcome a quiet, unhurried conversation about its future.
          </p>
        }
      />

      <section className="on-ivory bg-ivory">
        <div className={`${wrap} grid gap-14 py-20 lg:grid-cols-12 lg:py-28`}>
          <div className="space-y-12 lg:col-span-8 lg:col-start-4">
            <section>
              <DrawLine />
              <h2 className="mt-6 font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-light leading-tight text-patina">
                A structure that suits your land.
              </h2>
              <p className="mt-5 max-w-3xl text-[1.02rem] leading-[1.8] text-ink/75">
                There is no single way to work with us. For some owners a joint venture is right: you contribute the land to a shared project and take part in its outcome. For others an outright acquisition, or another structure we shape together, is a better fit. Every arrangement is specific to the site, agreed in writing, and reviewed by your own advisors.
              </p>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-6 font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-light leading-tight text-patina">
                The land we look for.
              </h2>
              <p className="mt-5 max-w-3xl text-[1.02rem] leading-[1.8] text-ink/75">
                Land with natural character: mature trees, views, gentle topography, vineyards or orchards, in Southern California or, where the right opportunity arises, the San Francisco Bay Area.
              </p>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-6 font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-light leading-tight text-patina">
                How a conversation begins.
              </h2>
              <ol className="mt-6 space-y-5 text-[1.02rem] leading-[1.8] text-ink/75">
                <li className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="font-display text-[1.3rem] text-gold-deep">1</span>
                  <span>You tell us a little about the land.</span>
                </li>
                <li className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="font-display text-[1.3rem] text-gold-deep">2</span>
                  <span>We look at it privately and honestly. If it is not right for what we develop, we say so.</span>
                </li>
                <li className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="font-display text-[1.3rem] text-gold-deep">3</span>
                  <span>If it is, we discuss a possible structure, and you take whatever time and advice you need.</span>
                </li>
              </ol>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-6 font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-light leading-tight text-patina">
                What we do not do.
              </h2>
              <p className="mt-5 max-w-3xl text-[1.02rem] leading-[1.8] text-ink/75">
                We do not pressure you, share your details, or ask for exclusivity before you are ready.
              </p>
            </section>

            <div className="border-l border-gold/60 pl-5">
              <p className="text-[0.92rem] leading-relaxed text-ink/65">
                Every conversation begins privately, and nothing is shared without your agreement.
              </p>
            </div>

            <div className="pt-2">
              <InquiryForm
                formType="landowner"
                messageLabel="Anything you would like us to know"
                messagePlaceholder="Share anything else that may help us understand the land."
                submitLabel="Begin a conversation"
                testId="form-landowner"
              />
              <p className="text-[0.88rem] text-ink/65">
                <span className="mt-4 inline-block">Or write to</span>{" "}
                <a className="link-quiet email-wrap text-patina" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
