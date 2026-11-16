import { ArrowLink, PageHead, wrap } from "@/components/site";
import { DrawLine, Rise } from "@/components/motion";
import { FounderProfile } from "@/components/founder";
import { FOUNDERS, useSeo } from "@/lib/site";

export default function Founders() {
  useSeo(
    "Founders",
    "Crystal Estates is founded by Yuvraj Agarwala and Oliver Spina, bringing complementary experience in property acquisitions, entrepreneurship, construction technology and development strategy.",
  );
  return (
    <>
      <PageHead
        eyebrow="Founders"
        title="Built with a long view."
        intro={
          <p>
            Crystal Estates is founded by Yuvraj Agarwala and Oliver Spina, bringing complementary experience in property acquisitions, entrepreneurship, construction technology and development strategy.
          </p>
        }
      />
      <section className="on-ivory bg-ivory">
        <div className={`${wrap} py-24 lg:py-36`}>
          <FounderProfile f={FOUNDERS[0]} index={0} />
          <DrawLine className="my-24 lg:my-32" />
          <FounderProfile f={FOUNDERS[1]} index={1} />
        </div>
      </section>
      <section className="on-ivory bg-sand">
        <div className={`${wrap} grid gap-12 py-24 lg:grid-cols-12 lg:py-36`}>
          <Rise className="lg:col-span-8">
            <p className="eyebrow text-gold-deep">A shared intention</p>
            <p className="mt-8 text-balance font-display text-[clamp(2rem,4.6vw,3.8rem)] font-light leading-[1.12] text-patina">
              We want Crystal Estates to be known for the care behind every decision.
            </p>
          </Rise>
          <div className="lg:col-span-3 lg:col-start-10 lg:self-end">
            <ArrowLink href="/contact" testId="link-founders-contact">
              Begin a Conversation
            </ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
