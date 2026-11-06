import { useState } from "react";
import { Plus } from "lucide-react";
import { ArrowLink, PageHead, StudyFigure, wrap } from "@/components/site";
import { brand, useSeo } from "@/lib/site";
import { Collapse, DrawLine } from "@/components/motion";

const STAGES = [
  {
    title: "Understand the place",
    summary: "Every decision starts with the land: its light, landscape, access and the community around it.",
    detail: [
      "We intend to begin with careful site research: topography, soils, water, sun paths, prevailing winds, views and existing trees, alongside planning context and the character of nearby towns.",
      "The aim is to understand what a place wants to be before deciding what to build on it, and to walk away from land that does not suit an intimate retreat.",
    ],
  },
  {
    title: "Design for human experience",
    summary: "Architecture measured by how people feel inside it, not by how it photographs.",
    detail: [
      "We want to work with architects who respond to context: proportion, natural light, cross-ventilation, privacy between neighbours and materials suited to the climate.",
      "Digital modelling and other technology can help test these qualities early, so that sunlight, sightlines and space are understood before construction begins rather than discovered after.",
    ],
  },
  {
    title: "Consider the whole lifestyle",
    summary: "Homes, shared places and landscape planned together as one coherent setting.",
    detail: [
      "Amenities should be few, well chosen and genuinely used: places to gather, walk, swim or simply sit outside. Arrival, parking, services and storage deserve the same thought as the living room.",
      "The goal is a retreat where everyday life works quietly in the background.",
    ],
  },
  {
    title: "Develop with discipline",
    summary: "Good design and financial discipline are not in conflict; each protects the other.",
    detail: [
      "We intend to approach every opportunity with clear budgets, realistic assumptions and honest conversations about risk. Collaboration with partners should be transparent, with decisions and trade-offs shared openly.",
      "Modelling and technology are tools for making better decisions earlier, not substitutes for judgement.",
    ],
  },
  {
    title: "Plan for lasting ownership",
    summary: "Thinking beyond completion, to how a place will be cared for in ten and twenty years.",
    detail: [
      "Materials and systems chosen for durability and simple maintenance. Shared areas with clear stewardship. Managed services that make ownership feel easy rather than demanding.",
      "A retreat should become more loved over time, not more complicated.",
    ],
  },
];

export default function Approach() {
  const [open, setOpen] = useState<number | null>(0);
  useSeo(
    "Approach",
    "Thoughtfulness before construction. The five guiding stages of how Crystal Estates intends to approach design-led residential development.",
  );
  return (
    <>
      <PageHead
        eyebrow="Our Approach"
        title="Thoughtfulness before construction."
        intro={
          <p>
            What follows is the approach we intend to bring to our work: a guiding way of thinking rather than a record of completed projects. Each stage is written down so that partners can see how we expect to make decisions.
          </p>
        }
      />

      <section className="on-ivory bg-ivory">
        <div className={`${wrap} grid gap-16 py-24 lg:grid-cols-12 lg:py-32`}>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <StudyFigure
                src={brand("pavilion.webp")}
                alt="Concept study: an open living room behind glass, an olive tree on the limestone terrace"
                aspect="aspect-[3/4]"
                position="88% 50%"
              />
              <p className="mt-6 text-[0.85rem] leading-relaxed text-ink/60">
                The imagery throughout this site illustrates our design direction. It does not depict a current Crystal Estates development.
              </p>
            </div>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {STAGES.map((s, i) => {
              const isOpen = open === i;
              return (
                <li key={s.title}>
                  <DrawLine delay={i * 0.1} />
                  <h2>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`stage-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      data-testid={`button-stage-${i + 1}`}
                      className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 py-8 text-left sm:grid-cols-[4rem_1fr_auto]"
                    >
                      <span className="text-[0.75rem] tracking-[0.18em] text-gold-deep">0{i + 1}</span>
                      <span className="font-display text-[clamp(1.6rem,3vw,2.3rem)] font-light leading-tight text-patina">{s.title}</span>
                      <Plus
                        className={`h-5 w-5 self-center text-patina transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}
                        strokeWidth={1.25}
                        aria-hidden
                      />
                    </button>
                  </h2>
                  <p className="-mt-4 pb-8 pl-[3.25rem] pr-8 text-[1.02rem] leading-relaxed text-ink/80 sm:pl-[4.75rem]">{s.summary}</p>
                  <Collapse open={isOpen} id={`stage-${i}`} className="space-y-4 pb-10 pl-[3.25rem] pr-4 text-[0.98rem] leading-[1.8] text-ink/65 sm:pl-[4.75rem]">
                    {s.detail.map((d) => (
                      <p key={d.slice(0, 20)}>{d}</p>
                    ))}
                  </Collapse>
                </li>
              );
            })}
            <li aria-hidden>
              <DrawLine delay={0.5} />
            </li>
          </ol>
        </div>
      </section>

      <section className="bg-patina text-ivory">
        <div className={`${wrap} grid gap-12 py-24 lg:grid-cols-12 lg:py-32`}>
          <h2 className="font-display text-[clamp(2rem,4.2vw,3.4rem)] font-light leading-[1.08] lg:col-span-6">
            If this way of working resonates, we would like to hear from you.
          </h2>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-[1.05rem] leading-[1.8] text-ivory/80">
              We are looking for landowners, architects, builders, brokers and investment partners who share a long view.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ArrowLink href="/contact?purpose=architecture" variant="gold" testId="link-approach-design">
                Design & Delivery
              </ArrowLink>
              <ArrowLink href="/contact" variant="light" testId="link-approach-contact">
                Begin a Conversation
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
