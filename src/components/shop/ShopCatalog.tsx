"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { clubSummary, formatAed, priceLine, productCategories } from "@/data/products";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const clubs = productCategories
  .map((c) => ({ ...c, ...clubSummary(c.slug) }))
  .filter((c) => c.items.length > 0);

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The shop as a club index: the clubs numbered down the left in large type, the chosen club's
 * drips listed on the right like a menu. One screen, no scrolling through every drip.
 * `/shop#energy` opens that club.
 */
export function ShopCatalog() {
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const club = clubs[active];

  // Open the club named in the address (#slug), and follow it if it changes.
  useEffect(() => {
    const fromHash = () => {
      const i = clubs.findIndex((c) => c.slug === window.location.hash.slice(1));
      if (i >= 0) setActive(i);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const choose = (i: number) => {
    setActive(i);
    window.history.replaceState(null, "", `#${clubs[i].slug}`);
  };

  // On phones the clubs are a sideways strip: keep the chosen one in view (the strip only, never the page).
  useEffect(() => {
    const ul = strip.current;
    const tab = ul?.querySelectorAll<HTMLElement>("[role=tab]")[active];
    if (!ul || !tab || ul.scrollWidth <= ul.clientWidth) return;
    const li = tab.parentElement!;
    ul.scrollTo({ left: li.offsetLeft - parseFloat(getComputedStyle(ul).paddingLeft), behavior: "smooth" });
  }, [active]);

  // The new club's details and drips settle in, top to bottom.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-panel-item]",
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.045, clearProps: "transform" },
        );
      });
    },
    { scope: panel, dependencies: [active] },
  );

  return (
    <div className="grid grid-cols-1 gap-12 border-t border-charcoal/10 pt-10 lg:grid-cols-12 lg:gap-16 lg:pt-14">
      {/* The index */}
      <nav aria-label="Clubs" className="min-w-0 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
        <ul
          ref={strip}
          role="tablist"
          aria-orientation="vertical"
          className="relative -mx-6 flex snap-x gap-7 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] md:-mx-10 md:px-10 lg:mx-0 lg:block lg:space-y-1 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {clubs.map((c, i) => {
            const on = i === active;
            return (
              <li key={c.slug} className="shrink-0 snap-start">
                <button
                  type="button"
                  role="tab"
                  id={`club-tab-${c.slug}`}
                  aria-selected={on}
                  aria-controls="club-panel"
                  onClick={() => choose(i)}
                  className={`group flex items-baseline gap-4 py-1 text-left transition-colors duration-500 ${
                    on ? "text-charcoal" : "text-charcoal/30 hover:text-charcoal/65"
                  }`}
                >
                  <span className="w-6 shrink-0 text-[11px] font-medium tabular-nums tracking-[0.12em]">{pad(i + 1)}</span>
                  {/* A short rule grows in front of the chosen club */}
                  <span
                    aria-hidden
                    className={`hidden h-px shrink-0 self-center bg-charcoal transition-[width] duration-500 ease-out lg:block ${
                      on ? "w-10" : "w-0 group-hover:w-4"
                    }`}
                  />
                  <span className="whitespace-nowrap font-serif text-[clamp(1.5rem,2.6vw,2.5rem)] leading-[1.18]">
                    {c.title}
                  </span>
                  <sup className="text-[11px] tabular-nums">{c.items.length}</sup>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* The chosen club */}
      <div
        ref={panel}
        id="club-panel"
        role="tabpanel"
        aria-labelledby={`club-tab-${club.slug}`}
        className="min-w-0 lg:col-span-7 lg:border-l lg:border-charcoal/10 lg:pl-16"
      >
        <p data-panel-item className="text-[11px] font-medium uppercase tracking-[0.28em] text-olive">
          {club.label}
        </p>
        <p data-panel-item className="mt-5 max-w-xl text-[16px] leading-relaxed text-charcoal/75">
          {club.summary}
        </p>

        <dl data-panel-item className="mt-8 flex flex-wrap gap-x-12 gap-y-4">
          {[
            ["From", club.from !== null ? formatAed(club.from) : "On request"],
            ["Session", club.duration],
            ["Packages", club.maxSessions > 1 ? `Up to ${club.maxSessions} sessions` : "Single sessions"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[10.5px] uppercase tracking-[0.2em] text-charcoal/50">{k}</dt>
              <dd className="mt-1.5 text-[15px]">{v}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-10">
          {club.items.map((p, i) => (
            <li key={p.slug} data-panel-item className="border-t border-charcoal/15">
              <Link
                href={`/shop/${p.slug}`}
                className="group grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-4 py-4 transition-colors hover:bg-charcoal/[0.03] sm:grid-cols-[2.5rem_1fr_auto_1.25rem]"
              >
                <span className="text-[11px] tabular-nums tracking-[0.12em] text-charcoal/40">{pad(i + 1)}</span>
                <span className="min-w-0">
                  <span className="block font-serif text-[clamp(1.15rem,1.6vw,1.45rem)] leading-[1.25] transition-transform duration-500 ease-out group-hover:translate-x-1.5">
                    {p.name}
                  </span>
                  <span className="mt-1 block truncate text-[13px] text-charcoal/55">{p.tagline}</span>
                </span>
                <span className="text-right text-[13px] tabular-nums text-charcoal/80">{priceLine(p)}</span>
                <span
                  aria-hidden
                  className="hidden text-charcoal/40 transition-all duration-500 group-hover:translate-x-1 group-hover:text-charcoal sm:block"
                >
                  &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div data-panel-item className="mt-0 flex flex-wrap border-t border-charcoal/15 pt-8 items-center gap-x-10 gap-y-4">
          <Link
            href={`/book?treatment=${club.slug}`}
            className="inline-flex items-center bg-charcoal px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink"
          >
            Book a consultation
          </Link>
          <Link
            href={`/treatments/${club.slug}`}
            className="text-[12px] font-medium uppercase tracking-[0.18em] underline decoration-charcoal/30 underline-offset-[6px] transition-colors hover:decoration-charcoal"
          >
            About the {club.title}
          </Link>
        </div>
      </div>
    </div>
  );
}
