import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Flag } from "@/components/flag";
import { ExperiencePicture } from "@/components/experience-media";
import type { ExperienceCard } from "@/lib/experience-data";

export function ExperienceCardView({
  card,
  tabIndex,
  showReadMore = false,
  className = "",
}: {
  card: ExperienceCard;
  tabIndex?: number;
  showReadMore?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={card.href}
      tabIndex={tabIndex}
      data-testid={`card-experience-${card.slug}`}
      className={`experience-card group flex h-full flex-col bg-[#fbf8f3] outline-offset-4 ${className}`}
    >
      <span className="relative block aspect-[4/5] overflow-hidden bg-sand">
        <ExperiencePicture
          image={card.image}
          alt={card.alt}
          sizes={showReadMore ? "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" : "340px"}
          className="experience-card-image absolute inset-0 h-full w-full"
        />
      </span>
      <span className="flex flex-1 flex-col px-4 pb-5 pt-4 sm:px-5">
        <span className="experience-pill self-start">{card.tag}</span>
        <span className="experience-card-name mt-3 font-display text-[1.35rem] font-light leading-tight text-patina sm:text-[1.4rem]">
          {card.name}
        </span>
        <span className="mt-2 inline-flex items-center gap-1.5 text-[0.84rem] leading-snug text-ink/70">
          <Flag country={card.country} />
          <span>{card.location}</span>
        </span>
        <span className="mt-2 text-[0.84rem] text-ink/55">{card.roleLine}</span>
        <span className="mt-1 text-[0.9rem] text-ink/80">{card.fact}</span>
        {showReadMore && (
          <span className="mt-4 inline-flex items-center gap-2 text-[0.82rem] tracking-[0.04em] text-patina">
            Read more
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
          </span>
        )}
      </span>
    </Link>
  );
}
