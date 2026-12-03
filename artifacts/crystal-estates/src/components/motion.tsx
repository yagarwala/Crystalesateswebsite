import { useRef, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export const EASE = [0.22, 0.7, 0.18, 1] as const;

/**
 * Rise: a short, small upward settle for text blocks.
 * Content starts readable so nothing depends on the observer firing.
 */
export function Rise({
  children,
  delay = 0,
  className,
  as = "div",
  y = 22,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "p" | "li" | "span";
  y?: number;
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}

/** A masked rise: the line stays in flow, and the words travel up into place. */
export function MaskReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        initial={{ y: "108%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 0.95, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** A fine architectural rule that draws itself once when it enters view. Decorative only. */
export function DrawLine({
  direction = "h",
  className = "",
  delay = 0,
  tone = "dark",
}: {
  direction?: "h" | "v";
  className?: string;
  delay?: number;
  tone?: "dark" | "light" | "gold";
}) {
  const reduce = useReducedMotion();
  const stroke = { dark: "rgba(22,53,47,.22)", light: "rgba(244,239,230,.2)", gold: "rgba(185,164,134,.55)" }[tone];
  const h = direction === "h";
  return (
    <svg
      aria-hidden
      className={`pointer-events-none block ${h ? "h-px w-full" : "h-full w-px"} ${className}`}
      viewBox={h ? "0 0 100 1" : "0 0 1 100"}
      preserveAspectRatio="none"
    >
      <motion.line
        x1={h ? 0 : 0.5}
        y1={h ? 0.5 : 0}
        x2={h ? 100 : 0.5}
        y2={h ? 0.5 : 100}
        stroke={stroke}
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.6, delay, ease: EASE }}
      />
    </svg>
  );
}

/**
 * Architectural photo frame: opens from a slightly narrower aperture as it enters,
 * then the image drifts a few percent against scroll for mild depth.
 * Parallax is disabled for reduced motion; image is always rendered and visible.
 */
export function Frame({
  src,
  alt,
  className = "",
  aspect = "aspect-[2/1]",
  position = "50% 50%",
  eager,
  depth = 4,
  sizes,
  srcSet,
  children,
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  aspect?: string;
  position?: string;
  eager?: boolean;
  depth?: number;
  sizes?: string;
  srcSet?: string;
  children?: ReactNode;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const travel = Math.min(Math.max(depth, 0), 3);
  const y = useTransform(scrollYProgress, [0, 1], [`-${travel}%`, `${travel}%`]);
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden bg-patina ${aspect} ${className}`}
      style={style}
      initial={reduce ? false : { clipPath: "inset(14% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduce ? 0 : 1.1, ease: EASE }}
    >
      <motion.img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        className="architectural-photo absolute inset-x-0 h-[110%] w-full object-cover"
        style={{ objectPosition: position, top: "-5%", y: reduce ? 0 : y }}
      />
      {children}
    </motion.div>
  );
}

/** Smooth height collapse with every detail kept in the server-rendered HTML. */
export function Collapse({ open, id, children, className }: { open: boolean; id: string; children: ReactNode; className?: string }) {
  return (
    <div
      id={id}
      className="collapse-panel"
      data-prerender-collapse=""
      data-open={open ? "true" : "false"}
    >
      <div className="collapse-panel__clip">
        <div className={className}>{children}</div>
      </div>
    </div>
  );
}
