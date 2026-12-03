import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ArrowLink, StudyFigure, wrap } from "@/components/site";
import { DrawLine, EASE, Rise } from "@/components/motion";
import { ThemeSelector } from "@/components/themes";
import { WallSign } from "@/components/wall-sign";
import { ElevationDrawing } from "@/components/drawing";
import { FounderEmail, Portrait } from "@/components/founder";
import { ExperienceCarousel } from "@/components/experience-carousel";
import { TechnologyTriangle } from "@/components/technology-triangle";
import { FOOTNOTE_SHORT } from "@/lib/experience-data";
import { FOUNDERS, PARTNER_GROUPS, PARTNER_OVERVIEW, brand, useSeo } from "@/lib/site";

function Hero() {
  const reduce = useReducedMotion();
  const enter = (delay: number, y = 14) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0.85, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease: EASE },
        };
  return (
    <section className="home-hero relative isolate overflow-hidden bg-patina text-ivory" aria-labelledby="hero-heading">
      <img
        src={brand("california-fullbleed-hero.webp")}
        alt="A shaded oak garden beside a contemporary limestone residence and reflecting pool"
        width={1672}
        height={941}
        fetchPriority="high"
        decoding="async"
        className="hero-image absolute inset-0 h-full w-full object-cover"
        data-testid="img-home-hero"
      />
      <div className="hero-shade pointer-events-none absolute inset-0" aria-hidden />
      <div className={`${wrap} hero-layout relative z-10 flex w-full items-center pt-28 pb-12 sm:pt-32 lg:pt-36 lg:pb-16`}>
        <div className="max-w-[54rem]">
          <motion.div {...enter(0, 6)}>
            <p className="hero-eyebrow eyebrow normal-case tracking-[0.08em] text-ivory/90" data-testid="text-hero-eyebrow">
              Design-led real estate development, based in California.
            </p>
          </motion.div>
          <h1 id="hero-heading" className="mt-7 font-display text-[clamp(2.5rem,5.4vw,5.8rem)] font-light leading-[1.02]">
            <motion.span className="block" {...enter(0.08)}>
              Exceptional Places.
            </motion.span>
            <motion.em className="block font-light text-sand" {...enter(0.2)}>
              Effortless Living.
            </motion.em>
          </h1>
          <motion.p className="hero-purpose mt-7 max-w-md text-[1.02rem] leading-relaxed text-ivory/80 sm:text-[1.1rem]" {...enter(0.32, 10)}>
            Thoughtfully designed homes and residential communities, shaped by architecture, nature and effortless ownership.
          </motion.p>
          <motion.div className="hero-actions mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap" {...enter(0.42, 8)}>
            <ArrowLink href="/about/" variant="gold" testId="link-hero-philosophy">
              Discover Our Philosophy
            </ArrowLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useSeo("home");
  return (
    <>
      <Hero />

      {/* INTRO */}
      <section className="on-ivory bg-ivory">
        <div className={`${wrap} grid gap-14 py-24 lg:grid-cols-12 lg:py-40`}>
          <Rise className="lg:col-span-7">
            <h2 className="text-balance font-display text-[clamp(2.2rem,5vw,4.4rem)] font-light leading-[1.05] text-patina">
              The spaces we inhabit shape the lives we live.
            </h2>
          </Rise>
          <div className="relative lg:col-span-4 lg:col-start-9 lg:pl-10 lg:pt-4">
            <div className="absolute inset-y-0 left-0 hidden lg:block">
              <DrawLine direction="v" />
            </div>
            <Rise delay={0.1}>
              <p className="text-[1.08rem] leading-[1.75] text-ink/80">
                We believe thoughtful architecture, natural surroundings and a long view of what makes a home feel exceptional belong together.
              </p>
              <Link href="/about/" className="link-quiet mt-8 inline-flex items-center gap-2 pb-1 text-[0.9rem] text-patina" data-testid="link-intro-about">
                Read about our philosophy <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              </Link>
            </Rise>
          </div>
        </div>
      </section>

      <section className="on-ivory overflow-hidden bg-ivory" aria-labelledby="experience-heading">
        <div className={`${wrap} border-t border-patina/10 pt-20 lg:pt-28`}>
          <p className="eyebrow text-gold-deep">Affiliated Experience</p>
          <h2 id="experience-heading" className="mt-5 max-w-3xl font-display text-[clamp(2.2rem,4.8vw,4rem)] font-light leading-[1.05] text-patina">
            Experience behind every place we create.
          </h2>
          <p className="mt-6 max-w-2xl text-[1.05rem] leading-[1.75] text-ink/75">
            Residential developments in India and Tanzania, land transactions across the United States, and the technology that shapes how buildings are planned and delivered.
          </p>
        </div>
        <div className="mt-10 lg:mt-14">
          <ExperienceCarousel />
        </div>
        <div className={`${wrap} pb-20 pt-8 lg:pb-28`}>
          <Link href="/experience/" className="link-quiet inline-flex items-center gap-2 pb-1 text-[0.95rem] text-patina">
            View affiliated experience <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          </Link>
          <p className="mt-5 max-w-xl text-[0.78rem] leading-relaxed text-ink/50">{FOOTNOTE_SHORT}</p>
        </div>
      </section>

      {/* BRAND MOMENT */}
      <section className="on-ivory bg-sand" aria-labelledby="mark-heading">
        <div className={`${wrap} grid gap-10 py-24 lg:grid-cols-12 lg:items-end lg:gap-12 lg:py-32`}>
          <WallSign className="lg:col-span-8" />
          <div className="lg:col-span-4 lg:pb-14">
            <Rise>
              <h2 id="mark-heading" className="font-display text-[clamp(1.9rem,3vw,2.6rem)] font-light leading-[1.1] text-patina">
                A mark cut like stone.
              </h2>
              <p className="mt-6 text-[1rem] leading-[1.8] text-ink/75">
                The crystalline C is made of facets that only hold together because each edge is exact. That is the standard for every place we make: precise where it matters, warm where you live, and always shaped by its setting.
              </p>
            </Rise>
          </div>
        </div>
      </section>

      <section className="on-ivory bg-ivory" aria-labelledby="themes-heading">
        <div className={`${wrap} py-24 lg:py-36`}>
          <ThemeSelector />
        </div>
      </section>

      {/* VISION */}
      <section className="bg-patina text-ivory" aria-labelledby="vision-heading">
        <div className={`${wrap} pt-24 lg:pt-32`}>
          <ElevationDrawing className="w-full max-w-5xl" />
        </div>
        <div className={`${wrap} grid gap-12 pb-8 pt-16 lg:grid-cols-12 lg:pb-10 lg:pt-20`}>
          <Rise className="lg:col-span-5">
            <p className="eyebrow text-gold">What we develop</p>
            <h2 id="vision-heading" className="mt-6 font-display text-[clamp(2.6rem,6vw,5rem)] font-light leading-none">
              From a single home to a community.
            </h2>
          </Rise>
          <Rise delay={0.1} className="lg:col-span-6 lg:col-start-7 lg:pt-3">
            <ol className="space-y-7">
              <li className="grid grid-cols-[2.8rem_minmax(0,1fr)] gap-4">
                <span className="font-display text-[1.15rem] text-sand">01</span>
                <div>
                  <h3 className="font-display text-[1.5rem] leading-tight text-ivory">Single-family homes</h3>
                  <p className="mt-2 text-[1rem] leading-[1.8] text-ivory/80">We acquire existing houses on well-located lots, or partner with their owners, and replace them with thoughtfully designed new homes.</p>
                </div>
              </li>
              <li className="grid grid-cols-[2.8rem_minmax(0,1fr)] gap-4">
                <span className="font-display text-[1.15rem] text-sand">02</span>
                <div>
                  <h3 className="font-display text-[1.5rem] leading-tight text-ivory">Apartments and condominiums</h3>
                  <p className="mt-2 text-[1rem] leading-[1.8] text-ivory/80">Residential buildings designed with the same care for light, proportion and privacy as a private home.</p>
                </div>
              </li>
              <li className="grid grid-cols-[2.8rem_minmax(0,1fr)] gap-4">
                <span className="font-display text-[1.15rem] text-sand">03</span>
                <div>
                  <h3 className="font-display text-[1.5rem] leading-tight text-ivory">Weekend-home communities</h3>
                  <p className="mt-2 text-[1rem] leading-[1.8] text-ivory/80">Small, gated communities of weekend homes in settings of natural beauty in California.</p>
                </div>
              </li>
            </ol>
          </Rise>
        </div>
      </section>

      <TechnologyTriangle />

      {/* FOUNDERS */}
      <section className="on-ivory bg-ivory" aria-labelledby="founders-heading">
        <div className={`${wrap} py-24 lg:py-36`}>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Rise>
              <p className="eyebrow text-gold-deep">Founders</p>
              <h2 id="founders-heading" className="mt-6 font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-light leading-[1.05] text-patina">
                The founders.
              </h2>
            </Rise>
            <Link href="/founders/" className="link-quiet inline-flex items-center gap-2 self-start pb-1 text-[0.9rem] text-patina md:self-auto" data-testid="link-home-founders">
              Meet the founders <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </div>
          <DrawLine className="mt-12" />
          <div className="mt-14 grid gap-20 md:grid-cols-2 md:gap-10 lg:gap-20">
            {FOUNDERS.map((f, k) => (
              <article key={f.id} className={`grid gap-7 sm:grid-cols-[minmax(0,210px)_1fr] sm:gap-8 ${k === 1 ? "md:mt-24" : ""}`} data-testid={`card-home-founder-${f.id}`}>
                <div className="block max-w-[260px] sm:max-w-none">
                  <Portrait f={f} />
                </div>
                <div>
                  <h3 className="font-display text-[1.85rem] leading-tight text-patina">{f.name}</h3>
                  <p className="eyebrow mt-2 text-gold-deep">Co-founder</p>
                  <FounderEmail f={f} />
                  <p className="mt-6 leading-relaxed text-ink/75">{f.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="on-ivory bg-sand" aria-labelledby="partners-heading">
        <div className={`${wrap} grid gap-14 py-24 lg:grid-cols-12 lg:py-36`}>
          <Rise className="lg:col-span-4">
            <p className="eyebrow text-gold-deep">{PARTNER_OVERVIEW.name}</p>
            <h2 id="partners-heading" className="mt-6 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-light leading-[1.05] text-patina">
              Good places begin with good conversations.
            </h2>
          </Rise>
          <ul className="lg:col-span-7 lg:col-start-6">
            {PARTNER_GROUPS.map((partner, i) => (
              <li key={partner.href}>
                <DrawLine delay={i * 0.12} />
                <Link
                  href={partner.ctaHref}
                  data-testid={`link-partner-${partner.name.toLowerCase().replaceAll(" ", "-")}`}
                  className="group grid gap-3 py-8 transition-colors duration-500 hover:bg-ivory/50 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8 sm:px-4"
                >
                  <span>
                    <span className="block font-display text-[1.6rem] leading-tight text-patina sm:text-[1.9rem]">{partner.name}</span>
                    <span className="mt-2 block max-w-xl leading-relaxed text-ink/70">{partner.oneLiner}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-[0.8rem] tracking-[0.06em] text-patina">
                    {partner.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
            <li aria-hidden>
              <DrawLine delay={0.6} />
            </li>
          </ul>
          <Link
            href="/partners/"
            className="link-quiet mt-2 inline-flex items-center gap-2 pb-1 text-[0.82rem] tracking-[0.06em] text-patina lg:col-span-7 lg:col-start-6"
            data-testid="link-home-all-partners"
          >
            All partners
            <ArrowRight className="h-4 w-4 transition-transform duration-500 hover:translate-x-1" strokeWidth={1.5} aria-hidden />
          </Link>
        </div>
      </section>

      {/* PRIVATE ACCESS */}
      <section className="on-ivory bg-ivory">
        <div className={`${wrap} grid items-center gap-14 py-24 lg:grid-cols-12 lg:py-36`}>
          <StudyFigure
            src={brand("cedar-garden-gate.webp")}
            alt="A cedar garden gate opens through a limestone wall beneath mature trees"
            className="lg:col-span-5"
            aspect="aspect-[4/3]"
            position="50% 50%"
          />
          <Rise className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-gold-deep">Private Access</p>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-light leading-[1.05] text-patina">
              Privately introduced. Thoughtfully released.
            </h2>
            <p className="mt-8 max-w-lg text-[1.05rem] leading-[1.8] text-ink/75">
              We introduce residences personally and release them with care, rather than through broad public marketing.
            </p>
            <div className="mt-10">
              <ArrowLink href="/private-access/" testId="link-home-private-access">
                Request Private Access
              </ArrowLink>
            </div>
          </Rise>
        </div>
      </section>
    </>
  );
}
