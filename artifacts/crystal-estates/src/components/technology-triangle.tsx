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
      <div className={`${wrap} grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20`}>
        <div className="lg:col-span-5">
          <p className="text-[0.72rem] uppercase tracking-[0.16em] text-gold">Technology</p>
          <h2 id="technology-heading" className="mt-4 font-display text-[clamp(2.3rem,4.4vw,3.8rem)] font-light leading-[1.05] text-ivory">
            Strong Technological Grounding
          </h2>
          <p className="mt-6 text-[1.05rem] leading-relaxed text-ivory">
            Every project comes down to three parameters: time, cost and quality.
          </p>
          <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.75] text-ivory/72">
            Our team brings hands-on experience with digital twins, construction technology and AI. Yuvraj built a 400,000 sq ft digital twin at Clancy Global and worked within proptech at ALT DRX; Oliver has led the design of an AI-assisted acquisition system for property research, outreach and lead qualification. We plan with digital twins and prefabricated components wherever they raise quality and shorten schedules.
          </p>
          <p className="mt-4 max-w-xl text-[0.92rem] leading-relaxed text-ivory/60">
            Construction is one of the least digitized industries: the McKinsey Global Institute ranked it second to last of 22 US sectors. We build with the tools the industry has been slow to adopt.
          </p>
          <p className="mt-4 text-[0.75rem] leading-relaxed text-ivory/45">
            <a
              href="https://www.mckinsey.com/~/media/McKinsey/Industries/Technology%20Media%20and%20Telecommunications/High%20Tech/Our%20Insights/Digital%20America%20A%20tale%20of%20the%20haves%20and%20have%20mores/Digital%20America%20Full%20Report%20December%202015.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet"
            >
              McKinsey Global Institute, Digital America: A tale of the haves and have-mores, December 2015.
            </a>
          </p>
          <Link href="/experience/clancy-global/" className="link-quiet mt-8 inline-flex items-center gap-2 pb-1 text-[0.9rem] text-gold">
            Read about Clancy Global
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          </Link>
        </div>
        <div className="lg:col-span-7">
          <svg viewBox="0 0 600 540" role="img" aria-label="Triangle of time, cost and quality with technology at the center, optimizing all three" className="mx-auto w-full max-w-[640px]">
            <g aria-hidden="true" transform={`translate(${drift} ${parallax})`}>
              <g stroke="#c8b598" strokeWidth="0.6" opacity="0.08" fill="none">
                {Array.from({ length: 9 }, (_, i) => (
                  <path key={`h-${i}`} d={`M40 ${70 + i * 42} L560 ${40 + i * 36}`} />
                ))}
                {Array.from({ length: 8 }, (_, i) => (
                  <path key={`d-${i}`} d={`M${80 + i * 62} 40 L${20 + i * 48} 500`} />
                ))}
              </g>
              <g transform="translate(430 150)" fill="none" stroke="#c8b598" strokeWidth="0.8" opacity="0.16">
                <path d="M40 120 L70 40 L130 55 L150 130 L90 160 Z" />
                <path d="M70 40 L78 8 L138 22 L130 55" />
                <path d="M78 8 L90 160 M138 22 L150 130 M70 40 L90 160" />
                <path d="M55 80 L110 92 M62 110 L125 122" />
              </g>
            </g>
            <g fill="none" stroke="url(#tech-gold)" strokeLinecap="round" aria-hidden="true">
              <path d={`M${AX} ${AY} L${BX} ${BY}`} strokeWidth="1.5" pathLength="1" strokeDasharray="1" strokeDashoffset={edge(progress, 0, 0.15)} />
              <path d={`M${BX} ${BY} L${CX} ${CY}`} strokeWidth="1.5" pathLength="1" strokeDasharray="1" strokeDashoffset={edge(progress, 0.15, 0.3)} />
              <path d={`M${CX} ${CY} L${AX} ${AY}`} strokeWidth="1.5" pathLength="1" strokeDasharray="1" strokeDashoffset={edge(progress, 0.3, 0.45)} />
              <path d={`M${AX} ${AY} L${GX} ${GY}`} strokeWidth="1" pathLength="1" strokeDasharray="1" strokeDashoffset={edge(progress, 0.45, 0.75)} />
              <path d={`M${BX} ${BY} L${GX} ${GY}`} strokeWidth="1" pathLength="1" strokeDasharray="1" strokeDashoffset={edge(progress, 0.45, 0.75)} />
              <path d={`M${CX} ${CY} L${GX} ${GY}`} strokeWidth="1" pathLength="1" strokeDasharray="1" strokeDashoffset={edge(progress, 0.45, 0.75)} />
            </g>
            <circle cx={GX} cy={GY} r="3" fill="#c8b598" opacity={segment(progress, 0.68, 0.78)} aria-hidden="true" />
            <circle className={resolved ? "technology-glow" : undefined} cx={GX} cy={GY} r="90" fill="#b9a486" opacity={resolved ? undefined : glow} aria-hidden="true" />
            <g aria-hidden="true">
              <text x={AX} y="48" textAnchor="middle" fill="#f4efe6" fontFamily="Instrument Sans, sans-serif" fontSize="12" letterSpacing="1.9" opacity={time} transform={`translate(0 ${8 * (1 - time)})`}>
                TIME
              </text>
              <text x={BX} y={BY + 28} textAnchor="middle" fill="#f4efe6" fontFamily="Instrument Sans, sans-serif" fontSize="12" letterSpacing="1.9" opacity={cost}>
                COST
              </text>
              <text x={CX} y={CY + 28} textAnchor="middle" fill="#f4efe6" fontFamily="Instrument Sans, sans-serif" fontSize="12" letterSpacing="1.9" opacity={quality}>
                QUALITY
              </text>
              <text
                x={GX}
                y={GY + 8}
                textAnchor="middle"
                fill="#f4efe6"
                fontFamily="Newsreader, serif"
                fontSize="28"
                opacity={tech}
                style={{ letterSpacing: `${0.2 * (1 - tech)}em`, filter: `blur(${6 * (1 - tech)}px)` }}
              >
                Technology
              </text>
              <text x={GX} y={GY + 32} textAnchor="middle" fill="#f4efe6" fontFamily="Newsreader, serif" fontSize="14" fontStyle="italic" opacity={italic}>
                We see technology as an optimizer for all three.
              </text>
            </g>
            <defs>
              <linearGradient id="tech-gold" x1="0" y1="0" x2="1" y2="1">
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
