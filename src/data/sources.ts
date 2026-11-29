export interface SourceReference {
  id: string;
  name: string;
  topic: 'First Aid' | 'Blood Donation' | 'Mental Health' | 'Disaster Preparedness' | 'Hygiene' | 'YRC' | 'General';
  url: string;
  description: string;
  officialBadge?: string;
}

export const SOURCES_DATA: SourceReference[] = [
  {
    id: 'src-who-fa',
    name: 'World Health Organization (WHO)',
    topic: 'First Aid',
    url: 'https://www.who.int/emergencies',
    description: 'Guidelines on clinical emergency management, basic first response and global emergency health protocol.',
    officialBadge: 'Global Health Authority'
  },
  {
    id: 'src-ifrc-fa',
    name: 'International Federation of Red Cross and Red Crescent Societies (IFRC)',
    topic: 'First Aid',
    url: 'https://www.ifrc.org/our-work/disaster-preparedness/first-aid',
    description: 'International first aid, resuscitation and education guidelines for community first responders.',
    officialBadge: 'Humanitarian Authority'
  },
  {
    id: 'src-ircs',
    name: 'Indian Red Cross Society (IRCS)',
    topic: 'YRC',
    url: 'https://www.indianredcross.org',
    description: 'Statutory humanitarian organisation in India promoting Youth Red Cross (YRC), voluntary blood donation and community disaster relief.',
    officialBadge: 'National Statutory Society'
  },
  {
    id: 'src-nbtc',
    name: 'National Blood Transfusion Council (NBTC), India',
    topic: 'Blood Donation',
    url: 'https://nbtc.naco.gov.in',
    description: 'National apex body for formulation of blood transfusion policies, donor safety regulations and quality assurance.',
    officialBadge: 'Ministry of Health & Family Welfare'
  },
  {
    id: 'src-eraktkosh',
    name: 'e-RaktKosh (MoHFW, Govt. of India)',
    topic: 'Blood Donation',
    url: 'https://eraktkosh.mohfw.gov.in',
    description: 'National portal facilitating voluntary blood donation, real-time blood stock availability and verified donor standards in India.',
    officialBadge: 'Government of India'
  },
  {
    id: 'src-who-bd',
    name: 'WHO Blood Safety Guidelines',
    topic: 'Blood Donation',
    url: 'https://www.who.int/news-room/fact-sheets/detail/blood-safety-and-availability',
    description: 'Authoritative data on global blood collection ethics, donor protection and voluntary non-remunerated donation metrics.',
    officialBadge: 'UN Specialized Agency'
  },
  {
    id: 'src-telemanas',
    name: 'Tele-MANAS (MoHFW National Mental Health Helpline, India)',
    topic: 'Mental Health',
    url: 'https://telemanas.mohfw.gov.in',
    description: '24/7 free, confidential psychological support tele-helpline service across India (Dial 14416 or 1800-891-4416).',
    officialBadge: 'National Helpline (14416)'
  },
  {
    id: 'src-who-mh',
    name: 'World Health Organization — Mental Well-being',
    topic: 'Mental Health',
    url: 'https://www.who.int/health-topics/mental-health',
    description: 'Global evidence-based psychological first-aid frameworks, grounding approaches and community empathy guides.',
    officialBadge: 'Global Health Authority'
  },
  {
    id: 'src-ndma',
    name: 'National Disaster Management Authority (NDMA), India',
    topic: 'Disaster Preparedness',
    url: 'https://ndma.gov.in',
    description: 'Apex body for disaster management in India providing emergency kit standards, flood, earthquake and cyclone survival protocols.',
    officialBadge: 'Govt. of India Apex Body'
  },
  {
    id: 'src-emergency-112',
    name: 'National Emergency Response Support System (ERSS 112)',
    topic: 'First Aid',
    url: 'https://112.gov.in',
    description: 'Pan-India single emergency contact number (112) integrating Police, Fire, Health and Disaster Management.',
    officialBadge: 'Pan-India Emergency Number 112'
  },
  {
    id: 'src-unicef-hygiene',
    name: 'UNICEF / WHO WASH Guidelines',
    topic: 'Hygiene',
    url: 'https://www.unicef.org/wash',
    description: 'Evidence-based hand hygiene, clean water practices and infection prevention principles in community settings.',
    officialBadge: 'UN Agency'
  }
];
