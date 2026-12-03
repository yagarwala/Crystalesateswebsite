import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "wouter";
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
const DISC = 96;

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

function ease(t: number) {
  const x = Math.min(1, Math.max(0, t));
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
}

function segment(progress: number, start: number, end: number) {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  return ease((progress - start) / (end - start));
}

function edge(progress: number, start: number, end: number) {
  return 1 - segment(progress, start, end);
}

export function TechnologyTriangle() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1);
  const [parallax, setParallax] = useState(0);
  const [drift, setDrift] = useState(0);
  const reduced = useRef(true);

  useLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const measure = () => {
      const section = sectionRef.current;
      if (!section) return;
      if (media.matches) {
        reduced.current = true;
        setProgress(1);
        setParallax(0);
        setDrift(0);
        return;
      }
      reduced.current = false;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh;
      const end = vh / 2 - rect.height / 2;
      const span = start - end || 1;
      const next = Math.min(1, Math.max(0, (start - rect.top) / span));
      setProgress(next);
      setParallax((vh / 2 - (rect.top + rect.height / 2)) * 0.04);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    media.addEventListener("change", onScroll);
    let driftFrame = 0;
    const started = performance.now();
    let near = false;
    const animateDrift = (now: number) => {
      const section = sectionRef.current;
      if (section) {
        const rect = section.getBoundingClientRect();
        near = rect.bottom > -40 && rect.top < window.innerHeight + 40;
      }
      if (!reduced.current && near) setDrift(Math.sin((now - started) / 7000) * 7);
      driftFrame = requestAnimationFrame(animateDrift);
    };
    driftFrame = requestAnimationFrame(animateDrift);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(driftFrame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      media.removeEventListener("change", onScroll);
    };
  }, []);

  const time = segment(progress, 0, 0.12);
  const cost = segment(progress, 0.15, 0.24);
  const quality = segment(progress, 0.3, 0.4);
  const tech = segment(progress, 0.75, 0.94);
  const italic = segment(progress, 0.88, 1);
  const glow = 0.35 * tech;
  const resolved = progress >= 0.995;

  return (
    <section ref={sectionRef} className="technology-section text-ivory" aria-labelledby="technology-heading">
      <div className={`${wrap} grid items-center gap-6 pb-10 pt-2 lg:grid-cols-12 lg:gap-6 lg:pb-12 lg:pt-3`}>
        <div className="lg:col-span-12">
          <p className="text-[0.72rem] uppercase tracking-[0.16em] text-gold">Technology</p>
          <h2 id="technology-heading" className="mt-2 font-display text-[clamp(1.7rem,2.15vw,2.15rem)] font-light leading-[1.08] text-ivory lg:whitespace-nowrap">
            Strong Technological Grounding
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-[0.92rem] leading-relaxed text-ivory">
            Every project comes down to three parameters: time, cost and quality.
          </p>
          <p className="mt-2 max-w-xl text-[0.86rem] leading-[1.6] text-ivory/72">
            Our team brings hands-on experience with digital twins, prefabricated construction and advanced AI tools for property research, design coordination and project planning. We plan with digital twins and prefabricated components wherever they raise quality and shorten schedules.
          </p>
          <p className="mt-2 max-w-xl text-[0.84rem] leading-relaxed text-ivory/65">
            Construction is a $12 trillion industry and, by McKinsey's account, among the slowest to digitize. We build with the tools it has been slow to adopt.
          </p>
          <div className="mt-5 max-w-xl">
            <h3 className="text-[0.72rem] uppercase tracking-[0.16em] text-gold">What a digital twin gives every project</h3>
            <dl className="mt-2 border-t border-ivory/20">
              {[
                ["Clashes resolved early", "Conflicts between structure, plumbing and electrical are caught in the model, not on site."],
                ["Accurate quantities", "Materials and costs are taken directly from the model."],
                ["A visible schedule", "Each phase is sequenced and reviewed before it begins."],
                ["Fewer changes on site", "Decisions are made early, while they are still simple to make."],
                ["Clarity for owners", "A home can be walked through before it is built."],
              ].map(([term, detail]) => (
                <div key={term} className="grid gap-1 border-b border-ivory/15 py-1.5 sm:grid-cols-[10.5rem_1fr] sm:gap-4">
                  <dt className="text-[0.82rem] text-ivory">{term}</dt>
                  <dd className="text-[0.8rem] leading-snug text-ivory/68">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-3 text-[0.75rem] leading-relaxed text-ivory/45">
            <a
              href="https://www.mckinsey.com/featured-insights/charts/constructions-digital-revolution"
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet"
            >
              McKinsey & Company, &quot;Construction&apos;s digital revolution,&quot; June 2023.
            </a>
          </p>
          <Link href="/experience/clancy-global/" className="link-quiet mt-5 inline-flex items-center gap-2 pb-1 text-[0.86rem] text-gold">
            Read about Clancy Global
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          </Link>
        </div>
        <div className="lg:col-span-7">
          <svg viewBox="0 0 600 560" role="img" aria-label="Triangle of time, cost and quality with technology at the center, optimizing all three" className="mx-auto w-full max-w-[440px]">
            <g aria-hidden="true" transform={`translate(${drift} ${parallax})`}>
              <g stroke="#c8b598" strokeWidth="0.6" opacity="0.08" fill="none">
                {Array.from({ length: 9 }, (_, i) => (
                  <path key={`h-${i}`} d={`M40 ${70 + i * 42} L560 ${40 + i * 36}`} />
                ))}
                {Array.from({ length: 8 }, (_, i) => (
                  <path key={`d-${i}`} d={`M${80 + i * 62} 40 L${20 + i * 48} 500`} />
                ))}
              </g>
            </g>
            <g fill="none" stroke="url(#tech-gold)" strokeLinecap="round" aria-hidden="true">
              <path d={`M${AX} ${AY} L${BX} ${BY}`} strokeWidth="1.5" pathLength="1" strokeDasharray="1" strokeDashoffset={edge(progress, 0, 0.15)} />
              <line x1={BX} y1={BY} x2={CX} y2={CY} strokeWidth="1.5" strokeDasharray={CX - BX} strokeDashoffset={(CX - BX) * edge(progress, 0.15, 0.3)} />
              <path d={`M${CX} ${CY} L${AX} ${AY}`} strokeWidth="1.5" pathLength="1" strokeDasharray="1" strokeDashoffset={edge(progress, 0.3, 0.45)} />
              <path d={`M${AX} ${AY} L${rimA.x} ${rimA.y}`} strokeWidth="1" pathLength="1" strokeDasharray="1" strokeDashoffset={edge(progress, 0.45, 0.75)} />
              <path d={`M${BX} ${BY} L${rimB.x} ${rimB.y}`} strokeWidth="1" pathLength="1" strokeDasharray="1" strokeDashoffset={edge(progress, 0.45, 0.75)} />
              <path d={`M${CX} ${CY} L${rimC.x} ${rimC.y}`} strokeWidth="1" pathLength="1" strokeDasharray="1" strokeDashoffset={edge(progress, 0.45, 0.75)} />
            </g>
            <g aria-hidden="true" opacity={tech}>
              <circle cx={GX} cy={GY} r={DISC} fill="#143029" />
              <circle className={resolved ? "technology-glow" : undefined} cx={GX} cy={GY} r={DISC - 8} fill="#c8b598" opacity={resolved ? undefined : Math.min(0.22, glow)} />
              <text x={GX} y={GY + 8} textAnchor="middle" fill="#f4efe6" fontFamily="Newsreader, serif" fontSize="26" style={{ letterSpacing: `${0.2 * (1 - tech)}em`, filter: `blur(${6 * (1 - tech)}px)` }}>
                Technology
              </text>
            </g>
            <g aria-hidden="true">
              <text x={AX} y={AY - 28} textAnchor="middle" fill="#f4efe6" fontFamily="Instrument Sans, sans-serif" fontSize="12" letterSpacing="1.9" opacity={time} transform={`translate(0 ${8 * (1 - time)})`}>
                TIME
              </text>
              <text x={BX - 8} y={BY + 36} textAnchor="middle" fill="#f4efe6" fontFamily="Instrument Sans, sans-serif" fontSize="12" letterSpacing="1.9" opacity={cost}>
                COST
              </text>
              <text x={CX + 8} y={CY + 36} textAnchor="middle" fill="#f4efe6" fontFamily="Instrument Sans, sans-serif" fontSize="12" letterSpacing="1.9" opacity={quality}>
                QUALITY
              </text>
              <text x={GX} y={BY + 72} textAnchor="middle" fill="#f4efe6" fontFamily="Newsreader, serif" fontSize="15" fontStyle="italic" opacity={italic}>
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
      </div>
    </section>
  );
}
