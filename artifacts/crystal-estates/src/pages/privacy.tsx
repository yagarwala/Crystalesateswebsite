import { PageHead, wrap } from "@/components/site";
import { DrawLine } from "@/components/motion";
import { CONTACT_EMAIL, useSeo } from "@/lib/site";

const emailLink = (
  <a className="link-quiet email-wrap text-patina" href={`mailto:${CONTACT_EMAIL}`}>
    {CONTACT_EMAIL}
  </a>
);

export default function Privacy() {
  useSeo("privacy");

  return (
    <>
      <PageHead
        eyebrow="Privacy"
        title="Privacy Policy"
        banner={
          <div className="flex flex-col gap-2 border border-gold/30 px-5 py-4 text-[0.84rem] leading-relaxed text-ivory/80 sm:flex-row sm:items-center sm:justify-between">
            <p>Draft for legal review. This policy has not yet been finalized and may change.</p>
            <p className="shrink-0 text-ivory/60">Last updated: November 2026 (draft)</p>
          </div>
        }
      />
      <section className="on-ivory bg-ivory">
        <div className={`${wrap} max-w-5xl py-16 lg:py-24`}>
          <article className="space-y-8 text-[0.98rem] leading-[1.8] text-ink/75">
            <section>
              <DrawLine />
              <h2 className="mt-5 font-display text-[1.8rem] font-light text-patina">Who we are</h2>
              <p className="mt-3">
                This website is operated by Crystal Estates Development LLC (&quot;Crystal Estates&quot;), a design-led residential developer based in California. This policy explains what personal information we collect through this website, how we use it, and the choices you have. Questions: {emailLink}.
              </p>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-5 font-display text-[1.8rem] font-light text-patina">What we collect</h2>
              <ul className="mt-3 list-disc space-y-3 pl-6">
                <li>Information you choose to send us, through a form on this site or by email: your name, email address, and anything else you include, such as a phone number, the city you live in, the location and approximate size of land, or the content of your message.</li>
                <li>Basic technical information that our hosting provider records automatically when you visit, such as your IP address, browser type, the pages you request and the time of your visit. Our hosting provider also gives us aggregate statistics about visits.</li>
                <li>We do not currently use advertising cookies or cross-site tracking. If we add an analytics service such as Google Analytics, we will update this policy before doing so and describe the cookies it uses.</li>
              </ul>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-5 font-display text-[1.8rem] font-light text-patina">How we use it</h2>
              <ul className="mt-3 list-disc space-y-3 pl-6">
                <li>To read and reply to your message, and to follow any conversation that results.</li>
                <li>To consider land, partnership, design, delivery or broker introductions, and interest in future residences.</li>
                <li>To keep a record of our correspondence.</li>
                <li>To keep the site secure and protect it from spam and misuse.</li>
              </ul>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-5 font-display text-[1.8rem] font-light text-patina">Sharing</h2>
              <p className="mt-3">
                We do not sell your personal information, and we do not share it for cross-context behavioural advertising. We share it only with service providers that help us run the site, store form submissions or deliver email, with our professional advisors where necessary, or where the law requires it.
              </p>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-5 font-display text-[1.8rem] font-light text-patina">How long we keep it</h2>
              <p className="mt-3">
                We keep the details you send us only for as long as we need them to respond and to continue any conversation that follows, and we delete them when they are no longer needed.
              </p>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-5 font-display text-[1.8rem] font-light text-patina">Your choices and California privacy rights</h2>
              <p className="mt-3">
                Depending on where you live, including in California, you may have the right to know what personal information we hold about you, to access it, to correct it, and to ask us to delete it. You also have the right not to be treated differently for exercising these rights. We do not sell or share personal information, and we do not collect sensitive personal information through this site. To make a request, email {emailLink}. We may need to confirm your identity before acting on it.
              </p>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-5 font-display text-[1.8rem] font-light text-patina">Do Not Track</h2>
              <p className="mt-3">
                This site does not use advertising or cross-site tracking, so browser Do Not Track signals do not change how it works.
              </p>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-5 font-display text-[1.8rem] font-light text-patina">Children</h2>
              <p className="mt-3">
                This site is not directed at children, and we do not knowingly collect personal information from anyone under 16.
              </p>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-5 font-display text-[1.8rem] font-light text-patina">Security</h2>
              <p className="mt-3">
                We take reasonable steps to protect the information you send us. No method of transmission or storage is completely secure.
              </p>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-5 font-display text-[1.8rem] font-light text-patina">Changes</h2>
              <p className="mt-3">
                If we change this policy, we will update it on this page and revise the date above.
              </p>
            </section>

            <section>
              <DrawLine />
              <h2 className="mt-5 font-display text-[1.8rem] font-light text-patina">Contact</h2>
              <p className="mt-3">{emailLink}</p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
