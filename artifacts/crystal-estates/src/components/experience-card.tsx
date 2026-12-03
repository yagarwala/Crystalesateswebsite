import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Flag } from "@/components/flag";
import { ExperiencePicture } from "@/components/experience-media";
import type { ExperienceCard } from "@/lib/experience-data";

export function ExperienceCardView({
  card,
  tabIndex,
  showReadMore = false,
  compact = false,
  className = "",
}: {
  card: ExperienceCard;
  tabIndex?: number;
  showReadMore?: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={card.href}
      tabIndex={tabIndex}
      data-testid={`card-experience-${card.slug}`}
      className={`experience-card group flex h-full flex-col bg-[#fbf8f3] outline-offset-4 ${className}`}
    >
      <span className="relative block aspect-[4/3] overflow-hidden bg-sand">
        <ExperiencePicture
          image={card.image}
          alt={card.alt}
          objectPosition={card.focus}
          sizes={showReadMore ? "(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw" : "260px"}
          className="experience-card-image absolute inset-0 h-full w-full"
        />
      </span>
      <span className={`flex flex-1 flex-col ${compact ? "px-3 pb-3 pt-2.5" : "px-3.5 pb-4 pt-3"}`}>
        <span className="experience-pill self-start">{card.tag}</span>
        <span className={`experience-card-name font-display font-light leading-tight text-patina ${compact ? "mt-2 text-[1.05rem]" : "mt-2.5 text-[1.2rem]"}`}>
          {card.name}
        </span>
        <span className="mt-1.5 inline-flex items-start gap-1.5 text-[0.78rem] leading-snug text-ink/70">
          <Flag country={card.country} />
          <span>{card.location}</span>
        </span>
        <span className="mt-1 text-[0.78rem] text-ink/55">{card.roleLine}</span>
        <span className="mt-0.5 text-[0.82rem] text-ink/80">{card.fact}</span>
        {card.revenue && (
          <span className="mt-1 text-[0.78rem] leading-snug text-ink/70">
            {card.revenue.split(/(\$[\d.]+M)/).map((part, index) =>
              part.startsWith("$") ? (
                <strong key={index} className="font-bold text-patina">
                  {part}
                </strong>
              ) : (
                <span key={index}>{part}</span>
              ),
            )}
          </span>
        )}
        {showReadMore && (
          <span className="mt-2.5 inline-flex items-center gap-2 text-[0.78rem] tracking-[0.04em] text-patina">
            Read more
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
          </span>
        )}
      </span>
    </Link>
  );
}
