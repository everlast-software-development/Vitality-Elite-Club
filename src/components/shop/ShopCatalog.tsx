"use client";

import { useEffect, useRef, useState } from "react";
import { productCategories, products, productsListedIn } from "@/data/products";
import { useProducts } from "../StorePrices";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { ProductCard } from "../ProductCard";

const ALL = "all";
const filters = [
  { slug: ALL, title: "All drips", count: products.length },
  ...productCategories
    .map((c) => ({ slug: c.slug, title: c.title, count: productsListedIn(c.slug).length }))
    .filter((c) => c.count > 0),
];

/**
 * Every drip as a product card, with a row of club filters on top ("All" by default).
 * `/shop#energy-club` opens with that club selected.
 */
export function ShopCatalog() {
  const [active, setActive] = useState(ALL);
  const grid = useRef<HTMLUListElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const live = useProducts();
  const items = active === ALL ? live : live.filter((p) => p.clubs.includes(active));

  // Open the club named in the address (#slug), and follow it if it changes.
  useEffect(() => {
    const fromHash = () => {
      const slug = window.location.hash.slice(1);
      if (filters.some((f) => f.slug === slug)) setActive(slug);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const choose = (slug: string) => {
    setActive(slug);
    window.history.replaceState(null, "", slug === ALL ? window.location.pathname : `#${slug}`);
  };

  // On phones the filters are a sideways strip: keep the chosen one in view (the strip only, never the page).
  useEffect(() => {
    const el = strip.current;
    const on = el?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (!el || !on || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({ left: on.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: "smooth" });
  }, [active]);

  // The cards settle in, row by row, whenever the filter changes.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-card]",
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.05, clearProps: "transform" },
        );
      });
    },
    { scope: grid, dependencies: [active] },
  );

  return (
    <div className="border-t border-charcoal/10 pt-8">
      {/* Club filters */}
      <div
        ref={strip}
        role="group"
        aria-label="Filter by club"
        className="relative -mx-6 flex gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:-mx-0 md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {filters.map((f) => {
          const on = f.slug === active;
          return (
            <button
              key={f.slug}
              type="button"
              aria-pressed={on}
              onClick={() => choose(f.slug)}
              className={`inline-flex h-10 shrink-0 items-center gap-2 border px-4 text-[12px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                on
                  ? "border-charcoal bg-charcoal text-ivory"
                  : "border-charcoal/20 text-charcoal/70 hover:border-charcoal/60 hover:text-charcoal"
              }`}
            >
              {f.title}
              <span className={`tabular-nums ${on ? "text-ivory/60" : "text-charcoal/40"}`}>{f.count}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-8 text-[13px] text-charcoal/55" aria-live="polite">
        Showing {items.length} {items.length === 1 ? "drip" : "drips"}
      </p>

      {/* Every drip */}
      <ul ref={grid} className="mt-6 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((p) => (
          <li key={p.slug} data-card>
            <ProductCard product={p} sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" />
          </li>
        ))}
      </ul>
    </div>
  );
}
