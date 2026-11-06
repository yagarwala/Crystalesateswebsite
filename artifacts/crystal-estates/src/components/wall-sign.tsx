import { motion, useReducedMotion } from "framer-motion";
import { BRAND_CAPTION, brand } from "@/lib/site";
import { EASE } from "@/components/motion";

/**
 * The wall-sign brand moment. The whole image is shown uncropped at its native 2:1,
 * so the full C and both words are always visible. A single, non-looping
 * shade lifts off the stone as it enters view (the "light arriving" response).
 */
export function WallSign({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <figure className={className}>
      <motion.div
        className="relative aspect-[2/1] overflow-hidden bg-sand"
        initial={reduce ? false : { clipPath: "inset(0% 6% 0% 0%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.5, ease: EASE }}
      >
        <img
          src={brand("wall-sign.webp")}
          srcSet={`${brand("wall-sign-1200.webp")} 1200w, ${brand("wall-sign.webp")} 1774w`}
          sizes="(min-width: 1024px) 66vw, 100vw"
          alt="The Crystal Estates crystalline C and the words CRYSTAL ESTATES in bronze on a warm limestone wall, olive leaves casting shadow"
          width={1774}
          height={887}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-contain"
          data-testid="img-wall-sign"
        />
        {!reduce && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[#16352F]"
            initial={{ opacity: 0.32 }}
            whileInView={{ opacity: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 2.2, delay: 0.3, ease: EASE }}
          />
        )}
      </motion.div>
      <figcaption className="mt-3 max-w-xl text-[0.72rem] leading-relaxed tracking-[0.05em] text-ink/60">{BRAND_CAPTION}</figcaption>
    </figure>
  );
}
