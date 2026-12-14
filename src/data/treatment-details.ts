/*
 * Detail-page content for each treatment category.
 *
 * IMPORTANT — clinical review required before launch.
 * Copy is deliberately conservative: it describes what each treatment is and
 * the current state of evidence, and makes no efficacy claims. Evidence levels
 * and references must be checked and approved by the clinical team.
 */

export type EvidenceLevel = "Established" | "Emerging" | "Limited";

export type Benefit = {
  title: string;
  body: string;
  evidence: EvidenceLevel;
};

export type Reference = {
  authors: string;
  title: string;
  source: string;
  year: number;
};

export type TreatmentDetail = {
  headline: string;
  intro: string;
  overview: string[];
  ingredients: { name: string; note: string }[];
  benefits: Benefit[];
  suitableFor: string[];
  /** Category-specific cautions, shown alongside the shared list. */
  cautions?: string[];
  deliveredBy: string;
  durationSummary: string;
  references?: Reference[];
  secondaryImage: string;
};

const nadReferences: Reference[] = [
  {
    authors: "Covarrubias A. J., Perrone R., Grozio A., Verdin E.",
    title: "NAD+ metabolism and its roles in cellular processes during ageing",
    source: "Nature Reviews Molecular Cell Biology",
    year: 2021,
  },
  {
    authors: "Rajman L., Chwalek K., Sinclair D. A.",
    title: "Therapeutic potential of NAD-boosting molecules: the in vivo evidence",
    source: "Cell Metabolism",
    year: 2018,
  },
  {
    authors: "Grant R., Berg J., Mestayer R., et al.",
    title:
      "A pilot study investigating changes in the human plasma and urine NAD+ metabolome during a 6 hour intravenous infusion of NAD+",
    source: "Frontiers in Aging Neuroscience",
    year: 2019,
  },
];

