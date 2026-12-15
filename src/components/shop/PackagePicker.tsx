"use client";

import Link from "next/link";
import { useState } from "react";
import { formatAed, storeUrl, type Product } from "@/data/products";

const button =
  "inline-flex h-12 flex-1 items-center justify-center gap-3 px-7 text-[12px] font-medium uppercase tracking-[0.18em] btn-fill";

/**
 * The drip's session packages as a choice; "Book now" opens the chosen package on the online store.
 * With a single package there is nothing to choose, so the rows are a plain price list.
 */
export function PackagePicker({ product: p }: { product: Product }) {
  const [chosen, setChosen] = useState(0);
  const pkg = p.packages[chosen] ?? p.packages[0];
  const choice = p.packages.length > 1;

  return (
    <>
      <div className="mt-10">
        <p id="packages-label" className="text-[11px] uppercase tracking-[0.22em] text-charcoal/55">
          Sessions &amp; pricing
        </p>
        <ul
          role={choice ? "radiogroup" : undefined}
          aria-labelledby="packages-label"
          className="mt-4 divide-y divide-charcoal/10 border-y border-charcoal/10"
        >
          {p.packages.map((k, i) => {
            const on = i === chosen;
            const row = (
              <>
                <span className="flex items-center gap-4 font-serif text-[22px]">
                  {choice && (
                    <span
                      aria-hidden
                      className={`grid size-[18px] shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                        on ? "border-charcoal" : "border-charcoal/30"
                      }`}
                    >
                      <span
                        className={`size-2 rounded-full bg-charcoal transition-transform duration-300 ${on ? "scale-100" : "scale-0"}`}
                      />
                    </span>
                  )}
                  {k.sessions} {k.sessions === 1 ? "session" : "sessions"}
                </span>
                <span className="text-right">
                  <span className="font-serif text-[22px]">{formatAed(k.total)}</span>
                  {k.sessions === 1 && p.compareAt && (
                    <s className="ml-2 text-[14px] text-charcoal/40">{formatAed(p.compareAt)}</s>
                  )}
                  {k.sessions > 1 && (
                    <span className="block text-[13px] text-charcoal/55">{formatAed(k.perSession)} per session</span>
                  )}
                </span>
              </>
            );
            const layout = "flex w-full flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5 text-left";
            return (
              <li key={k.sessions} role={choice ? "none" : undefined}>
                {choice ? (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setChosen(i)}
                    className={`${layout} transition-opacity duration-300 ${on ? "" : "opacity-60 hover:opacity-100"}`}
                  >
                    {row}
                  </button>
                ) : (
                  <div className={layout}>{row}</div>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-[13px] text-charcoal/55">Session time: {p.duration} · At our clinic</p>
      </div>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a href={storeUrl(pkg)} className={`${button} bg-charcoal text-ivory`}>
          Book now
          <span aria-hidden>↗</span>
        </a>
        <Link
          href={`/contact?subject=shop&product=${p.slug}`}
          className={`${button} border border-charcoal/30 text-charcoal`}
        >
          Ask a question
        </Link>
      </div>
      <p className="mt-4 text-[13px] text-charcoal/55">
        {choice ? `${pkg.sessions} ${pkg.sessions === 1 ? "session" : "sessions"}, ` : ""}checkout on our secure online
        store, everlastwellness.store.
      </p>
    </>
  );
}
