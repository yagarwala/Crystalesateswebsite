import { brand, useSeo } from "@/lib/site";
import { PageHead, StudyFigure, wrap } from "@/components/site";
import { DrawLine } from "@/components/motion";
import { InquiryForm } from "@/components/inquiry-form";

const JOURNEY = [
  ["Discover", "You come to know Crystal Estates, our thinking and the places we hope to create."],
  ["Request Access", "You write to us to express interest in future introductions."],
  ["Personal Introduction", "When there is something meaningful to share, we intend to reach out personally."],
  ["Private Preview", "For future eligible developments, a considered preview of the place, its architecture and its setting."],
  ["Reservation & Ownership", "For future eligible developments, a clear and transparent path toward ownership."],
];

export default function PrivateAccess() {
  useSeo("private-access");
  return (
    <>
      <PageHead
        eyebrow="Private Access"
        title="Some places are meant to be discovered."
        intro={
          <p>
            In time, we intend to share future residences through personal introductions and carefully managed releases, so that each place can find people who will genuinely love it.
          </p>
        }
      />

      <section className="on-ivory bg-ivory">
        <div className={`${wrap} grid gap-14 py-24 lg:grid-cols-12 lg:py-36`}>
          <div className="lg:col-span-5">
            <p className="font-display text-[clamp(1.8rem,3.4vw,2.7rem)] font-light leading-[1.15] text-patina">
              Our first developments are still being shaped. Register your interest in future introductions.
            </p>
            <div className="mt-10">
              <InquiryForm
                formType="private_access"
                messageLabel="What draws you to a retreat in Southern California?"
                messagePlaceholder="A few words are enough."
                submitLabel="Request a private introduction"
                testId="form-private-access"
              />
            </div>
          </div>
          <StudyFigure
            src={brand("cedar-garden-gate.webp")}
            alt="A cedar gate set into a pale stone garden wall beneath the tree canopy"
            className="lg:col-span-6 lg:col-start-7"
            aspect="aspect-[4/3]"
            position="50% 50%"
          />
        </div>
      </section>

      <section className="on-ivory bg-sand" aria-labelledby="journey-heading">
        <div className={`${wrap} py-24 lg:py-36`}>
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 id="journey-heading" className="font-display text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.08] text-patina lg:col-span-5">
              The journey we intend to offer.
            </h2>
            <p className="text-[1rem] leading-[1.8] text-ink/70 lg:col-span-5 lg:col-start-8">
              This describes how we hope introductions will work in future. It is not a live process, and the later stages apply only to future eligible developments.
            </p>
          </div>
          <ol className="mt-16 grid gap-0 md:grid-cols-5">
            {JOURNEY.map(([t, d], i) => (
              <li
                key={t}
                className={`py-8 md:pr-6 ${i >= 3 ? "text-ink/70" : ""}`}
                data-testid={`stage-journey-${i + 1}`}
              >
                <DrawLine delay={i * 0.15} className="-mt-8 mb-8" />
                <span className="text-[0.75rem] tracking-[0.18em] text-gold-deep">0{i + 1}</span>
                <h3 className="mt-4 font-display text-[1.5rem] leading-tight text-patina">{t}</h3>
                <p className="mt-3 text-[0.94rem] leading-relaxed">{d}</p>
                {i >= 3 && <p className="eyebrow mt-4 text-[0.62rem] text-gold-deep">Future developments only</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
