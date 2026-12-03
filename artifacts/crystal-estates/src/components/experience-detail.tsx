import { Link } from "wouter";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Flag } from "@/components/flag";
import { ExperiencePicture } from "@/components/experience-media";
import { BrochurePreview } from "@/components/brochure-preview";
import { YouTubeLite } from "@/components/youtube-lite";
import { Rise } from "@/components/motion";
import { wrap } from "@/components/site";
import { BASE, useSeo } from "@/lib/site";
import type { SeoPageKey } from "@/lib/seo-data";
import {
  DIVINE_WORDMARK,
  FOOTNOTE_FULL,
  neighbors,
  type ProjectDetail,
  type ProjectSlug,
} from "@/lib/experience-data";

const SEO_KEY: Record<string, SeoPageKey> = {
  "crystal-manor": "experience-crystal-manor",
  "summers-orchid-nirvana": "experience-summers",
  "divine-serenity": "experience-divine",
  "clancy-global": "experience-clancy",
};

function Mark({ project }: { project: ProjectDetail }) {
  if (project.mark.kind === "typeset") {
    return (
      <div>
        <p className="font-display text-[1.05rem] uppercase tracking-[0.16em] text-patina">{project.mark.name}</p>
        <p className="mt-3 text-[0.75rem] text-ink/55">{project.mark.caption}</p>
      </div>
    );
  }
  return (
    <div>
      <img
        src={`${BASE}${project.mark.image.src}`}
        alt={project.mark.alt}
        width={project.mark.image.width}
        height={project.mark.image.height}
        className="h-7 w-auto max-w-[11rem] object-contain object-left grayscale contrast-75"
      />
      <p className="mt-3 text-[0.75rem] text-ink/55">{project.mark.caption}</p>
    </div>
  );
}

