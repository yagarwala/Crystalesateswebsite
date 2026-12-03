import { useEffect, useId, useRef, useState } from "react";
import { BASE } from "@/lib/site";
import { ExperiencePicture } from "@/components/experience-media";
import type { BrochureBlock } from "@/lib/experience-data";

export function BrochurePreview({ brochure }: { brochure: BrochureBlock }) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const pdf = `${BASE}${brochure.pdf}`;

  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement | null;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const focusables = () =>
      Array.from(dialogRef.current?.querySelectorAll<HTMLElement>("a[href],button,object") ?? []).filter(
        (element) => element.tabIndex >= 0,
      );
    const timer = window.setTimeout(() => closeRef.current?.focus(), 30);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.documentElement.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      restoreRef.current?.focus();
    };
  }, [open]);

  return (
    <section aria-labelledby={titleId}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id={titleId} className="font-display text-[clamp(1.8rem,3vw,2.4rem)] font-light text-patina">
            Brochure
          </h2>
          <p className="mt-2 text-[0.88rem] text-ink/60">{brochure.caption}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-arrow btn-press inline-flex min-h-11 items-center gap-3 border border-patina/30 px-4 text-[0.82rem] text-patina hover:bg-patina hover:text-ivory"
          >
            View brochure
            <span className="text-ink/45">{brochure.sizeLabel}</span>
          </a>
          <button
            type="button"
            className="hidden min-h-11 items-center border border-gold px-4 text-[0.82rem] text-patina hover:bg-sand lg:inline-flex"
            onClick={() => setOpen(true)}
          >
            Preview here
          </button>
        </div>
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {brochure.thumbs.map((thumb) => (
          <li key={thumb.alt}>
            <a href={pdf} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden bg-sand">
              <ExperiencePicture
                image={thumb.image}
                alt={thumb.alt}
                sizes="(min-width: 640px) 40vw, 100vw"
                className="aspect-[4/3] w-full transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.03]"
              />
            </a>
          </li>
        ))}
      </ul>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-patina/80 p-4 sm:p-8" role="presentation">
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex h-[min(88dvh,900px)] w-full max-w-5xl flex-col bg-ivory"
          >
            <div className="flex items-center justify-between gap-4 border-b border-patina/15 px-5 py-3">
              <p className="text-[0.85rem] text-ink/70">Brochure · {brochure.sizeLabel}</p>
              <button ref={closeRef} type="button" className="min-h-11 px-2 text-[0.82rem] text-patina" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            <object data={pdf} type="application/pdf" className="min-h-0 w-full flex-1" aria-label="Brochure preview">
              <p className="p-6 text-ink/70">
                This browser cannot show the brochure here.{" "}
                <a href={pdf} target="_blank" rel="noopener noreferrer" className="link-quiet text-patina">
                  Open the PDF
                </a>
                .
              </p>
            </object>
          </div>
        </div>
      )}
    </section>
  );
}
