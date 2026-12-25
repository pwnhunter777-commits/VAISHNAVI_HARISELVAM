export const INTERNSHIP_DETAILS_URL = 'https://share.google/m72hWyD1TP1H3P3rX';

export const IMAGES = {
  portrait: '/src/assets/images/vaishnavi_hero_portrait_1798193096802.jpg',
  hospitalPharmacy: '/src/assets/images/hospital_pharmacy_internship_1798193098132.jpg',
  qaLaboratory: '/src/assets/images/pharma_qa_laboratory_1798193098656.jpg',
  polyherbalGel: '/src/assets/images/polyherbal_gel_research_1798193098674.jpg',
} as const;

export const PROFILE = {
  name: 'Vaishnavi Hariselvam',
  displayName: 'VAISHNAVI HARISELVAM',
  title: 'B.Pharm Graduate | Entry-Level Pharmacist',
  heroIntro:
    'Committed to safe, evidence-based medication management, attentive patient counselling, and rigorous pharmaceutical quality assurance.',
  about:
    'A detail-oriented B.Pharm graduate with hospital internship and quality assurance experience. Interested in pharmaceutical sciences, medication safety, prescription handling, and delivering quality patient care.',
  phoneDisplay: '+91 81245 66524',
  phoneHref: 'tel:+918124566524',
  email: 'Vaishnavihariselvam25@gmail.com',
  emailHref: 'mailto:Vaishnavihariselvam25@gmail.com',
  location: 'Mahadevi, Trichy, Tamil Nadu, India',
  languages: 'Tamil and English',
} as const;

export const HERO_HIGHLIGHTS = [
  {
    value: '8.15 SGPA',
    label: 'B.Pharm Graduate',
    detail: 'Class of 2026',
  },
  {
    value: '3 Months',
    label: 'Hospital Internship',
    detail: 'Dec 2025 – Feb 2026',
  },
  {
    value: 'IPQA Role',
    label: 'Quality Assurance',
    detail: 'Lifecare Formulation Pvt. Ltd.',
  },
  {
    value: 'Bilingual',
    label: 'Patient Counselling',
    detail: 'Tamil and English',
  },
] as const;

export const ABOUT_FOCUS_AREAS = [
  {
    id: 'sciences',
    title: 'Pharmaceutical Sciences',
    description: 'Strong academic grounding in formulation principles, pharmacology, and drug evaluation.',
  },
  {
    id: 'safety',
    title: 'Medication Safety',
    description: 'Careful verification of dosages, drug interactions, contraindications, and storage standards.',
  },
  {
    id: 'prescriptions',
    title: 'Prescription Handling',
    description: 'Structured review and accurate interpretation supporting timely, error-free dispensing.',
  },
  {
    id: 'care',
    title: 'Patient Care',
    description: 'Clear, empathetic counselling in Tamil and English to support treatment adherence.',
  },
] as const;

export const INTERNSHIP = {
  role: 'Pharmacy Intern',
  hospital: 'Dharan Multi-Speciality Hospital, Salem',
  duration: 'December 2025 – February 2026',
  detailsUrl: INTERNSHIP_DETAILS_URL,
  responsibilities: [
    'Prescription handling and review.',
    'Patient counselling.',
    'Medication management assistance.',
  ],
} as const;

export const WORK_EXPERIENCE = {
  role: 'Quality Assurance (IPQA)',
  company: 'Lifecare Formulation Private Limited',
  responsibilities: [
    'In-process quality assurance in production and packing.',
    'Raw material dispensing.',
    'Packing material dispensing.',
  ],
} as const;

export const EDUCATION_TIMELINE = [
  {
    id: 'bpharm',
    degree: 'Bachelor of Pharmacy (B.Pharm)',
    institution: 'Jainee College of Pharmacy, The Tamil Nadu Dr. M.G.R. Medical University',
    score: '8.15 SGPA',
    year: '2026',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Government Girls Higher Secondary School, State Board',
    score: '85%',
    year: '2021',
  },
  {
    id: 'sslc',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Government Girls Higher Secondary School, State Board',
    score: '86%',
    year: '2019',
  },
] as const;

