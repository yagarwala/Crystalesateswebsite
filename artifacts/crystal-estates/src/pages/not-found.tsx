import { ArrowLink, wrap } from "@/components/site";
import { useSeo } from "@/lib/site";

export default function NotFound() {
  useSeo("Page not found", "This page could not be found. Return to Crystal Estates.");
  return (
    <section className="bg-patina text-ivory">
      <div className={`${wrap} flex min-h-[80dvh] flex-col justify-end pb-24 pt-40`}>
        <p className="eyebrow text-gold">Not found</p>
        <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.6rem,7vw,5.8rem)] font-light leading-[1.02]">
          This path doesn't lead anywhere yet.
        </h1>
        <p className="mt-8 max-w-lg text-ivory/75">The page you were looking for may have moved, or never existed. Let us take you somewhere considered.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ArrowLink href="/" variant="gold" testId="link-404-home">Return home</ArrowLink>
          <ArrowLink href="/contact" variant="light" testId="link-404-contact">Begin a Conversation</ArrowLink>
        </div>
      </div>
    </section>
  );
}
