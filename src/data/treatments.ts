export type Treatment = { slug: string; name: string; duration: string };

export type TreatmentCategory = {
  slug: string;
  title: string;
  label: string;
  summary: string;
  /** Art direction for the photograph this slot needs. */
  shot: string;
  image?: string;
  treatments: Treatment[];
};

/*
 * Descriptions are deliberately factual and free of efficacy claims.
 * Clinical copy must be reviewed by qualified clinicians before launch.
 */
export const treatmentCategories: TreatmentCategory[] = [
  {
    slug: "nad-therapy",
    image: "/images/treatment-nad.jpg",
    title: "NAD+ Therapy",
    label: "Signature",
    summary:
      "Intravenous NAD+, a coenzyme found in every cell and central to how the body produces energy. Delivered slowly, under clinical supervision.",
    shot: "Close, sunlit detail of an IV line beside linen and a glass of water",
    treatments: [
      { slug: "nad-essential", name: "NAD+ Essential", duration: "2 – 3 hours" },
      { slug: "nad-restore", name: "NAD+ Restore", duration: "3 – 4 hours" },
      { slug: "nad-maintenance", name: "NAD+ Maintenance", duration: "1.5 – 2 hours" },
    ],
  },
  {
    slug: "iv-vitamin-therapy",
    image: "/images/treatment-vitamin.jpg",
    title: "IV Vitamin Therapy",
    label: "Replenish",
    summary:
      "Vitamins, minerals and fluids blended to a clinician-led protocol, for those whose consultation suggests they may benefit.",
    shot: "Calm treatment lounge, linen armchair, soft morning window light",
    treatments: [
      { slug: "vitamin-c", name: "High-Dose Vitamin C", duration: "45 – 60 min" },
      { slug: "myers-cocktail", name: "Myers' Infusion", duration: "45 min" },
      { slug: "hydration", name: "Hydration Drip", duration: "30 – 45 min" },
    ],
  },
  {
    slug: "cellular-wellness",
    image: "/images/treatment-cellular.jpg",
    title: "Cellular Wellness",
    label: "Foundations",
    summary:
      "Protocols built around the building blocks of cellular health, informed by your history, goals and baseline testing.",
    shot: "Abstract macro of water and light, warm ivory tones",
    treatments: [
      { slug: "glutathione", name: "Glutathione", duration: "20 – 30 min" },
      { slug: "nad-glutathione", name: "NAD+ & Glutathione", duration: "2.5 – 3 hours" },
      { slug: "baseline-bloods", name: "Baseline Blood Panel", duration: "20 min" },
    ],
  },
  {
    slug: "recovery-performance",
    image: "/images/treatment-recovery.jpg",
    title: "Recovery & Performance",
    label: "Restore",
    summary:
      "Considered support around training, travel and demanding schedules, planned with you rather than prescribed to you.",
    shot: "Athlete stretching in an airy studio, muted olive and stone palette",
    treatments: [
      { slug: "recovery", name: "Recovery Infusion", duration: "45 – 60 min" },
      { slug: "jet-lag", name: "Travel Reset", duration: "45 min" },
      { slug: "amino-blend", name: "Amino Blend", duration: "45 min" },
    ],
  },
  {
    slug: "skin-beauty",
    image: "/images/treatment-skin.jpg",
    title: "Skin & Beauty",
    label: "Radiance",
    summary:
      "Nutrient infusions that complement — never replace — a thoughtful skincare and lifestyle routine.",
    shot: "Soft-focus profile portrait, natural skin, diffused daylight",
    treatments: [
      { slug: "glow", name: "Glow Infusion", duration: "45 min" },
      { slug: "biotin", name: "Biotin & Zinc", duration: "30 min" },
    ],
  },
  {
    slug: "personalised-iv",
    image: "/images/treatment-personalised.jpg",
    title: "Personalised IV Therapy",
    label: "Bespoke",
    summary:
      "Formulated for you following consultation and, where appropriate, blood testing — reviewed by our clinicians at every visit.",
    shot: "Clinician in conversation with a client across a marble table",
    treatments: [
      { slug: "bespoke-consultation", name: "Bespoke Consultation", duration: "45 min" },
      { slug: "bespoke-infusion", name: "Bespoke Infusion", duration: "Varies" },
    ],
  },
];

/** The homepage grid card that opens out into the full-screen IV Therapy showcase. */
export const EXPAND_FROM = "skin-beauty";
