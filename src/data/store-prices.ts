import { cacheLife, cacheTag } from "next/cache";
import { products, storeSlugs, withStorePrices, type StorePrices } from "./products";
import { site } from "./site";

/**
 * The drips' current prices, read from the online store (WooCommerce Store API, public, no key).
 *
 * Cached: pages are built with these prices, and every 15 minutes the next visit refreshes them in
 * the background, so a price changed in the store shows here within about 15 minutes. If the store
 * can't be reached, the result is `null` (the prices written in drips.ts stand in) and it is retried
 * a minute later instead.
 */
export async function getStorePrices(): Promise<StorePrices | null> {
  "use cache";
  cacheTag("store-prices");
  try {
    const url = `${site.storeHref}/wp-json/wc/store/v1/products?per_page=100&slug=${storeSlugs.join(",")}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`Store answered ${res.status}`);
    const items: { slug: string; prices: { price: string; regular_price: string; currency_minor_unit: number } }[] =
      await res.json();
    const prices: StorePrices = {};
    for (const it of items) {
      const unit = 10 ** it.prices.currency_minor_unit;
      prices[it.slug] = { price: Number(it.prices.price) / unit, regular: Number(it.prices.regular_price) / unit };
    }
    cacheLife({ stale: 300, revalidate: 900, expire: 86400 });
    return prices;
  } catch (error) {
    console.warn("[store-prices] Using the written prices; the store could not be read:", error);
    cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
    return null;
  }
}

/** All drips, at the store's current prices. */
export async function getLiveProducts() {
  return withStorePrices(products, await getStorePrices());
}
