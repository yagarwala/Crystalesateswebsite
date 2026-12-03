import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { wrap } from "@/components/site";
import { MaskReveal } from "@/components/motion";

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

function ring(radius: number, turn = 0) {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 2 + turn;
    return `${GX + radius * Math.cos(angle)},${GY + radius * Math.sin(angle)}`;
  }).join(" ");
}

const POINTS = [
  ["Clashes resolved early", "Conflicts between structure, plumbing and electrical are caught in the model, not on site."],
  ["Accurate quantities", "Materials and costs are taken directly from the model."],
  ["Clarity for owners", "A home can be walked through before it is built."],
] as const;

export function TechnologyTriangle() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    section.dataset.motion = "1";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        section.classList.add("is-drawn");
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="technology-section technology-figure text-ivory" aria-labelledby="technology-heading">
      <div className={`${wrap} grid items-start gap-5 py-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-4 lg:py-9`}>
        <div className="lg:col-span-5">
          <p className="eyebrow text-gold">Technology</p>
          <MaskReveal className="mt-2">
            <h2 id="technology-heading" className="tech-heading font-display font-light leading-[1.05] text-ivory">
              Strong Technological Grounding
            </h2>
          </MaskReveal>
          <p className="tech-lead mt-3 font-display font-light leading-snug text-ivory">
            Every project comes down to three parameters: time, cost and quality.
          </p>
          <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.65] text-ivory/75">
            Our team brings hands-on experience with digital twins, prefabricated construction and advanced AI tools for property research, design coordination and project planning. We plan with digital twins and prefabricated components wherever they raise quality and shorten schedules.
          </p>
          <p className="mt-3 max-w-xl text-[0.92rem] leading-relaxed text-ivory/62">
            Construction is a $12 trillion industry and, by McKinsey&apos;s account, among the slowest to digitize. We build with the tools it has been slow to adopt.
          </p>
          <p className="mt-4 text-[0.75rem] leading-relaxed text-ivory/45">
            <a
              href="https://www.mckinsey.com/featured-insights/charts/constructions-digital-revolution"
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet"
            >
              McKinsey & Company, &quot;Construction&apos;s digital revolution,&quot; June 2023.
            </a>
          </p>
          <Link href="/experience/clancy-global/" className="link-quiet mt-4 inline-flex items-center gap-2 pb-1 text-[0.9rem] text-gold">
            Read about Clancy Global
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          </Link>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <svg viewBox="0 48 600 500" role="img" aria-label="Triangle of time, cost and quality with technology at the center, optimizing all three" className="tech-triangle w-full lg:ml-auto">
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
              <path className="tech-edge" style={{ animationDelay: "0s" }} d={`M${AX} ${AY} L${BX} ${BY}`} strokeWidth="1.6" pathLength="1" />
              <path className="tech-edge" style={{ animationDelay: "0.18s" }} d={`M${BX} ${BY} L${CX} ${CY}`} strokeWidth="1.6" pathLength="1" />
              <path className="tech-edge" style={{ animationDelay: "0.36s" }} d={`M${CX} ${CY} L${AX} ${AY}`} strokeWidth="1.6" pathLength="1" />
              <path className="tech-travel" d={`M${AX} ${AY} L${BX} ${BY} L${CX} ${CY} L${AX} ${AY}`} strokeWidth="2.2" pathLength="1" />
              <path className="tech-spoke" style={{ animationDelay: "0.7s" }} d={`M${AX} ${AY} L${rimA.x} ${rimA.y}`} strokeWidth="1.15" pathLength="1" />
              <path className="tech-spoke" style={{ animationDelay: "0.82s" }} d={`M${BX} ${BY} L${rimB.x} ${rimB.y}`} strokeWidth="1.15" pathLength="1" />
              <path className="tech-spoke" style={{ animationDelay: "0.94s" }} d={`M${CX} ${CY} L${rimC.x} ${rimC.y}`} strokeWidth="1.15" pathLength="1" />
            </g>
            <g className="tech-facet" aria-hidden="true">
              <polygon points={ring(DISC + 18)} fill="none" stroke="#c8b598" strokeWidth="0.7" opacity="0.5" />
            </g>
            <g className="tech-facet tech-facet-b" aria-hidden="true">
              <polygon points={ring(DISC + 30, Math.PI / 6)} fill="none" stroke="#c8b598" strokeWidth="0.45" opacity="0.28" />
            </g>
            <g className="tech-node" aria-hidden="true">
              <circle cx={GX} cy={GY} r={DISC} fill="#143029" />
              <circle className="technology-glow" cx={GX} cy={GY} r={DISC - 10} fill="#c8b598" />
              <text x={GX} y={GY + 8} textAnchor="middle" fill="#f4efe6" fontFamily="Newsreader, serif" fontSize="28">
                Technology
              </text>
            </g>
            <g aria-hidden="true">
              <text className="tech-label" style={{ animationDelay: "0.55s" }} x={AX} y={AY - 28} textAnchor="middle" fill="#f4efe6" fontFamily="Instrument Sans, sans-serif" fontSize="15" letterSpacing="2.4">
                TIME
              </text>
              <text className="tech-label" style={{ animationDelay: "0.7s" }} x={BX - 8} y={BY + 40} textAnchor="middle" fill="#f4efe6" fontFamily="Instrument Sans, sans-serif" fontSize="15" letterSpacing="2.4">
                COST
              </text>
              <text className="tech-label" style={{ animationDelay: "0.85s" }} x={CX + 8} y={CY + 40} textAnchor="middle" fill="#f4efe6" fontFamily="Instrument Sans, sans-serif" fontSize="15" letterSpacing="2.4">
                QUALITY
              </text>
              <text className="tech-label" style={{ animationDelay: "1.05s" }} x={GX} y={BY + 78} textAnchor="middle" fill="#f4efe6" fontFamily="Newsreader, serif" fontSize="16" fontStyle="italic">
                We see technology as an optimizer for all three.
              </text>
            </g>
            <defs>
              <linearGradient id="tech-gold" gradientUnits="userSpaceOnUse" x1="80" y1="40" x2="520" y2="520">
                <stop offset="0" stopColor="#8a744f" />
                <stop offset="0.5" stopColor="#c8b598" />
                <stop offset="1" stopColor="#b9a486" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="tech-points lg:col-span-12">
          {POINTS.map(([title, detail]) => (
            <h3 key={title} className="font-display text-[1.2rem] font-light leading-tight text-ivory">{title}</h3>
          ))}
          {POINTS.map(([title, detail]) => (
            <p key={`${title}-detail`} className="text-[0.92rem] leading-snug text-ivory/70">{detail}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
