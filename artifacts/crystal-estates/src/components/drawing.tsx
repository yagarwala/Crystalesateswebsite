import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { EASE } from "@/components/motion";

/**
 * Elevation study: a crisp vector drawing of a low pavilion — cantilevered roof slab,
 * stone piers, glazing, a reflecting pool and the line of the hills. Draws once in view.
 */
export function ElevationDrawing({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const reduce = useReducedMotion();
  const main = tone === "light" ? "rgba(244,239,230,.55)" : "rgba(22,53,47,.5)";
  const fine = tone === "light" ? "rgba(185,164,134,.6)" : "rgba(138,116,79,.6)";
  const paths: { d: string; s: string; w: number; dl: number }[] = [
    { d: "M0 196 C 120 150 210 120 330 140 S 520 90 640 118 S 860 160 1000 120", s: fine, w: 1, dl: 0 },
    { d: "M150 150 H 760", s: main, w: 1.5, dl: 0.2 },
    { d: "M150 162 H 760", s: main, w: 1, dl: 0.3 },
    { d: "M150 150 V 162 M760 150 V 162", s: main, w: 1, dl: 0.35 },
    { d: "M230 162 V 268 M330 162 V 268 M290 162 V 268", s: main, w: 1, dl: 0.45 },
    { d: "M370 168 V 268 M450 168 V 268 M530 168 V 268 M610 168 V 268 M690 168 V 268", s: fine, w: 1, dl: 0.55 },
    { d: "M370 168 H 720", s: fine, w: 1, dl: 0.6 },
    { d: "M60 268 H 940", s: main, w: 1.5, dl: 0.25 },
    { d: "M80 284 H 470 M100 300 H 450 M120 316 H 430", s: fine, w: 1, dl: 0.8 },
    { d: "M800 268 C 806 230 812 214 830 196 M818 228 C 840 214 852 206 870 206 M830 196 C 822 182 826 172 838 166", s: fine, w: 1, dl: 0.9 },
  ];
  return <ElevationSvg className={className} paths={paths} reduce={!!reduce} />;
}

function ElevationSvg({
  className,
  paths,
  reduce,
}: {
  className: string;
  paths: { d: string; s: string; w: number; dl: number }[];
  reduce: boolean;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "start 40%"] });
  return (
    <svg ref={ref} viewBox="0 0 1000 330" className={className} role="img" aria-label="Line drawing: elevation study of a low pavilion beside a pool, set against hills">
      {paths.map((p) => (
        <DrawnPath key={p.d} d={p.d} stroke={p.s} width={p.w} start={p.dl / 1.4} progress={scrollYProgress} reduce={reduce} />
      ))}
    </svg>
  );
}

function DrawnPath({
  d,
  stroke,
  width,
  start,
  progress,
  reduce,
}: {
  d: string;
  stroke: string;
  width: number;
  start: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const end = Math.min(1, start + 0.42);
  const length = useTransform(progress, [start, end], [0, 1]);
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={width}
      vectorEffect="non-scaling-stroke"
      strokeLinecap="round"
      style={{ pathLength: reduce ? 1 : length }}
      transition={{ ease: EASE }}
    />
  );
}
