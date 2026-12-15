/*
 * The IV drip catalogue, as offered on vitalityeliteclub.com. The data itself
 * lives in ./drips.ts; this file holds the types, the clubs and the helpers.
 */

import { drips } from "./drips";
import { site } from "./site";

export type Package = {
  sessions: number;
  /** AED per session within this package. */
  perSession: number;
  /** AED for the whole package. */
  total: number;
  /** The matching product's slug on the online store (everlastwellness.store), where it is bought. */
  store: string;
};

export type Product = {
  slug: string;
  name: string;
  /** Club slugs (see `clubs`); the first is the drip's home club. */
  clubs: string[];
  tagline: string;
  description: string;
  /** AED for a single session (or per session, for bundles sold only as a package). */
  price: number | null;
  /** The previous price, shown struck through. */
  compareAt?: number;
  packages: Package[];
  duration: string;
  ingredients: { name: string; note: string }[];
  benefits: string[];
  idealFor: string[];
  faqs: { q: string; a: string }[];
  image?: string;
  featured?: boolean;
};

export type Club = {
  slug: string;
  title: string;
  label: string;
  summary: string;
  /** Art direction for the photograph this slot needs. */
  shot: string;
  image?: string;
  /** Landscape photo for full-screen use (the homepage showcase), so it fills a wide screen. */
  wide?: {
    src: string;
    position?: string;
    /** Crop on phones and tablets, where only a narrow strip of the photo shows (object-position; with
     *  `mirror`, measured on the unflipped file). The showcase centres the photo on wider screens. */
    phone?: string;
    mirror?: boolean;
  };
};

export const clubs: Club[] = [
  {
    slug: "energy-club",
    title: "Energy Club",
    label: "Signature",
    summary:
      "NAD+ and nutrient infusions for energy, focus and metabolism — our most requested drips.",
    shot: "Close, sunlit detail of an IV line beside linen and a glass of water",
    image: "/images/treatment-nad.jpg",
    wide: { src: "/images/energy-club.png", phone: "74% 50%", position: "50% 30%", mirror: true },
  },
  {
    slug: "recovery-club",
    title: "Recovery Club",
    label: "Restore",
    summary:
      "Immune support, deep hydration and post-surgery recovery, delivered straight to the bloodstream.",
    shot: "Athlete stretching in an airy studio, muted olive and stone palette",
    image: "/images/treatment-recovery.jpg",
    wide: { src: "/images/membership-founder.jpg", phone: "6% 50%", position: "50% 60%" },
  },
  {
    slug: "anti-stress-club",
    title: "Anti-Stress Club",
    label: "Balance",
    summary:
      "A calming blend of B vitamins, magnesium and antioxidants to ease tension and restore balance.",
    shot: "Calm treatment lounge, linen armchair, soft morning window light",
    image: "/images/treatment-vitamin.jpg",
    wide: { src: "/images/anti-stress.jpeg", phone: "73% 50%", position: "50% 35%", mirror: true },
  },
  {
    slug: "inner-defense-club",
    title: "Inner Defense Club",
    label: "Detox",
    summary:
      "Liver and gut-focused infusions that support the body's natural detoxification pathways.",
    shot: "Abstract macro of water and light, warm ivory tones",
    image: "/images/treatment-cellular.jpg",
    wide: { src: "/images/pillar-cellular.jpg", phone: "42% 50%", position: "60% 50%" },
  },
  {
    slug: "core-vitality-club",
    title: "Core Vitality Club",
    label: "Vitality",
    summary:
      "Targeted formulas for men's and women's health, energy and reproductive wellness.",
    shot: "Clinician in conversation with a client across a marble table",
    image: "/images/treatment-personalised.jpg",
    wide: { src: "/images/treatment-personalised.jpg", phone: "60% 50%", position: "50% 45%" },
  },
  {
    slug: "aesthetic-club",
    title: "Aesthetic Club",
    label: "Radiance",
    summary:
      "Skin, hair and nail drips that nourish from within for a brighter, healthier glow.",
    shot: "Soft-focus profile portrait, natural skin, diffused daylight",
    image: "/images/treatment-skin.jpg",
    wide: { src: "/images/aesthetic-glow.jpg", phone: "50% 50%", position: "70% 35%" },
  },
  {
    slug: "fusion-recharge",
    title: "Fusion Recharge",
    label: "NAD+ Combinations",
    summary:
      "NAD+ paired with our targeted drips, as single sessions or three-session bundles.",
    shot: "Glass IV bottle in warm light beside folded linen",
    image: "/images/products/nad-skin-fast-glow-drip.jpg",
    wide: { src: "/images/fusion-recharge.jpg", phone: "20% 50%", position: "30% 50%" },
  },
];

