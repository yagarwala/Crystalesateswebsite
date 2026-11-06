import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, X } from "lucide-react";
import { CONTACT_EMAIL, NAV, STUDY_CAPTION } from "@/lib/site";

export function Wordmark({ size = "sm", tone = "light" }: { size?: "sm" | "lg"; tone?: "light" | "dark" }) {
  const lg = size === "lg";
  return (
    <span className={`inline-flex flex-col leading-none ${tone === "light" ? "text-ivory" : "text-patina"}`}>
      <span
        className="font-display"
        style={{ fontSize: lg ? "clamp(3.2rem, 7.6vw, 6.5rem)" : "1.35rem", letterSpacing: lg ? "0.14em" : "0.24em", fontWeight: 400 }}
      >
        CRYSTAL
      </span>
      <span
        className="font-sans"
        style={{ fontSize: lg ? "clamp(.7rem, 1.6vw, 1.05rem)" : ".56rem", letterSpacing: lg ? "0.7em" : "0.58em", marginTop: lg ? "0.9rem" : "0.32rem", paddingLeft: "0.1em", fontWeight: 500 }}
      >
        ESTATES
      </span>
    </span>
  );
}

export function ArrowLink({
  href,
  children,
  variant = "solid",
  testId,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "line" | "light" | "gold";
  testId?: string;
  external?: boolean;
}) {
  const styles = {
    solid: "bg-patina text-ivory hover:bg-patina-deep",
    gold: "bg-gold text-ink hover:bg-[#c8b598]",
    light: "border border-ivory/50 text-ivory hover:bg-ivory hover:text-patina",
    line: "border border-patina/35 text-patina hover:bg-patina hover:text-ivory",
  }[variant];
  const cls = `cta-arrow inline-flex items-center justify-between gap-5 px-6 py-3.5 text-[0.82rem] tracking-[0.08em] font-medium transition-colors duration-300 ${styles}`;
  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden />
    </>
  );
  if (external)
    return (
      <a href={href} className={cls} data-testid={testId}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls} data-testid={testId}>
      {inner}
    </Link>
  );
}

export function StudyFigure({
  src,
  alt,
  className = "",
  imgClass = "",
  aspect = "aspect-[4/5]",
  eager,
  tone = "dark",
  position = "center",
}: {
  src: string;
  alt: string;
  className?: string;
  imgClass?: string;
  aspect?: string;
  eager?: boolean;
  tone?: "dark" | "light";
  position?: string;
}) {
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden bg-sand ${aspect}`}>
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover ${imgClass}`}
          style={{ objectPosition: position }}
        />
      </div>
      <figcaption className={`mt-3 text-[0.72rem] tracking-[0.06em] ${tone === "dark" ? "text-ink/60" : "text-ivory/65"}`}>
        {STUDY_CAPTION}
      </figcaption>
    </figure>
  );
}

function Header() {
  const [location] = useLocation();
  const isHome = location === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>("a,button") ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key === "Tab") {
        const f = focusables();
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const trigger = triggerRef.current;
    return () => {
      root.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  const solid = !isHome || scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,padding,box-shadow] duration-500 ${
        solid ? "bg-patina/97 py-3 shadow-[0_1px_0_rgba(185,164,134,0.18)]" : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-14">
        <Link href="/" aria-label="Crystal Estates, home" data-testid="link-home-logo" className="shrink-0">
          <Wordmark />
        </Link>
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-9">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              data-testid={`link-nav-${n.href.slice(1)}`}
              aria-current={location === n.href ? "page" : undefined}
              className={`link-quiet pb-0.5 text-[0.84rem] tracking-[0.04em] text-ivory/85 hover:text-ivory ${location === n.href ? "!bg-[length:100%_1px] text-ivory" : ""}`}
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/contact"
            data-testid="link-nav-contact"
            className="cta-arrow inline-flex items-center gap-3 border border-gold/70 px-5 py-2.5 text-[0.8rem] tracking-[0.06em] text-ivory transition-colors hover:bg-gold hover:text-ink"
          >
            Begin a Conversation <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
          </Link>
        </nav>
        <button
          ref={triggerRef}
          type="button"
          className="lg:hidden inline-flex items-center gap-3 py-2 text-[0.78rem] tracking-[0.2em] uppercase text-ivory"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
          data-testid="button-menu-open"
        >
          Menu
          <span aria-hidden className="flex flex-col gap-[5px]">
            <span className="block h-px w-6 bg-ivory" />
            <span className="block h-px w-4 self-end bg-ivory" />
          </span>
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="page-in fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-patina px-5 pb-10 pt-6 sm:px-8 lg:hidden"
        >
          <div className="flex items-center justify-between">
            <Link href="/" aria-label="Crystal Estates, home" data-testid="link-menu-home">
              <Wordmark />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 py-2 text-[0.78rem] uppercase tracking-[0.2em] text-ivory"
              data-testid="button-menu-close"
            >
              Close <X className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-14 flex flex-col">
            {NAV.map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                data-testid={`link-menu-${n.href.slice(1)}`}
                className="flex items-baseline gap-5 border-b border-ivory/12 py-5 text-ivory"
              >
                <span className="text-[0.7rem] tracking-[0.2em] text-gold">0{i + 1}</span>
                <span className="font-display text-[2.1rem] font-light leading-none">{n.label}</span>
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-12">
            <ArrowLink href="/contact" variant="gold" testId="link-menu-contact">
              Begin a Conversation
            </ArrowLink>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-6 block text-sm text-ivory/70" data-testid="link-menu-email">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-patina text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-24 sm:px-8 lg:px-14 lg:pt-32">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link href="/" aria-label="Crystal Estates, home" data-testid="link-footer-logo">
              <Wordmark size="lg" />
            </Link>
          </div>
          <div className="lg:col-span-5 lg:pt-6">
            <p className="font-display text-[1.65rem] font-light leading-snug text-ivory/90 sm:text-[1.9rem]">
              Exceptional Places. Effortless Living.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="link-quiet mt-8 inline-block pb-1 text-[1.05rem] text-gold"
              data-testid="link-footer-email"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
        <div className="mt-20 flex flex-col gap-8 border-t border-ivory/15 pt-8 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {[...NAV, { href: "/contact", label: "Contact" }].map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="link-quiet pb-0.5 text-[0.82rem] text-ivory/75 hover:text-ivory"
                data-testid={`link-footer-${n.href.slice(1)}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <p className="text-[0.75rem] tracking-[0.04em] text-ivory/50">
            © {new Date().getFullYear()} Crystal Estates · Design-led development · Southern California
          </p>
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return (
    <div className="grain flex min-h-[100dvh] flex-col">
      <a href="#main" className="skip-link" data-testid="link-skip">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none" key={location}>
        <div className="page-in">{children}</div>
      </main>
      <Footer />
    </div>
  );
}

/** Interior page masthead: patina band with large serif title. */
export function PageHead({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: ReactNode }) {
  return (
    <section className="bg-patina text-ivory">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-20 pt-36 sm:px-8 lg:grid-cols-12 lg:px-14 lg:pb-28 lg:pt-48">
        <p className="eyebrow text-gold lg:col-span-3 lg:pt-5">{eyebrow}</p>
        <div className="lg:col-span-9">
          <h1 className="font-display text-[clamp(2.6rem,7vw,6.2rem)] font-light leading-[1.02]">{title}</h1>
          {intro && <div className="mt-10 max-w-2xl text-[1.08rem] leading-relaxed text-ivory/80">{intro}</div>}
        </div>
      </div>
    </section>
  );
}

export const wrap = "mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14";
