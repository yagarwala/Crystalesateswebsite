import { PageHead, wrap } from "@/components/site";
import { DrawLine } from "@/components/motion";
import { Link } from "wouter";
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
        title="For owners of homes and land."
        intro={
          <p>
            If you own an existing house, a residential lot or land with real character in California, we welcome a private conversation about its future.
          </p>
        }
      />

      <section className="on-ivory bg-ivory">
        <div className={`${wrap} grid gap-14 py-20 lg:grid-cols-12 lg:py-28`}>
          <div className="space-y-12 lg:col-span-8 lg:col-start-4">
            <section>
              <DrawLine />
              <h2 className="mt-6 font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-light leading-tight text-patina">
                A structure that suits your property.
              </h2>
              <p className="mt-5 max-w-3xl text-[1.02rem] leading-[1.8] text-ink/75">
                There is no single way to work with us. For some owners an outright sale is right. For others a joint venture is a better fit: you contribute the property to a shared project and take part in its outcome. Seller financing and other structures can be shaped together. Every arrangement is specific to the site, agreed in writing, and reviewed by your own advisors.
              </p>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-6 font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-light leading-tight text-patina">
                The properties we look for.
              </h2>
              <p className="mt-5 max-w-3xl text-[1.02rem] leading-[1.8] text-ink/75">
                Existing single-family homes on good lots, including older houses ready for a new chapter; sites suited to apartments or condominiums; and land with natural character, such as mature trees, views, gentle topography, vineyards or orchards, for gated weekend-home communities. We consider properties throughout California.
              </p>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-6 font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-light leading-tight text-patina">
                How it begins.
              </h2>
              <ol className="mt-6 space-y-5 text-[1.02rem] leading-[1.8] text-ink/75">
                <li className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="font-display text-[1.3rem] text-gold-deep">1</span>
                  <span>You tell us a little about the property.</span>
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
                How we work with owners.
              </h2>
              <p className="mt-5 max-w-3xl text-[1.02rem] leading-[1.8] text-ink/75">
                Every conversation is confidential and carries no obligation. You set the pace, you are advised by your own professionals, and every arrangement is agreed in writing before anything proceeds.
              </p>
            </section>

            <div className="border-l border-gold/60 pl-5">
              <p className="text-[0.92rem] leading-relaxed text-ink/65">
                We treat what you share as confidential. It is shared only with the professional advisors and service providers who help us respond, or where the law requires, as described in our{" "}
                <Link href="/privacy/" className="link-quiet text-patina">Privacy Policy</Link>.
              </p>
            </div>

            <div className="pt-2">
              <InquiryForm
                formType="landowner"
                messageLabel="Anything you would like us to know"
                messagePlaceholder="Share anything else that may help us understand the property."
                submitLabel="Introduce a property"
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