export type SkillCategory = 'all' | 'clinical' | 'quality' | 'strengths';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  iconKey:
    | 'clipboard'
    | 'pill'
    | 'layers'
    | 'calculator'
    | 'shield'
    | 'thermometer'
    | 'boxes'
    | 'microscope'
    | 'users'
    | 'clock'
    | 'search';
}

export const SKILL_FILTERS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Competencies' },
  { id: 'clinical', label: 'Clinical Pharmacy' },
  { id: 'quality', label: 'Quality & Operations' },
  { id: 'strengths', label: 'Professional Strengths' },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'prescription-review',
    name: 'Prescription Review and Interpretation',
    category: 'clinical',
    categoryLabel: 'Clinical Pharmacy',
    iconKey: 'clipboard',
  },
  {
    id: 'medication-dispensing',
    name: 'Medication Dispensing',
    category: 'clinical',
    categoryLabel: 'Clinical Pharmacy',
    iconKey: 'pill',
  },
  {
    id: 'drug-classifications',
    name: 'Drug Classifications',
    category: 'clinical',
    categoryLabel: 'Clinical Pharmacy',
    iconKey: 'layers',
  },
  {
    id: 'dosage-calculation',
    name: 'Dosage Calculation',
    category: 'clinical',
    categoryLabel: 'Clinical Pharmacy',
    iconKey: 'calculator',
  },
  {
    id: 'drug-interactions',
    name: 'Drug Interactions and Contraindications',
    category: 'clinical',
    categoryLabel: 'Clinical Pharmacy',
    iconKey: 'shield',
  },
  {
    id: 'drug-storage',
    name: 'Drug Storage Conditions',
    category: 'quality',
    categoryLabel: 'Quality & Operations',
    iconKey: 'thermometer',
  },
  {
    id: 'inventory-management',
    name: 'Inventory Management',
    category: 'quality',
    categoryLabel: 'Quality & Operations',
    iconKey: 'boxes',
  },
  {
    id: 'ipqa',
    name: 'In-Process Quality Assurance',
    category: 'quality',
    categoryLabel: 'Quality & Operations',
    iconKey: 'microscope',
  },
  {
    id: 'teamwork',
    name: 'Teamwork and Coordination',
    category: 'strengths',
    categoryLabel: 'Professional Strengths',
    iconKey: 'users',
  },
  {
    id: 'time-management',
    name: 'Time Management',
    category: 'strengths',
    categoryLabel: 'Professional Strengths',
    iconKey: 'clock',
  },
  {
    id: 'attention-to-detail',
    name: 'Attention to Detail',
    category: 'strengths',
    categoryLabel: 'Professional Strengths',
    iconKey: 'search',
  },
];

export const RESEARCH_PROJECT = {
  kicker: 'Academic Research Project',
  degreeNote: 'Bachelor of Pharmacy · 2026',
  titlePrefix: 'Formulation and Evaluation of a Polyherbal Topical Gel Containing Extracts of ',
  botanicalOne: 'Ocimum tenuiflorum',
  titleMiddle: ' and ',
  botanicalTwo: 'Aloe vera',
  titleSuffix: ' for Antioxidant and Anti-inflammatory Activity.',
  highlights: [
    {
      label: 'Dosage Form',
      value: 'Polyherbal topical gel formulation',
    },
    {
      label: 'Primary Botanicals',
      value: 'Ocimum tenuiflorum & Aloe vera extracts',
    },
    {
      label: 'Evaluation Focus',
      value: 'Antioxidant & anti-inflammatory activity',
    },
  ],
} as const;

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#internship', label: 'Internship' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#research', label: 'Research' },
] as const;

export const FOOTER_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#internship', label: 'Internship' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#research', label: 'Research' },
  { href: '#contact', label: 'Contact' },
] as const;
