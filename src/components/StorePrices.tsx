"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { products, withStorePrices, type StorePrices } from "@/data/products";

const Prices = createContext<StorePrices | null>(null);

/** Hands the store's current prices (read on the server) to the browser-side sections. */
export function StorePricesProvider({ prices, children }: { prices: StorePrices | null; children: ReactNode }) {
  return <Prices.Provider value={prices}>{children}</Prices.Provider>;
}

/** All drips, at the store's current prices. */
export function useProducts() {
  const prices = useContext(Prices);
  return useMemo(() => withStorePrices(products, prices), [prices]);
}