function AmenityList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <section className={className}>
      <h2 className="font-display text-[clamp(1.7rem,3vw,2.3rem)] font-light text-patina">Amenities</h2>
      <ul className="mt-4 columns-1 gap-x-8 sm:columns-2">
        {items.map((item) => (
          <li key={item} className="break-inside-avoid border-t border-patina/12 py-2 text-[0.92rem] text-ink/75">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ExperienceDetail({ project }: { project: ProjectDetail }) {
  useSeo(SEO_KEY[project.slug]);
  const { prev, next } = neighbors(project.slug as ProjectSlug);
  return (
    <article className="on-ivory bg-ivory">
      <div className={`${wrap} pt-24 lg:pt-28`}>
        <Link href="/experience/" className="link-quiet inline-flex items-center gap-2 pb-1 text-[0.88rem] text-patina">
          <span aria-hidden>←</span> All affiliated experience
        </Link>
        <div className="mt-5 grid items-start gap-8 lg:mt-6 lg:grid-cols-12 lg:gap-7">
          <header className="lg:col-span-7">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="experience-pill">{project.tag}</span>
              <span className="inline-flex items-center gap-1.5 text-[0.92rem] text-ink/70">
                <Flag country={project.country} />
                {project.location}
              </span>
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-light leading-[1.02] text-patina">
              {project.name}
            </h1>
            <p className="mt-2 font-display text-[clamp(1.15rem,1.8vw,1.45rem)] font-light italic leading-snug text-gold-deep">
              {project.subtitle}
            </p>
            {project.slug === "divine-serenity" && (
              <img
                src={`${BASE}${DIVINE_WORDMARK.src}`}
                alt=""
                width={DIVINE_WORDMARK.width}
                height={DIVINE_WORDMARK.height}
                className="mt-4 h-7 w-auto"
              />
            )}
            <p className="mt-4 max-w-2xl text-[1rem] leading-[1.7] text-ink/80">{project.overview}</p>
            <dl className="mt-5 border-t border-patina/15">
              {project.facts.map((fact) =>
                "line" in fact ? (
                  <div key={fact.line} className="border-b border-patina/15 py-2.5">
                    <dd className="text-[0.92rem] leading-snug text-ink">{fact.line}</dd>
                  </div>
                ) : (
                  <div key={fact.label} className="grid grid-cols-1 gap-1 border-b border-patina/15 py-2.5 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                    <dt className="text-[0.72rem] uppercase tracking-[0.12em] text-ink/50">{fact.label}</dt>
                    <dd className="text-[0.92rem] leading-snug text-ink">{fact.value}</dd>
                  </div>
                ),
              )}
            </dl>
            <div className="mt-4">
              <Mark project={project} />
            </div>
          </header>
          <figure className="lg:col-span-5">
            <ExperiencePicture image={project.hero} alt={project.heroAlt} eager sizes="(min-width: 1024px) 36vw, 100vw" className="aspect-[4/3] w-full" />
          </figure>
        </div>
      </div>

      <div className={`${wrap} space-y-8 py-8 lg:space-y-10 lg:py-10`}>
        {project.youtube && project.amenities ? (
          <section className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <YouTubeLite />
            </div>
            <AmenityList items={project.amenities} className="lg:col-span-7" />
          </section>
        ) : (
          project.youtube && <YouTubeLite />
        )}
        <div className="space-y-8 lg:space-y-10">
          <section>
            <h2 className="font-display text-[clamp(1.7rem,3vw,2.3rem)] font-light text-patina">Role</h2>
            <p className="mt-4 text-[1.02rem] leading-[1.8] text-ink/78">{project.role}</p>
          </section>

          {project.gallery && project.gallery.length > 0 && (
            <ul className={`grid gap-4 ${project.gallery.length > 1 ? "sm:grid-cols-2" : ""}`}>
              {project.gallery.map((shot) => {
                const native = shot.image.width <= 700;
                return (
                  <li key={shot.alt}>
                    <figure>
                      <ExperiencePicture
                        image={shot.image}
                        alt={shot.alt}
                        sizes={native ? `${shot.image.width}px` : "(min-width: 1024px) 40vw, 100vw"}
                        className={native ? "h-auto w-auto max-w-full" : "max-h-[32rem] w-full"}
                      />
                      {project.slug === "clancy-global" && (
                        <figcaption className="mt-2 text-[0.75rem] text-ink/55">Courtesy of Clancy Global</figcaption>
                      )}
                    </figure>
                  </li>
                );
              })}
            </ul>
          )}

          {project.capabilities && (
            <section>
              <h2 className="font-display text-[clamp(1.7rem,3vw,2.3rem)] font-light text-patina">{project.capabilities.heading}</h2>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[36rem] border-collapse text-left">
                  <caption className="sr-only">{project.capabilities.heading}</caption>
                  <thead>
                    <tr className="border-b border-patina/25 text-[0.72rem] uppercase tracking-[0.12em] text-ink/50">
                      <th scope="col" className="w-[38%] py-2 pr-4 font-medium">Capability</th>
                      <th scope="col" className="py-2 font-medium">What it means</th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.capabilities.rows.map(([capability, meaning]) => (
                      <tr key={capability} className="border-b border-patina/12 align-top">
                        <th scope="row" className="py-2.5 pr-4 text-[0.92rem] font-medium text-patina">{capability}</th>
                        <td className="py-2.5 text-[0.92rem] leading-snug text-ink/78">{meaning}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {project.amenities && !project.youtube && <AmenityList items={project.amenities} />}

          {project.features && (
            <section>
              <h2 className="font-display text-[clamp(1.7rem,3vw,2.3rem)] font-light text-patina">Features</h2>
              <ul className="mt-5 columns-1 gap-x-10 sm:columns-2">
                {project.features.map((item) => (
                  <li key={item} className="break-inside-avoid border-t border-patina/12 py-2.5 text-[0.95rem] text-ink/75">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 className="font-display text-[clamp(1.7rem,3vw,2.3rem)] font-light text-patina">What this brings to Crystal Estates</h2>
            <p className="mt-4 text-[1.02rem] leading-[1.8] text-ink/78">{project.brings}</p>
          </section>
        </div>
      </div>

      {(project.brochure || (project.documents && project.documents.length > 0) || project.links.length > 0) && (
        <div className={`${wrap} space-y-8 border-t border-patina/15 pb-8 pt-12`}>
          {project.brochure && <BrochurePreview brochure={project.brochure} />}
          <ul className="flex flex-col gap-3">
            {project.links.map((link) => (
              <li key={link.href}>
                {link.external ? (
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex items-center gap-2 text-[0.95rem] text-patina">
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  </a>
                ) : (
                  <Link href={link.href} className="link-quiet inline-flex items-center gap-2 text-[0.95rem] text-patina">
                    {link.label}
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                  </Link>
                )}
              </li>
            ))}
            {project.documents?.map((doc) => (
              <li key={doc.href}>
                <a href={`${BASE}${doc.href}`} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex items-center gap-3 text-[0.95rem] text-patina">
                  {doc.label}
                  <span className="text-[0.78rem] text-ink/50">{doc.sizeLabel}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <nav aria-label="More affiliated experience" className={`${wrap} grid gap-px border-t border-patina/15 py-10 sm:grid-cols-2`}>
        <Link href={prev.href} className="group py-4 pr-6">
          <span className="text-[0.72rem] uppercase tracking-[0.16em] text-ink/45">Previous</span>
          <span className="mt-2 flex items-center gap-2 font-display text-[1.45rem] font-light text-patina">
            <span aria-hidden className="transition-transform duration-500 group-hover:-translate-x-1">←</span>
            {prev.name}
          </span>
        </Link>
        <Link href={next.href} className="group py-4 sm:text-right">
          <span className="text-[0.72rem] uppercase tracking-[0.16em] text-ink/45">Next</span>
          <span className="mt-2 flex items-center gap-2 font-display text-[1.45rem] font-light text-patina sm:justify-end">
            {next.name}
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </span>
        </Link>
      </nav>
      <Rise>
        <p className={`${wrap} pb-16 text-[0.78rem] leading-relaxed text-ink/50`}>{FOOTNOTE_FULL}</p>
      </Rise>
    </article>
  );
}
