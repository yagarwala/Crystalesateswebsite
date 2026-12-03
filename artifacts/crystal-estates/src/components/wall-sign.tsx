import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { brand } from "@/lib/site";
import { EASE } from "@/components/motion";

/**
 * The wall-sign brand moment. The whole image is shown uncropped at its native 2:1,
 * so the full C and both words are always visible. A quiet leaf-shadow passes
 * only over the empty wall at the left edge; the mark and wordmark stay still.
 */
export function WallSign({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "100px", once: false });
  return (
    <figure className={className}>
      <motion.div
        ref={ref}
        className="relative aspect-[2/1] overflow-hidden bg-sand"
        initial={reduce ? false : { clipPath: "inset(0% 0% 0% 18%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: reduce ? 0 : 1.2, ease: EASE }}
        data-testid="wall-frame"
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
        <motion.svg aria-hidden viewBox="0 0 100 50" preserveAspectRatio="none" className="pointer-events-none absolute inset-[7%] h-[86%] w-[86%]">
          <motion.rect
            x="0.4"
            y="0.4"
            width="99.2"
            height="49.2"
            fill="none"
            stroke="rgba(185,164,134,.72)"
            strokeWidth="0.35"
            vectorEffect="non-scaling-stroke"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reduce ? 0 : 1.5, delay: 0.25, ease: EASE }}
          />
        </motion.svg>
        <motion.svg
          aria-hidden
          initial={false}
          viewBox="0 0 260 887"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-0 top-0 h-full w-[25%]"
          data-testid="wall-leaf-shadow"
          animate={
            inView && !reduce
              ? {
                  x: [0, 1.2, 0.5, 0],
                  y: [0, 0.5, 1.2, 0],
                  opacity: [0.055, 0.085, 0.07, 0.055],
                }
              : { x: 0, y: 0, opacity: 0 }
          }
          transition={
            inView && !reduce
              ? { duration: 28, ease: [0.4, 0, 0.6, 1], repeat: Infinity, repeatType: "mirror" }
              : { duration: 0.4, ease: EASE }
          }
        >
          <g fill="#17372e">
            <path d="M-20 45C36 82 75 135 118 188M15 78C28 50 30 23 22 0M56 115C79 88 95 57 99 27M83 148C114 132 137 104 150 76M-2 95C-20 111-25 139-16 164M37 126C19 147 15 174 24 199M116 187C142 175 162 151 170 124M-8 55C-39 64-60 84-72 109" fill="none" stroke="#17372e" strokeWidth="3" opacity=".55" />
            <ellipse cx="8" cy="36" rx="10" ry="24" transform="rotate(-38 8 36)" />
            <ellipse cx="37" cy="75" rx="10" ry="23" transform="rotate(28 37 75)" />
            <ellipse cx="78" cy="107" rx="11" ry="25" transform="rotate(-38 78 107)" />
            <ellipse cx="103" cy="143" rx="10" ry="24" transform="rotate(40 103 143)" />
            <ellipse cx="137" cy="169" rx="11" ry="25" transform="rotate(-32 137 169)" />
            <ellipse cx="29" cy="101" rx="9" ry="22" transform="rotate(-48 29 101)" />
            <ellipse cx="65" cy="137" rx="10" ry="24" transform="rotate(35 65 137)" />
            <ellipse cx="112" cy="57" rx="9" ry="21" transform="rotate(44 112 57)" />
            <ellipse cx="150" cy="115" rx="9" ry="22" transform="rotate(-42 150 115)" />
          </g>
        </motion.svg>
      </motion.div>
    </figure>
  );
}
