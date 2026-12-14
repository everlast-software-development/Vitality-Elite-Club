/*
 * About page content.
 * PLACEHOLDER: team names, portraits and the registration line must be replaced
 * with real, verified details before launch. Do not publish invented credentials.
 */

/* Story, mission and vision from the About page of vitalityeliteclub.com. */
export const story = {
  quote: "True wellness goes beyond routine health — it is a lifestyle of energy, balance and vitality.",
  paragraphs: [
    "At Vitality Elite Club, our club is a sanctuary for individuals who seek premium care, personalised attention and transformative results.",
    "We combine advanced medical expertise, state-of-the-art IV therapies and holistic wellness programmes to ensure every member feels empowered, rejuvenated and confident.",
    "Whether your goal is to boost immunity, enhance energy, glow from within or achieve overall wellbeing, we provide tailored solutions designed just for you.",
  ],
};

export const beliefs = [
  {
    title: "Our mission",
    body: "To deliver a unique wellness experience that merges science, luxury and lifestyle, helping members achieve their healthiest, most vibrant selves.",
  },
  {
    title: "Our vision",
    body: "To be the leading wellness club that inspires, energises and transforms lives, making elite health accessible to those who value quality and results.",
  },
  {
    title: "Tailored to you",
    body: "Every plan starts with a personalised consultation to understand your goals and check for any contraindications.",
  },
  {
    title: "Safety and comfort first",
    body: "Treatments are administered by licensed professionals using medical-grade protocols and sterile techniques.",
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

export const registration = "Vitality Elite Club is operated by Everlast Wellness Medical Center, Abu Dhabi.";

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
    body: "Your first point of contact — scheduling, treatments and everything in between.",
  },
];
