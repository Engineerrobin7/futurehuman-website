"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { navConfig } from "@/content/futurehuman-content";
import { Wordmark, WordmarkInverse } from "@/components/ui/logo";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownPinned, setDropdownPinned] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const reduce = useSafeReducedMotion();

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateNavAppearance = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      const darkSections = document.querySelectorAll<HTMLElement>(
        '[data-nav-theme="dark"]',
      );
      let isDarkBehind = false;
      darkSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 64 && rect.bottom >= 24) {
          isDarkBehind = true;
        }
      });
      setOverDark(isDarkBehind);
    };

    updateNavAppearance();
    window.addEventListener("scroll", updateNavAppearance, { passive: true });
    window.addEventListener("resize", updateNavAppearance, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateNavAppearance);
      window.removeEventListener("resize", updateNavAppearance);
    };
  }, []);

  useEffect(() => {
    const ids = navConfig.topLinks.map((item) => item.href.replace("#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
        setDropdownPinned(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setDropdownPinned(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const previousFocus = document.activeElement as HTMLElement | null;
    window.setTimeout(() => closeRef.current?.focus(), 20);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [mobileOpen]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const navBgClass = overDark
    ? "bg-[rgba(42,43,34,0.72)] text-[rgba(255,253,245,0.9)] border-b border-[rgba(255,253,245,0.12)] backdrop-blur-md"
    : scrolled
      ? "bg-[rgba(255,253,245,0.82)] text-ink border-b border-[rgba(27,28,21,0.08)] backdrop-blur-md"
      : "bg-transparent text-ink border-b border-transparent";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color] duration-200 ${navBgClass}`}
    >
      <div className="wrap-wide flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          aria-label="Futurehuman home"
          className="shrink-0 rounded-full transition-opacity hover:opacity-75"
        >
          {overDark ? (
            <WordmarkInverse markClassName="h-[1.6rem] w-[1.6rem]" />
          ) : (
            <Wordmark markClassName="h-[1.6rem] w-[1.6rem]" />
          )}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => {
              if (!dropdownPinned) setDropdownOpen(false);
            }}
          >
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              onClick={() => {
                if (dropdownPinned) {
                  setDropdownPinned(false);
                  setDropdownOpen(false);
                } else {
                  setDropdownPinned(true);
                  setDropdownOpen(true);
                }
              }}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-[0.84rem] font-medium transition-colors ${
                overDark
                  ? "text-cream/85 hover:bg-cream/10 hover:text-cream"
                  : "text-ink/80 hover:bg-ink/[0.05] hover:text-ink"
              }`}
            >
              Features
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {dropdownOpen ? (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-full left-0 z-50 mt-2 w-[560px] overflow-hidden rounded-2xl border border-line bg-smoke text-ink shadow-[0_24px_64px_-20px_rgba(27,28,21,0.28)]"
                >
                  <div className="grid grid-cols-[200px_minmax(0,1fr)]">
                    <div className="border-r border-line bg-smoke-soft p-5">
                      <p className="font-serif text-[1.45rem] leading-[1.1] tracking-[-0.02em] text-ink">
                        {navConfig.featuresDropdown.title}
                      </p>
                      <p className="mt-3 text-[0.76rem] leading-[1.5] text-ink-soft">
                        {navConfig.featuresDropdown.subtitle}
                      </p>
                    </div>
                    <ul className="grid gap-0.5 p-2.5">
                      {navConfig.featuresDropdown.items.map((item) => (
                        <li key={item.href}>
                          <a
                            href={item.href}
                            onClick={() => {
                              setDropdownOpen(false);
                              setDropdownPinned(false);
                            }}
                            className="block rounded-xl px-3 py-2 transition-colors hover:bg-smoke-deep/55"
                          >
                            <span className="block text-[0.8125rem] font-medium text-ink">
                              {item.label}
                            </span>
                            {item.description ? (
                              <span className="block text-[0.72rem] text-ink-faint">
                                {item.description}
                              </span>
                            ) : null}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {navConfig.topLinks.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = active === id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`rounded-full px-3 py-2 text-[0.84rem] font-medium transition-colors ${
                  overDark
                    ? isActive
                      ? "bg-cream/15 text-cream"
                      : "text-cream/80 hover:bg-cream/10 hover:text-cream"
                    : isActive
                      ? "bg-ink/[0.06] text-ink"
                      : "text-ink/75 hover:bg-ink/[0.04] hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href="#smartband"
            className={`hidden items-center gap-2 rounded-full px-4 py-2 text-[0.8125rem] font-medium transition-colors md:inline-flex ${
              overDark
                ? "bg-cream text-ink hover:bg-amber"
                : "bg-ink text-cream hover:bg-[#2f3026]"
            }`}
          >
            Discover the Smartband
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              overDark
                ? "border-cream/25 text-cream hover:bg-cream/10"
                : "border-line text-ink hover:bg-ink/[0.05]"
            }`}
          >
            <Menu className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Futurehuman menu"
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-smoke px-5 pt-3 pb-8 text-ink sm:px-8"
          >
            <div className="wrap-wide flex h-14 items-center justify-between">
              <span className="text-ink">
                <Wordmark markClassName="h-7 w-7" />
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-ink/[0.05]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-8 flex flex-col">
              {navConfig.featuresDropdown.items.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="group flex items-center justify-between border-b border-line py-4 sm:py-5"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="mono-label text-ink-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-[1.65rem] leading-none tracking-[-0.02em] text-ink sm:text-[2.1rem]">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-ink-faint transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </nav>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href="#smartband"
                onClick={() => setMobileOpen(false)}
                className="btn btn-primary w-full justify-between"
              >
                Discover the Smartband
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-soft">
                The AI That Remembers and Acts.
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
