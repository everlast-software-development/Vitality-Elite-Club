export type MembershipTier = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: string;
  shot: string;
  image?: string;
  featured?: boolean;
  access: string;
  benefits: string[];
};

export const membershipTiers: MembershipTier[] = [
  {
    slug: "member",
    image: "/images/membership-member.jpg",
    name: "Member",
    tagline: "A considered beginning",
    description:
      "For those starting a regular rhythm of care, with clinical guidance from the first visit.",
    price: "Price to be confirmed",
    shot: "Quiet reading corner, linen and dried flowers, warm afternoon light",
    access: "One infusion each month",
    benefits: [
      "Annual wellness consultation",
      "Priority booking windows",
      "Member pricing on additional treatments",
      "Access to member events",
    ],
  },
  {
    slug: "founder",
    image: "/images/membership-founder.jpg",
    name: "Founder",
    tagline: "Our most chosen membership",
    description:
      "A fuller programme for those who want structure, continuity and a dedicated clinical lead.",
    price: "Price to be confirmed",
    shot: "Private treatment suite, sculptural lamp, olive-toned textiles",
    featured: true,
    access: "Two infusions each month, including NAD+",
    benefits: [
      "Bi-annual consultation and blood panel",
      "Named clinical lead",
      "Guest pass each quarter",
      "Founder rate held for life of membership",
      "Private suite when available",
    ],
  },
  {
    slug: "executive",
    image: "/images/membership-executive.jpg",
    name: "Executive",
    tagline: "Care that fits your life",
    description:
      "Unhurried, flexible and discreet — designed around demanding schedules and frequent travel.",
    price: "Price to be confirmed",
    shot: "Evening city view from a calm, minimal private lounge",
    access: "Tailored treatment allowance",
    benefits: [
      "Quarterly consultation and blood panel",
      "Concierge scheduling",
      "In-residence treatments where clinically appropriate",
      "Two guest passes each quarter",
      "Private suite as standard",
    ],
  },
];

/** A cell is either included/not included, or a short description. */
export type ComparisonValue = boolean | string;

export const comparison: { group: string; rows: { label: string; values: [ComparisonValue, ComparisonValue, ComparisonValue] }[] }[] = [
  {
    group: "Treatments",
    rows: [
      { label: "Monthly infusions", values: ["One", "Two, including NAD+", "Tailored allowance"] },
      { label: "Member pricing on additional treatments", values: [true, true, true] },
      { label: "In-residence treatments", values: [false, false, "Where clinically appropriate"] },
    ],
  },
  {
    group: "Clinical care",
    rows: [
      { label: "Wellness consultation", values: ["Annual", "Bi-annual", "Quarterly"] },
      { label: "Blood panel", values: [false, "Bi-annual", "Quarterly"] },
      { label: "Named clinical lead", values: [false, true, true] },
    ],
  },
  {
    group: "Experience",
    rows: [
      { label: "Priority booking windows", values: [true, true, true] },
      { label: "Concierge scheduling", values: [false, false, true] },
      { label: "Private suite", values: [false, "When available", "As standard"] },
      { label: "Guest passes", values: [false, "One per quarter", "Two per quarter"] },
      { label: "Member events", values: [true, true, true] },
      { label: "Founding rate held for life of membership", values: [false, true, false] },
    ],
  },
];

export const joiningSteps = [
  {
    title: "Consultation",
    body: "Every membership begins with a medical consultation, so we can confirm that our treatments are right for you.",
  },
  {
    title: "Choose your membership",
    body: "We'll recommend the membership that fits your goals and schedule — and tell you if a single treatment would serve you better.",
  },
  {
    title: "Welcome",
    body: "Meet your clinical team, agree your plan and book your first visits at times that suit you.",
  },
  {
    title: "Ongoing review",
    body: "Your plan is reviewed at every consultation and adjusted as your needs change.",
  },
];

/*
 * PLACEHOLDER POLICIES — confirm terms, notice periods and conditions with
 * the business and legal team before launch.
 */
export const membershipFaqs = [
  {
    q: "Do I need a consultation before joining?",
    a: "Yes. Every membership begins with a medical consultation. If our treatments aren't suitable for you, we will tell you before you commit to anything.",
  },
  {
    q: "Is there a minimum term?",
    a: "Memberships have a minimum initial term, after which they continue monthly. Full terms are shared with you before you join.",
  },
  {
    q: "Can I change my membership?",
    a: "Yes. You can move to a different membership as your needs change. Your clinical team will help you decide whether a change makes sense.",
  },
  {
    q: "What happens if I miss a month?",
    a: "Life happens. Please speak to our team — we'll explain how unused treatments are handled and whether your membership can be paused.",
  },
  {
    q: "Can guests use my guest passes for any treatment?",
    a: "Guest passes can be used for a consultation and, where clinically appropriate, a treatment. Every guest has their own medical consultation first.",
  },
  {
    q: "Will I always be treated?",
    a: "Not necessarily. At every visit your clinician will confirm that treatment is still appropriate. Your safety always comes before any membership allowance.",
  },
];
