import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import {
  COMPANY_LINKEDIN,
  CONTACT_EMAIL,
  EXPERIENCE_NAV,
  JOURNAL_NAV,
  FOOTER_NAV,
  NAV,
  NAV_GROUPS,
  PARTNER_GROUPS,
  PARTNER_OVERVIEW,
  PRIVATE_ACCESS_LINK,
  brand,
} from "@/lib/site";
import { DrawLine, EASE, Frame } from "@/components/motion";

/** Original lockup (trimmed losslessly, 1441x420). Ivory lettering, so only used on patina. */
export function Lockup({ className = "h-9" }: { className?: string }) {
  return <img src={brand("lockup-trim.png")} alt="Crystal Estates" width={1441} height={420} className={`w-auto ${className}`} decoding="async" />;
}

/** Original crystalline C alone. */
export function Mark({ className = "h-8", alt = "" }: { className?: string; alt?: string }) {
  return <img src={brand("c-160.png")} alt={alt} aria-hidden={alt ? undefined : true} width={155} height={160} className={`w-auto ${className}`} decoding="async" />;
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
    light: "border border-ivory/45 text-ivory hover:bg-ivory hover:text-patina",
    line: "border border-patina/35 text-patina hover:bg-patina hover:text-ivory",
  }[variant];
  const cls = `cta-arrow btn-press inline-flex min-h-[3.25rem] items-center justify-between gap-6 px-6 py-3.5 text-[0.82rem] font-medium tracking-[0.08em] ${styles}`;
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

/** Architectural image with the shared framing motion. */
export function StudyFigure({
  src,
  alt,
  className = "",
  aspect = "aspect-[2/1]",
  eager,
  position = "center",
}: {
  src: string;
  alt: string;
  className?: string;
  aspect?: string;
  eager?: boolean;
  position?: string;
}) {
  return (
    <figure className={className}>
      <Frame src={src} alt={alt} aspect={aspect} position={position} eager={eager} />
    </figure>
  );
}

