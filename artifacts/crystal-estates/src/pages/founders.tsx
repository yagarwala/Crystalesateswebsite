import { useState } from "react";
import { ArrowLink, PageHead, wrap } from "@/components/site";
import { useSeo } from "@/lib/site";

const FOUNDERS = [
  {
    id: "oliver",
    initials: "OS",
    name: "Oliver Spina",
    bg: "#16352F",
    fg: "#E9DDCC",
    focus: "Acquisitions · Markets · Disciplined execution",
    bio: "Oliver Spina was born and raised in Los Angeles, where an early curiosity about how places are made became a working interest in property. Beginning in ninth grade, he spent three years involved in UK residential property at St Arthur Homes, gaining early exposure to how homes are sourced, assessed and brought to market. While still in high school, he co-founded FST Property Group, focused on vacant-land acquisitions in Florida and Illinois. There he worked across sourcing, seller negotiation, purchase agreements, buyer relationships and closings, and helped build the acquisition team and its technology workflows. He later completed a proptech internship with Serac Group in the UK, and is currently pursuing a bachelor's degree in Real Estate Development at USC.",
    more: "At Crystal Estates, Oliver focuses on acquisitions, understanding markets and disciplined execution: finding land with genuine character and making sure every step toward it is handled with care.",
  },
  {
    id: "yuvraj",
    initials: "YA",
    name: "Yuvraj Agarwala",
    bg: "#B9A486",
    fg: "#16352F",
    focus: "Strategy · Modelling · Technology",
    bio: "Yuvraj Agarwala's entrepreneurial path began at twelve, when he started studying and participating in Indian stock markets. He went on to explore a range of industries and exited an early venture at sixteen. His work since has moved between entrepreneurship, construction technology, investment, financial modelling, strategy and technology operations. At Clancy Global, he worked closely with the founder on strategy, investor research, financial analysis, marketing and emerging technology, and built a BIM digital twin of a 400,000 sq ft residential development. At ALT DRX, a fractional ownership platform, he contributed to marketing, customer acquisition and financing partnerships. He has also grown up around his family's acquisitions, development and joint-venture activity in India.",
    more: "Yuvraj approaches problems from first principles and across disciplines. At Crystal Estates, he focuses on strategy, modelling and the use of technology to support thoughtful development decisions.",
  },
];

function Profile({ f, offset }: { f: (typeof FOUNDERS)[number]; offset?: boolean }) {
  const [more, setMore] = useState(false);
  return (
    <article className={offset ? "lg:mt-32" : ""} aria-labelledby={`name-${f.id}`} data-testid={`card-founder-${f.id}`}>
      <div
        className="relative flex aspect-[4/5] items-end justify-between overflow-hidden p-6 sm:p-8"
        style={{ background: f.bg, color: f.fg }}
        role="img"
        aria-label={`Monogram for ${f.name}`}
      >
        <span className="font-display text-[clamp(5rem,14vw,10rem)] font-light leading-none tracking-[0.04em]">{f.initials}</span>
        <span className="eyebrow pb-3 opacity-70">Co-founder</span>
      </div>
      <h2 id={`name-${f.id}`} className="mt-10 font-display text-[clamp(2rem,3.6vw,2.8rem)] font-light leading-tight text-patina">
        {f.name}
      </h2>
      <p className="eyebrow mt-3 text-gold-deep">Co-founder · {f.focus}</p>
      <p className="mt-8 text-[1.02rem] leading-[1.85] text-ink/80">{f.bio}</p>
      <div id={`more-${f.id}`} hidden={!more} className="page-in mt-5 text-[1.02rem] leading-[1.85] text-ink/70">
        <p>{f.more}</p>
      </div>
      <button
        type="button"
        aria-expanded={more}
        aria-controls={`more-${f.id}`}
        onClick={() => setMore(!more)}
        className="link-quiet mt-6 pb-0.5 text-[0.88rem] text-patina"
        data-testid={`button-readmore-${f.id}`}
      >
        {more ? "Read less" : `Read more about ${f.name.split(" ")[0]}'s focus`}
      </button>
    </article>
  );
}

export default function Founders() {
  useSeo(
    "Founders",
    "Crystal Estates is founded by Oliver Spina and Yuvraj Agarwala, bringing complementary experience in property acquisitions, entrepreneurship, construction technology and development strategy.",
  );
  return (
    <>
      <PageHead
        eyebrow="Founders"
        title="Built with a long view."
        intro={
          <p>
            Crystal Estates is founded by Oliver Spina and Yuvraj Agarwala, bringing complementary experience in property acquisitions, entrepreneurship, construction technology and development strategy.
          </p>
        }
      />
      <section className="on-ivory bg-ivory">
        <div className={`${wrap} grid gap-24 py-24 md:grid-cols-2 md:gap-12 lg:gap-24 lg:py-36`}>
          <Profile f={FOUNDERS[0]} />
          <Profile f={FOUNDERS[1]} offset />
        </div>
      </section>
      <section className="on-ivory bg-sand">
        <div className={`${wrap} py-24 text-center lg:py-36`}>
          <p className="eyebrow text-gold-deep">A shared intention</p>
          <p className="mx-auto mt-8 max-w-4xl font-display text-[clamp(2rem,4.6vw,3.8rem)] font-light leading-[1.15] text-patina">
            We want Crystal Estates to be known for the care behind every decision.
          </p>
          <div className="mt-14 flex justify-center">
            <ArrowLink href="/contact" testId="link-founders-contact">
              Begin a Conversation
            </ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
