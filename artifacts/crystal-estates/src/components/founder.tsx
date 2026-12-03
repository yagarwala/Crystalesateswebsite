import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, Plus } from "lucide-react";
import { Link } from "wouter";
import { brand, type Founder } from "@/lib/site";
import { Collapse, EASE } from "@/components/motion";

/** Real founder portrait, 3:4, eye-lines matched by the prepared crops. Never upscaled beyond source. */
export function Portrait({ f, className = "", maxWidth }: { f: Founder; className?: string; maxWidth?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`group/p relative aspect-[3/4] w-full overflow-hidden bg-patina ${className}`}
      style={{ maxWidth: maxWidth ?? f.w }}
      initial={reduce ? false : { clipPath: "inset(0% 0% 8% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.3, ease: EASE }}
    >
      <img
        src={brand(f.portrait)}
        alt={f.alt}
        width={f.w}
        height={f.h}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover/p:scale-[1.015]"
        data-testid={`img-founder-${f.id}`}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-3 border border-gold/0 transition-[border-color] duration-700 group-hover/p:border-gold/60"
      />
    </motion.div>
  );
}

export function FounderEmail({ f, tone = "dark", compact = false }: { f: Founder; tone?: "dark" | "light"; compact?: boolean }) {
  const linkTone = tone === "dark" ? "text-patina" : "text-gold";
  return (
    <div className={`${compact ? "mt-3 gap-x-4 text-[0.88rem]" : "mt-6 gap-x-5 text-[0.95rem]"} flex flex-wrap items-center gap-y-2 ${linkTone}`}>
      <a
        href={`mailto:${f.email}`}
        className="link-quiet email-wrap inline-flex items-center gap-2.5 pb-0.5"
        data-testid={`link-email-${f.id}`}
      >
        <Mail className="h-4 w-4 shrink-0" strokeWidth={1.4} aria-hidden />
        <span>{f.email}</span>
      </a>
      {f.linkedin && (
        <a
          href={f.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${f.name} on LinkedIn (opens in a new tab)`}
          className="link-quiet inline-flex items-center gap-1 pb-0.5"
          data-testid={`link-linkedin-${f.id}`}
        >
          <span>LinkedIn</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
        </a>
      )}
    </div>
  );
}

/** Full editorial profile for the Founders page. */
export function FounderProfile({ f, index }: { f: Founder; index: number }) {
  const [more, setMore] = useState(false);
  const first = f.name.split(" ")[0];
  return (
    <article aria-labelledby={`name-${f.id}`} data-testid={`card-founder-${f.id}`} className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className={`lg:col-span-5 ${index === 1 ? "lg:order-2 lg:col-start-8" : ""}`}>
        <Portrait f={f} className="lg:max-w-[460px]" />
        <p className="mt-3 text-[0.72rem] tracking-[0.05em] text-ink/55">0{index + 1} · Co-founder</p>
      </div>
      <div className={`lg:col-span-6 ${index === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"} lg:pt-10`}>
        <h2 id={`name-${f.id}`} className="font-display text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-[1.02] text-patina">
          {f.name}
        </h2>
        <p className="eyebrow mt-4 text-gold-deep">Co-founder</p>
        <FounderEmail f={f} />
        <p className="mt-10 text-pretty text-[1.04rem] leading-[1.85] text-ink/80">{f.bio}</p>
        <Link href="/experience/" className="link-quiet mt-6 inline-flex items-center gap-2 pb-1 text-[0.92rem] text-patina">
          See affiliated experience <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
        </Link>
        <Collapse open={more} id={`more-${f.id}`} className="pt-6">
          <p className="eyebrow text-gold-deep">Focus · {f.focus}</p>
          <p className="mt-4 font-display text-[1.35rem] font-light leading-snug text-patina">{f.more}</p>
        </Collapse>
        <button
          type="button"
          aria-expanded={more}
          aria-controls={`more-${f.id}`}
          onClick={() => setMore(!more)}
          className="group mt-8 inline-flex min-h-11 items-center gap-3 text-[0.88rem] text-patina"
          data-testid={`button-readmore-${f.id}`}
        >
          <span className="flex h-7 w-7 items-center justify-center border border-patina/30 transition-colors group-hover:bg-patina group-hover:text-ivory">
            <Plus className={`h-3.5 w-3.5 transition-transform duration-500 ${more ? "rotate-45" : ""}`} strokeWidth={1.5} aria-hidden />
          </span>
          <span className="link-quiet pb-0.5">{more ? "Close details" : "Read more"}</span>
        </button>
      </div>
    </article>
  );
}
