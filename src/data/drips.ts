/*
 * IV drip catalogue, imported from vitalityeliteclub.com (December 2026).
 * Prices are in AED. Edit here; src/data/products.ts adds the types and helpers.
 */
import type { Product } from "./products";

export const drips: Product[] = [
  {
    "slug": "nad-iv-therapy",
    "name": "NAD+ IV Therapy",
    "clubs": [
      "energy-club"
    ],
    "tagline": "Recharge your cells at the source and restore energy, clarity, and vitality with NAD + IV Therapy.",
    "description": "The combination of these elements is essential for DNA repair, cellular metabolism, and neurological health. Delivered directly into the bloodstream via a controlled IV infusion, NAD+ bypasses the digestive system for maximum absorption and effectiveness, ensuring your body gets the nutrients it needs where they matter most.",
    "price": 799,
    "compareAt": 2500,
    "packages": [
      {
        "sessions": 1,
        "perSession": 799,
        "total": 799,
        "store": "nad-iv-therapy"
      },
      {
        "sessions": 3,
        "perSession": 733,
        "total": 2199,
        "store": "nad-iv-therapy-package"
      },
      {
        "sessions": 12,
        "perSession": 708.25,
        "total": 8499,
        "store": "nad-iv-mega-year"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "NAD+",
        "note": "A vital cellular coenzyme supports energy production."
      },
      {
        "name": "Isotonic Solution",
        "note": "A balanced hydration solution restores fluid levels."
      },
      {
        "name": "Electrolytes",
        "note": "A blend of essential minerals that replenishes electrolytes."
      }
    ],
    "benefits": [
      "Enhances mitochondrial health and boosts cellular energy",
      "Supports DNA repair and slows cellular aging",
      "Improves mental clarity, focus, and neurological resilience",
      "Aids muscle recovery and reduces chronic pain"
    ],
    "idealFor": [
      "Individuals experiencing fatigue or low energy",
      "Those seeking anti-aging and cellular regeneration",
      "Anyone wanting enhanced mental clarity and cognitive function",
      "Athletes aiming for faster recovery and peak performance"
    ],
    "faqs": [
      {
        "q": "What is NAD+ IV Therapy?",
        "a": "NAD+ IV Therapy delivers the essential coenzyme Nicotinamide Adenine Dinucleotide directly into your bloodstream, supporting cellular energy, DNA repair, and overall vitality."
      },
      {
        "q": "How does it work?",
        "a": "NAD+ is a vital coenzyme that fuels your cells’ metabolism and repair processes. By administering it intravenously, your body absorbs it immediately, maximizing benefits for energy, focus, and cellular health."
      },
      {
        "q": "Who can benefit from NAD+ IV Therapy?",
        "a": "Anyone looking to boost energy, enhance mental clarity, support healthy aging, or improve overall wellness can benefit. It’sespecially helpful for individuals with fatigue, stress, or highphysical and mental demands."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120-180 minutes, This controlled pace ensures the coenzyme is efficiently delivered to every cell, supporting deep cellular repair, enhanced energy production, and optimal brain function."
      },
      {
        "q": "Is NAD+ IV Therapy safe?",
        "a": "Yes. Treatments are administered by trained medical professionals using sterile, pharmaceutical-grade ingredients under strict safety protocols."
      }
    ],
    "image": "/images/products/nad-iv-therapy.jpg",
    "featured": true
  },
  {
    "slug": "energy-weight-loss-drip",
    "name": "Energy & Weight Loss Drip",
    "clubs": [
      "energy-club"
    ],
    "tagline": "Boost energy, burn fat, and feel revitalized—your ultimate infusion for metabolism and wellness.",
    "description": "This combination of vitamins, amino acids, and minerals is designed perfectly to boost energy, support metabolism, and enhance fat–burning pathways. This advanced IV therapy helps elevate endurance, reduce fatigue, and support your weight–management goals by delivering key nutrients directly into your bloodstream for maximized absorption and immediate impact.",
    "price": 799,
    "compareAt": 999,
    "packages": [
      {
        "sessions": 1,
        "perSession": 799,
        "total": 799,
        "store": "energy-weight-loss-drip"
      },
      {
        "sessions": 3,
        "perSession": 733,
        "total": 2199,
        "store": "energy-weight-loss-drip-packagess-iv-drip-package"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Vitamin B1",
        "note": "Supports energy production by converting nutrients into fuel."
      },
      {
        "name": "Vitamin B6",
        "note": "Plays a crucial role in metabolism and brain health."
      },
      {
        "name": "Vitamin B12",
        "note": "Boosts red blood cell formation and neurological function."
      },
      {
        "name": "L-Carnitine",
        "note": "Helps the body metabolize fat into energy, supporting weight."
      },
      {
        "name": "Alpha Lipoic Acid",
        "note": "A powerful antioxidant that supports cells and metabolism."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Supports immunity, metabolism, and hormone balance for overall."
      },
      {
        "name": "Magnesium Chloride",
        "note": "Supports muscles, hydration, and recovery."
      }
    ],
    "benefits": [
      "Enhances energy and stamina (physical and mental strength)",
      "Supports fat metabolism",
      "Reduces exercise–related fatigue and muscle cramps",
      "Promotes overall wellness and recovery"
    ],
    "idealFor": [
      "Individuals seeking a natural energy boost",
      "Those looking to support metabolism and weight management",
      "People who want to enhance endurance"
    ],
    "faqs": [
      {
        "q": "What is the Energy & Weight Loss Drip?",
        "a": "A specialized IV therapy designed to boost energy, support metabolism, enhance fat burning, and promote overall wellness using a blend of vitamins, amino acids, and minerals."
      },
      {
        "q": "How does it work?",
        "a": "The drip delivers nutrients directly into your bloodstream, ensuring maximum absorption and immediate support for energy, metabolic function, and recovery."
      },
      {
        "q": "Who can benefit from this drip?",
        "a": "Anyone looking to increase energy, improve endurance, support weight management, or accelerate recovery from fatigue and exercise."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120-180 minutes, This controlled pace ensures the coenzyme is efficiently delivered to every cell, supporting deep cellular repair, enhanced energy production, and optimal brain function."
      },
      {
        "q": "Is it safe?",
        "a": "Yes. All treatments are administered by trained medical professionals using sterile, pharmaceutical-grade ingredients."
      }
    ],
    "image": "/images/products/energy-weight-loss-drip.jpg",
    "featured": true
  },
  {
    "slug": "memory-boost-focus-drip",
    "name": "Memory Boost & Focus Drip",
    "clubs": [
      "energy-club"
    ],
    "tagline": "Sharpen your mind, elevate your focus, and unlock clearer thinking with our Memory Boost & Focus Drip.",
    "description": "Unlock your brain’s full potential with our Memory Boost & Focus IV Therapy. This advanced infusion delivers a potent blend of Vitamins and minerals directly into your bloodstream for maximum absorption and rapid cognitive support. It helps enhance mental clarity, memory recall, focus, and sustained energy, while supporting overall brain health and nervous system function.",
    "price": 799,
    "compareAt": 999,
    "packages": [
      {
        "sessions": 1,
        "perSession": 799,
        "total": 799,
        "store": "memory-boost-focus-drip"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Vitamin B1",
        "note": "Boosts memory and mental clarity."
      },
      {
        "name": "Vitamin B6",
        "note": "Plays a central role in brain metabolism and mood balance."
      },
      {
        "name": "Vitamin B12",
        "note": "Supporting sharper recall and sustained mental performance."
      },
      {
        "name": "L-Carnitine",
        "note": "A key amino acid that supports brain cell energy."
      },
      {
        "name": "Alpha Lipoic Acid",
        "note": "Protects brain cells and boosts cognitive health."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Enhances memory, attention, and cognitive function."
      },
      {
        "name": "Magnesium Chloride",
        "note": "Supports calm focus and reduces mental fatigue."
      }
    ],
    "benefits": [
      "Enhances mental clarity, focus, and concentration",
      "Supports memory recall and cognitive function",
      "Boosts energy and reduces mental fatigue",
      "Promotes overall brain and nervous system health"
    ],
    "idealFor": [
      "Busy professionals needing sustained focus and productivity",
      "Students looking to improve memory and study performance",
      "Individuals experiencing brain fog, mental fatigue, low energy or burn out",
      "Anyone seeking to support long-term brain health and cognitive wellness"
    ],
    "faqs": [
      {
        "q": "What is the Memory Boost & Focus Drip?",
        "a": "A targeted IV therapy designed to enhance mental clarity, focus, memory, and overall brain wellness through a blend of essential vitamins and minerals delivered directly into your bloodstream."
      },
      {
        "q": "How does it work?",
        "a": "By delivering nutrients directly to your bloodstream, this drip maximizes absorption to fuel brain cells, support neurotransmitter function, and improve cognitive performance."
      },
      {
        "q": "Who can benefit from this drip?",
        "a": "Perfect for professionals, students, or anyone experiencing mental fatigue, low focus, or brain fog who wants sharper thinking and sustained mental energy."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120-180 minutes, This controlled pace ensures the coenzyme is efficiently delivered to every cell, supporting deep cellular repair, enhanced energy production, and optimal brain function."
      },
      {
        "q": "Is it safe?",
        "a": "Yes. Treatments are administered by trained medical professionals using sterile, high-quality ingredients under strict safety standards."
      }
    ],
    "image": "/images/products/memory-boost-focus-drip.jpg",
    "featured": true
  },
  {
    "slug": "immune-hydration-drip",
    "name": "Immune & Hydration Drip",
    "clubs": [
      "recovery-club"
    ],
    "tagline": "Boost your immunity, stay hydrated, and feel revitalized with every drop.",
    "description": "This advanced blend of essential vitamins, minerals, and antioxidants is injected directly into your bloodstream for Supporting your body’s defenses while restoring deep hydration. Specially Designed to strengthen the immune system, enhance recovery, and replenish fluids, it helps you feel revitalized, resilient, and ready for whatever your day demands.",
    "price": 799,
    "compareAt": 999,
    "packages": [
      {
        "sessions": 1,
        "perSession": 799,
        "total": 799,
        "store": "immune-hydration-drip"
      },
      {
        "sessions": 3,
        "perSession": 733,
        "total": 2199,
        "store": "immune-hydration-drip-package"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Vitamin C",
        "note": "Boosts energy and reduces fatigue for stress resilience."
      },
      {
        "name": "Vitamin B6",
        "note": "Vital for mood and calming the nervous system."
      },
      {
        "name": "Magnesium Chloride",
        "note": "Supports hydration, muscles, nerves, and cell health."
      },
      {
        "name": "N-Acetylcysteine (NAC)",
        "note": "Enhances antioxidants, detoxification, and lung health."
      },
      {
        "name": "Selenium",
        "note": "Protects cells, boosts immunity, and supports wellness."
      }
    ],
    "benefits": [
      "Strengthens the immune system and supports natural defenses",
      "Promotes deep hydration and restores fluid balance",
      "Helps reduce fatigue and supports faster recovery",
      "Provides antioxidant support for overall cellular health"
    ],
    "idealFor": [
      "Individuals seeking to boost immunity",
      "Those recovering from illness, stress, or fatigue",
      "Travelers needing immune support and hydration"
    ],
    "faqs": [
      {
        "q": "What is the Immune & Hydration Drip?",
        "a": "A targeted IV therapy that combines essential vitamins, minerals, and antioxidants to strengthen immunity, restore hydration, and support overall wellness."
      },
      {
        "q": "How does it work?",
        "a": "By delivering nutrients directly into your bloodstream, the drip ensures maximum absorption, providing fast support for immune function, cellular health, and hydration."
      },
      {
        "q": "Who can benefit from this therapy?",
        "a": "Ideal for anyone needing a boost in immunity, improved hydration, faster recovery from fatigue or illness, or general wellness support."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120-180 minutes, This controlled pace ensures the coenzyme is efficiently delivered to every cell, supporting deep cellular repair, enhanced energy production, and optimal brain function."
      },
      {
        "q": "Is NAD+ IV Therapy safe?",
        "a": "Yes. All treatments are administered by trained medical professionals using sterile, high-quality ingredients under strict safety protocols."
      }
    ],
    "image": "/images/products/immune-hydration-drip.jpg",
    "featured": true
  },
  {
    "slug": "srhd-surgery-recovery-drip",
    "name": "SRHD IV Drip (Surgery Recovery)",
    "clubs": [
      "recovery-club"
    ],
    "tagline": "Recover stronger and faster, nourish your body at the cellular level after surgery.",
    "description": "This specially formulated IV therapy delivers a powerful blend of vitamins, minerals, and amino acids directly into your bloodstream for Support your body’s natural healing process after surgery. Designed to enhance tissue repair, reduce inflammation, and replenish essential nutrients, this infusion helps your body rebuild strength, restore energy, and promote a smoother, faster healing journey.",
    "price": 799,
    "compareAt": 999,
    "packages": [
      {
        "sessions": 1,
        "perSession": 799,
        "total": 799,
        "store": "srhd-iv-drip-surgery-recovery"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Vitamin B1",
        "note": "Supports energy and nerve function."
      },
      {
        "name": "Vitamin B2",
        "note": "Supports cell growth and energy production for recovery."
      },
      {
        "name": "Vitamin B5",
        "note": "Aids nutrient synthesis and energy during healing."
      },
      {
        "name": "Vitamin B6",
        "note": "Aids immune function and supports protein metabolism."
      },
      {
        "name": "Vitamin B12",
        "note": "Boosts red blood cells and nerve health."
      },
      {
        "name": "Niacinamide",
        "note": "Supports cellular repair and helps reduce inflammation."
      },
      {
        "name": "Magnesium Chloride",
        "note": "Aids muscle relaxation, hydration, and metabolism."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Essential for immune support and tissue regeneration."
      },
      {
        "name": "Iron",
        "note": "Restores iron for oxygen delivery and energy."
      },
      {
        "name": "L-Glutamine",
        "note": "Key amino acid for healing and recovery."
      },
      {
        "name": "Folic Acid",
        "note": "Supports DNA synthesis and cellular repair."
      },
      {
        "name": "Vitamin C",
        "note": "Antioxidant for collagen and inflammation."
      }
    ],
    "benefits": [
      "Supports faster tissue repair and healing",
      "Reduces inflammation and oxidative stress",
      "Enhances energy production and metabolic recovery",
      "Strengthens immune response during recovery"
    ],
    "idealFor": [
      "Individuals recovering from surgery or medical procedures",
      "Those experiencing post-operative fatigue or inflammation",
      "Anyone seeking to boost healing and nutrient replenishment",
      "Clients wanting support for immune function and energy restoration"
    ],
    "faqs": [
      {
        "q": "What is the SRHD IV Drip?",
        "a": "A targeted IV therapy designed to support post-surgery healing by delivering key vitamins, minerals, and amino acids directly into your bloodstream."
      },
      {
        "q": "How does it work?",
        "a": "By bypassing the digestive system, nutrients are absorbed quickly and effectively to fuel tissue repair, reduce inflammation, and enhance recovery."
      },
      {
        "q": "Who is this therapy for?",
        "a": "Anyone recovering from surgery or a medical procedure who wants to support healing, reduce fatigue, and replenish essential nutrients."
      },
      {
        "q": "How long is a session?",
        "a": "Sessions typically last between 120-180 minutes, depending on your tailored plan."
      },
      {
        "q": "Is it safe?",
        "a": "Yes, administered by trained professionals using sterile, high-quality ingredients."
      }
    ],
    "image": "/images/products/srhd-surgery-recovery-drip.jpg"
  },
  {
    "slug": "antistress-relax-drip",
    "name": "Antistress / Relax IV Drip",
    "clubs": [
      "anti-stress-club"
    ],
    "tagline": "Calm your mind, recharge your body, and relieve stress, one drip at a time.",
    "description": "This carefully formulated infusion delivers a blend of carefully chosen elements directly into your bloodstream for Easing tension, restoring balance, and revitalizing your body. Designed to calm the nervous system, reduce stress, and replenish essential nutrients, it helps you feel relaxed, focused, and energized, naturally and safely.",
    "price": 799,
    "compareAt": 999,
    "packages": [
      {
        "sessions": 1,
        "perSession": 799,
        "total": 799,
        "store": "antistress-relax-iv-drip"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Vitamin B1",
        "note": "Vital for mood and calming the nervous system."
      },
      {
        "name": "Vitamin B6",
        "note": "Boosts immunity, aids healing, and protects cells."
      },
      {
        "name": "Vitamin B12",
        "note": "Supports red blood cells and steady energy during stress."
      },
      {
        "name": "L-Carnitine",
        "note": "Boosts energy, reduces fatigue, and enhances resilience."
      },
      {
        "name": "Alpha Lipoic Acid",
        "note": "Antioxidant that reduces stress and promotes calm."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Strengthens immunity and supports mood and focus."
      },
      {
        "name": "Magnesium Chloride",
        "note": "Calms nerves, relaxes muscles, and relieves stress."
      }
    ],
    "benefits": [
      "Promotes mental calm and stress relief",
      "Supports nervous system healthand neurotransmitter balance",
      "Reduces fatigue and restores energy levels",
      "Enhances overall relaxation and wellbeing"
    ],
    "idealFor": [
      "Individuals experiencing daily stress or tension from life and work",
      "Professionals, students, or caregivers needing mental clarity and focus",
      "Anyone looking to recharge, relax, and restore balance",
      "People seeking a natural, nutrient-based approach to stress relief"
    ],
    "faqs": [
      {
        "q": "What is the Antistress / Relax IV Drip?",
        "a": "A targeted IV therapy that combines essential vitamins, minerals, and antioxidants to strengthen immunity, restore hydration, and support overall wellness."
      },
      {
        "q": "How does it work?",
        "a": "By delivering nutrients directly into your bloodstream, the drip ensures maximum absorption, providing fast support for immune function, cellular health, and hydration."
      },
      {
        "q": "Who can benefit from this therapy?",
        "a": "Ideal for anyone needing a boost in immunity, improved hydration, faster recovery from fatigue or illness, or general wellness support."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120-180 minutes, This controlled pace ensures the coenzyme is efficiently delivered to every cell, supporting deep cellular repair, enhanced energy production, and optimal brain function."
      },
      {
        "q": "Is it safe?",
        "a": "Yes — administered by trained medical professionals using sterile, high-quality ingredients and strict safety protocols."
      }
    ],
    "image": "/images/products/antistress-relax-drip.jpg",
    "featured": true
  },
  {
    "slug": "liver-detox-drip",
    "name": "Liver Detox Drip",
    "clubs": [
      "inner-defense-club"
    ],
    "tagline": "Refresh your system, support liver health, and boost your vitality with every detox infusion.",
    "description": "This targeted Liver Detox Drip delivers a precise blend of essential vitamins, minerals, and antioxidants directly into your bloodstream for Support your liver’s natural detoxification and boost overall vitality. Designed to aid liver function, reduce oxidative stress, and support metabolism, this infusion helps your body eliminate toxins more efficiently while enhancing energy levels and wellbeing.",
    "price": 799,
    "compareAt": 999,
    "packages": [
      {
        "sessions": 1,
        "perSession": 799,
        "total": 799,
        "store": "liver-detox-drip"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Vitamin B1",
        "note": "Supports energy metabolism and helps reduce fatigue."
      },
      {
        "name": "Vitamin B5",
        "note": "Aids hormone production and fat metabolism."
      },
      {
        "name": "Vitamin B6",
        "note": "Key for amino acid metabolism and neurotransmitters."
      },
      {
        "name": "Vitamin B12",
        "note": "Supports red blood cell formation and neurological function."
      },
      {
        "name": "Alpha Lipoic Acid",
        "note": "Strong antioxidant that reduces liver oxidative stress."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Boosts immunity and aids detoxification."
      },
      {
        "name": "Magnesium Chloride",
        "note": "Vital for energy production and cellular function."
      }
    ],
    "benefits": [
      "Supports natural detoxification and liver function",
      "Reduces oxidative stresson liver cells",
      "Enhances fat metabolism and energy production"
    ],
    "idealFor": [
      "Individuals looking to support liver health and detoxification",
      "People exposed to environmental toxins, medications, or poor diet",
      "Those experiencing fatigue or low energy"
    ],
    "faqs": [
      {
        "q": "What is the Liver Detox IV Drip?",
        "a": "A targeted IV therapy designed to support liver function, enhance detoxification, and restore energy by delivering essential vitamins, minerals, and antioxidants directly into your bloodstream."
      },
      {
        "q": "How does it work?",
        "a": "By bypassing the digestive system, nutrients are absorbed quickly and efficiently, supporting liver detoxification pathways, reducing oxidative stress, and promoting overall vitality."
      },
      {
        "q": "Who can benefit from this therapy?",
        "a": "Ideal for individuals looking to support liver health, recover from fatigue, boost metabolism, or reduce the effects of environmental toxins, alcohol, or medications."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120-180 minutes, This controlled pace ensures the coenzyme is efficiently delivered to every cell, supporting deep cellular repair, enhanced energy production, and optimal brain function."
      },
      {
        "q": "Is it safe?",
        "a": "Yes, the treatment is administered by trained medical professionals using sterile, high-quality ingredients under strict safety protocols."
      }
    ],
    "image": "/images/products/liver-detox-drip.jpg"
  },
  {
    "slug": "gut-cleanse-acne-cure-drip",
    "name": "Gut Cleanse / Acne Cure Drip",
    "clubs": [
      "inner-defense-club",
      "aesthetic-club"
    ],
    "tagline": "Clear your skin, refresh your gut and feel renewed from within.",
    "description": "This Gut Cleanse / Acne Cure Drip targeted IV therapy delivers a powerful blend of vitamins, minerals, and amino acids directly into your bloodstream for Promoting clearer skin and a healthier gut; Designed to reduce inflammation, balance gut Micro-flora, and support skin regeneration, this infusion helps your body detox, restore, and reveal a radiant, healthy glow from within.",
    "price": 799,
    "compareAt": 999,
    "packages": [
      {
        "sessions": 1,
        "perSession": 799,
        "total": 799,
        "store": "gut-cleanse-acne-cure-drip"
      },
      {
        "sessions": 3,
        "perSession": 733,
        "total": 2199,
        "store": "gut-cleanse-acne-cure-drip-package"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Vitamin B Complex",
        "note": "Boosts energy and supports healthy skin."
      },
      {
        "name": "Magnesium Chloride",
        "note": "Reduces inflammation and supports overall cellular health."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Regulates sebum and promotes skin healing, reducing acne."
      },
      {
        "name": "L-Glutamine",
        "note": "Amino acid that supports gut health and digestion."
      },
      {
        "name": "Alpha Lipoic Acid",
        "note": "Antioxidant that supports skin and body health."
      },
      {
        "name": "Ascorbic Acid",
        "note": "Boosts immunity and supports skin and collagen."
      }
    ],
    "benefits": [
      "Supports gut health and digestive balance",
      "Reduces inflammation linked to acne and skin issues",
      "Provides antioxidant support for overall wellness",
      "Enhances nutrient absorption and body detoxification"
    ],
    "idealFor": [
      "Individuals struggling with acne or inflammatory skin conditions",
      "People experiencing digestive imbalance or bloating",
      "Anyone looking to detox, restore, and support gut-skin health",
      "Those seeking Clean Gut & radiant skin"
    ],
    "faqs": [
      {
        "q": "What is the Gut Cleanse / Acne Cure Drip?",
        "a": "NAD+ IV Therapy delivers the essential coenzyme Nicotinamide Adenine Dinucleotide directly into your bloodstream, supporting cellular energy, DNA repair, and overall vitality."
      },
      {
        "q": "How does it work?",
        "a": "NAD+ is a vital coenzyme that fuels your cells’ metabolism and repair processes. By administering it intravenously, your body absorbs it immediately, maximizing benefits for energy, focus, and cellular health."
      },
      {
        "q": "Who can benefit from this drip?",
        "a": "Anyone looking to boost energy, enhance mental clarity, support healthy aging, or improve overall wellness can benefit. It’sespecially helpful for individuals with fatigue, stress, or highphysical and mental demands."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120-180 minutes, This controlled pace ensures the coenzyme is efficiently delivered to every cell, supporting deep cellular repair, enhanced energy production, and optimal brain function."
      },
      {
        "q": "Is the Gut Cleanse / Acne Cure Drip safe?",
        "a": "Yes. Treatments are administered by trained medical professionals using sterile, pharmaceutical-grade ingredients under strict safety protocols."
      }
    ],
    "image": "/images/products/gut-cleanse-acne-cure-drip.jpg"
  },
  {
    "slug": "men-power-drip",
    "name": "Men Power IV Drip",
    "clubs": [
      "core-vitality-club"
    ],
    "tagline": "Boost your masculine energy, stamina, and vitality. power up your performance from within.",
    "description": "Tap into primal masculine energy with this elite IV formula, packed with zinc and selenium to supercharge testosterone synthesis and reproductive health, L-arginine for peak blood flow to vital areas, and B-vitamins plus magnesium for sustained stamina and recovery. L-Glutamine and taurine enhance muscle resilience and cellular hydration, while Vitamin C and antioxidants shield sperm quality against oxidative stress – empowering fertility, vigor, and that dominant edge you’re built for. Reclaim your power, father the future, and conquer every challenge.",
    "price": 799,
    "compareAt": 999,
    "packages": [
      {
        "sessions": 1,
        "perSession": 799,
        "total": 799,
        "store": "men-power-iv-drip"
      },
      {
        "sessions": 3,
        "perSession": 733,
        "total": 2199,
        "store": "alpha-boost-package"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Vitamin B1",
        "note": "Supports energy metabolism and helps reduce fatigue."
      },
      {
        "name": "Vitamin B12",
        "note": "Supports healthy red blood cells and energy."
      },
      {
        "name": "Vitamin B5",
        "note": "Aids nutrient metabolism and overall energy production."
      },
      {
        "name": "Magnesium Chloride",
        "note": "Supports muscle function, relaxation, and metabolism."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Supports testosterone synthesis and immune function."
      },
      {
        "name": "L-Glutamine",
        "note": "Enhances muscle recovery and overall cellular health."
      },
      {
        "name": "Vitamin B6",
        "note": "Supports nerve health and energy production."
      },
      {
        "name": "L-Arginine",
        "note": "Supports nitric oxide production and healthy circulation."
      },
      {
        "name": "Ascorbic Acid",
        "note": "Supports immunity and fights oxidative stress."
      },
      {
        "name": "N-Acetylcysteine",
        "note": "Supports reproductive health and reduces oxidative stress."
      }
    ],
    "benefits": [
      "Boosts energy, stamina, and male vitality",
      "Supports healthy circulation and blood flow",
      "Enhances muscle recovery and performance",
      "Promotes testosterone support and hormonal balance"
    ],
    "idealFor": [
      "Men seeking enhanced energy, endurance, and vitality",
      "Individuals looking to support male performance and circulation",
      "Active men needing muscle recovery and metabolic support"
    ],
    "faqs": [
      {
        "q": "What is the Men Power IV Drip?",
        "a": "A targeted IV therapy designed to boost male energy, stamina, circulation, and overall vitality by delivering essential vitamins, amino acids, and minerals directly into the bloodstream."
      },
      {
        "q": "How does it work?",
        "a": "By bypassing digestion, nutrients are absorbed immediately and efficiently, supporting energy production, muscle recovery, hormonal balance, and overall male performance."
      },
      {
        "q": "Who can benefit from this therapy?",
        "a": "Ideal for men seeking increased energy, improved stamina, enhanced performance, and overall wellness."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120-180 minutes, This controlled pace ensures the coenzyme is efficiently delivered to every cell, supporting deep cellular repair, enhanced energy production, and optimal brain function."
      },
      {
        "q": "Is it safe?",
        "a": "Yes, the therapy is administered by trained medical professionals using sterile, high-quality ingredients under strict safety protocols."
      }
    ],
    "image": "/images/products/men-power-drip.jpg",
    "featured": true
  },
  {
    "slug": "women-health-fertility-drip",
    "name": "Women Health / Fertility IV Drip",
    "clubs": [
      "core-vitality-club"
    ],
    "tagline": "Nourish her body from the inside out — support fertility, hormone balance, and reproductive vitality.",
    "description": "This combination of elements is a targeted infusion injected directly into your bloodstream for Supporting your reproductive wellness and enhance fertility. Designed carefully to improve egg quality, regulate hormones, and reduce oxidative stress, it helps create an optimal internal environment for reproductive health. This therapy also supports overall energy, vitality, and immune function, helping women feel balanced, nourished, and ready for conception.",
    "price": 799,
    "compareAt": 999,
    "packages": [
      {
        "sessions": 1,
        "perSession": 799,
        "total": 799,
        "store": "women-health-fertility-iv-drip"
      },
      {
        "sessions": 3,
        "perSession": 733,
        "total": 2199,
        "store": "women-health-fertility-iv-drip-package"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Vitamin B1",
        "note": "Supports energy metabolism and helps reduce fatigue."
      },
      {
        "name": "Vitamin B12",
        "note": "Supports healthy red blood cells and energy."
      },
      {
        "name": "Vitamin B5",
        "note": "Aids nutrient metabolism and overall energy production."
      },
      {
        "name": "Magnesium Chloride",
        "note": "Supports muscle function, relaxation, and metabolism."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Supports testosterone synthesis and immune function."
      },
      {
        "name": "Vitamin B6",
        "note": "Supports nerve health and energy production."
      },
      {
        "name": "Selenous Acid",
        "note": "Supports reproductive health and protects cells."
      },
      {
        "name": "Ascorbic Acid",
        "note": "Supports immunity and fights oxidative stress."
      },
      {
        "name": "N-Acetylcysteine",
        "note": "Supports reproductive health and reduces oxidative stress."
      }
    ],
    "benefits": [
      "Supports healthy egg quality and ovarian function",
      "Helps regulate hormones and menstrual balance",
      "Reduces oxidative stress and cellular damage",
      "Enhances reproductive wellness and vitality"
    ],
    "idealFor": [
      "Women seeking to support fertility and reproductive health",
      "Individuals planning to conceive naturally or preparing for assisted fertility treatments",
      "Those experiencing hormonal imbalance or irregular cycles",
      "Anyone aiming to optimize internal health for conception and reproductive wellness"
    ],
    "faqs": [
      {
        "q": "What is the Women Health / Fertility IV Drip?",
        "a": "A targeted IV therapy designed to support reproductive wellness, hormone balance, and fertility by delivering essential vitamins, minerals, and antioxidants directly into the bloodstream."
      },
      {
        "q": "How does it work?",
        "a": "By bypassing digestion, nutrients are absorbed quickly and efficiently, supporting egg quality, hormonal regulation, and overall reproductive health."
      },
      {
        "q": "Who can benefit from this therapy?",
        "a": "Ideal for women planning to conceive, those experiencing hormonal imbalances or irregular cycles, and anyone looking to enhance reproductive health and vitality."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120-180 minutes, This controlled pace ensures the coenzyme is efficiently delivered to every cell, supporting deep cellular repair, enhanced energy production, and optimal brain function."
      },
      {
        "q": "Is it safe?",
        "a": "Yes, the therapy is administered by trained medical professionals using sterile, high-quality ingredients under strict safety standards."
      }
    ],
    "image": "/images/products/women-health-fertility-drip.jpg"
  },
  {
    "slug": "hair-nail-skin-drip",
    "name": "Hair, Nail & Skin Drip",
    "clubs": [
      "aesthetic-club"
    ],
    "tagline": "Nourish from within — strengthen hair, enhance skin radiance, and revitalize nails with our Hair, Nail & Skin Drip.",
    "description": "This combination of elements is Formulated to support stronger hair, healthier nails, and radiant skin, to help hydrate your cells, reduce oxidative stress, and promote regeneration at the cellular level. Experience improved hair strength and growth, enhanced skin hydration and elasticity, and reduced inflammation — helping you look and feel vibrant, confident, and refreshed.",
    "price": 799,
    "compareAt": 999,
    "packages": [
      {
        "sessions": 1,
        "perSession": 799,
        "total": 799,
        "store": "hair-nail-skin-drip"
      },
      {
        "sessions": 3,
        "perSession": 733,
        "total": 2199,
        "store": "hair-nail-skin-drip-package"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Vitamin B1",
        "note": "Supports energy metabolism and helps reduce fatigue."
      },
      {
        "name": "Vitamin B12",
        "note": "Supports healthy red blood cells and energy."
      },
      {
        "name": "Vitamin B5",
        "note": "Aids nutrient metabolism and overall energy production."
      },
      {
        "name": "Magnesium Chloride",
        "note": "Supports muscle function, relaxation, and metabolism."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Supports testosterone synthesis and immune function."
      },
      {
        "name": "Vitamin B6",
        "note": "Supports nerve health and energy production."
      },
      {
        "name": "Ascorbic Acid",
        "note": "Supports immunity and fights oxidative stress."
      },
      {
        "name": "N-Acetylcysteine",
        "note": "Supports reproductive health and reduces oxidative stress."
      },
      {
        "name": "Biotin",
        "note": "Supports nails, hair, and skin health."
      }
    ],
    "benefits": [
      "Promotes strong, healthy hair growth and reduces breakage",
      "Supports nail strength and resilience",
      "Helps reduce inflammation and repair skin damage"
    ],
    "idealFor": [
      "Individuals seeking healthier hair, skin, and nails",
      "Anyone experiencing brittle nails or dull skin tone",
      "Those wanting to boost beauty and wellness from within",
      "Clients preparing for special events or photo shoots"
    ],
    "faqs": [
      {
        "q": "What is the Hair, Nail & Skin Drip?",
        "a": "A targeted IV therapy designed to deliver essential vitamins, minerals, and antioxidants directly into the bloodstream to support stronger hair, healthier nails, and radiant skin."
      },
      {
        "q": "How does it work?",
        "a": "By bypassing digestion, nutrients are absorbed immediately and efficiently, promoting cellular repair, hydration, and regeneration for visible beauty results."
      },
      {
        "q": "Who can benefit from this therapy?",
        "a": "Ideal for anyone looking to improve hair growth, skin hydration and elasticity, or nail strength, and those wanting an overall beauty boost from within."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120-180 minutes, This controlled pace ensures the coenzyme is efficiently delivered to every cell, supporting deep cellular repair, enhanced energy production, and optimal brain function."
      },
      {
        "q": "Is it safe?",
        "a": "Yes, the therapy is administered by trained medical professionals using high-quality, sterile ingredients under strict safety standards."
      }
    ],
    "image": "/images/products/hair-nail-skin-drip.jpg"
  },
  {
    "slug": "skin-fast-glow-drip",
    "name": "Skin Fast Glow Drip",
    "clubs": [
      "aesthetic-club"
    ],
    "tagline": "Glow from the inside out — brighten, rejuvenate, and hydrate your skin in every session.",
    "description": "A targeted IV therapy designed to deliver essential vitamins, minerals, and antioxidants directly into your bloodstream for achieving radiant, glowing skin. This infusion helps brighten skin tone, improve hydration, reduce oxidative stress, and promote collagen production, leaving your skin looking refreshed, youthful, and luminous. Ideal for anyone seeking a quick, visible boost to skin health and vitality.",
    "price": 799,
    "compareAt": 999,
    "packages": [
      {
        "sessions": 1,
        "perSession": 799,
        "total": 799,
        "store": "skin-fast-glow-drip"
      },
      {
        "sessions": 3,
        "perSession": 733,
        "total": 2199,
        "store": "skin-fast-glow-drip-package"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Selenium",
        "note": "Protects skin cells and enhances elasticity for a youthful glow."
      },
      {
        "name": "Vitamin C",
        "note": "Boosts collagen, brightens skin, and reduces signs of aging."
      },
      {
        "name": "Alpha Lipoic Acid",
        "note": "Antioxidant that smooths skin and evens complexion."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Supports skin repair and reduces inflammation."
      }
    ],
    "benefits": [
      "Promotes brighter, radiant skin",
      "Improves hydration and skin elasticity",
      "Reduces oxidative stress and signs of aging",
      "Supports collagen production for firmer, youthful skin"
    ],
    "idealFor": [
      "Individuals seeking a fast, visible glow",
      "Anyone experiencing dull, tired, or dehydrated skin",
      "Those preparing for special events, photoshoots, or important occasions",
      "People looking to enhance overall skin health and vitality"
    ],
    "faqs": [
      {
        "q": "What is the Skin Fast Glow Drip?",
        "a": "A specialized IV therapy designed to deliver essential vitamins, minerals, and antioxidants directly into your bloodstream to brighten, hydrate, and rejuvenate your skin."
      },
      {
        "q": "How does it work?",
        "a": "By bypassing the digestive system, nutrients are absorbed quickly and efficiently, helping reduce oxidative stress, support collagen production, and improve overall skin health."
      },
      {
        "q": "Who can benefit from this therapy?",
        "a": "Ideal for anyone looking to enhance skin radiance, hydration, and firmness, or to reduce signs of dullness and fatigue."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120-180 minutes, This controlled pace ensures the coenzyme is efficiently delivered to every cell, supporting deep cellular repair, enhanced energy production, and optimal brain function."
      },
      {
        "q": "Is it safe?",
        "a": "Yes, the therapy is administered by trained medical professionals using sterile, high-quality ingredients under strict safety standards."
      }
    ],
    "image": "/images/products/skin-fast-glow-drip.jpg",
    "featured": true
  },
  {
    "slug": "nad-skin-fast-glow-drip",
    "name": "NAD+ & Skin Fast Glow Drip",
    "clubs": [
      "fusion-recharge"
    ],
    "tagline": "Revitalize your skin and energy at the cellular level, restore youth, glow, and vitality from within.",
    "description": "Experience the ultimate rejuvenation from inside out with the NAD+ and Skin Fast Glow IV Drip Bundle. This powerful combination delivers NAD+, a vital coenzyme that supports cellular repair, energy production, and healthy aging, alongside the Skin Fast Glow Drip, formulated to enhance skin radiance, hydration, and collagen production. By addressing both cellular vitality and skin health, this infusion helps you feel energized, youthful, and glowing in just one session.",
    "price": 1499,
    "compareAt": 3499,
    "packages": [
      {
        "sessions": 1,
        "perSession": 1499,
        "total": 1499,
        "store": "nad-anti-aging-drip"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Isotonic Solution",
        "note": "Restores fluids and balances electrolytes."
      },
      {
        "name": "NAD+",
        "note": "Supports energy, metabolism, DNA repair, and cell health."
      },
      {
        "name": "Electrolyte Cocktail",
        "note": "Replenishes electrolytes and supports hydration."
      },
      {
        "name": "Alpha Lipoic Acid",
        "note": "Reduces oxidative stress and evens skin texture."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Supports testosterone synthesis and immune function."
      },
      {
        "name": "Selenium",
        "note": "Protects skin cells and boosts elasticity for a youthful glow."
      },
      {
        "name": "Vitamin C",
        "note": "Boosts collagen, brightens skin, and reduces aging signs."
      }
    ],
    "benefits": [
      "Boosts cellular energy and metabolism with NAD+",
      "Enhances skin brightness, hydration, and elasticity",
      "Reduces oxidative stress and supports overall wellness",
      "Delivers nutrients directly to cells for fast, effective results"
    ],
    "idealFor": [
      "Individuals seeking a comprehensive anti-aging and skin rejuvenation treatment",
      "Those wanting to boost energy, mental clarity, and vitality",
      "Anyone aiming for radiant, youthful-looking skin",
      "Clients looking for a combined wellness and beauty solution in one session"
    ],
    "faqs": [
      {
        "q": "What is the NAD+ and Skin Fast Glow IV Drip Bundle?",
        "a": "A combination IV therapy that delivers NAD+ to support cellular energy, metabolism, and DNA repair, alongside the Skin Fast Glow Drip to enhance skin radiance, hydration, and overall youthful appearance."
      },
      {
        "q": "How does it work?",
        "a": "By bypassing the digestive system, nutrients are absorbed directly into the bloodstream, supporting cellular repair, anti-aging, and skin rejuvenation simultaneously for maximum effectiveness."
      },
      {
        "q": "Who can benefit from this therapy?",
        "a": "Ideal for individuals seeking to boost energy, mental clarity, and vitality while achieving radiant, youthful skin. It’s also suitable for those wanting a comprehensive anti-aging treatment."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120-180 minutes, This controlled pace ensures the coenzyme is efficiently delivered to every cell, supporting deep cellular repair, enhanced energy production, and optimal brain function."
      },
      {
        "q": "Is it safe?",
        "a": "Yes, the drip is administered by trained medical professionals using high-quality, sterile ingredients under strict safety standards."
      }
    ],
    "image": "/images/products/nad-skin-fast-glow-drip.jpg",
    "featured": true
  },
  {
    "slug": "nad-hair-nail-skin-drip",
    "name": "NAD+ & Hair, Nail & Skin Drip",
    "clubs": [
      "fusion-recharge"
    ],
    "tagline": "Strengthen, shine, and revitalize — nourish your hair, skin, nails, and cells from within.",
    "description": "Elevate your beauty and vitality with the NAD+ and Hair, Nail & Skin IV Drip Bundle, a powerful combination that works on both a cellular and cosmetic level. This specialized infusion pairs NAD+, a vital coenzyme that supports cellular energy, repair, and healthy aging, with the Hair, Nail & Skin Drip, formulated to deliver targeted nutrients that promote hair strength, skin radiance, and nail health. Together, they help you feel energized, refreshed, and naturally beautiful from the inside out, with improved hair texture, luminous skin, and strengthened nails.",
    "price": 1499,
    "compareAt": 3499,
    "packages": [
      {
        "sessions": 1,
        "perSession": 1499,
        "total": 1499,
        "store": "nad-anti-aging-drip"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Isotonic Solution",
        "note": "Restores fluids and balances electrolytes."
      },
      {
        "name": "Electrolyte Cocktail",
        "note": "Replenishes electrolytes and supports hydration."
      },
      {
        "name": "Alpha Lipoic Acid",
        "note": "Reduces oxidative stress and evens skin texture."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Supports testosterone synthesis and immune function."
      },
      {
        "name": "Selenium",
        "note": "Protects skin cells and boosts elasticity for a youthful glow."
      },
      {
        "name": "Vitamin C",
        "note": "Boosts collagen, brightens skin, and reduces aging signs."
      }
    ],
    "benefits": [
      "Boosts cellular repair & energy with NAD+ for overall vitality",
      "Enhances hair strength, growth, and texture",
      "Promotes radiant, hydrated skin with essential vitamins and antioxidants",
      "Supports stronger, healthier nails that are less prone to breakage"
    ],
    "idealFor": [
      "Individuals seeking a comprehensive beauty boost from within — hair, skin, and nails",
      "Those wanting to combine anti‑aging cellular support with aesthetic enhancement",
      "People preparing for special occasions, events, or photo sessions",
      "Anyone looking to support overall vitality, confidence, and internal wellness"
    ],
    "faqs": [
      {
        "q": "What is the NAD+ and Hair, Nail & Skin IV Drip Bundle?",
        "a": "A combination IV therapy that delivers NAD+, a vital coenzyme supporting cellular energy, repair, and healthy aging, alongside the Hair, Nail & Skin Drip to promote stronger hair, radiant skin, and healthier nails."
      },
      {
        "q": "How does it work?",
        "a": "Nutrients are delivered directly into the bloodstream for fast and efficient absorption, supporting cellular repair, vitality, and aesthetic enhancement simultaneously."
      },
      {
        "q": "Who can benefit from this therapy?",
        "a": "Ideal for anyone looking to boost energy, enhance hair and nail strength, and improve skin radiance, while supporting overall wellness and anti-aging."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120-180 minutes, This controlled pace ensures the coenzyme is efficiently delivered to every cell, supporting deep cellular repair, enhanced energy production, and optimal brain function."
      },
      {
        "q": "Is it safe?",
        "a": "Yes, the drip is administered by trained medical professionals using high-quality, sterile ingredients under strict safety protocols."
      }
    ],
    "image": "/images/products/nad-hair-nail-skin-drip.jpg"
  },
  {
    "slug": "nad-immune-hydration-drip",
    "name": "NAD+ & Immune & Hydration Drip",
    "clubs": [
      "fusion-recharge"
    ],
    "tagline": "Boost your energy, immunity, and hydration, recharge your cells from within.",
    "description": "Strengthen your body’s defenses and optimize hydration with the NAD+ and Immune & Hydration IV Drip Bundle. This advanced infusion combines NAD+, a vital coenzyme that fuels cellular energy, supports DNA repair, and promotes healthy aging, with an immune-boosting and hydration-focused nutrient blend designed to enhance resilience, restore electrolytes, and keep you feeling energized. By targeting both cellular function and immune health, this therapy helps you feel refreshed, protected, and ready to tackle life’s challenges.",
    "price": 1499,
    "compareAt": 3499,
    "packages": [
      {
        "sessions": 1,
        "perSession": 1499,
        "total": 1499,
        "store": "nad-anti-aging-drip"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Isotonic Solution",
        "note": "Restores fluids and balances electrolytes."
      },
      {
        "name": "Electrolyte Cocktail",
        "note": "Replenishes electrolytes and supports hydration."
      },
      {
        "name": "Alpha Lipoic Acid",
        "note": "Reduces oxidative stress and evens skin texture."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Supports testosterone synthesis and immune function."
      },
      {
        "name": "Selenium",
        "note": "Protects skin cells and boosts elasticity for a youthful glow."
      },
      {
        "name": "Vitamin C",
        "note": "Boosts collagen, brightens skin, and reduces aging signs."
      }
    ],
    "benefits": [
      "Boosts cellular energy and metabolism with NAD+",
      "Strengthens the immune system for improved resilience",
      "Enhances hydration and restores electrolyte balance",
      "Combines overall wellness, energy, immunity, and hydration in one treatment"
    ],
    "idealFor": [
      "Individuals needing a boost in energy and cellular vitality",
      "Those looking to support immune health during stress, travel, or seasonal challenges",
      "Anyone experiencing dehydration, fatigue, or low energy levels",
      "Clients wanting a comprehensive wellness treatment combining energy, immunity, and hydration"
    ],
    "faqs": [
      {
        "q": "What is the NAD+ and Immune & Hydration IV Drip Bundle?",
        "a": "A combination IV therapy that delivers NAD+ for cellular energy, repair, and healthy aging, along with the Immune & Hydration Drip to strengthen immunity and restore hydration."
      },
      {
        "q": "How does it work?",
        "a": "The therapy delivers nutrients directly into the bloodstream, combining cellular support (via NAD+) with immune-boosting minerals and electrolytes for maximum absorption and fast results."
      },
      {
        "q": "Who can benefit from this therapy?",
        "a": "Ideal for individuals seeking increased energy, improved hydration, and enhanced immune resilience, especially during stress, travel, or seasonal immune challenges."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120-180 minutes, This controlled pace ensures the coenzyme is efficiently delivered to every cell, supporting deep cellular repair, enhanced energy production, and optimal brain function."
      },
      {
        "q": "Is it safe?",
        "a": "Yes — treatments are administered by trained medical professionals using sterile, high-quality ingredients and strict safety protocols."
      }
    ],
    "image": "/images/products/nad-immune-hydration-drip.jpg"
  },
  {
    "slug": "nad-hair-nail-skin-bundle",
    "name": "NAD+ & Hair, Nail & Skin Bundle",
    "clubs": [
      "fusion-recharge"
    ],
    "tagline": "Strengthen your hair, nails, and skin while recharging your cells from within.",
    "description": "Support your beauty and wellness from the inside out with the NAD+ and Hair, Nail & Skin IV Drip Bundle. This powerful infusion combines NAD+, a vital coenzyme that fuels cellular energy, promotes DNA repair, and supports healthy aging, with a beauty-focused nutrient blend designed to strengthen hair, fortify nails, and enhance skin radiance. By addressing both cellular function and beauty wellness, this therapy helps you look and feel revitalized, confident, and glowing.",
    "price": 1446,
    "packages": [
      {
        "sessions": 3,
        "perSession": 1446,
        "total": 4399,
        "store": "iv-nad-hair-nail-and-skin-iv-drip-bundle"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Vitamin B1",
        "note": "Supports energy production by converting nutrients into fuel."
      },
      {
        "name": "Vitamin B6",
        "note": "Plays a crucial role in metabolism and brain health."
      },
      {
        "name": "Vitamin B12",
        "note": "Boosts red blood cell formation and neurological function."
      },
      {
        "name": "Ascorbic Acid",
        "note": "Powerful antioxidant that helps protect reproductive cells."
      },
      {
        "name": "NAD+",
        "note": "A vital cellular coenzyme supports energy production."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Supports immunity, metabolism, and hormone balance for overall."
      },
      {
        "name": "Magnesium Chloride",
        "note": "Supports muscles, hydration, and recovery."
      }
    ],
    "benefits": [
      "Boosts cellular energy and metabolism with NAD+",
      "Strengthens hair, nails, and skin",
      "Promotes healthy, radiant, and youthful-looking skin",
      "Enhances hydration and replenishes essential vitamins and minerals",
      "Combines overall wellness and beauty support in one treatment"
    ],
    "idealFor": [
      "Individuals seeking stronger, healthier hair and nails",
      "Those looking to improve skin hydration, glow, and overall beauty",
      "Anyone experiencing fatigue, hair thinning, brittle nails, or dull skin",
      "Clients wanting a comprehensive wellness treatment that supports energy, cellular health, and beauty from within"
    ],
    "faqs": [
      {
        "q": "What is the NAD+ and Hair, Nail & Skin IV Drip Bundle?",
        "a": "A dual-action IV therapy delivering NAD+ for cellular energy and repair, combined with a beauty-focused nutrient infusion to enhance hair strength, nail health, and skin radiance."
      },
      {
        "q": "How does it work?",
        "a": "Nutrients are infused directly into the bloodstream for maximum absorption, supporting cellular repair with NAD+ while nourishing hair, nails, and skin with targeted vitamins, minerals, and antioxidants."
      },
      {
        "q": "Who can benefit from this therapy?",
        "a": "Ideal for individuals seeking improved hair growth, stronger nails, glowing skin, and overall vitality."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120–180 minutes, ensuring deep cellular repair, optimal nutrient absorption, and effective beauty support."
      },
      {
        "q": "Is it safe?",
        "a": "Yes, administered by trained medical professionals using sterile, high-quality ingredients with strict safety protocols."
      }
    ],
    "image": "/images/products/nad-hair-nail-skin-bundle.jpg"
  },
  {
    "slug": "nad-skin-fast-glow-bundle",
    "name": "NAD+ & Skin Fast Glow Bundle",
    "clubs": [
      "fusion-recharge"
    ],
    "tagline": "Glow from the inside out — revitalize your skin and recharge your cells.",
    "description": "Achieve radiant, youthful skin with the NAD+ and Skin Fast Glow IV Drip Bundle. This advanced infusion combines NAD+, a crucial coenzyme that fuels cellular energy, supports DNA repair, and promotes healthy aging, with a skin-boosting nutrient blend formulated to enhance hydration, brighten complexion, and reduce fine lines. By targeting both cellular health and skin vitality, this therapy helps you feel refreshed, rejuvenated, and glowing from within.",
    "price": 1446,
    "packages": [
      {
        "sessions": 3,
        "perSession": 1446,
        "total": 4399,
        "store": "iv-nad-skin-fast-glow-iv-drip-bundle"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Vitamin C",
        "note": "A powerful antioxidant that boosts collagen synthesis."
      },
      {
        "name": "Selenium",
        "note": "A trace mineral that protects skin cells by neutralizing free radicals."
      },
      {
        "name": "Electrolytes",
        "note": "A blend of essential minerals that replenishes electrolytes."
      },
      {
        "name": "Ascorbic Acid",
        "note": "Powerful antioxidant that helps protect reproductive cells."
      },
      {
        "name": "Alpha Lipoic Acid",
        "note": "A potent antioxidant that helps reduce oxidative stress."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Supports immunity, metabolism, and hormone balance for overall."
      },
      {
        "name": "Magnesium Chloride",
        "note": "Supports muscles, hydration, and recovery."
      }
    ],
    "benefits": [
      "Boosts cellular energy and metabolism with NAD+",
      "Supports skin health, radiance, and hydration",
      "Reduces dullness and promotes a youthful, glowing complexion",
      "Enhances hydration and replenishes essential vitamins and minerals",
      "Combines overall wellness and skin rejuvenation in one treatment"
    ],
    "idealFor": [
      "Individuals seeking glowing, hydrated, and youthful-looking skin",
      "Those experiencing fatigue, dull skin, or early signs of aging",
      "Anyone looking to revitalize their body from the inside out",
      "Clients wanting a comprehensive wellness treatment that combines energy, cellular repair, and skin glow"
    ],
    "faqs": [
      {
        "q": "What is the NAD+ and Skin Fast Glow IV Drip Bundle?",
        "a": "A dual-action IV therapy delivering NAD+ for cellular energy and repair, combined with a skin-focused nutrient infusion to enhance glow, hydration, and overall skin vitality."
      },
      {
        "q": "How does it work?",
        "a": "Nutrients are delivered directly into the bloodstream for maximum absorption, supporting cellular function with NAD+ while boosting skin hydration, radiance, and repair with essential vitamins, minerals, and antioxidants."
      },
      {
        "q": "Who can benefit from this therapy?",
        "a": "Ideal for individuals looking to improve skin radiance, hydration, and overall wellness, especially those experiencing fatigue, dullness, or early signs of aging."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120–180 minutes, ensuring deep cellular repair, optimal nutrient absorption, and effective skin revitalization."
      },
      {
        "q": "Is it safe?",
        "a": "Yes, administered by trained medical professionals using sterile, high-quality ingredients with strict safety protocols."
      }
    ],
    "image": "/images/products/nad-skin-fast-glow-bundle.jpg"
  },
  {
    "slug": "nad-gut-cleanse-bundle",
    "name": "NAD+ & Gut Cleanse Bundle",
    "clubs": [
      "fusion-recharge"
    ],
    "tagline": "Clear your skin, refresh your gut, and recharge your cells from within.",
    "description": "Support your digestive health and achieve radiant skin with the NAD+ and Gut Cleanse & Acne Cure IV Drip Bundle. This advanced infusion combines NAD+, a vital coenzyme that fuels cellular energy, supports DNA repair, and promotes healthy aging, with a gut- and skin-focused nutrient blend designed to detoxify, reduce inflammation, and combat acne. By addressing both cellular function and gut-skin health, this therapy helps you feel energized, balanced, and glowing from the inside out.",
    "price": 1446,
    "packages": [
      {
        "sessions": 3,
        "perSession": 1446,
        "total": 4399,
        "store": "iv-nad-gut-cleanse-acne-cure-iv-drip-bundle"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Vitamin B1",
        "note": "Supports energy production by converting nutrients into fuel."
      },
      {
        "name": "Vitamin B6",
        "note": "Plays a crucial role in metabolism and brain health."
      },
      {
        "name": "Vitamin B12",
        "note": "Boosts red blood cell formation and neurological function."
      },
      {
        "name": "Ascorbic Acid",
        "note": "Powerful antioxidant that helps protect reproductive cells."
      },
      {
        "name": "NAD+",
        "note": "A vital cellular coenzyme supports energy production."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Supports immunity, metabolism, and hormone balance for overall."
      },
      {
        "name": "Magnesium Chloride",
        "note": "Supports muscles, hydration, and recovery."
      }
    ],
    "benefits": [
      "Boosts cellular energy and metabolism with NAD+",
      "Supports gut health and detoxification",
      "Promotes clear, healthy skin and reduces acne flare-ups",
      "Enhances hydration and replenishes essential nutrients",
      "Combines overall wellness, digestive support, and skin clarity in one treatment"
    ],
    "idealFor": [
      "Individuals dealing with acne, skin inflammation, or gut imbalance",
      "Those experiencing fatigue, low energy, or digestive discomfort",
      "Anyone looking to improve skin clarity and overall wellness",
      "Clients wanting a comprehensive treatment for energy, detox, and skin health"
    ],
    "faqs": [
      {
        "q": "What is the NAD+ and Gut Cleanse & Acne Cure IV Drip Bundle?",
        "a": "A dual-action IV therapy that delivers NAD+ for cellular energy and repair, combined with nutrients targeting gut health, detoxification, and acne reduction."
      },
      {
        "q": "How does it work?",
        "a": "The infusion delivers nutrients directly into the bloodstream for maximum absorption, supporting cellular repair with NAD+ while promoting gut balance and skin health with targeted vitamins, minerals, and antioxidants."
      },
      {
        "q": "Who can benefit from this therapy?",
        "a": "Ideal for individuals seeking improved energy, clearer skin, and gut health, especially for those struggling with acne, inflammation, or digestive issues."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120–180 minutes, allowing deep cellular repair, optimal nutrient absorption, and effective gut and skin support."
      },
      {
        "q": "Is it safe?",
        "a": "Yes, administered by trained medical professionals using sterile, high-quality ingredients with strict safety protocols."
      }
    ],
    "image": "/images/products/nad-gut-cleanse-bundle.jpg"
  },
  {
    "slug": "nad-women-health-bundle",
    "name": "NAD+ & Women's Health Bundle",
    "clubs": [
      "fusion-recharge"
    ],
    "tagline": "Support your fertility, boost cellular energy, and rejuvenate your body from within.",
    "description": "Enhance your reproductive wellness and overall vitality with the NAD+ and Women’s Health & Fertility IV Drip Bundle. This specialized infusion combines NAD+, a crucial coenzyme that fuels cellular energy, supports DNA repair, and promotes healthy aging, with a fertility-focused nutrient blend designed to optimize hormonal balance, reproductive health, and hydration. By targeting both cellular function and reproductive wellness, this therapy empowers your body to feel revitalized, balanced, and ready to thrive.",
    "price": 1446,
    "packages": [
      {
        "sessions": 3,
        "perSession": 1446,
        "total": 4399,
        "store": "iv-nad-women-health-fertility-iv-drip-bundle"
      }
    ],
    "duration": "120 – 180 min",
    "ingredients": [
      {
        "name": "Vitamin B1",
        "note": "Supports energy production by converting nutrients into fuel."
      },
      {
        "name": "Vitamin B6",
        "note": "Plays a crucial role in metabolism and brain health."
      },
      {
        "name": "Vitamin B12",
        "note": "Boosts red blood cell formation and neurological function."
      },
      {
        "name": "Ascorbic Acid",
        "note": "Powerful antioxidant that helps protect reproductive cells."
      },
      {
        "name": "N-Acetylcysteine",
        "note": "Provides antioxidant protection and supports reduction."
      },
      {
        "name": "Zinc Sulfate",
        "note": "Supports immunity, metabolism, and hormone balance for overall."
      },
      {
        "name": "Magnesium Chloride",
        "note": "Supports muscles, hydration, and recovery."
      }
    ],
    "benefits": [
      "Supports cellular energy and metabolism with NAD+",
      "Promotes reproductive health and hormonal balance",
      "Enhances hydration and replenishes essential electrolytes",
      "Combines energy, wellness, and fertility support in one comprehensive infusion"
    ],
    "idealFor": [
      "Women looking to improve fertility and reproductive health",
      "Individuals seeking increased energy, vitality, and cellular support",
      "Those experiencing fatigue, hormonal imbalance, or dehydration",
      "Clients wanting a targeted wellness treatment for fertility, immunity, and hydration"
    ],
    "faqs": [
      {
        "q": "What is the NAD+ and Women’s Health & Fertility IV Drip Bundle?",
        "a": "A dual-action IV therapy delivering NAD+ for cellular energy and DNA repair, combined with fertility-focused nutrients to support reproductive wellness and hydration."
      },
      {
        "q": "How does it work?",
        "a": "Nutrients are infused directly into the bloodstream for optimal absorption, providing cellular support with NAD+ while delivering reproductive and hydration-enhancing vitamins, minerals, and electrolytes."
      },
      {
        "q": "Who can benefit from this therapy?",
        "a": "Women aiming to support fertility, hormonal balance, energy levels, and hydration, particularly during preconception planning, stress, or low-energy periods."
      },
      {
        "q": "How long does a session take?",
        "a": "Sessions typically last 120–180 minutes, ensuring deep cellular repair, nutrient absorption, and enhanced reproductive and overall wellness."
      },
      {
        "q": "Is it safe?",
        "a": "Yes, administered by trained medical professionals using sterile, high-quality ingredients with strict safety protocols."
      }
    ],
    "image": "/images/products/nad-women-health-bundle.jpg"
  }
];
