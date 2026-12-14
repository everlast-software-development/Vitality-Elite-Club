"use client";

import { useState } from "react";
import { productCategories, products } from "@/data/products";
import { ProductCard } from "../ProductCard";

/** The full catalogue with category filters. */
export function ShopCatalog() {
  const [active, setActive] = useState<string>("all");
  const shown = active === "all" ? products : products.filter((p) => p.category === active);
  const filters = [{ slug: "all", title: "All" }, ...productCategories];

  return (
    <>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2 border-b border-charcoal/10 pb-8">
        {filters.map((c) => {
          const on = c.slug === active;
          const count = c.slug === "all" ? products.length : products.filter((p) => p.category === c.slug).length;
          return (
            <button
              key={c.slug}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(c.slug)}
              className={`h-10 px-5 text-[12px] uppercase tracking-[0.16em] transition-colors ${
                on ? "bg-charcoal text-ivory" : "border border-charcoal/20 text-charcoal/75 hover:border-charcoal hover:text-charcoal"
              }`}
            >
              {c.title} <span className={on ? "text-ivory/60" : "text-charcoal/40"}>{count}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {shown.length} products shown
      </p>

      <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {shown.map((p) => (
          <li key={p.slug} className="animate-[shop-in_.7s_cubic-bezier(.2,.6,.2,1)_both]">
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </>
  );
}