export const treatmentDetails: Record<string, TreatmentDetail> = {
  "nad-therapy": {
    headline: "NAD+, delivered with care.",
    intro:
      "Our signature treatment. A slow, clinician-supervised intravenous infusion of NAD+, a coenzyme present in every cell of the body.",
    overview: [
      "NAD+ (nicotinamide adenine dinucleotide) is essential to metabolism — it helps the body turn nutrients into usable energy — and is involved in a number of cellular maintenance and repair processes.",
      "Research shows that NAD+ levels tend to decline with age, which has made it one of the most closely studied molecules in longevity science. Much of that research is still at an early stage, particularly in humans, and we are careful to explain what is known and what is not.",
      "Infusions are given slowly, over several hours, in a private suite. The rate is adjusted for your comfort throughout, and a clinician is with you from start to finish.",
    ],
    ingredients: [
      { name: "NAD+", note: "Nicotinamide adenine dinucleotide, pharmaceutical grade, dosed by your prescriber." },
      { name: "Sterile saline", note: "Carrier solution, allowing a slow and controlled infusion rate." },
    ],
    benefits: [
      {
        title: "Supporting cellular energy metabolism",
        body: "NAD+ is a central coenzyme in the pathways cells use to produce energy. Whether IV infusion meaningfully changes these processes in healthy adults has not yet been established in large trials.",
        evidence: "Emerging",
      },
      {
        title: "Raising circulating NAD+ levels",
        body: "Small pilot studies have measured changes in blood NAD+ and its metabolites during and after infusion. How long these changes last, and what they mean for health, is still being studied.",
        evidence: "Emerging",
      },
      {
        title: "Healthy ageing",
        body: "Laboratory and animal research links NAD+ to several processes associated with ageing. These findings have not yet been confirmed by robust human outcome studies.",
        evidence: "Limited",
      },
    ],
    suitableFor: [
      "Adults in good general health who are interested in a considered approach to healthy ageing",
      "Those who can comfortably set aside two to four hours for an infusion",
      "Clients whose medical consultation confirms there is no reason to avoid treatment",
    ],
    cautions: [
      "Some people experience temporary flushing, chest tightness, nausea or cramping during infusion — usually eased by slowing the rate",
    ],
    durationSummary: "2 – 4 hours",
    deliveredBy: "Prescribed by a qualified prescriber; administered by a registered nurse",
    references: nadReferences,
    secondaryImage: "/images/pillar-cellular.jpg",
  },

  "iv-vitamin-therapy": {
    headline: "Replenish, considered.",
    intro:
      "Vitamins, minerals and fluids, blended to a clinician-led protocol and delivered intravenously for those whose consultation suggests they may benefit.",
    overview: [
      "Intravenous delivery allows certain vitamins and minerals to reach the bloodstream directly, bypassing digestion. For some nutrients, such as vitamin C, this produces much higher blood levels than oral supplements can.",
      "For most healthy people, a balanced diet provides what the body needs, and higher blood levels do not automatically mean better health. We therefore recommend IV vitamin therapy only after a consultation, and sometimes recommend against it.",
      "Infusions typically take under an hour, in a calm, private lounge.",
    ],
    ingredients: [
      { name: "Vitamin C", note: "Ascorbic acid; high-dose options require a G6PD screening test first." },
      { name: "B vitamins", note: "B-complex and B12, which support normal energy-yielding metabolism." },
      { name: "Magnesium & calcium", note: "Minerals involved in normal muscle and nerve function." },
      { name: "Fluids", note: "Sterile saline or balanced electrolyte solution." },
    ],
    benefits: [
      {
        title: "Correcting a diagnosed deficiency",
        body: "Where blood tests show a deficiency, replacing that nutrient — sometimes intravenously — is standard clinical practice.",
        evidence: "Established",
      },
      {
        title: "Higher blood levels of vitamin C",
        body: "Intravenous vitamin C achieves plasma concentrations far above those possible orally. The health significance of this in people who are not deficient is not established.",
        evidence: "Established",
      },
      {
        title: "General wellbeing and energy",
        body: "Many clients report feeling refreshed after an infusion, but controlled studies of IV nutrient blends in healthy adults are few, and some have found no clear difference from placebo.",
        evidence: "Limited",
      },
    ],
    suitableFor: [
      "Adults with a confirmed or suspected nutrient deficiency, following assessment",
      "Those who have difficulty absorbing nutrients orally, where clinically appropriate",
      "Clients who understand the current evidence and wish to proceed after consultation",
    ],
    cautions: ["High-dose vitamin C is not suitable for people with G6PD deficiency or a history of kidney stones"],
    durationSummary: "30 – 60 minutes",
    deliveredBy: "Prescribed by a qualified prescriber; administered by a registered nurse",
    references: [
      {
        authors: "Padayatty S. J., Sun H., Wang Y., et al.",
        title: "Vitamin C pharmacokinetics: implications for oral and intravenous use",
        source: "Annals of Internal Medicine",
        year: 2004,
      },
      {
        authors: "Gaby A. R.",
        title: "Intravenous nutrient therapy: the “Myers' cocktail”",
        source: "Alternative Medicine Review",
        year: 2002,
      },
      {
        authors: "Ali A., Njike V. Y., Northrup V., et al.",
        title: "Intravenous micronutrient therapy (Myers' cocktail) for fibromyalgia: a placebo-controlled pilot study",
        source: "Journal of Alternative and Complementary Medicine",
        year: 2009,
      },
    ],
    secondaryImage: "/images/membership-member.jpg",
  },

  "cellular-wellness": {
    headline: "Begin with the foundations.",
    intro:
      "Protocols built around the building blocks of cellular health, informed by your history, your goals and, where appropriate, baseline blood testing.",
    overview: [
      "Cellular wellness starts with understanding where you are. Many clients begin with a baseline blood panel, reviewed with a clinician, before deciding on any treatment.",
      "Where treatment is appropriate, protocols may combine NAD+ with glutathione — an antioxidant the body makes naturally and which plays a role in protecting cells from oxidative stress.",
      "Plans are reviewed regularly, and we will always tell you if we think lifestyle changes would serve you better than an infusion.",
    ],
    ingredients: [
      { name: "Glutathione", note: "A naturally occurring antioxidant made from three amino acids." },
      { name: "NAD+", note: "Included in combined protocols, dosed by your prescriber." },
      { name: "Baseline blood panel", note: "Optional testing to inform your plan, reviewed with a clinician." },
    ],
    benefits: [
      {
        title: "A clearer picture of your health",
        body: "Blood testing, interpreted by a clinician, can identify deficiencies or issues that are worth addressing — with or without IV therapy.",
        evidence: "Established",
      },
      {
        title: "Antioxidant support",
        body: "Glutathione is central to the body's antioxidant defences. Evidence that intravenous glutathione improves health outcomes in healthy adults is limited.",
        evidence: "Limited",
      },
      {
        title: "Combined NAD+ protocols",
        body: "Research into NAD+ and cellular processes is active but early. Combined protocols are offered on the basis of clinical judgement, not proven outcomes.",
        evidence: "Emerging",
      },
    ],
    suitableFor: [
      "Adults who want to understand their health in more detail before choosing a treatment",
      "Those interested in a structured, reviewed programme rather than one-off infusions",
      "Clients whose consultation confirms treatment is appropriate",
    ],
    durationSummary: "20 minutes – 3 hours",
    deliveredBy: "Clinician-led consultation; infusions administered by a registered nurse",
    references: [nadReferences[0]],
    secondaryImage: "/images/treatment-personalised.jpg",
  },

  "recovery-performance": {
    headline: "Recover with intention.",
    intro:
      "Considered support around training, travel and demanding schedules — planned with you, rather than prescribed to you.",
    overview: [
      "Rest, sleep, nutrition and hydration remain the foundations of recovery. Our recovery treatments are designed to sit alongside those fundamentals, not replace them.",
      "Options include fluid and electrolyte replacement, amino acid blends and magnesium, chosen after a discussion of your training load, travel and health history.",
      "Athletes subject to anti-doping rules should note that IV infusions above certain volumes are restricted. Please tell us at consultation so we can advise accordingly.",
    ],
    ingredients: [
      { name: "Fluids & electrolytes", note: "Balanced solutions to support rehydration." },
      { name: "Amino acids", note: "Building blocks of protein, in a blend set by your prescriber." },
      { name: "Magnesium", note: "Contributes to normal muscle function." },
      { name: "B vitamins", note: "Support normal energy-yielding metabolism." },
    ],
    benefits: [
      {
        title: "Rehydration",
        body: "IV fluids are an established way to rehydrate when oral intake is not possible or sufficient. For most healthy people, drinking fluids is equally effective.",
        evidence: "Established",
      },
      {
        title: "Recovery after exertion or travel",
        body: "Evidence that IV nutrient therapy speeds recovery in healthy, well-nourished adults is limited. We offer it as part of a broader recovery plan.",
        evidence: "Limited",
      },
    ],
    suitableFor: [
      "Active adults and frequent travellers in good general health",
      "Those who want structured support alongside training and rest",
      "Clients whose consultation confirms treatment is appropriate",
    ],
    cautions: ["Athletes in tested sport must check anti-doping rules on IV infusions before treatment"],
    durationSummary: "45 – 60 minutes",
    deliveredBy: "Prescribed by a qualified prescriber; administered by a registered nurse",
    secondaryImage: "/images/pillar-energy.jpg",
  },

  "skin-beauty": {
    headline: "Radiance, from the inside.",
    intro:
      "Nutrient infusions designed to complement — never replace — a thoughtful skincare, sleep and nutrition routine.",
    overview: [
      "Healthy skin depends on many things: genetics, sun protection, sleep, nutrition and good skincare. Nutrients such as vitamin C, biotin and zinc play roles in normal skin, hair and nail health.",
      "We do not offer infusions for skin lightening, and we do not claim that any infusion will change the appearance of your skin. If a nutrient deficiency is affecting your skin or hair, we will help you identify and address it.",
    ],
    ingredients: [
      { name: "Vitamin C", note: "Contributes to normal collagen formation for the normal function of skin." },
      { name: "Biotin", note: "Contributes to the maintenance of normal skin and hair." },
      { name: "Zinc", note: "Contributes to the maintenance of normal skin, hair and nails." },
    ],
    benefits: [
      {
        title: "Addressing deficiencies that affect skin and hair",
        body: "Where a deficiency is identified, correcting it is an established part of care. In people who are not deficient, the benefit of extra intake is not established.",
        evidence: "Established",
      },
      {
        title: "Visible skin outcomes",
        body: "There is little robust evidence that IV nutrient infusions improve skin appearance in healthy adults. We will be honest with you about this at consultation.",
        evidence: "Limited",
      },
    ],
    suitableFor: [
      "Adults who want to support skin and hair health alongside an established routine",
      "Those with a suspected deficiency affecting skin, hair or nails, following assessment",
    ],
    durationSummary: "30 – 45 minutes",
    deliveredBy: "Prescribed by a qualified prescriber; administered by a registered nurse",
    references: [
      {
        authors: "Sonthalia S., Daulatabad D., Sarkar R.",
        title: "Glutathione as a skin whitening agent: facts, myths, evidence and controversies",
        source: "Indian Journal of Dermatology, Venereology and Leprology",
        year: 2016,
      },
    ],
    secondaryImage: "/images/pillar-ageing.jpg",
  },

  "personalised-iv": {
    headline: "Formulated for you.",
    intro:
      "A bespoke infusion, formulated following consultation and, where appropriate, blood testing — and reviewed by our clinicians at every visit.",
    overview: [
      "Personalised IV therapy begins with a longer consultation. We review your medical history, current medications, lifestyle and goals, and discuss whether testing would be useful.",
      "If an infusion is appropriate, your prescriber formulates it specifically for you. If it is not, we will say so, and suggest what may help instead.",
      "Your plan is reviewed at each visit, so it can change as your needs do.",
    ],
    ingredients: [
      { name: "Formulated individually", note: "Ingredients and doses are chosen by your prescriber following consultation." },
      { name: "Blood testing", note: "Recommended where results would change the plan." },
    ],
    benefits: [
      {
        title: "Care built around your results",
        body: "Tailoring treatment to an individual's assessed needs is a core principle of good clinical practice.",
        evidence: "Established",
      },
      {
        title: "Outcomes of bespoke infusions",
        body: "Because each formulation is individual, there is no single body of evidence for bespoke infusions. Your prescriber will discuss the evidence for each component with you.",
        evidence: "Limited",
      },
    ],
    suitableFor: [
      "Adults who want a fully individual approach, led by a clinician",
      "Those with specific goals or medical considerations that standard protocols do not suit",
    ],
    durationSummary: "Varies — set at consultation",
    deliveredBy: "Bespoke prescription by a qualified prescriber; administered by a registered nurse",
    secondaryImage: "/images/pillar-personalised.jpg",
  },
};