function Header() {
  const [location] = useLocation();
  const currentPath = location.split("?")[0].replace(/\/+$/, "") || "/";
  const normalizedPath = currentPath || "/";
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuPresent, setMenuPresent] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<(typeof NAV_GROUPS)[number]["id"] | null>(null);
  const [mobileOpenGroup, setMobileOpenGroup] = useState<(typeof NAV_GROUPS)[number]["id"] | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const partnersRef = useRef<HTMLDivElement>(null);
  const aboutTriggerRef = useRef<HTMLButtonElement>(null);
  const partnersTriggerRef = useRef<HTMLButtonElement>(null);
  const dropdownHoverTimerRef = useRef<number | null>(null);
  const navigated = useRef(false);
  const lastLoc = useRef(location);
  const dropdownRef = (id: (typeof NAV_GROUPS)[number]["id"]) =>
    id === "about" ? aboutRef : partnersRef;
  const dropdownTriggerRef = (id: (typeof NAV_GROUPS)[number]["id"]) =>
    id === "about" ? aboutTriggerRef : partnersTriggerRef;
  const clearDropdownHoverTimer = () => {
    if (dropdownHoverTimerRef.current !== null) {
      window.clearTimeout(dropdownHoverTimerRef.current);
      dropdownHoverTimerRef.current = null;
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (lastLoc.current !== location) {
      lastLoc.current = location;
      if (open) {
        navigated.current = true;
        setOpen(false);
      }
    }
  }, [location, open]);

  useEffect(() => {
    clearDropdownHoverTimer();
    setOpenDropdown(null);
    setMobileOpenGroup(null);
  }, [location]);

  useEffect(() => {
    if (!openDropdown) return;
    const activeRef = dropdownRef(openDropdown);
    const activeTrigger = dropdownTriggerRef(openDropdown);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        clearDropdownHoverTimer();
        setOpenDropdown(null);
        activeTrigger.current?.focus({ preventScroll: true });
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!activeRef.current?.contains(event.target as Node)) setOpenDropdown(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [openDropdown]);

  useEffect(() => {
    if (!menuPresent) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href],button") ?? []).filter(
        (element) => element.tabIndex >= 0 && element.getClientRects().length > 0,
      );
    const t = window.setTimeout(() => focusables()[0]?.focus({ preventScroll: true }), 60);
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
    return () => {
      window.clearTimeout(t);
      root.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuPresent]);

  const onMenuGone = () => {
    setMenuPresent(false);
    if (navigated.current) {
      navigated.current = false;
      document.getElementById("main")?.focus({ preventScroll: true });
      return;
    }
    triggerRef.current?.focus({ preventScroll: true });
  };

  const mobileMenuItems = [
    { kind: "group" as const, group: NAV_GROUPS[0] },
    { kind: "link" as const, link: EXPERIENCE_NAV },
    { kind: "link" as const, link: JOURNAL_NAV },
    { kind: "group" as const, group: NAV_GROUPS[1] },
    ...NAV.map((link) => ({ kind: "link" as const, link })),
    { kind: "link" as const, link: PRIVATE_ACCESS_LINK },
  ];
  const isHome = location === "/";
  const isHrefActive = (href: string) => {
    const [path, query] = href.split("?");
    if (query) return currentPath === path.replace(/\/+$/, "") && location.includes(query);
    return normalizedPath === path.replace(/\/+$/, "");
  };
  const aboutActive = ["/about", "/approach", "/founders"].includes(normalizedPath);
  const experienceActive = normalizedPath === "/experience" || normalizedPath.startsWith("/experience/");
  const journalActive = normalizedPath === "/journal" || normalizedPath.startsWith("/journal/");
  const partnerActive =
    normalizedPath === PARTNER_OVERVIEW.href.replace(/\/+$/, "") ||
    normalizedPath === PRIVATE_ACCESS_LINK.href.replace(/\/+$/, "") ||
    (currentPath === "/contact" && location.includes("purpose=investment")) ||
    PARTNER_GROUPS.some(
      (group) =>
        !group.href.includes("?") &&
        normalizedPath === group.href.replace(/\/+$/, ""),
    );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[padding,box-shadow,background-color] duration-500 ${
        isHome && !scrolled ? "bg-transparent" : "bg-patina"
      } ${
        scrolled ? "py-3 shadow-[0_1px_0_rgba(185,164,134,0.2)]" : "py-5 lg:py-6"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-14">
        <Link href="/" aria-label="Crystal Estates, home" data-testid="link-home-logo" className="flex shrink-0 items-center py-1">
          <Mark className="h-8 sm:hidden" />
          <span className="hidden sm:block">
            <Lockup className={`transition-[height] duration-500 ${scrolled ? "h-12" : "h-14 lg:h-16"}`} />
          </span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {NAV_GROUPS.map((group) => {
            const isOpen = openDropdown === group.id;
            const isActive = group.id === "about" ? aboutActive : partnerActive;
            return (
            <div key={group.id} className="contents">
            <div
              ref={(node) => { dropdownRef(group.id).current = node; }}
              className="relative"
              onMouseEnter={() => {
                clearDropdownHoverTimer();
                dropdownHoverTimerRef.current = window.setTimeout(() => {
                  setOpenDropdown(group.id);
                  dropdownHoverTimerRef.current = null;
                }, 180);
              }}
              onPointerDown={clearDropdownHoverTimer}
              onMouseLeave={() => {
                clearDropdownHoverTimer();
                if (!dropdownRef(group.id).current?.contains(document.activeElement)) {
                  setOpenDropdown((value) => value === group.id ? null : value);
                }
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  clearDropdownHoverTimer();
                  setOpenDropdown((value) => value === group.id ? null : value);
                }
              }}
            >
              <button
                ref={(node) => { dropdownTriggerRef(group.id).current = node; }}
                type="button"
                data-testid={`button-nav-${group.id}`}
                aria-expanded={isOpen}
                aria-controls={`desktop-${group.id}-menu`}
                aria-haspopup="true"
                onClick={() => setOpenDropdown((value) => value === group.id ? null : group.id)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setOpenDropdown(group.id);
                    requestAnimationFrame(() =>
                      dropdownRef(group.id).current?.querySelector<HTMLAnchorElement>(`#desktop-${group.id}-menu a`)?.focus(),
                    );
                  }
                }}
                className={`link-quiet inline-flex items-center gap-1.5 whitespace-nowrap pb-0.5 text-[0.84rem] tracking-[0.03em] hover:text-ivory ${
                  isActive ? "!bg-[length:100%_1px] text-ivory" : "text-ivory/80"
                }`}
              >
                {group.label}
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} strokeWidth={1.5} aria-hidden />
              </button>
              <div
                id={`desktop-${group.id}-menu`}
                role="group"
                aria-label={`${group.label} pages`}
                hidden={!isOpen}
                className="absolute left-0 top-full z-50 mt-3 min-w-64 border-t border-gold/45 bg-patina py-2 shadow-[0_14px_32px_rgba(0,0,0,0.18)]"
              >
                {group.links.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    data-testid={`link-nav-${group.id}-${item.href.slice(1).replace(/\/$/, "").replaceAll("/", "-")}`}
                    aria-current={isHrefActive(item.href) ? "page" : undefined}
                    className="link-quiet block whitespace-nowrap px-5 py-3 text-[0.82rem] tracking-[0.02em] text-ivory/80 hover:bg-ivory/5 hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
              {group.id === "about" && (
                <>
                <Link
                  href={EXPERIENCE_NAV.href}
                  data-testid="link-nav-experience"
                  aria-current={experienceActive ? "page" : undefined}
                  className={`link-quiet whitespace-nowrap pb-0.5 text-[0.78rem] tracking-[0.01em] hover:text-ivory xl:text-[0.84rem] xl:tracking-[0.02em] ${
                    experienceActive ? "!bg-[length:100%_1px] text-ivory" : "text-ivory"
                  }`}
                >
                  {EXPERIENCE_NAV.label}
                </Link>
                <Link
                  href={JOURNAL_NAV.href}
                  data-testid="link-nav-journal"
                  aria-current={journalActive ? "page" : undefined}
                  className={`link-quiet whitespace-nowrap pb-0.5 text-[0.78rem] tracking-[0.01em] hover:text-ivory xl:text-[0.84rem] xl:tracking-[0.02em] ${
                    journalActive ? "!bg-[length:100%_1px] text-ivory" : "text-ivory"
                  }`}
                >
                  {JOURNAL_NAV.label}
                </Link>
                </>
              )}
            </div>
            );
          })}
          <Link
            href={PRIVATE_ACCESS_LINK.href}
            data-testid="link-nav-private-access"
            aria-current={isHrefActive(PRIVATE_ACCESS_LINK.href) ? "page" : undefined}
            className="cta-arrow btn-press inline-flex items-center gap-3 whitespace-nowrap border border-gold/70 px-5 py-2.5 text-[0.8rem] tracking-[0.06em] text-ivory hover:bg-gold hover:text-ink"
          >
            {PRIVATE_ACCESS_LINK.label} <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
          </Link>
        </nav>
        <button
          ref={triggerRef}
          type="button"
          className="inline-flex min-h-11 items-center gap-3 px-1 text-[0.76rem] uppercase tracking-[0.2em] text-ivory lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => {
            setMobileOpenGroup(null);
            setMenuPresent(true);
            setOpen(true);
          }}
          data-testid="button-menu-open"
        >
          Menu
          <span aria-hidden className="flex flex-col gap-[5px]">
            <span className="block h-px w-6 bg-ivory" />
            <span className="block h-px w-4 self-end bg-gold" />
          </span>
        </button>
      </div>

      <AnimatePresence onExitComplete={onMenuGone}>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-patina px-5 pb-10 pt-5 sm:px-8 lg:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.45, delay: 0.12, ease: EASE } }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="flex items-center justify-between">
              <Link href="/" aria-label="Crystal Estates, home" data-testid="link-menu-home" className="py-1">
                <Lockup className="h-12 sm:h-14" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-11 items-center gap-2 px-1 text-[0.76rem] uppercase tracking-[0.2em] text-ivory"
                data-testid="button-menu-close"
              >
                Close <X className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-12 flex flex-col">
              {mobileMenuItems.map((item, i) => {
                const motionProps = {
                  initial: reduce ? false as const : { opacity: 0, y: 18 },
                  animate: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.18 + i * 0.05, ease: EASE } },
                  exit: reduce ? { opacity: 0 } : { opacity: 0, y: -8, transition: { duration: 0.2, delay: (mobileMenuItems.length - i) * 0.025 } },
                };
                if (item.kind === "group") {
                  const isGroupOpen = mobileOpenGroup === item.group.id;
                  const isActive = item.group.id === "about" ? aboutActive : partnerActive;
                  return (
                    <motion.div key={`group-${item.group.id}`} {...motionProps} className="relative">
                      <button
                        type="button"
                        aria-expanded={isGroupOpen}
                        aria-controls={`mobile-${item.group.id}-submenu`}
                        aria-current={isActive ? "location" : undefined}
                        data-testid={`button-menu-${item.group.id}`}
                        onClick={() => setMobileOpenGroup((value) => value === item.group.id ? null : item.group.id)}
                        className="flex w-full items-baseline justify-between gap-5 py-5 text-left text-ivory"
                      >
                        <span className="flex items-baseline gap-5">
                          <span className="w-6 text-[0.7rem] tracking-[0.2em] text-gold">0{i + 1}</span>
                          <span className={`font-display text-[clamp(1.8rem,7vw,2.4rem)] font-light leading-none ${isActive ? "text-sand" : ""}`}>{item.group.label}</span>
                        </span>
                        <ChevronDown className={`mr-2 h-5 w-5 shrink-0 transition-transform duration-300 ${isGroupOpen ? "rotate-180" : ""}`} strokeWidth={1.5} aria-hidden />
                      </button>
                      <motion.div
                        id={`mobile-${item.group.id}-submenu`}
                        aria-hidden={!isGroupOpen}
                        initial={false}
                        animate={isGroupOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.32, ease: EASE }}
                        className="overflow-hidden pl-11"
                      >
                        {item.group.links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            tabIndex={isGroupOpen ? undefined : -1}
                            aria-current={isHrefActive(link.href) ? "page" : undefined}
                            data-testid={`link-menu-${item.group.id}-${link.href.slice(1).replace(/\/$/, "").replaceAll("/", "-")}`}
                            className="block py-3 font-display text-[1.2rem] font-light text-ivory/80 hover:text-ivory"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </motion.div>
                      <DrawLine tone="light" delay={0.25 + i * 0.05} />
                    </motion.div>
                  );
                }
                return (
                  <motion.div key={`link-${item.link.href}`} {...motionProps} className="relative">
                    <Link
                      href={item.link.href}
                      data-testid={`link-menu-${item.link.href.slice(1).replace(/\/$/, "").replaceAll("/", "-")}`}
                      aria-current={isHrefActive(item.link.href) ? "page" : undefined}
                      className="flex items-baseline gap-5 py-5 text-ivory"
                    >
                      <span className="w-6 text-[0.7rem] tracking-[0.2em] text-gold">0{i + 1}</span>
                      <span className={`font-display text-[clamp(1.8rem,7vw,2.4rem)] font-light leading-none ${item.link.href === PRIVATE_ACCESS_LINK.href ? "italic text-sand" : ""}`}>{item.link.label}</span>
                    </Link>
                    <DrawLine tone="light" delay={0.25 + i * 0.05} />
                  </motion.div>
                );
              })}
            </nav>
            <motion.div
              className="mt-auto pt-12"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5, duration: 0.5 } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              <p className="eyebrow text-gold">Main inbox</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="email-wrap mt-3 block font-display text-[1.35rem] text-ivory" data-testid="link-menu-email">
                {CONTACT_EMAIL}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-patina text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-24 sm:px-8 lg:px-14 lg:pt-14">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Link href="/" aria-label="Crystal Estates, home" data-testid="link-footer-logo" className="inline-block">
              <Lockup className="h-14 sm:h-16" />
            </Link>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="font-display text-[1.7rem] font-light leading-snug text-ivory/90 sm:text-[2rem]">Exceptional Places. Effortless Living.</p>
            <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-ivory/60">
              Design-led real estate development, based in California.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={`mailto:${CONTACT_EMAIL}`} className="link-quiet email-wrap pb-1 text-[1.05rem] text-gold" data-testid="link-footer-email">
                {CONTACT_EMAIL}
              </a>
              <a
                href={COMPANY_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet inline-flex items-center gap-2 pb-1 text-[0.92rem] text-gold"
                data-testid="link-footer-linkedin"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden className="fill-current">
                  <path d="M4.7 3.3A2.2 2.2 0 1 0 4.7 7.7 2.2 2.2 0 0 0 4.7 3.3zM3 9h3.4v12H3zM10 9h3.3v1.6h.1c.5-.9 1.6-1.8 3.3-1.8 3.5 0 4.2 2.3 4.2 5.3V21H17.5v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21H10z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <DrawLine tone="light" className="mt-20" />
        <div className="flex flex-col gap-8 pt-8 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {FOOTER_NAV.map((n) => (
              <Link key={n.href} href={n.href} className="link-quiet pb-0.5 text-[0.82rem] text-ivory/75 hover:text-ivory" data-testid={`link-footer-${n.href.slice(1).replace(/\/$/, "").replaceAll("/", "-")}`}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="text-[0.75rem] tracking-[0.04em] text-ivory/50">© 2026 Crystal Estates Development LLC · Design-led real estate development · California</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * Shell with route transitions. Each keyed page receives the location it was
 * rendered for, so the exiting page keeps its own route during the exit.
 */
export function SiteShell({ render }: { render: (location: string) => ReactNode }) {
  const [location] = useLocation();
  const reduce = useReducedMotion();
  const first = useRef(true);
  const mainRef = useRef<HTMLElement>(null);
  const path = location.split("?")[0];

  const onSwap = () => {
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    if (first.current) return;
    mainRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    const id = window.location.hash.replace(/^#/, "");
    if (!id) return;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [path]);

  useEffect(() => {
    first.current = false;
  }, []);

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <a href="#main" className="skip-link" data-testid="link-skip">
        Skip to content
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 bg-patina outline-none">
        <AnimatePresence mode="wait" initial={false} onExitComplete={onSwap}>
          <motion.div
            key={path}
            className="bg-ivory"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.55, ease: EASE } }}
            exit={reduce ? { opacity: 1, transition: { duration: 0 } } : { opacity: 0, transition: { duration: 0.28, ease: "easeIn" } }}
          >
            {render(path)}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

