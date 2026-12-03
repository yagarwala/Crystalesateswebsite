import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { ExperienceCardView } from "@/components/experience-card";
import { EXPERIENCE_CARDS } from "@/lib/experience-data";

export function ExperienceCarousel() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLUListElement>(null);
  const offset = useRef(0);
  const paused = useRef(false);
  const hover = useRef(false);
  const focus = useRef(false);
  const drag = useRef({ on: false, pointer: 0, x: 0, origin: 0, moved: false });
  const reduce = useRef(false);
  const [isPaused, setPaused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      reduce.current = media.matches;
    };
    sync();
    media.addEventListener("change", sync);
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const width = setRef.current?.getBoundingClientRect().width ?? 0;
      const dt = Math.min(40, now - last);
      last = now;
      const hold = reduce.current || paused.current || hover.current || focus.current || drag.current.on;
      if (!hold && width > 0 && trackRef.current) {
        offset.current = (offset.current + (width / 60000) * dt) % width;
        trackRef.current.style.transform = `translate3d(${-offset.current}px,0,0)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", sync);
    };
  }, []);

  const wrap = (value: number) => {
    const width = setRef.current?.getBoundingClientRect().width ?? 1;
    const next = ((value % width) + width) % width;
    offset.current = next;
    if (trackRef.current) trackRef.current.style.transform = `translate3d(${-next}px,0,0)`;
  };

  return (
    <div
      className="experience-marquee"
      onMouseEnter={() => {
        hover.current = true;
      }}
      onMouseLeave={() => {
        hover.current = false;
      }}
      onFocusCapture={() => {
        focus.current = true;
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) focus.current = false;
      }}
    >
      <div className="mb-4 flex justify-end gap-2 px-5 sm:px-8 lg:px-14">
        <div className="experience-arrows flex gap-2">
          <button
            type="button"
            className="experience-icon-btn"
            aria-label="Previous affiliated experience"
            onClick={() => viewportRef.current?.scrollBy({ left: -320, behavior: "smooth" })}
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          </button>
          <button
            type="button"
            className="experience-icon-btn"
            aria-label="Next affiliated experience"
            onClick={() => viewportRef.current?.scrollBy({ left: 320, behavior: "smooth" })}
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          </button>
        </div>
        <button
          type="button"
          className="experience-pause"
          aria-pressed={isPaused}
          aria-label={isPaused ? "Play affiliated experience" : "Pause affiliated experience"}
          onClick={() => {
            paused.current = !paused.current;
            setPaused(paused.current);
          }}
        >
          {isPaused ? <Play className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden /> : <Pause className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />}
        </button>
      </div>
      <div
        ref={viewportRef}
        className="experience-viewport"
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          drag.current = { on: true, pointer: event.pointerId, x: event.clientX, origin: offset.current, moved: false };
        }}
        onPointerMove={(event) => {
          if (!drag.current.on || event.pointerId !== drag.current.pointer || reduce.current) return;
          const delta = event.clientX - drag.current.x;
          if (Math.abs(delta) <= 6) return;
          drag.current.moved = true;
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.setPointerCapture(event.pointerId);
          }
          wrap(drag.current.origin - delta);
        }}
        onPointerUp={(event) => {
          if (event.pointerId !== drag.current.pointer) return;
          drag.current.on = false;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
        }}
        onPointerCancel={() => {
          drag.current.on = false;
        }}
        onClickCapture={(event) => {
          if (!drag.current.moved) return;
          event.preventDefault();
          event.stopPropagation();
          drag.current.moved = false;
        }}
      >
        <div ref={trackRef} className="experience-track">
          <ul ref={setRef} className="experience-set">
            {EXPERIENCE_CARDS.map((card) => (
              <li key={card.slug} className="experience-slide">
                <ExperienceCardView card={card} compact />
              </li>
            ))}
          </ul>
          <ul className="experience-set experience-duplicate" aria-hidden="true">
            {EXPERIENCE_CARDS.map((card) => (
              <li key={`${card.slug}-clone`} className="experience-slide">
                <ExperienceCardView card={card} compact tabIndex={-1} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
