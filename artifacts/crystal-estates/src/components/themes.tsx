import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DrawLine, EASE } from "@/components/motion";
import { brand } from "@/lib/site";

const THEMES = [
  {
    key: "place",
    label: "Place",
    title: "It begins with the character of the land.",
    body: "Before anything is drawn, we study the site: how the light moves across it, where the landscape opens and closes, what it feels like to arrive. Good homes belong to their setting and keep a quiet connection to it in every room.",
    image: "live-oak-path.webp",
    alt: "A footpath winds between mature live oaks on a rolling California hillside",
  },
  {
    key: "architecture",
    label: "Architecture",
    title: "Proportion, material and air, for how people feel.",
    body: "We think of architecture as the way a home makes you feel: generous proportion, honest materials, natural airflow, and privacy that is designed in rather than added later. Calm comes from many small decisions made well.",
    image: "limestone-pivot-door.webp",
    alt: "A cedar pivot door set into pale limestone, with soft tree shadows across the wall",
  },
  {
    key: "experience",
    label: "Experience",
    title: "The life that gathers around a home.",
    body: "A home is part of a street, a neighborhood or a community. We plan for how people will live there: places to gather, a sense of belonging among neighbors, and ownership that feels easy, with the everyday details considered.",
    image: "dappled-courtyard-chairs.webp",
    alt: "Two teak chairs sit in a stone courtyard beneath the dappled shade of a tree",
  },
] as const;

export function ThemeSelector() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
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
    <div className="grid min-w-0 grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
      <div className="min-w-0 lg:col-span-5 lg:pr-6">
        <p className="eyebrow text-gold-deep">Three considerations</p>
        <h2 id="themes-heading" className="mt-6 text-balance font-display text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.08] text-patina">
          What we consider in every place we create.
        </h2>
        <div className="relative mt-12">
          {/* the connecting spine between the three considerations */}
          <div aria-hidden data-testid="chapter-spine" className="absolute bottom-[16.6667%] left-[11.5px] top-[16.6667%]">
            <DrawLine direction="v" tone="dark" />
            <motion.span
              data-testid="chapter-progress"
              className="absolute inset-0 origin-top bg-gold-deep"
              initial={false}
              animate={{ scaleY: active / (THEMES.length - 1) }}
              transition={{ duration: reduce ? 0 : 0.65, ease: EASE }}
            />
          </div>
          <div role="tablist" aria-label="Considerations" aria-orientation="vertical" className="relative flex min-w-0 flex-col">
            {THEMES.map((th, i) => {
              const on = active === i;
              return (
                <button
                  key={th.key}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${th.key}`}
                  aria-selected={on}
                  aria-controls="consideration-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  data-testid={`tab-theme-${th.key}`}
                  className={`group relative flex min-h-[4.5rem] w-full min-w-0 items-center gap-2 py-4 text-left transition-colors duration-500 sm:gap-3 md:gap-4 lg:gap-4 ${on ? "text-patina" : "text-ink/40 hover:text-ink/75"}`}
                >
                  <span className="relative flex h-5 w-5 shrink-0 items-center justify-center sm:h-6 sm:w-6">
                    <span className={`block h-[7px] w-[7px] rotate-45 border transition-colors duration-500 ${on ? "border-gold-deep bg-gold-deep" : "border-ink/30 bg-sand"}`} />
                  </span>
                  <span className="w-5 shrink-0 text-[0.65rem] tracking-[0.12em] text-gold-deep sm:w-6 sm:text-[0.72rem] sm:tracking-[0.18em]">0{i + 1}</span>
                  <span className="min-w-0 font-display text-[clamp(1.2rem,5.2vw,1.7rem)] font-light leading-none sm:text-[clamp(1.7rem,3.6vw,2.8rem)] lg:text-[clamp(1.7rem,2.6vw,2.4rem)]">{th.label}</span>
                  <span className="relative ml-auto h-px w-6 shrink-0 self-center min-[400px]:w-9 lg:w-14 max-[399px]:hidden">
                    {on && (
                      <motion.span
                        layoutId={reduce ? undefined : "theme-line"}
                        className="absolute inset-0 bg-patina"
                        transition={{ duration: reduce ? 0 : 0.65, ease: EASE }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="min-w-0 lg:col-span-7">
        <div role="tabpanel" id="consideration-panel" aria-labelledby={`tab-${t.key}`} tabIndex={0} className="outline-offset-4">
          <figure>
            <div className="relative aspect-[4/3] min-w-0 overflow-hidden bg-patina">
              <AnimatePresence initial={false} mode="sync">
                <motion.img
                  key={t.key}
                  src={brand(t.image)}
                  alt={t.alt}
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.34, ease: EASE }}
                  data-testid="img-theme"
                />
              </AnimatePresence>
            </div>
          </figure>
          <div className="mt-10 grid min-h-[22rem] sm:min-h-[19rem] md:ml-[28%]">
              <motion.div
                key={t.key}
                className="col-start-1 row-start-1"
                initial={reduce ? false : { opacity: 0.85, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0 : 0.55, ease: EASE }}
              >
                <h3 className="font-display text-[1.75rem] leading-snug text-patina" data-testid="text-theme-title">
                  {t.title}
                </h3>
                <p className="mt-4 text-pretty leading-relaxed text-ink/75">{t.body}</p>
              </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