/** Interior masthead: patina field, crystalline C as quiet architectural identity, drawn base line. */
export function PageHead({ eyebrow, title, intro, testId, banner }: { eyebrow: string; title: string; intro?: ReactNode; testId?: string; banner?: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-patina text-ivory">
      <motion.img
        src={brand("crystalline-c.png")}
        alt=""
        aria-hidden
        className="page-head-brand-mark pointer-events-none absolute -right-[8vw] top-[18%] hidden w-[34vw] max-w-[520px] opacity-[0.13] md:block"
        initial={reduce ? false : { opacity: 0, x: 24 }}
        animate={{ opacity: 0.13, x: 0 }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.1 }}
      />
      <div className="relative mx-auto grid max-w-[1440px] gap-8 px-5 pb-12 pt-24 sm:px-8 lg:grid-cols-12 lg:px-14 lg:pb-10 lg:pt-28">
        {banner && <div className="lg:col-span-12">{banner}</div>}
        <div className="flex items-center gap-3 lg:col-span-3 lg:items-start lg:pt-5">
          <Mark className="h-5 md:hidden" />
          <p className="eyebrow text-gold">{eyebrow}</p>
        </div>
        <div className="lg:col-span-8">
          <motion.h1
            className="text-balance font-display text-[clamp(2.5rem,6.6vw,5.9rem)] font-light leading-[1.02]"
            initial={reduce ? false : { opacity: 0.85, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            data-testid={testId}
          >
            {title}
          </motion.h1>
          {intro && (
            <motion.div
              className="mt-10 max-w-2xl text-[1.08rem] leading-relaxed text-ivory/80"
              initial={reduce ? false : { opacity: 0.85, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
            >
              {intro}
            </motion.div>
          )}
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <DrawLine tone="gold" delay={0.3} />
      </div>
    </section>
  );
}

export const wrap = "mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14";
