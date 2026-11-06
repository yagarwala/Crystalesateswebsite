import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { ArrowLink, StudyFigure, wrap } from "@/components/site";
import { STUDY_CAPTION, img, useSeo } from "@/lib/site";

const THEMES = [
  {
    key: "place",
    label: "Place",
    title: "It begins with the character of the land.",
    body: "Before anything is drawn, we want to understand a site: how the light moves across it, where the landscape opens and closes, what it feels like to arrive. Good retreats belong to their setting and keep a quiet connection to it in every room.",
    src: "panorama-hills.jpg",
    position: "50% 60%",
    scale: 1.12,
    alt: "Low limestone pavilions settled among oak-covered hills in morning haze",
  },
  {
    key: "architecture",
    label: "Architecture",
    title: "Proportion, material and air, for how people feel.",
    body: "We think of architecture as the way a home makes you feel: generous proportion, honest materials, natural airflow, and privacy that is designed in rather than added later. Calm comes from many small decisions made well.",
    src: "courtyard-study.jpg",
    position: "35% 50%",
    scale: 1.05,
    alt: "Limestone courtyard wall with shifting shadow and a single olive tree",
  },
  {
    key: "experience",
    label: "Experience",
    title: "The life that gathers around a home.",
    body: "A retreat is more than its walls. We imagine thoughtfully shared places, a sense of belonging among neighbours, and ownership that feels easy, with the everyday details considered so time there can be spent well.",
    src: "hero-retreat.jpg",
    position: "70% 55%",
    scale: 1.18,
    alt: "Warm light falling across a limestone retreat framed by olive trees",
  },
] as const;

const PARTNERS = [
  { name: "Landowners", slug: "land", line: "If you care for land with real character, we would welcome an early and unhurried conversation about its future." },
  { name: "Design & Delivery Partners", slug: "architecture", line: "Architects, landscape designers and builders whose work is quiet, material and precise are the people we hope to build alongside." },
  { name: "Investment Partners", slug: "investment", line: "We are forming relationships with partners who value patience, discipline and a long view of what lasting places require." },
  { name: "Brokers", slug: "broker", line: "If you know of land suited to an intimate, design-led retreat, we would be glad to hear about it." },
];

