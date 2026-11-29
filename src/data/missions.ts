export interface MissionOption {
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface Mission {
  id: string;
  category: 'First Aid' | 'Mental Health' | 'Blood Donation' | 'Disaster Preparedness' | 'Hygiene';
  title: string;
  scenario: string;
  question: string;
  options: MissionOption[];
  explanation: string;
  badgeEarned: string;
  iconName: string;
}

export const MISSIONS_DATA: Mission[] = [
  {
    id: 'mission-1',
    category: 'First Aid',
    title: 'Crowded College Auditorium: Sudden Collapse',
    scenario: 'You are attending an annual cultural symposium in a packed college auditorium. Suddenly, a student two rows ahead collapses into the aisle and becomes unresponsive. Several attendees around them panic, and someone starts vigorously shaking them while attempting to pour cold bottled water into their mouth.',
    question: 'What is the most responsible, safety-conscious first response?',
    options: [
      {
        text: 'Forcefully open their jaws and make them swallow sweet juice or water immediately.',
        isCorrect: false,
        feedback: 'Inappropriate. Never administer liquids or food to an unresponsive person. Impaired airway reflexes can cause fluid to enter the lungs (aspiration), leading to asphyxiation.'
      },
      {
        text: 'Assess scene safety for hazards, ask someone specifically to call 112 emergency services, check for responsiveness and breathing, and assist within your training.',
        isCorrect: true,
        feedback: 'Spot on! Ensuring the area is safe, summoning professional emergency help (112), and verifying breathing before providing trained care prevents further injury and protects life.'
      },
      {
        text: 'Vigorously shake their head and pull them up into a standing posture to force blood flow.',
        isCorrect: false,
        feedback: 'Dangerous. Rough manipulation can aggravate potential cervical spine injuries or cause a secondary collapse if blood pressure is severely low.'
      },
      {
        text: 'Walk away immediately assuming other students will surely handle the situation.',
        isCorrect: false,
        feedback: 'Passive bystander effect can delay life-saving care. Even calling emergency services or clearing crowd congestion is a vital small action you can do.'
      }
    ],
    explanation: 'Scene safety, early recognition, clear emergency communication (calling 112), and checking breathing form the critical initial links in emergency survival chains.',
    badgeEarned: 'First Responder Eye',
    iconName: 'HeartPulse'
  },
  {
    id: 'mission-2',
    category: 'Mental Health',
    title: 'The Silent Roommate: Compassionate Presence',
    scenario: 'Your classmate and hostel roommate has missed classes for several consecutive days, stays in bed with lights off, and appears visibly distressed. When asked, they whisper quietly: “I just feel completely overwhelmed, exhausted, and feel like I am a burden to everyone around me.”',
    question: 'How can you respond with empathy, dignity, and practical care?',
    options: [
      {
        text: 'Tell them: “You are overreacting, everyone has exams. Just think positive and snap out of it!”',
        isCorrect: false,
        feedback: 'Invalidating. Minimizing emotional distress creates feelings of shame and isolation, discouraging the person from opening up further.'
      },
      {
        text: 'Listen attentively without judgment, validate their struggle, offer genuine companionship, and gently encourage connecting with campus counselling or Tele-MANAS (14416).',
        isCorrect: true,
        feedback: 'Compassionate and responsible! Offering a non-judgmental listening ear while destigmatizing professional support is one of the most effective ways to support someone struggling.'
      },
      {
        text: 'Immediately share their private confession on social media or group chats so peers can tease them.',
        isCorrect: false,
        feedback: 'Harmful and breaches trust. Empathy and confidentiality are essential unless there is imminent danger to life, where formal emergency support must be involved.'
      },
      {
        text: 'Force them to go to a crowded noisy party against their explicit wishes to “cheer them up”.',
        isCorrect: false,
        feedback: 'Overwhelming. Forcing an overstimulated or deeply distressed person into intense social environments often amplifies acute anxiety.'
      }
    ],
    explanation: 'Active, compassionate listening without unsolicited advice, coupled with gentle awareness of institutional resources like Tele-MANAS (14416), provides a safe lifeline.',
    badgeEarned: 'Empathetic Listener',
    iconName: 'Brain'
  },
  {
    id: 'mission-3',
    category: 'Blood Donation',
    title: 'Campus Blood Drive: Dispelling Misinformation',
    scenario: 'The Youth Red Cross unit in your college is hosting a voluntary blood donation camp in association with a government blood bank. A fellow student insists to a crowd: “Donating blood will make you permanently weak, ruin your physical stamina for life, and puts you at risk of catching diseases from the needle!”',
    question: 'What is the most constructive and accurate way to clarify this?',
    options: [
      {
        text: 'Aggressively mock them publicly and force everyone in the group to donate immediately without consent.',
        isCorrect: false,
        feedback: 'Counterproductive. Coercion contradicts voluntary blood donation ethics, and mocking people reinforces resistance rather than understanding.'
      },
      {
        text: 'Share evidence-based facts: explain that certified blood banks use single-use sterile disposable equipment (zero infection risk) and that hydration restores blood volume rapidly, while doctor screening ensures only eligible donors participate.',
        isCorrect: true,
        feedback: 'Excellently handled! Providing calm, scientific facts dispels unfounded fears and empowers individuals to make voluntary, informed health decisions.'
      },
      {
        text: 'Agree with them and advise all students to avoid ever donating blood in hospitals.',
        isCorrect: false,
        feedback: 'Harmful myth endorsement. Voluntary blood donations are vital for accident victims, thalassaemia patients, surgical procedures, and maternal health.'
      },
      {
        text: 'Claim that anyone with any medical condition should donate blood without answering medical questionnaires.',
        isCorrect: false,
        feedback: 'Unsafe. Transparent medical questionnaires and haemoglobin testing protect donor safety and recipient well-being.'
      }
    ],
    explanation: 'Voluntary non-remunerated blood donation operates under rigorous clinical standards. Clear education overcomes myths and saves lives.',
    badgeEarned: 'Fact Advocate',
    iconName: 'Droplets'
  },
  {
    id: 'mission-4',
    category: 'Disaster Preparedness',
    title: 'Monsoon Flash Inundation: The Safe Choice',
    scenario: 'Relentless coastal monsoon rains have flooded your town’s lower roads with muddy, swiftly moving water roughly knee-deep. You need to return to your accommodation. An acquaintance suggests: “Let’s just wade through that flooded underpass or ride our scooter across, it’s only water!”',
    question: 'What is the safest, preparedness-guided decision to take?',
    options: [
      {
        text: 'Ride the scooter rapidly into the deep water to cross before the engine cuts off.',
        isCorrect: false,
        feedback: 'Extremely dangerous. Swift currents can sweep vehicles away, and stalling in deep water risks entrapment and drowning.'
      },
      {
        text: 'Halt immediately, avoid entering moving floodwaters, move to higher secure ground, check official local disaster advisories (NDMA/State Disaster Authority), and take safe marked high routes.',
        isCorrect: true,
        feedback: 'Wise decision! Just 15 cm of moving water can topple an adult, and floodwaters frequently hide open sewage drains, submerged power lines, and deep debris.'
      },
      {
        text: 'Jump into the water to swim and take selfies for social media thrills.',
        isCorrect: false,
        feedback: 'Reckless behavior during emergencies endangers yourself and diverts critical rescue personnel away from vulnerable people.'
      },
      {
        text: 'Touch hanging wet power cables along the curb to check if the power is still on.',
        isCorrect: false,
        feedback: 'Fatal risk. Submerged or hanging power lines can energize standing water with deadly electrical currents.'
      }
    ],
    explanation: 'Turn Around, Don’t Drown! Respecting the physical force and hidden hazards of floodwaters is a foundational tenet of disaster safety.',
    badgeEarned: 'Disaster Guardian',
    iconName: 'Shield'
  },
  {
    id: 'mission-5',
    category: 'Hygiene',
    title: 'Community Outreach: Infection Prevention',
    scenario: 'You and your peer volunteers have completed an afternoon community clean-up drive and waste segregation initiative. Everyone is sweaty, hands have handled shared equipment, and the team gathers to share evening snacks and finger foods.',
    question: 'What immediate hygiene procedure should the entire team follow before eating?',
    options: [
      {
        text: 'Wipe hands on dry trousers and start eating finger food right away.',
        isCorrect: false,
        feedback: 'Inadequate. Dry cloth wiping does not eliminate microscopic pathogens or chemical residues accumulated during clean-up activities.'
      },
      {
        text: 'Wash hands thoroughly with clean running water and soap for 40–60 seconds, scrubbing palms, fingernails, and between fingers, or use certified alcohol rub if water is unavailable.',
        isCorrect: true,
        feedback: 'Essential hygiene standard! Mechanical handwashing with soap breaks down bacteria and viral envelopes, preventing fecal-oral and contact contamination.'
      },
      {
        text: 'Only people whose hands look visibly stained with mud need to wash.',
        isCorrect: false,
        feedback: 'Misleading. Most harmful pathogens and enteric microbes are microscopic and invisible to the naked eye.'
      },
      {
        text: 'Rinse fingertips under water for half a second without using any soap.',
        isCorrect: false,
        feedback: 'Insufficient. A brief rinse lacks the friction and surfactant action necessary to detach and wash away microbes.'
      }
    ],
    explanation: 'Proper hand hygiene with soap and running water remains one of humanity’s most effective, accessible public health interventions.',
    badgeEarned: 'Hygiene Champion',
    iconName: 'Sparkles'
  }
];
