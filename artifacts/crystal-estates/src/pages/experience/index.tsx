import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { ExperienceCardView } from "@/components/experience-card";
import { wrap } from "@/components/site";
import { useSeo } from "@/lib/site";
import {
  EXPERIENCE_CARDS,
  EXPERIENCE_FILTERS,
  FOOTNOTE_FULL,
  type ExperienceFilter,
} from "@/lib/experience-data";

export default function ExperienceIndex() {
  useSeo("experience");
  const [filter, setFilter] = useState<ExperienceFilter>("All");
  const cards = useMemo(
    () => (filter === "All" ? EXPERIENCE_CARDS : EXPERIENCE_CARDS.filter((card) => card.tag === filter)),
    [filter],
  );

  return (
    <>
      <section className="bg-patina text-ivory">
        <div className={`${wrap} pb-16 pt-32 lg:pb-24 lg:pt-44`}>
          <p className="eyebrow text-gold">Affiliated Experience</p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.8rem,6.4vw,5.6rem)] font-light leading-[0.98]">
            Affiliated Experience
          </h1>
          <p className="mt-5 font-display text-[clamp(1.5rem,2.6vw,2.2rem)] font-light italic text-sand">
            The ground we build from.
          </p>
          <p className="mt-8 max-w-2xl text-[1.05rem] leading-[1.75] text-ivory/78">
            Crystal Estates is a design-led California real estate development company. Its founders, Yuvraj Agarwala and Oliver Spina, bring experience from family residential developments in India and Tanzania, land transactions across the United States, construction technology and proptech. Each project shown here belongs to the company named on it. Together they shape how we acquire land, plan with partners and design for lasting ownership.
          </p>
        </div>
      </section>
      <section className="on-ivory bg-ivory">
        <div className={`${wrap} py-12 lg:py-16`}>
          <div role="group" aria-label="Filter affiliated experience" className="flex flex-wrap gap-2">
            {EXPERIENCE_FILTERS.map((item) => {
              const pressed = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setFilter(item)}
                  className={`min-h-11 rounded-full px-4 text-[0.82rem] transition-colors duration-300 ${
                    pressed ? "bg-patina text-ivory" : "border border-patina/25 text-patina hover:border-patina"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {cards.map((card) => (
              <li key={card.slug}>
                <ExperienceCardView card={card} showReadMore className="h-full border border-patina/10" />
              </li>
            ))}
          </ul>
          <div className="mt-16 max-w-3xl border-t border-patina/15 pt-8">
            <p className="font-display text-[clamp(1.7rem,3vw,2.4rem)] font-light leading-snug text-patina">
              What this experience becomes is a California home.
            </p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:gap-8">
              <Link href="/approach/" className="link-quiet inline-flex items-center gap-2 text-[0.92rem] text-patina">
                Our Approach <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              </Link>
              <Link href="/founders/" className="link-quiet inline-flex items-center gap-2 text-[0.92rem] text-patina">
                Meet the founders <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              </Link>
            </div>
          </div>
          <p className="mt-10 max-w-3xl text-[0.78rem] leading-relaxed text-ink/50">{FOOTNOTE_FULL}</p>
        </div>
      </section>
    </>
  );
}