function ThemeSelector() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % THEMES.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + THEMES.length) % THEMES.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = THEMES.length - 1;
    else return;
    e.preventDefault();
    setActive(n);
    refs.current[n]?.focus();
  };
  const t = THEMES[active];
  return (
    <section className="bg-sand on-ivory" aria-labelledby="themes-heading">
      <div className={`${wrap} py-24 lg:py-36`}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5 lg:pr-6">
            <p className="eyebrow text-gold-deep">Three considerations</p>
            <h2 id="themes-heading" className="mt-6 font-display text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.08] text-patina">
              What we look for in a place worth returning to.
            </h2>
            <div role="tablist" aria-label="Considerations" className="mt-12 flex flex-col">
              {THEMES.map((th, i) => (
                <button
                  key={th.key}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${th.key}`}
                  aria-selected={active === i}
                  aria-controls={`panel-${th.key}`}
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  data-testid={`tab-theme-${th.key}`}
                  className={`group flex items-baseline gap-6 border-t border-patina/15 py-5 text-left transition-colors duration-500 last:border-b ${
                    active === i ? "text-patina" : "text-ink/40 hover:text-ink/70"
                  }`}
                >
                  <span className="w-6 text-[0.72rem] tracking-[0.18em] text-gold-deep">0{i + 1}</span>
                  <span className="font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-light leading-none">{th.label}</span>
                  <span
                    aria-hidden
                    className={`ml-auto h-px self-center bg-patina transition-all duration-700 ${active === i ? "w-12 opacity-100" : "w-0 opacity-0"}`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <div
              role="tabpanel"
              id={`panel-${t.key}`}
              aria-labelledby={`tab-${t.key}`}
              aria-live="polite"
              className="grid gap-8 md:grid-cols-7"
            >
              <figure className="md:col-span-7">
                <div className="relative aspect-[4/3] overflow-hidden bg-patina">
                  {THEMES.map((th, i) => (
                    <img
                      key={th.key}
                      src={img(th.src)}
                      alt={i === active ? th.alt : ""}
                      aria-hidden={i !== active}
                      loading="lazy"
                      decoding="async"
                      className="fade-swap absolute inset-0 h-full w-full object-cover"
                      style={{
                        objectPosition: th.position,
                        opacity: i === active ? 1 : 0,
                        transform: `scale(${i === active ? th.scale : th.scale + 0.06})`,
                      }}
                    />
                  ))}
                </div>
                <figcaption className="mt-3 text-[0.72rem] tracking-[0.06em] text-ink/60">{STUDY_CAPTION}</figcaption>
              </figure>
              <div key={t.key} className="page-in md:col-span-5 md:col-start-3">
                <h3 className="font-display text-[1.7rem] leading-snug text-patina" data-testid="text-theme-title">
                  {t.title}
                </h3>
                <p className="mt-4 leading-relaxed text-ink/75">{t.body}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useSeo(
    "Crystal Estates · Exceptional Places. Effortless Living.",
    "Crystal Estates is a new design-led real estate company shaping intimate residential retreats in Southern California. Founded by Oliver Spina and Yuvraj Agarwala.",
  );
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-patina text-ivory">
        <img
          src={img("hero-retreat.jpg")}
          alt="A low limestone residential retreat among olive and oak trees in warm evening light"
          className="hero-zoom absolute inset-0 -z-20 h-full w-full object-cover"
          style={{ objectPosition: "62% 50%" }}
          fetchPriority="high"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(90deg, rgba(16,41,31,.86) 0%, rgba(16,41,31,.55) 45%, rgba(16,41,31,.12) 100%), linear-gradient(0deg, rgba(16,41,31,.7) 0%, rgba(16,41,31,0) 50%), linear-gradient(180deg, rgba(16,41,31,.5) 0%, rgba(16,41,31,0) 22%)",
          }}
        />
        <div className={`${wrap} w-full pb-12 pt-28 sm:pb-16 lg:pb-20`}>
          <p className="eyebrow text-gold">Design-led development · Southern California</p>
          <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(2.75rem,8.4vw,7.4rem)] font-light leading-[0.98]">
            Exceptional Places. <em className="font-light text-sand">Effortless Living.</em>
          </h1>
          <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-ivory/85 sm:text-[1.1rem]">
            Thoughtfully designed residential retreats shaped by architecture, nature, and a more considered way of living.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <ArrowLink href="/about" variant="gold" testId="link-hero-philosophy">
              Discover Our Philosophy
            </ArrowLink>
            <ArrowLink href="/contact" variant="light" testId="link-hero-contact">
              Begin a Conversation
            </ArrowLink>
          </div>
          <p className="mt-8 text-[0.7rem] tracking-[0.06em] text-ivory/55">{STUDY_CAPTION}</p>
        </div>
      </section>

      {/* INTRO */}
      <section className="on-ivory bg-ivory">
        <div className={`${wrap} grid gap-14 py-24 lg:grid-cols-12 lg:py-40`}>
          <h2 className="font-display text-[clamp(2.2rem,5vw,4.4rem)] font-light leading-[1.05] text-patina lg:col-span-7">
            The spaces we inhabit shape the lives we live.
          </h2>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-4">
            <p className="text-[1.08rem] leading-[1.75] text-ink/80">
              Crystal Estates is being built around a simple ambition: to create places people genuinely want to return to. We bring together thoughtful architecture, natural surroundings and a long view of what makes a home feel exceptional.
            </p>
            <Link href="/about" className="link-quiet mt-8 inline-flex items-center gap-2 pb-1 text-[0.9rem] text-patina" data-testid="link-intro-about">
              Read about our philosophy <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <ThemeSelector />

      {/* PANORAMA + VISION */}
      <section className="bg-patina text-ivory" aria-labelledby="vision-heading">
        <figure>
          <div className="relative h-[52vh] min-h-[320px] overflow-hidden lg:h-[78vh]">
            <img
              src={img("panorama-hills.jpg")}
              alt="Rolling Southern California hills with oak trees and low stone pavilions in soft haze"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: "50% 55%" }}
            />
          </div>
          <figcaption className={`${wrap} pt-4 text-[0.72rem] tracking-[0.06em] text-ivory/60`}>{STUDY_CAPTION}</figcaption>
        </figure>
        <div className={`${wrap} grid gap-12 py-24 lg:grid-cols-12 lg:py-36`}>
          <div className="lg:col-span-5">
            <p className="eyebrow text-gold">The vision</p>
            <h2 id="vision-heading" className="mt-6 font-display text-[clamp(2.6rem,6vw,5rem)] font-light leading-none">
              A place to return to.
            </h2>
          </div>
          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-ivory/80 lg:col-span-6 lg:col-start-7 lg:pt-3">
            <p>
              We intend to create intimate retreats within reach of Southern California's metropolitan markets: close enough to be part of ordinary life, far enough to feel like somewhere else entirely.
            </p>
            <p>
              Private homes, a small number of shared amenities, and natural landscape held together by managed convenience, so that arriving feels effortless and staying feels unhurried.
            </p>
            <p className="font-display text-[1.45rem] font-light italic leading-snug text-sand">
              We are shaping our first chapter and building the relationships that will bring it to life.
            </p>
          </div>
        </div>
      </section>

      {/* FOUNDERS */}
      <section className="on-ivory bg-ivory" aria-labelledby="founders-heading">
        <div className={`${wrap} py-24 lg:py-36`}>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-gold-deep">Founders</p>
              <h2 id="founders-heading" className="mt-6 font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-light leading-[1.05] text-patina">
                Two founders, one long view.
              </h2>
            </div>
            <Link href="/founders" className="link-quiet inline-flex items-center gap-2 self-start pb-1 text-[0.9rem] text-patina md:self-auto" data-testid="link-home-founders">
              Meet the founders <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </div>
          <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-10 lg:gap-20">
            {[
              { i: "OS", n: "Oliver Spina", bg: "#16352F", fg: "#E9DDCC", s: "Born and raised in Los Angeles. Oliver's background is in land acquisitions and residential property, from vacant-land deals in Florida and Illinois to UK residential work, and he is studying Real Estate Development at USC." },
              { i: "YA", n: "Yuvraj Agarwala", bg: "#B9A486", fg: "#16352F", s: "An entrepreneur since twelve, Yuvraj works across construction technology, financial modelling and strategy, including building a BIM digital twin for a large residential development and growing up around his family's development work in India." },
            ].map((f, k) => (
              <article key={f.i} className={`grid grid-cols-[96px_1fr] gap-6 sm:grid-cols-[140px_1fr] sm:gap-8 ${k === 1 ? "md:mt-20" : ""}`}>
                <div
                  className="flex aspect-[3/4] items-center justify-center font-display text-[2.2rem] font-light tracking-[0.08em] sm:text-[3rem]"
                  style={{ background: f.bg, color: f.fg }}
                  aria-hidden
                >
                  {f.i}
                </div>
                <div>
                  <h3 className="font-display text-[1.75rem] leading-tight text-patina">{f.n}</h3>
                  <p className="eyebrow mt-2 text-gold-deep">Co-founder</p>
                  <p className="mt-5 leading-relaxed text-ink/75">{f.s}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="bg-sand on-ivory" aria-labelledby="partners-heading">
        <div className={`${wrap} grid gap-14 py-24 lg:grid-cols-12 lg:py-36`}>
          <div className="lg:col-span-4">
            <p className="eyebrow text-gold-deep">Partnerships</p>
            <h2 id="partners-heading" className="mt-6 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-light leading-[1.05] text-patina">
              Good places begin with good conversations.
            </h2>
          </div>
          <ul className="lg:col-span-7 lg:col-start-6">
            {PARTNERS.map((p) => (
              <li key={p.slug} className="border-t border-patina/20 last:border-b">
                <Link
                  href={`/contact?purpose=${p.slug}`}
                  data-testid={`link-partner-${p.slug}`}
                  className="group grid gap-3 py-8 transition-colors duration-500 hover:bg-ivory/50 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8 sm:px-4"
                >
                  <span>
                    <span className="block font-display text-[1.6rem] leading-tight text-patina sm:text-[1.9rem]">{p.name}</span>
                    <span className="mt-2 block max-w-xl leading-relaxed text-ink/70">{p.line}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-[0.8rem] tracking-[0.06em] text-patina">
                    Introduce yourself
                    <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PRIVATE ACCESS */}
      <section className="bg-ivory on-ivory">
        <div className={`${wrap} grid items-center gap-14 py-24 lg:grid-cols-12 lg:py-36`}>
          <StudyFigure
            src={img("courtyard-study.jpg")}
            alt="Sunlit limestone courtyard with an olive tree and open glass doors"
            className="lg:col-span-5"
            aspect="aspect-[4/5]"
          />
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-gold-deep">Private Access</p>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-light leading-[1.05] text-patina">
              Privately introduced. Thoughtfully released.
            </h2>
            <p className="mt-8 max-w-lg text-[1.05rem] leading-[1.8] text-ink/75">
              In time, we intend to share future residences through personal introductions and carefully managed releases, rather than broad public marketing. Our first developments are still being shaped.
            </p>
            <div className="mt-10">
              <ArrowLink href="/private-access" testId="link-home-private-access">
                Register Your Interest
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
