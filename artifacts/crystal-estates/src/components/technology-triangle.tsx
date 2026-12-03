import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { wrap } from "@/components/site";

const AX = 300;
const AY = 92;
const SIDE = 408;
const HEIGHT = (SIDE * Math.sqrt(3)) / 2;
const BX = AX - SIDE / 2;
const BY = AY + HEIGHT;
const CX = AX + SIDE / 2;
const CY = BY;
const GX = (AX + BX + CX) / 3;
const GY = (AY + BY + CY) / 3;
const DISC = 108;

function rim(vx: number, vy: number) {
  const dx = GX - vx;
  const dy = GY - vy;
  const len = Math.hypot(dx, dy) || 1;
  const reach = Math.max(0, len - DISC - 4);
  return { x: vx + (dx / len) * reach, y: vy + (dy / len) * reach };
}

const rimA = rim(AX, AY);
const rimB = rim(BX, BY);
const rimC = rim(CX, CY);

const POINTS = [
  ["Clashes resolved early", "Conflicts between structure, plumbing and electrical are caught in the model, not on site."],
  ["Accurate quantities", "Materials and costs are taken directly from the model."],
  ["Clarity for owners", "A home can be walked through before it is built."],
] as const;

export function TechnologyTriangle() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 85%", "start 42%"] });
  const edgeA = useTransform(scrollYProgress, [0, 0.55], [0, 1]);
  const edgeB = useTransform(scrollYProgress, [0.12, 0.68], [0, 1]);
  const edgeC = useTransform(scrollYProgress, [0.24, 0.82], [0, 1]);
  const spokes = useTransform(scrollYProgress, [0.4, 1], [0, 1]);
  const label = useTransform(scrollYProgress, [0.35, 0.8], [0, 1]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduce) return;
    section.dataset.motion = "1";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        section.classList.add("is-drawn");
        observer.disconnect();
      },
      { threshold: 0.45 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [reduce]);

  const drawn = (value: typeof edgeA) => (reduce ? 1 : value);

  return (
    <section ref={sectionRef} className="technology-section technology-figure text-ivory" aria-labelledby="technology-heading">
      <div className={`${wrap} grid items-start gap-8 py-8 lg:grid-cols-2 lg:gap-x-16 lg:py-9`}>
        <div>
          <p className="eyebrow text-gold">Technology</p>
          <h2 id="technology-heading" className="section-title mt-3 text-ivory">
            Strong Technological Grounding
          </h2>
          <p className="deck mt-3 text-ivory/90">
            Every project comes down to three parameters: time, cost and quality.
          </p>
            <p className="copy mt-4 text-ivory/75">
              Our team brings hands-on experience with digital twins, prefabricated construction and advanced AI tools for property research, design coordination and project planning. We plan with digital twins and prefabricated components wherever they raise quality and shorten schedules.
            </p>
            <p className="copy mt-3 text-ivory/62">
              Construction is a $12 trillion industry and, by McKinsey&apos;s account, among the slowest to digitize. We build with the tools it has been slow to adopt.
            </p>
            <p className="fine mt-3 text-ivory/45">
              <a
                href="https://www.mckinsey.com/featured-insights/charts/constructions-digital-revolution"
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet"
              >
                McKinsey & Company, &quot;Construction&apos;s digital revolution,&quot; June 2023.
              </a>
            </p>
            <Link href="/experience/clancy-global/" className="link-quiet link-text mt-4 inline-flex items-center gap-2 pb-1 text-gold">
              Read about Clancy Global
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            </Link>
            <ul className="mt-5 border-t border-ivory/15">
              {POINTS.map(([title, detail]) => (
                <li key={title} className="border-b border-ivory/15 py-2.5">
                  <h3 className="name text-ivory">{title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-snug text-ivory/70">{detail}</p>
                </li>
              ))}
            </ul>
        </div>
        <div>
            <svg viewBox="0 48 600 500" role="img" aria-label="Triangle of time, cost and quality with technology at the center, optimizing all three" className="tech-triangle w-full">
              <g className="tech-grid" aria-hidden="true">
                <g stroke="#c8b598" strokeWidth="0.6" opacity="0.14" fill="none">
                  {Array.from({ length: 9 }, (_, i) => (
                    <path key={`h-${i}`} d={`M40 ${70 + i * 42} L560 ${40 + i * 36}`} />
                  ))}
                  {Array.from({ length: 8 }, (_, i) => (
                    <path key={`d-${i}`} d={`M${80 + i * 62} 40 L${20 + i * 48} 500`} />
                  ))}
                </g>
              </g>
              <g fill="none" stroke="url(#tech-gold)" strokeLinecap="round" aria-hidden="true">
                <motion.path d={`M${AX} ${AY} L${BX} ${BY}`} strokeWidth="1.6" style={{ pathLength: drawn(edgeA) }} />
                <motion.path d={`M${BX} ${BY} L${CX} ${CY}`} strokeWidth="1.6" style={{ pathLength: drawn(edgeB) }} />
                <motion.path d={`M${CX} ${CY} L${AX} ${AY}`} strokeWidth="1.6" style={{ pathLength: drawn(edgeC) }} />
                <path className="tech-travel" d={`M${AX} ${AY} L${BX} ${BY} L${CX} ${CY} L${AX} ${AY}`} strokeWidth="2.2" pathLength="1" />
                <motion.path d={`M${AX} ${AY} L${rimA.x} ${rimA.y}`} strokeWidth="1.15" style={{ pathLength: drawn(spokes) }} />
                <motion.path d={`M${BX} ${BY} L${rimB.x} ${rimB.y}`} strokeWidth="1.15" style={{ pathLength: drawn(spokes) }} />
                <motion.path d={`M${CX} ${CY} L${rimC.x} ${rimC.y}`} strokeWidth="1.15" style={{ pathLength: drawn(spokes) }} />
              </g>
              <motion.g style={{ opacity: reduce ? 1 : label }} aria-hidden="true">
                <circle cx={GX} cy={GY} r={DISC} fill="#143029" />
                <circle className="technology-glow" cx={GX} cy={GY} r={DISC - 10} fill="#c8b598" />
                <text x={GX} y={GY + 8} textAnchor="middle" fill="#f4efe6" fontFamily="Newsreader, serif" fontSize="28">
                  Technology
                </text>
                <text x={AX} y={AY - 28} textAnchor="middle" fill="#f4efe6" fontFamily="Instrument Sans, sans-serif" fontSize="13" letterSpacing="2.6">
                  TIME
                </text>
                <text x={BX - 8} y={BY + 36} textAnchor="middle" fill="#f4efe6" fontFamily="Instrument Sans, sans-serif" fontSize="13" letterSpacing="2.6">
                  COST
                </text>
                <text x={CX + 8} y={CY + 36} textAnchor="middle" fill="#f4efe6" fontFamily="Instrument Sans, sans-serif" fontSize="13" letterSpacing="2.6">
                  QUALITY
                </text>
                <text x={GX} y={BY + 72} textAnchor="middle" fill="#f4efe6" fontFamily="Newsreader, serif" fontSize="16" fontStyle="italic">
                  We see technology as an optimizer for all three.
                </text>
              </motion.g>
              <defs>
                <linearGradient id="tech-gold" gradientUnits="userSpaceOnUse" x1="80" y1="40" x2="520" y2="520">
                  <stop offset="0" stopColor="#8a744f" />
                  <stop offset="0.5" stopColor="#c8b598" />
                  <stop offset="1" stopColor="#b9a486" />
                </linearGradient>
              </defs>
            </svg>
        </div>
      </div>
    </section>
  );
}