/** Kept for the shop filter, which reads categories by this name. */
export const productCategories = clubs;

export const products: Product[] = drips;

export const featuredProducts = products.filter((p) => p.featured);

/** Live prices from the online store, by store product slug: what it costs now, and its regular price. */
export type StorePrices = Record<string, { price: number; regular: number }>;

/** Every store product the drips are sold as. */
export const storeSlugs = [...new Set(drips.flatMap((p) => p.packages.map((k) => k.store)))];

/**
 * The drips with the store's current prices in place of the ones written in drips.ts. A package the
 * store didn't return keeps its written price, so a store hiccup never empties a price.
 */
export function withStorePrices(list: Product[], prices: StorePrices | null): Product[] {
  if (!prices) return list;
  return list.map((p) => {
    const packages = p.packages.map((k) => {
      const live = prices[k.store];
      if (!live) return k;
      // Per session, to the whole dirham.
      return { ...k, total: live.price, perSession: Math.round(live.price / k.sessions) };
    });
    const single = packages.find((k) => k.sessions === 1);
    const regular = single && prices[single.store]?.regular;
    return {
      ...p,
      packages,
      // A single session's price, or the per-session price for drips sold only as a bundle.
      price: p.price === null ? null : (single?.total ?? packages[0]?.perSession ?? p.price),
      compareAt: single ? (regular && regular > single.total ? regular : undefined) : p.compareAt,
    };
  });
}

/** The online store's page for a package, where it is bought. */
export const storeUrl = (pkg: Package) => `${site.storeHref}/product/${pkg.store}/`;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const getClub = (slug: string) => clubs.find((c) => c.slug === slug);

export const categoryTitle = (slug: string) => getClub(slug)?.title ?? "";

/** Drips whose home club is this one. */
export const productsInClub = (slug: string) => products.filter((p) => p.clubs[0] === slug);

/** Drips listed in this club, including those that also belong to another. */
export const productsListedIn = (slug: string) => products.filter((p) => p.clubs.includes(slug));

const aed = new Intl.NumberFormat("en-AE", { maximumFractionDigits: 2 });

export function formatAed(amount: number) {
  return `AED ${aed.format(amount)}`;
}

export function formatPrice(price: number | null) {
  return price === null ? "Price on request" : formatAed(price);
}

/** "AED 799 / session", or "AED 4,399 · 3 sessions" for package-only bundles. */
export function priceLine(p: Product) {
  if (p.price === null) return "Price on request";
  const single = p.packages.find((k) => k.sessions === 1);
  if (single || !p.packages.length) return `${formatAed(p.price)} / session`;
  const k = p.packages[0];
  return `${formatAed(k.total)} · ${k.sessions} sessions`;
}

/** The same ingredient under its everyday name, so a club's list doesn't repeat itself. */
const INGREDIENT_ALIASES: Record<string, string> = {
  "Ascorbic Acid": "Vitamin C",
  "Selenous Acid": "Selenium",
  "Electrolyte Cocktail": "Electrolytes",
};
/** Carriers rather than actives: left out of a club's key ingredients. */
const CARRIERS = new Set(["Isotonic Solution"]);

/** What a club offers at a glance, read from its drips: prices, session length, packages and the ingredients they share. */
export function clubSummary(slug: string, list: Product[] = products) {
  const items = list.filter((p) => p.clubs.includes(slug));
  const prices = items.map((p) => p.price).filter((n): n is number => n !== null);
  const counts = new Map<string, number>();
  for (const p of items)
    for (const name of new Set(p.ingredients.map((i) => INGREDIENT_ALIASES[i.name] ?? i.name)))
      if (!CARRIERS.has(name)) counts.set(name, (counts.get(name) ?? 0) + 1);
  return {
    items,
    from: prices.length ? Math.min(...prices) : null,
    duration: items[0]?.duration ?? "",
    maxSessions: Math.max(1, ...items.flatMap((p) => p.packages.map((k) => k.sessions))),
    keyIngredients: [...counts].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([name]) => name),
  };
}
