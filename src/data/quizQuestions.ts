export interface QuizQuestion {
  id: string;
  category: 'First Aid' | 'Blood Donation' | 'Mental Health' | 'Disaster Preparedness' | 'Hygiene' | 'Humanitarian Awareness' | 'Environment';
  question: string;
  options: string[];
  correctAnswer: number; // 0-indexed
  explanation: string;
  sourceIds: string[];
}

export const QUIZ_QUESTIONS_POOL: QuizQuestion[] = [
  // First Aid (5 questions)
  {
    id: 'q-fa-1',
    category: 'First Aid',
    question: 'When encountering someone who has suddenly collapsed and is unresponsive, what should be your immediate first action?',
    options: [
      'Offer them cold water or sweet juice immediately',
      'Assess scene safety for hazards, check responsiveness and call emergency services (112)',
      'Vigorously shake their head and pull them to a standing position',
      'Leave immediately to find someone older without evaluating the surroundings'
    ],
    correctAnswer: 1,
    explanation: 'Safety always comes first. Ensure the scene is safe for both you and the individual, check for breathing/responsiveness, and contact emergency responders (112 in India). Never give liquids to an unresponsive person.',
    sourceIds: ['src-who-fa', 'src-emergency-112']
  },
  {
    id: 'q-fa-2',
    category: 'First Aid',
    question: 'What is the scientifically recommended first-aid measure for a mild thermal burn?',
    options: [
      'Apply toothpaste, butter, or cooking oil immediately',
      'Pack the burn directly with solid ice cubes',
      'Cool the area gently under cool, clean running water for 10 to 20 minutes',
      'Prick any resulting blisters to release the fluid build-up'
    ],
    correctAnswer: 2,
    explanation: 'Authoritative guidance advises cooling thermal burns with cool (not freezing) running water for 10-20 minutes. Ice causes tissue ischemia, while oils and toothpaste trap heat and increase infection risk.',
    sourceIds: ['src-who-fa', 'src-ifrc-fa']
  },
  {
    id: 'q-fa-3',
    category: 'First Aid',
    question: 'How should a standard spontaneous nosebleed be managed in an alert individual?',
    options: [
      'Tilt the head back and swallow any blood that drains into the throat',
      'Sit upright, lean forward slightly, and pinch the soft part of the nose for 10–15 minutes',
      'Lie completely flat with the legs elevated on pillows',
      'Blow the nose forcefully every few minutes to clear clots'
    ],
    correctAnswer: 1,
    explanation: 'Leaning slightly forward prevents blood from draining down the throat into the stomach or airways, reducing nausea and aspiration risk. Pinching the soft part compresses the vascular Kiesselbach plexus.',
    sourceIds: ['src-ifrc-fa']
  },
  {
    id: 'q-fa-4',
    category: 'First Aid',
    question: 'If a person is experiencing severe external bleeding from an open arm wound without an embedded object, what should you do?',
    options: [
      'Apply firm, continuous direct pressure with a clean cloth or sterile dressing',
      'Wash the wound continuously under a high-pressure tap and leave it open',
      'Apply a loose tourniquet around their neck to slow circulation',
      'Rub antiseptic powder vigorously into the deep tissue'
    ],
    correctAnswer: 0,
    explanation: 'Direct, continuous pressure with clean cloth or sterile gauze helps platelets form a clot and controls hemorrhaging. Call for emergency medical support if bleeding does not stop.',
    sourceIds: ['src-who-fa', 'src-ifrc-fa']
  },
  {
    id: 'q-fa-5',
    category: 'First Aid',
    question: 'When an adult is conscious but choking severely and cannot speak, cough, or breathe, what is appropriate?',
    options: [
      'Encourage them to drink a glass of water quickly',
      'Perform recognized first aid choking protocols (such as back blows and abdominal thrusts) if trained and summon emergency help',
      'Turn them upside down by their ankles',
      'Blindly sweep your fingers deep inside their mouth with no object visible'
    ],
    correctAnswer: 1,
    explanation: 'Severe airway obstruction requires immediate emergency assistance and approved choking interventions. Blind finger sweeps can push the foreign object deeper.',
    sourceIds: ['src-who-fa', 'src-ifrc-fa']
  },

  // Blood Donation (5 questions)
  {
    id: 'q-bd-1',
    category: 'Blood Donation',
    question: 'Why is pre-donation health screening and haemoglobin testing strictly performed prior to every donation?',
    options: [
      'Solely to determine the monetary value of the blood unit',
      'To safeguard both donor safety and the health of the recipient who will receive the transfusion',
      'To verify academic attendance and college credentials',
      'To make the blood donation procedure take as long as possible'
    ],
    correctAnswer: 1,
    explanation: 'Health screening ensures the donor is physically able to donate without adverse health impacts (e.g. adequate haemoglobin, safe blood pressure) and ensures transfusion safety for recipients.',
    sourceIds: ['src-nbtc', 'src-eraktkosh']
  },
  {
    id: 'q-bd-2',
    category: 'Blood Donation',
    question: 'Which of the following is a medically accurate fact regarding voluntary blood donation?',
    options: [
      'Donating blood permanently decreases your body’s total strength and immunity',
      'The plasma liquid volume lost during donation is typically replenished by the body within 24 to 48 hours with adequate hydration',
      'One cannot donate blood if they have a healthy lifestyle and normal weight',
      'Blood donation can transmit infectious diseases to the donor from sterile disposable needles'
    ],
    correctAnswer: 1,
    explanation: 'Blood donation utilizes sterile, single-use, disposable equipment so donors cannot contract blood-borne infections. Blood fluid volume is restored rapidly with proper hydration.',
    sourceIds: ['src-nbtc', 'src-who-bd']
  },
  {
    id: 'q-bd-3',
    category: 'Blood Donation',
    question: 'What is an essential post-donation self-care recommendation provided by blood collection centres?',
    options: [
      'Immediately participate in heavy weightlifting or sprint marathons',
      'Rest in the observation lounge for 10–15 minutes, drink fluids, and avoid strenuous physical exertion for the day',
      'Skip meals for the rest of the day to let the liver rest',
      'Remove the pressure bandage within 30 seconds and rub the puncture site'
    ],
    correctAnswer: 1,
    explanation: 'Post-donation rest and hydration prevent vasovagal syncope (dizziness/fainting) and allow cardiovascular adaptation.',
    sourceIds: ['src-eraktkosh', 'src-nbtc']
  },
  {
    id: 'q-bd-4',
    category: 'Blood Donation',
    question: 'How do blood components (red cells, platelets, fresh frozen plasma) derived from one donation assist healthcare?',
    options: [
      'They can be separated to treat different patients with specific clinical needs, such as dengue platelet depletion or trauma shock',
      'They can only ever be utilized as whole blood for surgical bone fractures',
      'They are preserved indefinitely for up to 20 years in room temperature containers',
      'They replace the need for sterile hospital surgery entirely'
    ],
    correctAnswer: 0,
    explanation: 'Component separation allows single donations to yield red cells for anaemia/surgery, platelets for oncology/dengue, and plasma for clotting deficiencies.',
    sourceIds: ['src-who-bd', 'src-nbtc']
  },
  {
    id: 'q-bd-5',
    category: 'Blood Donation',
    question: 'In India, which government portal provides verified information on blood bank locations, stock availability, and voluntary donor registration?',
    options: [
      'e-RaktKosh (under Ministry of Health and Family Welfare)',
      'Social Media Group Chats',
      'Unverified messaging forward lists',
      'Wikipedia discussion forums'
    ],
    correctAnswer: 0,
    explanation: 'e-RaktKosh is the official digital initiative by the Government of India connecting licensed blood banks, inventory records, and donor camps nationwide.',
    sourceIds: ['src-eraktkosh']
  },

  // Mental Health (5 questions)
  {
    id: 'q-mh-1',
    category: 'Mental Health',
    question: 'If a close peer expresses feeling persistently overwhelmed, exhausted, and hopeless, what is an empathetic initial response?',
    options: [
      '“Everyone feels that way, you just need to snap out of it and smile.”',
      '“I hear you, and it sounds really difficult. I am here for you if you’d like to talk, and we can look for support together.”',
      '“Stop overreacting or you will ruin everyone’s mood.”',
      'Ignore their statement and change the subject to sports'
    ],
    correctAnswer: 1,
    explanation: 'Active listening without premature judgment, validating emotions, and offering compassionate presence reduces isolation and builds trust.',
    sourceIds: ['src-who-mh']
  },
  {
    id: 'q-mh-2',
    category: 'Mental Health',
    question: 'What is the purpose of the 5-4-3-2-1 sensory grounding technique during heightened stress or anxiety?',
    options: [
      'To test your memory of historical facts and formulas',
      'To gently redirect mental focus away from spiraling intrusive thoughts to concrete immediate sensory inputs in the present moment',
      'To medically cure chronic neurodevelopmental conditions instantly',
      'To fall into deep sleep within 10 seconds'
    ],
    correctAnswer: 1,
    explanation: 'Grounding engages the senses (sight, touch, sound, smell, taste) to anchor the nervous system in the physical present, reducing acute cognitive overwhelm.',
    sourceIds: ['src-who-mh']
  },
  {
    id: 'q-mh-3',
    category: 'Mental Health',
    question: 'What is the toll-free number for Tele-MANAS, India’s 24/7 national tele-mental health support service?',
    options: [
      '14416 (or 1800-891-4416)',
      '99999',
      '1000',
      '12345'
    ],
    correctAnswer: 0,
    explanation: 'Tele-MANAS was launched by the Govt. of India to provide free, confidential psychological counselling across multiple regional languages via 14416.',
    sourceIds: ['src-telemanas']
  },
  {
    id: 'q-mh-4',
    category: 'Mental Health',
    question: 'Which of the following statements about mental health support is true?',
    options: [
      'Seeking professional therapy or counselling is a sign of personal emotional failure',
      'Mental well-being is an integral component of overall health, and asking for support is a healthy, proactive step',
      'People should always suppress their emotions so as not to burden others',
      'Mental health challenges are merely imaginary and do not interact with physiological factors'
    ],
    correctAnswer: 1,
    explanation: 'Mental health is intrinsically linked to biological, social, and psychological factors. Seeking guidance is a sign of self-awareness and strength.',
    sourceIds: ['src-who-mh']
  },
  {
    id: 'q-mh-5',
    category: 'Mental Health',
    question: 'If you suspect someone is in immediate crisis or at risk of self-harm, what should you avoid doing?',
    options: [
      'Staying with them if it is safe while seeking qualified professional or emergency help',
      'Promising to keep their life-threatening safety risk a complete secret from everyone',
      'Connecting them with trusted adults, counsellors, or crisis helplines',
      'Speaking in a calm, non-confrontational manner'
    ],
    correctAnswer: 1,
    explanation: 'Never promise secrecy regarding someone’s acute safety or life risk. Confidentiality must be broken responsibly to involve emergency professionals or trusted support systems.',
    sourceIds: ['src-telemanas', 'src-who-mh']
  },

  // Disaster Preparedness (5 questions)
  {
    id: 'q-dp-1',
    category: 'Disaster Preparedness',
    question: 'During a sudden earthquake tremor while inside a sturdy building, what is the globally recognized immediate safety action?',
    options: [
      'Run immediately into the elevators to descend quickly',
      'Drop to hands and knees, Cover your head and neck under sturdy furniture, and Hold On until shaking stops',
      'Rush onto exterior balconies to jump onto grass',
      'Stand near large decorative glass windows and mirrors'
    ],
    correctAnswer: 1,
    explanation: '“Drop, Cover, and Hold On” protects from falling debris and prevents being thrown by ground motion. Elevators and glass windows present severe hazards during seismic events.',
    sourceIds: ['src-ndma']
  },
  {
    id: 'q-dp-2',
    category: 'Disaster Preparedness',
    question: 'Why is it critical to avoid walking or driving through moving floodwaters during heavy monsoon inundations?',
    options: [
      'Only because your footwear might get muddy and damp',
      'As little as 15 cm of fast-moving water can knock an adult off their feet, and hidden open drains, live electrical currents, or sinkholes can be fatal',
      'Floodwater is strictly reserved for municipal emergency boats only',
      'Moving water carries no physical momentum or risks'
    ],
    correctAnswer: 1,
    explanation: 'Water depth and current force are deceptive. Floodwaters often conceal open manholes, displaced live electrical cables, and biological contaminants.',
    sourceIds: ['src-ndma']
  },
  {
    id: 'q-dp-3',
    category: 'Disaster Preparedness',
    question: 'What is a fundamental component of a household Emergency Disaster Go-Bag?',
    options: [
      'Heavy porcelain dining sets and formal party apparel',
      'Clean bottled drinking water, non-perishable food, first aid kit, flashlight, emergency contacts, and essential medications',
      'Large desktop computer monitors and television sets',
      'Unsealed raw meat and dairy products'
    ],
    correctAnswer: 1,
    explanation: 'An emergency kit needs compact, portable essentials capable of sustaining household members for at least 72 hours until relief services mobilize.',
    sourceIds: ['src-ndma']
  },
  {
    id: 'q-dp-4',
    category: 'Disaster Preparedness',
    question: 'In the event of a residential or building fire emergency, what is the safest evacuation behavior when smoke is present?',
    options: [
      'Walk standing tall with your mouth wide open to test the smoke thickness',
      'Stay low and crawl underneath the rising toxic smoke layer towards the nearest marked exit',
      'Hide inside an enclosed cupboard or unventilated bathroom and wait silently',
      'Use the central elevators rather than emergency fire stairwells'
    ],
    correctAnswer: 1,
    explanation: 'Superheated toxic smoke and gases rise towards the ceiling. Cooler, cleaner air remains closer to the floor (within 30–60 cm). Always use stairwells, never elevators.',
    sourceIds: ['src-ndma', 'src-who-fa']
  },
  {
    id: 'q-dp-5',
    category: 'Disaster Preparedness',
    question: 'Which authority is the apex statutory body responsible for laying down national disaster management policies in India?',
    options: [
      'National Disaster Management Authority (NDMA)',
      'Federation of Indian Chambers of Commerce',
      'Central Board of Secondary Education',
      'Telecom Regulatory Authority'
    ],
    correctAnswer: 0,
    explanation: 'NDMA, headed by the Prime Minister of India, is the apex statutory body mandated by the Disaster Management Act 2005.',
    sourceIds: ['src-ndma']
  },

  // Hygiene & Environment (3 questions)
  {
    id: 'q-hy-1',
    category: 'Hygiene',
    question: 'According to WHO guidance, what is the effective duration for hand hygiene using soap and running water?',
    options: [
      '2 to 3 seconds with a quick rinse',
      'At least 40 to 60 seconds covering palms, backs of hands, interdigital spaces, and thumbs',
      '10 minutes until skin peels',
      'Handwashing is only necessary if visible black soot is present'
    ],
    correctAnswer: 1,
    explanation: 'Proper mechanical lathering for 40-60 seconds breaks the lipid bilayer of enveloped pathogens and removes microbes effectively.',
    sourceIds: ['src-unicef-hygiene', 'src-who-fa']
  },
  {
    id: 'q-hy-2',
    category: 'Environment',
    question: 'How does responsible segregation of household solid waste directly protect community public health?',
    options: [
      'It creates artificial landfills in residential playgrounds',
      'It prevents toxic leachate contamination of groundwater, reduces mosquito breeding vectors, and protects sanitation workers',
      'It has zero connection with disease outbreaks or waterborne illnesses',
      'It strictly increases plastic manufacturing consumption'
    ],
    correctAnswer: 1,
    explanation: 'Proper source segregation (wet, dry, sanitary) mitigates vector breeding (dengue, malaria), prevents hazardous occupational injuries, and prevents groundwater contamination.',
    sourceIds: ['src-unicef-hygiene']
  },
  {
    id: 'q-hy-3',
    category: 'Humanitarian Awareness',
    question: 'What is the core philosophy underpinning Youth Red Cross (YRC) and humanitarian volunteerism in universities?',
    options: [
      'Accumulating commercial profit and exclusive competition trophies',
      'Health, Service, and Friendship: empowering youth to protect human dignity, relieve suffering, and build community resilience',
      'Enforcing mandatory military draft orders',
      'Replacing formal emergency medical doctors with untrained adolescents'
    ],
    correctAnswer: 1,
    explanation: 'The fundamental motto and pillars of Youth Red Cross are Protection of Health and Life, Service to the Sick and Suffering, and Promotion of National & International Friendship.',
    sourceIds: ['src-ircs']
  },

  // Humanitarian Awareness (2 questions)
  {
    id: 'q-ha-1',
    category: 'Humanitarian Awareness',
    question: 'Why is non-discrimination considered a sacred cornerstone of humanitarian action during emergencies?',
    options: [
      'Because relief must be provided solely based on human need without distinction of nationality, race, religious beliefs, or social status',
      'To ensure that only wealthy donors receive medical treatment first',
      'Because it simplifies paperwork during tax audits',
      'To prevent young volunteers from assisting elderly citizens'
    ],
    correctAnswer: 0,
    explanation: 'The fundamental principle of Impartiality and Humanity dictates that aid is guided solely by urgency of distress without discrimination.',
    sourceIds: ['src-ifrc-fa', 'src-ircs']
  },
  {
    id: 'q-ha-2',
    category: 'Humanitarian Awareness',
    question: 'What is the unified emergency contact number throughout India for immediate police, fire, ambulance, and disaster dispatch?',
    options: [
      '112',
      '911',
      '999',
      '000'
    ],
    correctAnswer: 0,
    explanation: 'Emergency Response Support System (ERSS) 112 is the pan-India single emergency number that coordinates all emergency services.',
    sourceIds: ['src-emergency-112']
  }
];
