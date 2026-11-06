import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { ArrowLink, PageHead, StudyFigure, wrap } from "@/components/site";
import { brand, useSeo } from "@/lib/site";
import { DrawLine, Frame, Rise } from "@/components/motion";

const ELEMENTS = [
  ["Natural light", "Rooms that follow the day, so mornings and evenings each have their own character."],
  ["Open space", "Room to breathe, inside and out, with clear thresholds between the two."],
  ["Airflow", "Homes that cool and refresh themselves the way buildings in warm climates always have."],
  ["Proportion", "The quiet geometry that makes a room feel right before you can say why."],
  ["Material", "Stone, timber and plaster chosen to age gracefully and feel good underhand."],
];

export default function About() {
  useSeo(
    "About",
    "Crystal Estates is a design-led real estate development company with a long-term ambition to create intimate residential retreats in Southern California.",
  );
  return (
    <>
      <PageHead
        eyebrow="About Crystal Estates"
        title="A more considered way of living."
        intro={
          <p>
            Crystal Estates is a design-led real estate development company. Our long-term ambition is to create intimate residential retreats in Southern California: places shaped first by how they feel to live in, and only then by how they look.
          </p>
        }
      />

      <section className="on-ivory bg-ivory">
        <div className={`${wrap} grid gap-14 py-24 lg:grid-cols-12 lg:py-36`}>
          <StudyFigure
            src={brand("pavilion.webp")}
            alt="Concept study: a limestone pier and timber soffit casting a deep shaded edge beside a pool"
            className="lg:col-span-6"
            aspect="aspect-[5/6]"
            position="40% 40%"
          />
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-24">
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-light leading-[1.1] text-patina">
              Daily life is shaped by small, physical things.
            </h2>
            <p className="mt-8 text-[1.05rem] leading-[1.8] text-ink/75">
              The way light reaches the kitchen in the morning. The breeze through a corridor in late summer. The weight of a door, the coolness of a stone floor. We believe these details decide whether a home feels exceptional, and we intend to give them the attention usually reserved for the facade.
            </p>
            <dl className="mt-12">
              {ELEMENTS.map(([t, d]) => (
                <div key={t}>
                  <DrawLine />
                  <div className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="font-display text-[1.2rem] text-patina">{t}</dt>
                  <dd className="text-[0.95rem] leading-relaxed text-ink/70">{d}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-patina pt-16 text-ivory lg:pt-24">
        <figure>
          <div className={wrap}>
            <Frame
              src={brand("pavilion.webp")}
              alt="Concept study: a low pavilion opening onto a limestone terrace, pool and oak-covered hills"
              aspect="aspect-[2/1]"
              position="50% 50%"
            />
          </div>
          <figcaption className={`${wrap} pt-4 text-[0.72rem] tracking-[0.06em] text-ivory/60`}>
            Architectural study · An expression of our vision.
          </figcaption>
        </figure>
        <div className={`${wrap} grid gap-12 py-24 lg:grid-cols-12 lg:py-32`}>
          <h2 className="text-balance font-display text-[clamp(2rem,4.2vw,3.4rem)] font-light leading-[1.08] lg:col-span-6">
            Nature is not the view. It is part of the home.
          </h2>
          <p className="text-[1.05rem] leading-[1.8] text-ivory/80 lg:col-span-5 lg:col-start-8">
            We want landscape to be integral rather than decorative: existing trees kept where they stand, gardens that belong to the region, outdoor rooms used as often as indoor ones. A retreat should make it easy to spend the day outside and natural to come back in.
          </p>
        </div>
      </section>

      <section className="on-ivory bg-sand">
        <div className={`${wrap} py-24 lg:py-40`}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-light leading-[1.1] text-patina">
                Warmth, belonging and privacy, rather than status.
              </h2>
            </div>
            <div className="space-y-6 text-[1.05rem] leading-[1.8] text-ink/75 lg:col-span-5 lg:col-start-8">
              <p>
                We are not interested in homes designed to impress from the road. We are interested in homes that make the people inside them feel at ease: private when they want to be, part of something when they choose to be.
              </p>
              <p>
                That means modest scale, generous quality, and neighbourhoods small enough for people to know one another.
              </p>
            </div>
          </div>
          <Rise as="p" className="mx-auto mt-24 max-w-4xl text-center font-display text-[clamp(2rem,4.6vw,3.8rem)] font-light italic leading-[1.15] text-patina">
            We want to create places that make life feel beautiful.
          </Rise>
          <div className="mt-20 flex flex-col items-start gap-4 sm:flex-row sm:justify-center">
            <ArrowLink href="/approach" testId="link-about-approach">
              Our Approach
            </ArrowLink>
            <ArrowLink href="/founders" variant="line" testId="link-about-founders">
              Meet the Founders
            </ArrowLink>
          </div>
          <p className="mt-10 text-center text-[0.9rem] text-ink/60">
            Or{" "}
            <Link href="/contact" className="link-quiet inline-flex items-center gap-1 text-patina" data-testid="link-about-contact">
              begin a conversation <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
