import { Link } from "wouter";
import { Flag } from "@/components/flag";
import { ExperiencePicture } from "@/components/experience-media";
import { wrap } from "@/components/site";
import { useSeo } from "@/lib/site";
import { FOOTNOTE_FULL, LAND_STUDIES, neighbors } from "@/lib/experience-data";

export default function LandTransactions() {
  useSeo("experience-land");
  const { prev, next } = neighbors("land-transactions");
  return (
    <article className="on-ivory bg-ivory">
      <div className={`${wrap} pt-24 lg:pt-28`}>
        <Link href="/experience/" className="link-quiet inline-flex items-center gap-2 pb-1 text-[0.88rem] text-patina">
          <span aria-hidden>←</span> All affiliated experience
        </Link>
        <header className="mt-5 grid items-start gap-8 lg:mt-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="experience-pill">Land Transactions</span>
              <span className="inline-flex items-center gap-1.5 text-[0.92rem] text-ink/70">
                <Flag country="us" />
                United States
              </span>
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-light leading-[1.02] text-patina">
              Land Transactions
            </h1>
            <p className="mt-2 font-display text-[clamp(1.15rem,1.8vw,1.45rem)] font-light italic text-gold-deep">
              Off-market land, sourced and facilitated by Oliver Spina
            </p>
            <p className="mt-4 max-w-2xl text-[1rem] leading-[1.7] text-ink/80">
              Oliver Spina has sourced and facilitated off-market land transactions across the United States, working directly with owners from the first outreach through negotiation and closing. Each transaction below began with an owner rather than a listing, and each was carried through with care on both sides of the table. The same discipline guides how Crystal Estates finds homes and land in California.
            </p>
          </div>
          <figure className="lg:col-span-5">
            <ExperiencePicture image={LAND_STUDIES[0].image} alt={LAND_STUDIES[0].alt} eager sizes="(min-width: 1024px) 36vw, 100vw" className="aspect-[4/3] w-full" />
          </figure>
        </header>
      </div>
      <div className="space-y-10 pb-8 lg:space-y-14">
        {LAND_STUDIES.map((study, index) => (
          <section id={study.id} key={study.id} className={`${wrap} scroll-mt-28 grid items-center gap-8 lg:grid-cols-12 lg:gap-12`}>
            <figure className={index % 2 === 1 ? "lg:col-span-6 lg:col-start-7 lg:row-start-1" : "lg:col-span-6"}>
              <ExperiencePicture
                image={study.image}
                alt={study.alt}
                eager={index === 0}
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="w-full"
              />
            </figure>
            <div className={index % 2 === 1 ? "lg:col-span-5 lg:col-start-1 lg:row-start-1" : "lg:col-span-5 lg:col-start-8"}>
              <p className="inline-flex items-center gap-1.5 text-[0.88rem] text-ink/65">
                <Flag country="us" />
                {study.location}
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-light leading-tight text-patina">{study.title}</h2>
              <dl className="mt-6 grid grid-cols-2 border-y border-patina/15">
                <div className="py-4 pr-4">
                  <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-ink/45">Transaction value</dt>
                  <dd className="mt-1 font-display text-[1.6rem] text-patina">{study.value}</dd>
                </div>
                <div className="border-l border-patina/15 py-4 pl-4">
                  <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-ink/45">Lot size</dt>
                  <dd className="mt-1 font-display text-[1.6rem] text-patina">{study.size}</dd>
                </div>
              </dl>
              <p className="mt-5 text-[1.02rem] leading-[1.8] text-ink/75">{study.text}</p>
            </div>
          </section>
        ))}
      </div>
      <section className={`${wrap} border-t border-patina/15 py-12`}>
        <h2 className="font-display text-[clamp(1.7rem,3vw,2.3rem)] font-light text-patina">What this brings to Crystal Estates</h2>
        <p className="mt-4 max-w-2xl text-[1.02rem] leading-[1.8] text-ink/78">
          Land is where every project begins. Oliver's experience finding off-market property, earning an owner's trust and closing cleanly is the foundation of our acquisitions in California.
        </p>
        <Link href="/founders/" className="link-quiet mt-6 inline-flex items-center gap-2 text-[0.95rem] text-patina">
          Meet the founders <span aria-hidden>→</span>
        </Link>
      </section>
      <nav aria-label="More affiliated experience" className={`${wrap} grid gap-px border-t border-patina/15 py-10 sm:grid-cols-2`}>
        <Link href={prev.href} className="group py-4">
          <span className="text-[0.72rem] uppercase tracking-[0.16em] text-ink/45">Previous</span>
          <span className="mt-2 block font-display text-[1.45rem] font-light text-patina">← {prev.name}</span>
        </Link>
        <Link href={next.href} className="group py-4 sm:text-right">
          <span className="text-[0.72rem] uppercase tracking-[0.16em] text-ink/45">Next</span>
          <span className="mt-2 block font-display text-[1.45rem] font-light text-patina">{next.name} →</span>
        </Link>
      </nav>
      <p className={`${wrap} pb-16 text-[0.78rem] leading-relaxed text-ink/50`}>{FOOTNOTE_FULL}</p>
    </article>
  );
}
