export interface ArticleSection {
  heading: string;
  body: string;
  keyPoints?: string[];
  warning?: string;
}

export interface AwarenessArticle {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  tagline: string;
  readingTime: string;
  accentColor: string;
  themeClass: string;
  iconName: string;
  summary: string;
  sections: ArticleSection[];
  sourceIds: string[];
}

export const AWARENESS_ARTICLES: Record<string, AwarenessArticle> = {
  'first-aid': {
    id: 'art-fa',
    slug: 'first-aid',
    title: 'First Aid Essentials',
    eyebrow: 'LEARN TO RESPOND',
    tagline: 'First aid starts with awareness. Recognize, protect, seek help, and respond.',
    readingTime: '5 min read',
    accentColor: '#DC2626',
    themeClass: 'from-rose-50 to-orange-50 text-rose-900 border-rose-200',
    iconName: 'HeartPulse',
    summary: 'Essential, scientifically sound first-aid principles for everyday emergencies—including fainting, thermal burns, nosebleeds, cuts, and choking. Always remember that scene safety and summoning professional help (112) come first.',
    sections: [
      {
        heading: 'The Three Golden Rules Before You Help',
        body: 'Whenever an incident occurs, remember the vital order of priority: Check for Danger, Assess & Seek Help, and Assist Safely within your abilities.',
        keyPoints: [
          '1. Scene Safety: Ensure the environment is free from ongoing hazards (fire, traffic, loose electric wires, gas leaks) before approaching.',
          '2. Check & Call 112: Check if the person is conscious and breathing normally. Designate someone clearly to call 112 or local emergency medical services.',
          '3. Provide Appropriate Care: Assist only within your verified level of knowledge. Never perform invasive procedures or guess medical dosages.'
        ],
        warning: 'This educational platform provides awareness information. It is not a substitute for certified practical first-aid certification or emergency medical dispatchers.'
      },
      {
        heading: 'Fainting or Collapse (Syncope)',
        body: 'Fainting is a temporary loss of consciousness caused by a brief reduction in cerebral blood flow. When someone collapses:',
        keyPoints: [
          'Lay the person flat on their back and loosen tight collars or waistbands.',
          'Elevate their legs 20–30 cm if there is no suspected fracture or spinal injury to assist venous return to the heart and brain.',
          'Ensure adequate ventilation by asking crowds to step back.',
          'If the person is breathing but remains unresponsive, place them in the stable recovery position (on their side) to keep the airway open.',
          'If there is NO normal breathing or only gasping, immediately suspect cardiac arrest: call 112 and begin continuous chest compressions (hands-only CPR) if trained.'
        ],
        warning: 'NEVER force an unconscious or drowsy person to drink water or eat food. Reflexes are suppressed and this can cause lethal pulmonary aspiration.'
      },
      {
        heading: 'Thermal Burns',
        body: 'Burns require immediate cooling to prevent the heat from continuing to damage deeper tissue layers.',
        keyPoints: [
          'Cool the burn immediately under gentle, cool running water for 10 to 20 minutes.',
          'Carefully remove loose clothing and jewelry near the burn before swelling occurs, but do NOT peel away fabric adhered directly to charred skin.',
          'Cover the cooled burn loosely with a clean, sterile, non-adherent dressing or clean plastic film.'
        ],
        warning: 'Do NOT use solid ice cubes (causes cold-induced necrosis), toothpaste, butter, flour, or turmeric. These trap heat and invite bacterial infection.'
      },
      {
        heading: 'Nosebleeds (Epistaxis)',
        body: 'Most nosebleeds originate from fragile capillary beds in the anterior nasal septum (Kiesselbach’s plexus).',
        keyPoints: [
          'Sit upright and lean forward slightly. Leaning forward prevents blood from trickling down the throat into the stomach.',
          'Pinch the soft lower part of the nose (just below the bony bridge) continuously with thumb and index finger for 10 to 15 minutes.',
          'Breathe calmly through the mouth and place a cool compress over the forehead or bridge of the nose if desired.',
          'If bleeding persists after 20 minutes of firm continuous pressure, seek medical evaluation.'
        ],
        warning: 'Do NOT tilt your head backwards. Swallowing blood causes vomiting and may mask active internal hemorrhage.'
      },
      {
        heading: 'Cuts and Severe External Bleeding',
        body: 'Controlling major blood loss is a race against time to preserve cardiovascular volume.',
        keyPoints: [
          'Apply firm, continuous direct pressure over the bleeding site using a clean cloth, sterile gauze, or gloved hand.',
          'Maintain pressure uninterrupted for at least 5–10 minutes to allow clotting cascade formation.',
          'If blood soaks through, add another layer of gauze on top—do NOT remove the initial soaked layer, as this tears away newly formed clots.',
          'If a sharp object (glass shard, knife) is deeply embedded in the wound, leave it in place. Apply pressure around the object to stabilize it; pulling it out can cause uncontrollable hemorrhage.'
        ]
      },
      {
        heading: 'Choking in Conscious Adults',
        body: 'Choking occurs when a foreign object blocks the larynx or trachea. Distinguish mild from severe obstruction:',
        keyPoints: [
          'Mild Obstruction (can cough forcefully, speak, or breathe): Encourage them to keep coughing. Do NOT interfere with their natural airway reflex.',
          'Severe Obstruction (cannot speak, silent cough, clutching neck, turns blue): Call emergency services immediately. If certified, administer up to 5 firm back blows between the shoulder blades followed by 5 abdominal thrusts (Heimlich maneuver).'
        ],
        warning: 'Never perform blind finger sweeps in the mouth unless the object is clearly visible and loose; blind sweeps can wedge the object deeper into the vocal cords.'
      }
    ],
    sourceIds: ['src-who-fa', 'src-ifrc-fa', 'src-emergency-112']
  },

  'blood-donation': {
    id: 'art-bd',
    slug: 'blood-donation',
    title: 'The Gift of Blood',
    eyebrow: 'THE GIFT THAT CONNECTS US',
    tagline: 'One voluntary donation. A world of difference for families in healthcare need.',
    readingTime: '4 min read',
    accentColor: '#E11D48',
    themeClass: 'from-rose-50 to-pink-50 text-rose-950 border-rose-200',
    iconName: 'Droplets',
    summary: 'Discover how voluntary non-remunerated blood donation powers life-saving medicine. Learn the step-by-step donation process, donor eligibility criteria in India, and debunk common misconceptions.',
    sections: [
      {
        heading: 'Why Blood Donation Matters',
        body: 'Blood cannot be manufactured synthetically in a factory. It can only come from a healthy human donor who steps forward out of compassion. Each unit of whole blood can be separated into life-saving components:',
        keyPoints: [
          'Red Blood Cells: Support severe anaemia, sickle cell disease, complex surgical operations, and trauma victims.',
          'Platelets: Critical for cancer chemotherapy patients, bone marrow transplant recipients, and severe dengue cases.',
          'Fresh Frozen Plasma & Cryoprecipitate: Vital for clotting factor deficiencies, burn shock resuscitation, and liver disorders.'
        ]
      },
      {
        heading: 'The 4-Step Donation Journey',
        body: 'Donating blood in a licensed blood bank or accredited camp is safe, hygienic, and structured:',
        keyPoints: [
          '1. Registration & Confidential Questionnaire: You provide proof of identity and complete a private health questionnaire regarding lifestyle and medical history.',
          '2. Health & Haemoglobin Check: A medical professional checks your pulse, blood pressure, weight, and a painless fingerprick test for haemoglobin level (must be at least 12.5 g/dL).',
          '3. The Donation: Performed by trained phlebotomists using sterile, single-use, sealed needles. The actual blood draw takes only 8–10 minutes (approx. 350–450 ml).',
          '4. Refreshment & Rest: Rest comfortably in the observation area for 10–15 minutes with juice and light snacks before continuing your day.'
        ],
        warning: 'All blood donation equipment is single-use, sterile, and discarded in biohazard disposal after every donor. There is ZERO risk of contracting HIV or hepatitis from donating blood.'
      },
      {
        heading: 'General Eligibility Guidelines in India',
        body: 'As laid down by the National Blood Transfusion Council (NBTC) and Drugs and Cosmetics Rules in India:',
        keyPoints: [
          'Age: Typically between 18 and 65 years.',
          'Weight: Minimum 45 kg for a 350 ml whole blood donation (50 kg+ for 450 ml collection).',
          'Haemoglobin: Minimum 12.5 g/dL.',
          'Donation Interval: Men can donate whole blood every 3 months; women can donate every 4 months.',
          'Temporary Deferrals: Recent tattooing or body piercing (deferral period typically 6–12 months), recent fever/antibiotics, travel to certain malaria zones, or post-pregnancy.'
        ]
      },
      {
        heading: 'Before and After Donation Self-Care',
        body: 'Maximise your comfort with these simple practices:',
        keyPoints: [
          'Before: Eat a nourishing meal 2–3 hours prior (never donate on an empty stomach). Drink plenty of water or fruit juices. Avoid smoking or alcohol.',
          'After: Drink extra fluids throughout the day. Keep the bandage dry and clean for 4–6 hours. Avoid heavy weightlifting or intense gym workouts for the rest of the day.'
        ]
      }
    ],
    sourceIds: ['src-nbtc', 'src-eraktkosh', 'src-who-bd']
  },

  'mental-health': {
    id: 'art-mh',
    slug: 'mental-health',
    title: 'Mental Well-being',
    eyebrow: 'YOUR WELL-BEING MATTERS',
    tagline: 'It is okay to pause. It is okay to ask for help. Building a compassionate community.',
    readingTime: '5 min read',
    accentColor: '#6366F1',
    themeClass: 'from-indigo-50 to-purple-50 text-indigo-950 border-indigo-200',
    iconName: 'Brain',
    summary: 'A compassionate, non-judgmental guide to understanding emotional well-being, practicing everyday self-care, supporting friends through distress, and reaching out to professional lifelines like Tele-MANAS (14416).',
    sections: [
      {
        heading: 'Understanding Mental Health as Part of Total Health',
        body: 'Mental well-being is not simply the absence of a diagnosed illness; it is the state in which we can navigate daily stresses, learn, work productively, and connect meaningfully with our community. Emotional ups and downs are a natural human experience.',
        keyPoints: [
          'Feelings of stress, loneliness, fatigue, or sadness are human responses to life pressures.',
          'Mental well-being is dynamic and fluctuates across semesters, transitions, and life events.',
          'Seeking support is an act of proactive self-respect, not a personal flaw or weakness.'
        ]
      },
      {
        heading: 'Everyday Pillars of Emotional Balance',
        body: 'Simple habits that sustain mental equilibrium:',
        keyPoints: [
          'Pause & Breathe: Intentionally step away from screens and rapid multitasking to reset your nervous system.',
          'Connection: Spend time with genuine friends or mentors who allow you to speak honestly without pretense.',
          'Gentle Movement: Walking, stretching, or sports release neurochemicals that improve mood and cognitive clarity.',
          'Sleep Hygiene: Consistent sleep schedules allow neurological consolidation and emotional regulation.',
          'Healthy Boundaries: It is acceptable and healthy to say “no” when your emotional plate is already full.'
        ]
      },
      {
        heading: 'How to Support a Friend in Distress',
        body: 'You do not have to be a certified therapist to be a meaningful friend. Often, genuine human presence is the most powerful first step:',
        keyPoints: [
          'Listen Actively: Give your full attention without checking messages. Let them finish their thoughts.',
          'Avoid Premature Fixes: Resist the urge to dismiss their pain with clichés like “It could be worse” or “Just be happy”.',
          'Offer Empathetic Phrases: Say “I am really glad you shared this with me,” or “You don’t have to carry this alone.”',
          'Encourage Support: Gently offer to accompany them to campus counselling or share verified resources.'
        ]
      },
      {
        heading: 'Recognizing Urgent Safety Needs',
        body: 'If someone speaks about suicide, self-harm, or feels unsafe:',
        keyPoints: [
          'Do NOT leave them alone if it is safe for you to stay with them.',
          'Listen without lecturing or acting shocked.',
          'Contact emergency services (112) or call Tele-MANAS (14416 / 1800-891-4416) together.',
          'Never agree to keep suicidal intentions or immediate danger a secret. Confidentiality must yield to saving a human life.'
        ],
        warning: 'Lifeline is an educational resource. If you or someone you know is going through severe distress, please dial 14416 (Tele-MANAS) or 112 immediately.'
      }
    ],
    sourceIds: ['src-telemanas', 'src-who-mh']
  },

  'disaster-preparedness': {
    id: 'art-dp',
    slug: 'disaster-preparedness',
    title: 'Disaster Preparedness',
    eyebrow: 'PREPAREDNESS STARTS BEFORE THE EMERGENCY',
    tagline: 'Ready before it happens. Simple planning protects lives, homes, and communities.',
    readingTime: '6 min read',
    accentColor: '#D97706',
    themeClass: 'from-amber-50 to-yellow-50 text-amber-950 border-amber-200',
    iconName: 'Shield',
    summary: 'Proactive disaster risk reduction protocols for floods, earthquakes, structural fires, and cyclones. Learn how to build an emergency go-bag, craft a household communication plan, and follow authoritative warnings.',
    sections: [
      {
        heading: 'The Power of Early Preparedness',
        body: 'Disasters strike with little warning. However, history demonstrates that communities with basic preparedness experience significantly fewer casualties and recover far faster.',
        keyPoints: [
          'Preparedness transforms panic into structured, rehearsed reactions.',
          'Always rely on official alerts from NDMA, the Indian Meteorological Department (IMD), or local district authorities—never rely on unverified social media forwards.',
          'Preparedness is an ongoing household habit, not a one-time panic reaction.'
        ]
      },
      {
        heading: 'Hazard-Specific Safety Protocols',
        body: 'Practical actions tailored to regional hazards in India:',
        keyPoints: [
          'Floods: Move to higher elevations. Never wade or drive through floodwaters (“Turn Around, Don’t Drown”). Turn off main electrical breakers if water enters living spaces.',
          'Earthquakes: If indoors, Drop, Cover, and Hold On beneath heavy tables or desks away from glass windows. If outdoors, move to open spaces away from power poles, signs, and tall walls.',
          'Building Fires: Stay low below the rising smoke layer (crawl). Touch doors with the back of your hand before opening—if hot, find an alternate route. Use emergency stairwells, never lifts.',
          'Cyclones: Secure loose outdoor roof sheeting, stay indoors away from windows, and keep mobile devices fully charged before winds escalate.'
        ]
      },
      {
        heading: 'Building Your 72-Hour Emergency Go-Bag',
        body: 'Every household should maintain a portable, waterproof backpack accessible near the exit:',
        keyPoints: [
          'Water: Clean drinking water in durable containers.',
          'Nutrition: High-energy, non-perishable foods (granola bars, nuts, biscuits, canned foods).',
          'First Aid & Medicine: Comprehensive first aid supplies and personal chronic prescription medications.',
          'Lighting & Power: LED torch, spare batteries, fully charged power bank, and whistle for signaling rescue teams.',
          'Documentation: Copies of identity cards, medical records, and emergency cash inside a sealed waterproof pouch.'
        ]
      }
    ],
    sourceIds: ['src-ndma', 'src-emergency-112']
  }
};
