"use client";

import { useEffect, useRef, useState } from "react";
import FadeIn from "@/components/motion/FadeIn";
import DownloadCVButton from "@/components/DownloadCVButton";
import { navLinks } from "@/data/portfolio";

const DRAWER_ID = "mobile-nav-drawer";

const brandLinkClasses =
  "group flex shrink-0 items-center gap-2 rounded-lg border border-primary/25 bg-primary/5 px-2.5 py-1.5 transition-colors duration-300 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

function linkClasses(isActive: boolean, mobile: boolean) {
  if (mobile) {
    return [
      "flex items-center font-medium transition-colors duration-200",
      focusRing,
      "min-h-11 rounded-xl px-4 py-3 text-sm",
      isActive
        ? "bg-accent/15 text-accent-light"
        : "text-fog-secondary hover:bg-white/5 hover:text-fog",
    ].join(" ");
  }
  return [
    "uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] font-medium transition-opacity duration-200",
    focusRing,
    isActive ? "text-accent" : "text-fog hover:opacity-70",
  ].join(" ");
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const clickLockRef = useRef<number | null>(null);
  const intersectingRef = useRef<Set<string>>(new Set());
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  // Keep the clicked link highlighted immediately while the viewport settles;
  // the IntersectionObserver would otherwise overwrite it during smooth scroll.
  const lockClickHistory = (id: string) => {
    setActiveSection(id);
    if (clickLockRef.current) window.clearTimeout(clickLockRef.current);
    clickLockRef.current = window.setTimeout(() => {
      // 1) Clear the click lock.
      clickLockRef.current = null;
      // 2) Derive the active section from the latest intersecting IDs held in
      //    the observer, using the existing navLinks ordering. Missing sections
      //    (e.g. #services) are skipped by the getElementById guard.
      if (intersectingRef.current.size === 0) {
        setActiveSection(null);
      } else {
        setActiveSection(
          navLinks.find((link) =>
            intersectingRef.current.has(link.href.slice(1))
          )?.href.slice(1) ?? null
        );
      }
    }, 900);
  };

  useEffect(() => {
    const intersecting = intersectingRef.current;

    return () => {
      if (clickLockRef.current) window.clearTimeout(clickLockRef.current);
      intersecting.clear();
    };
  }, []);

  // Active section tracking: one IntersectionObserver over a thin band at the
  // middle of the viewport instead of a scroll loop. Sections that do not
  // exist yet are simply skipped, and the previous active state is cleared
  // when none of them is in the band.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    intersectingRef.current.clear();
    const visibleSections = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersectingRef.current.add(entry.target.id);
            visibleSections.add(entry.target.id);
          } else {
            intersectingRef.current.delete(entry.target.id);
            visibleSections.delete(entry.target.id);
          }
        }

        if (clickLockRef.current) return;

        const current = navLinks.find((link) =>
          visibleSections.has(link.href.slice(1))
        );
        setActiveSection(current ? current.href.slice(1) : null);
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      intersectingRef.current.clear();
      visibleSections.clear();
    };
  }, []);

  // Drawer dismissal: Escape (returning focus to the toggle) and outside click.
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <FadeIn y={-20} duration={0.6}>
        <nav
          ref={navRef}
          aria-label="Primary"
          className={`relative mx-auto flex w-full items-center justify-between gap-4 px-4 py-3 sm:px-6 motion-reduce:transition-none transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
            scrolled
              ? "rounded-md bg-ink/75 border border-white/10 backdrop-blur-xl shadow-sm shadow-black/20"
              : "border border-transparent bg-transparent"
          }`}
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={() => {
              closeMobile();
              setActiveSection(null);
            }}
            aria-label="Benit Arsene — back to top"
            className={brandLinkClasses}
          >
            <span className="flex items-center gap-2 rounded-lg border border-primary/25 bg-primary/5 px-2.5 py-1.5 transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-primary/10">
              <span className="font-mono text-sm font-semibold leading-none tracking-tight text-primary">
                &lt;/
                <span className="inline-block transition-transform duration-300 group-hover:-translate-y-px">&gt;</span>
              </span>
              <span className="h-[3px] w-[3px] rounded-full bg-primary/40 transition-colors duration-300 group-hover:bg-primary/60" />
              <span className="text-base font-bold tracking-tight text-fog">
                <span className="text-primary">N</span>B
                <span className="text-primary">A</span>
              </span>
            </span>
          </a>

          {/* Desktop navigation: links evenly distributed across the center. */}
          <div className="hidden md:flex flex-1 items-center justify-between">
            {navLinks.map((link) => {
              const id = link.href.slice(1);
              const isActive = activeSection === id;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => lockClickHistory(id)}
                  className={linkClasses(isActive, false)}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Desktop CV download. */}
          <div className="hidden md:flex items-center">
            <DownloadCVButton navbar />
          </div>

          {/* Mobile controls. */}
          <div className="flex items-center gap-2 md:hidden">
            <DownloadCVButton compact />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls={DRAWER_ID}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-fog-secondary transition-colors duration-200 hover:bg-white/5 hover:text-fog ${focusRing}`}
            >
              <span
                aria-hidden="true"
                className="relative flex h-4 w-5 flex-col justify-between"
              >
                <span
                  className={`block h-0.5 w-full rounded bg-current transition-transform duration-300 ${
                    mobileOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-full rounded bg-current transition-opacity duration-300 ${
                    mobileOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-full rounded bg-current transition-transform duration-300 ${
                    mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>

        {/* Mobile drawer, positioned below the navbar row. */}
        {mobileOpen && (
          <div
            id={DRAWER_ID}
            className="absolute inset-x-0 top-full mt-2 max-h-[80svh] overflow-y-auto rounded-2xl border border-white/10 bg-ink/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const id = link.href.slice(1);
                const isActive = activeSection === id;

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => {
                      setMobileOpen(false);
                      lockClickHistory(id);
                    }}
                    className={linkClasses(isActive, true)}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            <div className="mt-2 border-t border-white/10 pt-3">
              <DownloadCVButton sidebar />
            </div>
          </div>
        )}
      </nav>
      </FadeIn>
    </header>
  );
}
