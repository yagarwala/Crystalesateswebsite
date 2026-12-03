import { useState } from "react";
import { Play } from "lucide-react";
import { BASE } from "@/lib/site";
import { YOUTUBE_POSTER } from "@/lib/experience-data";

export function YouTubeLite() {
  const [play, setPlay] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden bg-patina">
        {play ? (
          <iframe
            src="https://www.youtube-nocookie.com/embed/uLtT2VnqIOg?start=88&autoplay=1&rel=0"
            title="Crystal Manor film"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            className="group absolute inset-0"
            aria-label="Play the Crystal Manor film"
            onClick={() => setPlay(true)}
          >
            <img
              src={`${BASE}${YOUTUBE_POSTER.src}`}
              alt=""
              width={YOUTUBE_POSTER.width}
              height={YOUTUBE_POSTER.height}
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-patina/20 transition-colors duration-500 group-hover:bg-patina/10" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/70 bg-patina/55 text-ivory backdrop-blur-sm transition-transform duration-500 group-hover:scale-105">
              <Play className="ml-1 h-6 w-6" fill="currentColor" strokeWidth={0} aria-hidden />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-3 text-[0.82rem] text-ink/60">
        <span>Project film by The Carpet Area Consultants.</span>
        <a
          href="https://www.youtube.com/watch?v=uLtT2VnqIOg&t=88s"
          target="_blank"
          rel="noopener noreferrer"
          className="link-quiet text-patina"
        >
          Watch on YouTube
        </a>
      </figcaption>
    </figure>
  );
}
