import { useState, type PointerEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { brand } from "@/lib/site";
import { EASE } from "@/components/motion";

/**
 * The wall-sign brand moment. The whole image is shown uncropped at its native 2:1,
 * so the full C and both words are always visible. A single, non-looping
 * shade lifts off the stone as it enters view (the "light arriving" response).
 */
export function WallSign({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const [lit, setLit] = useState(false);
  const targetX = useMotionValue(50);
  const targetY = useMotionValue(50);
  const lightX = useSpring(targetX, { stiffness: 110, damping: 28 });
  const lightY = useSpring(targetY, { stiffness: 110, damping: 28 });
  const light = useMotionTemplate`radial-gradient(ellipse at ${lightX}% ${lightY}%, rgba(255,243,219,.65), transparent 65%)`;
  const followPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    targetX.set(Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100)));
    targetY.set(Math.max(0, Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100)));
    setLit(true);
  };
  return (
    <figure className={className}>
      <motion.div
        className="relative aspect-[2/1] overflow-hidden bg-sand"
        initial={reduce ? false : { clipPath: "inset(1% 2% 1% 2%)", y: 10 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: reduce ? 0 : 1.2, ease: EASE }}
        onPointerMove={followPointer}
        onPointerLeave={() => {
          setLit(false);
          targetX.set(50);
          targetY.set(50);
        }}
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
        <motion.div
          aria-hidden
          data-testid="wall-light"
          className="pointer-events-none absolute inset-0 mix-blend-soft-light"
          style={{ background: light }}
          initial={false}
          animate={{ opacity: lit && !reduce ? 0.16 : 0 }}
          transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
        />
      </motion.div>
    </figure>
  );
}
