import { useRef } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ArrowLink, StudyFigure, wrap } from "@/components/site";
import { DrawLine, Rise } from "@/components/motion";
import { ThemeSelector } from "@/components/themes";
import { WallSign } from "@/components/wall-sign";
import { ElevationDrawing } from "@/components/drawing";
import { FounderEmail, Portrait } from "@/components/founder";
import { ExperienceCarousel } from "@/components/experience-carousel";
import { TechnologyTriangle } from "@/components/technology-triangle";
import { FOOTNOTE_SHORT } from "@/lib/experience-data";
import { FOUNDERS, PARTNER_GROUPS, PARTNER_OVERVIEW, brand, useSeo } from "@/lib/site";

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  return (
    <section ref={ref} className="home-hero relative isolate overflow-hidden bg-patina text-ivory" aria-labelledby="hero-heading">
      <div className="hero-ken absolute inset-0" aria-hidden={false}>
        <motion.img
          src={brand("california-fullbleed-hero.webp")}
          alt="A shaded oak garden beside a contemporary limestone residence and reflecting pool"
          width={1672}
          height={941}
          fetchPriority="high"
          decoding="async"
          className="hero-image absolute inset-x-0 top-[-8%] h-[118%] w-full object-cover"
          style={reduce ? undefined : { y }}
          data-testid="img-home-hero"
        />
      </div>
      <div className="hero-shade pointer-events-none absolute inset-0" aria-hidden />
      <div className={`${wrap} hero-layout relative z-10 flex w-full items-center pt-24 pb-10 sm:pt-28 lg:pt-32 lg:pb-12`}>
        <div className="max-w-[54rem]">
          <p className="hero-mask">
            <span className="hero-mask-line hero-eyebrow eyebrow normal-case tracking-[0.08em] text-ivory/90" style={{ animationDelay: "0.08s" }} data-testid="text-hero-eyebrow">
              Design-led real estate development, based in California.
            </span>
          </p>
          <h1 id="hero-heading" className="mt-7 font-display text-[clamp(2.5rem,5.4vw,5.8rem)] font-light leading-[1.02]">
            <span className="hero-mask block">
              <span className="hero-mask-line block" style={{ animationDelay: "0.2s" }}>
                Exceptional Places.
              </span>
            </span>
            <em className="hero-mask block font-light text-sand">
              <span className="hero-mask-line block" style={{ animationDelay: "0.36s" }}>
                Effortless Living.
              </span>
            </em>
          </h1>
          <p className="hero-mask mt-7 max-w-md">
            <span className="hero-mask-line hero-purpose block text-[1.02rem] leading-relaxed text-ivory/80 sm:text-[1.1rem]" style={{ animationDelay: "0.5s" }}>
              Thoughtfully designed homes and residential communities, shaped by architecture, nature and effortless ownership.
            </span>
          </p>
          <div className="hero-mask mt-9">
            <span className="hero-mask-line inline-flex" style={{ animationDelay: "0.64s" }}>
              <ArrowLink href="/about/" variant="gold" testId="link-hero-philosophy">
                Discover Our Philosophy
              </ArrowLink>
            </span>
          </div>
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
        <div className={`${wrap} grid gap-8 py-8 lg:grid-cols-12 lg:py-10`}>
          <Rise className="lg:col-span-7">
            <h2 className="section-title text-balance text-patina">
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
        <div className={`${wrap} border-t border-patina/10 pt-8 lg:pt-10`}>
          <p className="eyebrow text-gold-deep">Affiliated Experience</p>
          <h2 id="experience-heading" className="mt-3 font-display text-[clamp(1.7rem,2.35vw,2.35rem)] font-light leading-[1.1] text-patina lg:whitespace-nowrap">
            Experience behind every place we create.
          </h2>
          <p className="mt-3 max-w-2xl text-[1rem] leading-[1.6] text-ink/75">
            Residential developments in India and Tanzania, land transactions across the United States, and the technology that shapes how buildings are planned and delivered.
          </p>
        </div>
        <div className="mt-5 lg:mt-6">
          <ExperienceCarousel />
        </div>
        <div className={`${wrap} pb-8 pt-6 lg:pb-10`}>
          <Link href="/experience/" className="link-quiet inline-flex items-center gap-2 pb-1 text-[0.95rem] text-patina">
            View affiliated experience <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          </Link>
          <p className="mt-5 max-w-xl text-[0.78rem] leading-relaxed text-ink/50">{FOOTNOTE_SHORT}</p>
        </div>
      </section>

      {/* BRAND MOMENT */}
      <section className="on-ivory bg-sand" aria-labelledby="mark-heading">
        <div className={`${wrap} grid gap-6 py-8 lg:grid-cols-12 lg:items-end lg:gap-8 lg:py-10`}>
          <WallSign className="lg:col-span-8" />
          <div className="lg:col-span-4">
            <Rise>
              <h2 id="mark-heading" className="section-title text-patina">
                A mark cut like stone.
              </h2>
              <p className="mt-4 text-[1rem] leading-[1.8] text-ink/75">
                The crystalline C is made of facets that only hold together because each edge is exact. That is the standard for every place we make: precise where it matters, warm where you live, and always shaped by its setting.
              </p>
            </Rise>
          </div>
        </div>
      </section>

      <section className="on-ivory bg-ivory" aria-labelledby="themes-heading">
        <div className={`${wrap} py-8 lg:py-10`}>
          <ThemeSelector />
        </div>
      </section>

      {/* VISION */}
      <section className="bg-patina text-ivory" aria-labelledby="vision-heading">
        <div className={`${wrap} pt-8 lg:pt-10`}>
          <ElevationDrawing className="w-full max-w-5xl" />
        </div>
        <div className={`${wrap} grid gap-8 pb-8 pt-6 lg:grid-cols-12 lg:pb-10 lg:pt-8`}>
          <Rise className="lg:col-span-5">
            <p className="eyebrow text-gold">What we develop</p>
            <h2 id="vision-heading" className="section-title mt-3">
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
        <div className={`${wrap} py-8 lg:py-10`}>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <Rise>
              <p className="eyebrow text-gold-deep">Founders</p>
              <h2 id="founders-heading" className="section-title mt-3 text-patina">
                The founders.
              </h2>
            </Rise>
            <Link href="/founders/" className="link-quiet inline-flex items-center gap-2 self-start pb-1 text-[0.9rem] text-patina md:self-auto" data-testid="link-home-founders">
              Meet the founders <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </div>
          <DrawLine className="mt-6" />
          <div className="mt-6 grid items-start gap-8 md:grid-cols-2 md:gap-8">
            {FOUNDERS.map((f) => (
              <article key={f.id} className="flex items-start gap-4" data-testid={`card-home-founder-${f.id}`}>
                <div className="w-28 shrink-0 sm:w-32">
                  <Portrait f={f} maxWidth={160} />
                </div>
                <div className="min-w-0 pt-1">
                  <h3 className="font-display text-[1.45rem] leading-tight text-patina sm:text-[1.6rem]">{f.name}</h3>
                  <p className="eyebrow mt-1.5 text-gold-deep">Co-founder</p>
                  <FounderEmail f={f} compact />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="on-ivory bg-sand" aria-labelledby="partners-heading">
        <div className={`${wrap} grid gap-6 py-8 lg:grid-cols-12 lg:py-10`}>
          <Rise className="lg:col-span-4">
            <p className="eyebrow text-gold-deep">{PARTNER_OVERVIEW.name}</p>
            <h2 id="partners-heading" className="section-title mt-3 text-patina">
              Good places begin with good conversations.
            </h2>
          </Rise>
          <ul className="border-b border-patina/15 lg:col-span-8 lg:col-start-5">
            {PARTNER_GROUPS.map((partner) => (
              <li key={partner.name} className="border-t border-patina/15">
                <div className="grid gap-1 py-3 sm:grid-cols-[9.5rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-x-5 sm:py-3">
                  <h3 className="font-display text-[1.2rem] leading-tight text-patina">{partner.name}</h3>
                  <p className="text-[0.92rem] leading-snug text-ink/70">{partner.oneLiner}</p>
                  <Link
                    href={partner.ctaHref}
                    data-testid={`link-partner-${partner.name.toLowerCase().replaceAll(" ", "-")}`}
                    className="link-quiet group inline-flex items-center gap-2 self-start pb-0.5 text-[0.78rem] text-patina sm:self-auto"
                  >
                    {partner.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
                  </Link>
                </div>
              </li>
            ))}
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
        <div className={`${wrap} grid items-center gap-8 py-8 lg:grid-cols-12 lg:py-10`}>
          <StudyFigure
            src={brand("cedar-garden-gate.webp")}
            alt="A cedar garden gate opens through a limestone wall beneath mature trees"
            className="lg:col-span-5"
            aspect="aspect-[4/3]"
            position="50% 50%"
          />
          <Rise className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-gold-deep">Private Access</p>
            <h2 className="section-title mt-3 text-patina">
              Privately introduced. Thoughtfully released.
            </h2>
            <p className="mt-5 max-w-lg text-[1.05rem] leading-[1.8] text-ink/75">
              We introduce residences personally and release them with care, rather than through broad public marketing.
            </p>
            <div className="mt-7">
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
