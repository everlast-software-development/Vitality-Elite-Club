/*
 * About page content.
 * PLACEHOLDER: team names, portraits and the registration line must be replaced
 * with real, verified details before launch. Do not publish invented credentials.
 */

export const story = {
  quote: "Good care takes time. Everything we do starts from there.",
  paragraphs: [
    "Vitality Elite Club began with a frustration many of us share: wellness that feels rushed, transactional, or built on promises the science can't yet support.",
    "We wanted something different — a clinic where the first appointment is a conversation, where recommendations are made only when they're right for you, and where you see the same people each time you visit.",
    "We're interested in longevity because we're interested in living well. That means being honest about what is established, what is emerging and what is still unknown — and keeping your wider health, not a single treatment, at the centre of every plan.",
  ],
};

export const beliefs = [
  {
    title: "Time, not throughput",
    body: "Longer appointments, unhurried consultations, and a team with the space to listen properly.",
  },
  {
    title: "Honest about evidence",
    body: "We explain what research shows and where it is still developing, so you can make informed choices.",
  },
  {
    title: "Safety before everything",
    body: "Every treatment is assessed, prescribed and administered within clear clinical protocols.",
  },
  {
    title: "Care that continues",
    body: "Your plan is reviewed as your needs change, with the same clinicians who know your history.",
  },
];

export const standards = [
  "Every treatment begins with a medical consultation and health assessment.",
  "Infusions are prescribed by a registered prescriber and administered by trained clinicians.",
  "Sterile, single-use equipment and pharmacy-sourced ingredients.",
  "Monitoring during every treatment, with clear aftercare and follow-up.",
  "Confidential, securely held clinical records.",
  "If a treatment isn't right for you, we'll tell you — and suggest what may help instead.",
];

/** PLACEHOLDER: confirm regulator and registration details with the business. */
export const registration = "Regulatory registration details to be confirmed.";

export type TeamMember = { role: string; name: string; body: string; image?: string };

/** PLACEHOLDER: replace names and add consented portraits (public/images/team-*.jpg). */
export const team: TeamMember[] = [
  {
    role: "Medical Director",
    name: "Name to be confirmed",
    body: "Leads our clinical governance, treatment protocols and prescribing standards.",
  },
  {
    role: "Lead Nurse",
    name: "Name to be confirmed",
    body: "Oversees every infusion, from preparation and monitoring to aftercare.",
  },
  {
    role: "Clinical Pharmacist",
    name: "Name to be confirmed",
    body: "Reviews formulations, sourcing and interactions with your existing medicines.",
  },
  {
    role: "Guest Experience",
    name: "Name to be confirmed",
    body: "Your first point of contact — scheduling, membership and everything in between.",
  },
];
