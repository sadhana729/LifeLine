export interface EmergencyKitItem {
  id: string;
  name: string;
  category: 'Essentials' | 'Safety' | 'Communication' | 'Health' | 'Documents' | 'Personal';
  description: string;
  importance: 'High' | 'Medium' | 'Essential';
}

export const EMERGENCY_KIT_ITEMS: EmergencyKitItem[] = [
  {
    id: 'kit-water',
    name: 'Drinking Water (at least 3-4 liters per person)',
    category: 'Essentials',
    description: 'Clean drinking water in sealed, durable bottles for hydration and basic hygiene.',
    importance: 'Essential'
  },
  {
    id: 'kit-food',
    name: 'Non-Perishable Food (3-day supply)',
    category: 'Essentials',
    description: 'Energy bars, dried fruits, canned foods, biscuits, and ready-to-eat dry rations.',
    importance: 'Essential'
  },
  {
    id: 'kit-fa',
    name: 'Comprehensive First Aid Kit',
    category: 'Health',
    description: 'Sterile gauze rolls, band-aids, antiseptic solution, medical scissors, tape, and burn dressing.',
    importance: 'Essential'
  },
  {
    id: 'kit-meds',
    name: 'Prescription & Daily Medications',
    category: 'Health',
    description: 'At least a 7-day supply of personal chronic medications (inhalers, insulin, blood pressure pills).',
    importance: 'Essential'
  },
  {
    id: 'kit-flashlight',
    name: 'High-Lumen Flashlight & Spare Batteries',
    category: 'Safety',
    description: 'Essential for blackouts, navigating unlit stairwells, or night evacuations.',
    importance: 'Essential'
  },
  {
    id: 'kit-whistle',
    name: 'Loud Emergency Whistle',
    category: 'Safety',
    description: 'Allows you to signal location to rescue search teams without exhausting your voice shouting.',
    importance: 'High'
  },
  {
    id: 'kit-powerbank',
    name: 'Charged High-Capacity Power Bank & Cables',
    category: 'Communication',
    description: 'To keep mobile phones operational for emergency calls (112) and weather broadcasts.',
    importance: 'Essential'
  },
  {
    id: 'kit-contacts',
    name: 'Physical Printed Emergency Contact Card',
    category: 'Communication',
    description: 'Laminated card with family, local hospital, and emergency numbers in case phone batteries fail.',
    importance: 'High'
  },
  {
    id: 'kit-docs',
    name: 'Copies of Important ID & Insurance in Waterproof Pouch',
    category: 'Documents',
    description: 'Aadhaar/National ID, health insurance cards, bank details, and emergency cash.',
    importance: 'High'
  },
  {
    id: 'kit-hygiene',
    name: 'Sanitary Supplies, Soap & Sanitizer',
    category: 'Personal',
    description: 'Menstrual hygiene products, pocket soap sheets, alcohol wipes, and toothbrush kit.',
    importance: 'High'
  },
  {
    id: 'kit-clothing',
    name: 'Waterproof Poncho & Spare Warm Clothing',
    category: 'Personal',
    description: 'Keeps you dry and prevents hypothermia during wet monsoon floods or cyclones.',
    importance: 'Medium'
  },
  {
    id: 'kit-multitool',
    name: 'Compact Multi-Tool or Sturdy Pocket Knife',
    category: 'Safety',
    description: 'For opening cans, cutting cords, or making minor adjustments during shelter stay.',
    importance: 'Medium'
  }
];

export interface BloodDonationMyth {
  id: string;
  statement: string;
  isFact: boolean;
  explanation: string;
  source: string;
}

export const BLOOD_MYTHS_DATA: BloodDonationMyth[] = [
  {
    id: 'myth-1',
    statement: 'Blood donation is safe for eligible donors when performed by trained professionals in accredited blood centres.',
    isFact: true,
    explanation: 'Fact. Licensed centres follow strict biomedical safety guidelines. Single-use sterile disposable equipment is used, ensuring zero chance of contracting blood-borne infections.',
    source: 'National Blood Transfusion Council (NBTC)'
  },
  {
    id: 'myth-2',
    statement: 'Every single person can donate blood at any time, regardless of their health, weight, or medical status.',
    isFact: false,
    explanation: 'Myth. Eligibility requires meeting specific criteria (age 18–65, weight 45kg+, haemoglobin 12.5g/dL+) to protect donor safety and recipient health.',
    source: 'e-RaktKosh / Drugs & Cosmetics Rules'
  },
  {
    id: 'myth-3',
    statement: 'Pre-donation health screening and haemoglobin testing protect both the donor and the patient receiving the blood.',
    isFact: true,
    explanation: 'Fact. Screening identifies temporary conditions like anaemia, infection, or medication conflicts before collection, ensuring transfusion safety.',
    source: 'WHO Blood Safety Guidelines'
  },
  {
    id: 'myth-4',
    statement: 'Donating blood permanently decreases your body’s strength, immunity, and athletic performance.',
    isFact: false,
    explanation: 'Myth. Whole blood volume is quickly restored by the body within 24 to 48 hours with adequate fluids, and red blood cells regenerate in a few weeks.',
    source: 'NBTC / Indian Red Cross Society'
  },
  {
    id: 'myth-5',
    statement: 'Donors should follow advice before and after donation, such as eating a healthy meal, hydrating, and resting.',
    isFact: true,
    explanation: 'Fact. Hydration and a healthy meal 2-3 hours prior reduce the incidence of vasovagal dizziness and ensure a smooth recovery.',
    source: 'e-RaktKosh Guidelines'
  },
  {
    id: 'myth-6',
    statement: 'Eligibility requirements can vary depending on medications, recent international travel, piercings, or illnesses.',
    isFact: true,
    explanation: 'Fact. Medical conditions, recent vaccinations, or travel to malaria-endemic areas carry temporary deferral periods to protect public health.',
    source: 'NBTC Regulatory Framework'
  },
  {
    id: 'myth-7',
    statement: 'Blood donation is always a completely painless experience with zero sensation.',
    isFact: false,
    explanation: 'Myth. While very brief, donors typically feel a mild initial pinch as the sterile needle is inserted, similar to a routine blood test.',
    source: 'WHO Blood Safety Guidelines'
  },
  {
    id: 'myth-8',
    statement: 'Prospective donors must disclose all relevant health information and recent medications honestly during donor screening.',
    isFact: true,
    explanation: 'Fact. Honest self-disclosure is a legal and moral pillar of blood safety to protect vulnerable patients whose immune systems are compromised.',
    source: 'NBTC / Drugs and Cosmetics Rules'
  }
];
