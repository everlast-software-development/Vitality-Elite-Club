/*
 * PLACEHOLDER catalogue for layout only — names, prices, sizes and copy are
 * stand-ins, and no product has a photograph yet (`image` is left empty so the
 * art-directed placeholder shows). Replace before launch.
 *
 * Descriptions say what a product is, never what it does for health. Any
 * supplement wording must be checked against permitted claims and reviewed by
 * qualified clinicians before it is published.
 */

export type ProductCategory = { slug: string; title: string; summary: string };

export type Product = {
  slug: string;
  name: string;
  category: string;
  /** Short line shown on cards. */
  tagline: string;
  description: string;
  /** Price in GBP; null shows "Price on request". */
  price: number | null;
  size: string;
  details: { label: string; value: string }[];
  /** Photograph under /public; leave empty until real product photography exists. */
  image?: string;
  /** Art direction for the photograph this product needs. */
  shot: string;
  /** Products that must be recommended by a clinician before purchase. */
  clinicianLed?: boolean;
  featured?: boolean;
};

export const productCategories: ProductCategory[] = [
  { slug: "supplements", title: "Supplements", summary: "Daily essentials, chosen with our clinical team." },
  { slug: "testing", title: "At-home testing", summary: "Kits that bring the first step of your assessment home." },
  { slug: "rituals", title: "Rituals", summary: "Small objects for slower, more considered days." },
  { slug: "gifts", title: "Gifts", summary: "Treatments and memberships to give." },
];

const DEFAULT_USE = "Use as directed on the pack, or as advised by your clinician.";

export const products: Product[] = [
  {
    slug: "daily-foundations",
    name: "Daily Foundations",
    category: "supplements",
    tagline: "A daily multinutrient",
    description:
      "A considered daily multinutrient, formulated to be taken alongside a balanced diet. Speak to our team if you take other supplements or medicines.",
    price: 48,
    size: "60 capsules · 30 days",
    details: [
      { label: "How to use", value: DEFAULT_USE },
      { label: "Ingredients", value: "Full ingredient list to be confirmed." },
    ],
    shot: "Amber glass bottle on travertine, soft side light",
    featured: true,
  },
  {
    slug: "magnesium-evening",
    name: "Magnesium Evening",
    category: "supplements",
    tagline: "Magnesium glycinate",
    description:
      "Magnesium in a gentle glycinate form, for the end of the day. Magnesium contributes to normal muscle function.",
    price: 32,
    size: "90 capsules · 45 days",
    details: [
      { label: "How to use", value: DEFAULT_USE },
      { label: "Ingredients", value: "Full ingredient list to be confirmed." },
    ],
    shot: "Frosted glass jar with linen, dusk tones",
    featured: true,
  },
  {
    slug: "nr-precursor",
    name: "NAD+ Precursor",
    category: "supplements",
    tagline: "Nicotinamide riboside",
    description:
      "An oral NAD+ precursor, offered to members following a consultation so it fits around any IV protocol you follow.",
    price: 85,
    size: "60 capsules · 30 days",
    details: [
      { label: "How to use", value: "As advised by your clinician following consultation." },
      { label: "Ingredients", value: "Full ingredient list to be confirmed." },
    ],
    shot: "Matte stone bottle in morning light, minimal",
    clinicianLed: true,
    featured: true,
  },
  {
    slug: "omega-pure",
    name: "Omega Pure",
    category: "supplements",
    tagline: "Omega-3 fish oil",
    description: "A purified omega-3 oil. EPA and DHA contribute to the normal function of the heart.",
    price: 38,
    size: "60 softgels · 30 days",
    details: [
      { label: "How to use", value: DEFAULT_USE },
      { label: "Ingredients", value: "Full ingredient list to be confirmed." },
    ],
    shot: "Golden softgels in a shallow ceramic dish",
  },
  {
    slug: "longevity-blood-kit",
    name: "Longevity Blood Panel",
    category: "testing",
    tagline: "At-home finger-prick kit",
    description:
      "A finger-prick blood collection kit, processed by an accredited laboratory. Your results are reviewed with a clinician on a video call.",
    price: 149,
    size: "1 kit · results reviewed by video",
    details: [
      { label: "What's included", value: "Collection kit, prepaid return, clinician review call." },
      { label: "Turnaround", value: "To be confirmed." },
    ],
    shot: "Neat kit box opened on linen, overhead",
    featured: true,
  },
  {
    slug: "dna-insight-kit",
    name: "DNA Insight",
    category: "testing",
    tagline: "Saliva-based DNA kit",
    description:
      "A saliva collection kit. Results are discussed with a clinician, who will explain what they can and cannot tell you.",
    price: 249,
    size: "1 kit · clinician consultation",
    details: [
      { label: "What's included", value: "Collection kit, prepaid return, consultation." },
      { label: "Turnaround", value: "To be confirmed." },
    ],
    shot: "Slim saliva tube and box, cool morning light",
    clinicianLed: true,
  },
  {
    slug: "hydration-carafe",
    name: "Hydration Carafe",
    category: "rituals",
    tagline: "Hand-blown glass carafe",
    description: "The same hand-blown glass carafe and tumbler we use in our treatment suites.",
    price: 65,
    size: "1 litre · with tumbler",
    details: [
      { label: "Care", value: "Hand wash only." },
      { label: "Material", value: "Borosilicate glass." },
    ],
    shot: "Glass carafe with water and light caustics on stone",
    featured: true,
  },
  {
    slug: "linen-eye-mask",
    name: "Linen Rest Mask",
    category: "rituals",
    tagline: "Washed-linen eye mask",
    description: "A soft washed-linen eye mask, made for the quiet of a long infusion — or a long flight.",
    price: 28,
    size: "One size",
    details: [
      { label: "Care", value: "Machine wash cool." },
      { label: "Material", value: "100% linen." },
    ],
    shot: "Folded oat linen mask on a bed, morning window",
  },
  {
    slug: "gift-card",
    name: "Gift Card",
    category: "gifts",
    tagline: "Any value, any treatment",
    description:
      "A gift towards any treatment, membership or product. Every treatment still begins with a medical consultation.",
    price: null,
    size: "Digital or printed card",
    details: [
      { label: "Validity", value: "To be confirmed." },
      { label: "Delivery", value: "By email, or posted in a linen-bound card." },
    ],
    shot: "Heavy ivory card in a linen envelope, ribbon",
    featured: true,
  },
];

export const featuredProducts = products.filter((p) => p.featured);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const categoryTitle = (slug: string) => productCategories.find((c) => c.slug === slug)?.title ?? "";

export function formatPrice(price: number | null) {
  return price === null ? "Price on request" : `£${price}`;
}
