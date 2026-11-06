import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DrawLine, EASE } from "@/components/motion";
import { STUDY_CAPTION, brand } from "@/lib/site";

const THEMES = [
  {
    key: "place",
    label: "Place",
    title: "It begins with the character of the land.",
    body: "Before anything is drawn, we want to understand a site: how the light moves across it, where the landscape opens and closes, what it feels like to arrive. Good retreats belong to their setting and keep a quiet connection to it in every room.",
    position: "6% 45%",
    note: "Hills, oak and the long light of late afternoon",
    alt: "Oak-covered hills beyond a still pool and limestone terrace in late light",
  },
  {
    key: "architecture",
    label: "Architecture",
    title: "Proportion, material and air, for how people feel.",
    body: "We think of architecture as the way a home makes you feel: generous proportion, honest materials, natural airflow, and privacy that is designed in rather than added later. Calm comes from many small decisions made well.",
    position: "42% 40%",
    note: "A limestone pier, a timber soffit, a deep shaded edge",
    alt: "Limestone pier and timber-lined roof overhang of a low pavilion beside a pool",
  },
  {
    key: "experience",
    label: "Experience",
    title: "The life that gathers around a home.",
    body: "A retreat is more than its walls. We imagine thoughtfully shared places, a sense of belonging among neighbours, and ownership that feels easy, with the everyday details considered so time there can be spent well.",
    position: "92% 50%",
    note: "An open room, an olive tree, the terrace as living space",
    alt: "An open living room behind glass with an olive tree on the limestone terrace",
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
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5 lg:pr-6">
        <p className="eyebrow text-gold-deep">Three considerations</p>
        <h2 id="themes-heading" className="mt-6 text-balance font-display text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.08] text-patina">
          What we look for in a place worth returning to.
        </h2>
        <div className="relative mt-12">
          {/* the connecting spine between the three considerations */}
          <div className="absolute bottom-7 left-[0.7rem] top-7">
            <DrawLine direction="v" tone="dark" />
          </div>
          <div role="tablist" aria-label="Considerations" aria-orientation="vertical" className="relative flex flex-col">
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
                  className={`group relative flex min-h-[4.5rem] items-center gap-6 py-4 text-left transition-colors duration-500 ${on ? "text-patina" : "text-ink/40 hover:text-ink/75"}`}
                >
                  <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
                    <span className={`block h-[7px] w-[7px] rotate-45 border transition-colors duration-500 ${on ? "border-gold-deep bg-gold-deep" : "border-ink/30 bg-sand"}`} />
                  </span>
                  <span className="w-6 text-[0.72rem] tracking-[0.18em] text-gold-deep">0{i + 1}</span>
                  <span className="font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-light leading-none">{th.label}</span>
                  <span className="relative ml-auto h-px w-14 self-center">
                    {on && (
                      <motion.span
                        layoutId={reduce ? undefined : "theme-line"}
                        className="absolute inset-0 bg-patina"
                        transition={{ duration: 0.7, ease: EASE }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div role="tabpanel" id="consideration-panel" aria-labelledby={`tab-${t.key}`} tabIndex={0} className="outline-offset-4">
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden bg-patina">
              <img src={brand("pavilion.webp")} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: THEMES[0].position }} loading="lazy" decoding="async" />
              <AnimatePresence initial={false}>
                <motion.img
                  key={t.key}
                  src={brand("pavilion.webp")}
                  alt={t.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: t.position }}
                  initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 0% 100%)" }}
                  animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ opacity: 1, transition: { duration: 0.9 } }}
                  transition={{ duration: 0.9, ease: EASE }}
                  data-testid="img-theme"
                />
              </AnimatePresence>
            </div>
            <figcaption className="mt-3 flex flex-col gap-1 text-[0.72rem] tracking-[0.05em] text-ink/60 sm:flex-row sm:justify-between">
              <span>{STUDY_CAPTION}</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={t.key}
                  className="italic text-ink/55"
                  initial={reduce ? false : { opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.35 }}
                >
                  {t.note}
                </motion.span>
              </AnimatePresence>
            </figcaption>
          </figure>
          <div className="mt-10 grid min-h-[22rem] sm:min-h-[19rem] md:ml-[28%]">
            <AnimatePresence initial={false}>
              <motion.div
                key={t.key}
                className="col-start-1 row-start-1"
                initial={reduce ? false : { opacity: 0.85, y: 10 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.15, ease: EASE } }}
                exit={{ opacity: 0, y: -6, transition: { duration: 0.2 } }}
              >
                <h3 className="font-display text-[1.75rem] leading-snug text-patina" data-testid="text-theme-title">
                  {t.title}
                </h3>
                <p className="mt-4 text-pretty leading-relaxed text-ink/75">{t.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
