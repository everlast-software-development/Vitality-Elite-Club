import { clubs, productsInClub } from "./products";

export type Treatment = { slug: string; name: string; duration: string };

export type TreatmentCategory = {
  slug: string;
  title: string;
  label: string;
  summary: string;
  /** Art direction for the photograph this slot needs. */
  shot: string;
  image?: string;
  /** Landscape photo for full-screen use. */
  wide?: { src: string; position?: string; mirror?: boolean };
  treatments: Treatment[];
};

/*
 * Treatment categories are the clubs from vitalityeliteclub.com. Each lists the
 * drips whose home club it is; every drip has its own page under /shop.
 */
export const treatmentCategories: TreatmentCategory[] = clubs.map((c) => ({
  ...c,
  treatments: productsInClub(c.slug).map((p) => ({ slug: p.slug, name: p.name, duration: p.duration })),
}));

/** Where each treatment's full page lives. */
export const treatmentHref = (slug: string) => `/shop/${slug}`;

/** The homepage grid card that opens out into the full-screen IV Therapy showcase. */
export const EXPAND_FROM = "aesthetic-club";