/** Shared across all IV treatments. Reviewed by clinicians before launch. */
export const sharedCautions = [
  "Pregnancy or breastfeeding",
  "Heart, kidney or liver conditions",
  "Certain medications, including some blood thinners and blood pressure medicines",
  "Known allergy to any ingredient",
  "A history of fainting or difficulty with needles — please tell us, as we can often help",
];

export const consultationSteps = [
  {
    title: "Medical consultation",
    body: "A private appointment with a clinician to review your health history, medications, lifestyle and goals.",
  },
  {
    title: "Assessment",
    body: "Routine observations and, where useful, blood tests. If a treatment isn't suitable, we'll tell you.",
  },
  {
    title: "Your plan",
    body: "If appropriate, a qualified prescriber agrees a treatment plan with you, explaining the evidence and any risks.",
  },
  {
    title: "Treatment & aftercare",
    body: "Treatments are given in a private suite with a clinician present, followed by aftercare advice and a review.",
  },
];

export const safetyNotes = [
  "Every treatment requires a medical consultation first",
  "All infusions are prescribed by a qualified prescriber",
  "Administered by registered clinicians trained in IV therapy",
  "Single-use, sterile equipment and pharmaceutical-grade ingredients",
  "Observations taken before, during and after treatment",
];

export const evidenceDescriptions: Record<EvidenceLevel, string> = {
  Established: "Supported by established clinical practice or consistent research in people.",
  Emerging: "Early human studies exist; larger, controlled trials are still needed.",
  Limited: "Mostly laboratory, animal or small uncontrolled studies so far.",
};
