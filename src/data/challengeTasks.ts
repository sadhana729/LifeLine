export interface ChallengeTask {
  id: string;
  day: number;
  title: string;
  badge: string;
  task: string;
  description: string;
  suggestions: string[];
  reflectionPrompt: string;
}

export const CHALLENGE_TASKS: ChallengeTask[] = [
  {
    id: 'day-1',
    day: 1,
    title: 'The Helping Hand',
    badge: 'Kindness Starter',
    task: 'Offer proactive, voluntary assistance to someone who could use an extra hand today.',
    description: 'Service doesn’t require massive resources. It starts by noticing where a small gesture eases another person’s burden.',
    suggestions: [
      'Help a classmate or colleague understand a complex assignment topic or share neatly organized lecture notes.',
      'Assist someone carrying heavy campus equipment, groceries, or luggage.',
      'Hold an elevator door, guide someone who looks lost, or offer your seat on public transit.'
    ],
    reflectionPrompt: 'How did offering this small help make you and the other person feel?'
  },
  {
    id: 'day-2',
    day: 2,
    title: 'The Listening Ear',
    badge: 'Active Listener',
    task: 'Dedicate undivided, non-judgmental attention to someone in your circle today.',
    description: 'In a distracted world, genuine presence is a rare gift. Truly listening without planning your counterargument or checking your phone provides immense comfort.',
    suggestions: [
      'Reach out to a friend or family member and ask: “How have you really been doing lately?”',
      'Put your phone face down and give 15 uninterrupted minutes of active listening.',
      'Resist giving unsolicited quick fixes—validate their feelings instead.'
    ],
    reflectionPrompt: 'What did you notice about the power of simply listening without interrupting?'
  },
  {
    id: 'day-3',
    day: 3,
    title: 'The Knowledge Step',
    badge: 'Safety Aware',
    task: 'Learn and memorize one practical, verifiable health or emergency safety procedure.',
    description: 'When unexpected emergencies happen, preparedness replaces panic. Equip yourself with verified knowledge.',
    suggestions: [
      'Save the Pan-India emergency contact number 112 and Tele-MANAS 14416 on speed dial in your phone.',
      'Read and review the correct procedure for thermal burn first aid (cool running water for 10–20 mins, never ice/butter).',
      'Learn the 5-4-3-2-1 grounding technique to help yourself or a peer through acute anxiety.'
    ],
    reflectionPrompt: 'Which key safety fact did you internalize today, and why is it important?'
  },
  {
    id: 'day-4',
    day: 4,
    title: 'The Clean Environment',
    badge: 'Eco Guardian',
    task: 'Make one tangible, eco-conscious improvement in your immediate surroundings.',
    description: 'Public health and environmental health are intimately connected. Caring for shared spaces is a pillar of community service.',
    suggestions: [
      'Properly segregate household or campus waste into organic/wet and recyclable dry bins.',
      'Pick up and responsibly bin three pieces of discarded plastic litter on your walking route.',
      'Carry a reusable water bottle or cloth bag today to avoid single-use plastics.'
    ],
    reflectionPrompt: 'What small environmental habit could you easily continue every week?'
  },
  {
    id: 'day-5',
    day: 5,
    title: 'The Gratitude Act',
    badge: 'Heart of Gratitude',
    task: 'Express sincere appreciation to someone whose service often goes unnoticed.',
    description: 'Dignity and respect uplift entire communities. A heartfelt “thank you” validates those who keep our institutions running.',
    suggestions: [
      'Warmly thank campus sanitation staff, security guards, transport drivers, or canteen servers.',
      'Send an appreciative text note to a mentor, teacher, or parent thanking them for their quiet guidance.',
      'Acknowledge a team member’s quiet effort on a shared project.'
    ],
    reflectionPrompt: 'Who did you thank today, and how did their expression respond?'
  },
  {
    id: 'day-6',
    day: 6,
    title: 'The Awareness Share',
    badge: 'Community Voice',
    task: 'Share one verified awareness message or debunk a dangerous health myth with your peers.',
    description: 'Misinformation spreads fast, but responsible awareness is contagious. Become an anchor of credible information in your peer circles.',
    suggestions: [
      'Share the fact that voluntary blood donation uses single-use sterile needles and helps dengue/trauma patients.',
      'Share the Tele-MANAS 24/7 toll-free mental health helpline (14416) in a college student group.',
      'Explain to a friend why tilting the head backwards during a nosebleed is a misconception.'
    ],
    reflectionPrompt: 'What verified awareness fact did you share with your circle today?'
  },
  {
    id: 'day-7',
    day: 7,
    title: 'The Lifelong Commitment',
    badge: 'Lifeline Ambassador',
    task: 'Reflect on your 7-day experience and formulate one personal humanitarian pledge for the year.',
    description: 'Small daily actions form character. Transform this 7-day sprint into an enduring habit of service and civic care.',
    suggestions: [
      'Pledge to check your voluntary blood donor eligibility when you turn 18 and visit e-RaktKosh.',
      'Assemble a basic household emergency kit with flashlight, first aid gauze, and water.',
      'Enroll in a certified Youth Red Cross (YRC) or certified first-aid training course in your institution.'
    ],
    reflectionPrompt: 'What is one lasting humanitarian habit or commitment you will carry forward from Lifeline?'
  }
];
