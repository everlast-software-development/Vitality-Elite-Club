"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { mainNav, site } from "@/data/site";
import { treatmentCategories } from "@/data/treatments";
import { Photo } from "./Photo";
import { Logo } from "./ui";

type Props = {
  /** Transparent header with light text over a dark hero until the page scrolls. */
  overlay?: boolean;
  /** Show the fixed booking bar on phones (hide it on the booking page itself). */
  bookingBar?: boolean;
};

export function Header({ overlay = true, bookingBar = true }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaButton = useRef<HTMLButtonElement>(null);

  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Tuck the header away while reading down the page; bring it back on any scroll up.
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 240);
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (megaOpen) {
        setMegaOpen(false);
        megaButton.current?.focus();
      }
      setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const openMega = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }, []);
  const scheduleClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  }, []);

  const solid = !overlay || scrolled || megaOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,opacity] ease-[cubic-bezier(0.16,1,0.3,1)] focus-within:translate-y-0 focus-within:opacity-100 ${
          hidden && !megaOpen && !mobileOpen
            ? "-translate-y-full opacity-0 duration-700"
            : "translate-y-0 opacity-100 duration-[1400ms]"
        }`}
      >
        {/* Announcement */}
        <div
          className={`overflow-hidden bg-olive text-ivory transition-[max-height] duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled ? "max-h-0" : "max-h-10"
          }`}
        >
          <p className="flex h-9 items-center justify-center px-4 text-center text-[10px] tracking-[0.12em] uppercase sm:text-[11px] sm:tracking-[0.16em]">
            <Link href="/membership" className="hover:opacity-80">
              {site.announcement}
            </Link>
          </p>
        </div>

        {/* Main bar */}
        <div
          onMouseLeave={scheduleClose}
          className={`relative transition-[background-color,box-shadow,backdrop-filter] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] text-ivory ${
            solid
              ? "bg-ink/70 backdrop-blur-xl backdrop-saturate-150 shadow-[0_1px_0_rgba(245,242,236,0.08)]"
              : "bg-ink/15 backdrop-blur-[3px]"
          }`}
        >
          <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-6 md:px-10 lg:px-16">
            <Link href="/" aria-label={`${site.name} — home`} className="shrink-0">
              <Logo />
            </Link>

            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-8 2xl:gap-10">
                {mainNav.map((item) =>
                  item.mega ? (
                    <li key={item.label} onMouseEnter={openMega}>
                      <button
                        ref={megaButton}
                        type="button"
                        aria-expanded={megaOpen}
                        aria-controls="mega-treatments"
                        onClick={() => setMegaOpen((o) => !o)}
                        className="flex items-center gap-1.5 py-7 text-[12px] font-medium uppercase tracking-[0.16em] transition-opacity hover:opacity-60 whitespace-nowrap"
                      >
                        {item.label}
                        <span
                          aria-hidden
                          className={`text-[9px] transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}
                        >
                          ▾
                        </span>
                      </button>
                    </li>
                  ) : (
                    <li key={item.label} onMouseEnter={scheduleClose}>
                      <Link
                        href={item.href}
                        className="py-7 text-[12px] font-medium uppercase tracking-[0.16em] transition-opacity hover:opacity-60 whitespace-nowrap"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <div className="flex items-center gap-4">
              <Link
                href={site.bookingHref}
                className={`hidden h-11 items-center px-6 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-700 sm:inline-flex ${
                  solid
                    ? "bg-ivory text-charcoal hover:bg-beige"
                    : "border border-white/60 hover:bg-white hover:text-charcoal"
                }`}
              >
                Book Consultation
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                className="flex h-11 w-11 flex-col items-center justify-center gap-[7px] xl:hidden"
              >
                <span className="block h-px w-6 bg-current" />
                <span className="block h-px w-6 bg-current" />
              </button>
            </div>
          </div>

          {/* Mega-menu */}
          <div
            id="mega-treatments"
            onMouseEnter={openMega}
            className={`absolute inset-x-0 top-full hidden border-t border-charcoal/10 bg-ivory text-charcoal transition-all duration-500 ease-[cubic-bezier(.2,.6,.2,1)] xl:block ${
              megaOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
            }`}
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-10 px-16 py-14">
              <div className="col-span-3 flex flex-col justify-between border-r border-charcoal/10 pr-10">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.28em] text-olive">Treatments</p>
                  <p className="mt-5 font-serif text-[32px] font-light leading-[1.1]">
                    Clinician-led care, considered for you.
                  </p>
                </div>
                <Link
                  href="/treatments"
                  onClick={() => setMegaOpen(false)}
                  className="mt-8 text-[12px] font-medium uppercase tracking-[0.18em] underline underline-offset-[6px] decoration-charcoal/30 hover:decoration-charcoal"
                >
                  View all treatments
                </Link>
              </div>

              <div className="col-span-6 grid grid-cols-3 gap-x-8 gap-y-10">
                {treatmentCategories.map((cat, i) => (
                  <div
                    key={cat.slug}
                    className={`transition-all duration-500 ${megaOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
                    style={{ transitionDelay: megaOpen ? `${80 + i * 40}ms` : "0ms" }}
                  >
                    <Link
                      href={`/treatments/${cat.slug}`}
                      onClick={() => setMegaOpen(false)}
                      className="font-serif text-[20px] leading-tight hover:text-olive"
                    >
                      {cat.title}
                    </Link>
                    <ul className="mt-3 space-y-2">
                      {cat.treatments.map((t) => (
                        <li key={t.slug}>
                          <Link
                            href={`/treatments/${cat.slug}#${t.slug}`}
                            onClick={() => setMegaOpen(false)}
                            className="text-[13px] text-charcoal/65 transition-colors hover:text-charcoal"
                          >
                            {t.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <Link
                href="/treatments/nad-therapy"
                onClick={() => setMegaOpen(false)}
                className="group col-span-3 block"
              >
                <Photo
                  src="/images/treatment-nad.jpg"
                  shot="NAD+ infusion detail, linen and morning light"
                  alt="NAD+ therapy"
                  tone="mid"
                  zoom
                  sizes="25vw"
                  className="aspect-[4/5]"
                />
                <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-olive">Signature</p>
                <p className="mt-1 font-serif text-[22px]">Discover NAD+ Therapy</p>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-[60] flex flex-col bg-ivory text-charcoal transition-all duration-500 xl:hidden ${
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-20 shrink-0 items-center justify-between px-6 md:px-10">
          <Link href="/" onClick={() => setMobileOpen(false)}>
            <Logo />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="relative h-11 w-11"
          >
            <span className="absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 rotate-45 bg-current" />
            <span className="absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 -rotate-45 bg-current" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 pb-32 md:px-10">
          <ul className="divide-y divide-charcoal/10 border-y border-charcoal/10">
            {mainNav.map((item) =>
              item.mega ? (
                <li key={item.label}>
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-5 font-serif text-[30px] font-light">
                      {item.label}
                      <span aria-hidden className="text-xl transition-transform duration-300 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <ul className="space-y-3 pb-6">
                      {treatmentCategories.map((cat) => (
                        <li key={cat.slug}>
                          <Link
                            href={`/treatments/${cat.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="text-[15px] text-charcoal/75"
                          >
                            {cat.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-5 font-serif text-[30px] font-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <Link
            href={site.bookingHref}
            onClick={() => setMobileOpen(false)}
            className="mt-10 flex h-12 w-full items-center justify-center bg-charcoal text-[12px] font-medium uppercase tracking-[0.18em] text-ivory"
          >
            Book Consultation
          </Link>
          <div className="mt-8 space-y-1 text-[14px] text-charcoal/70">
            <p>{site.contact.phone}</p>
            <p>{site.contact.email}</p>
          </div>
        </nav>
      </div>

      {/* Persistent booking CTA on mobile */}
      {bookingBar && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-charcoal/10 bg-ivory/95 p-3 backdrop-blur-sm sm:hidden">
        <Link
          href={site.bookingHref}
          className="flex h-12 w-full items-center justify-center bg-charcoal text-[12px] font-medium uppercase tracking-[0.18em] text-ivory"
        >
          Book Consultation
        </Link>
      </div>
      )}
    </>
  );
}
