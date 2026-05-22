import { EducationCourse } from '../types';

export const EDUCATION_COURSES: EducationCourse[] = [
  // Basic Info courses
  {
    id: 'school_completed',
    name: 'School Completed',
    category: 'basic',
    cost: 0,
    durationDays: 0,
    requiredAge: 18,
    icon: 'School',
    description: '10th & 12th standard schooling complete. Your starting base.'
  },
  {
    id: 'computer_basics',
    name: 'Computer Basics',
    category: 'basic',
    cost: 1500,
    durationDays: 5,
    requiredAge: 18,
    skillBonus: 5,
    icon: 'Monitor',
    description: 'Learn keyboard shortcuts, folders, paint, word, and mouse typing.'
  },
  {
    id: 'spoken_english',
    name: 'Spoken English',
    category: 'basic',
    cost: 2000,
    durationDays: 7,
    requiredAge: 18,
    skillBonus: 8,
    icon: 'Languages',
    description: 'Boost conversation confidence and crack interviews easily.'
  },
  {
    id: 'basic_accounting',
    name: 'Basic Accounting',
    category: 'basic',
    cost: 4000,
    durationDays: 10,
    requiredAge: 18,
    skillBonus: 10,
    icon: 'Calculator',
    description: 'Learn simple ledger credits, debits, cash ledger and GST overview.'
  },
  {
    id: 'sales_training',
    name: 'Sales & Hustling',
    category: 'basic',
    cost: 3000,
    durationDays: 6,
    requiredAge: 18,
    skillBonus: 12,
    icon: 'Percent',
    description: 'The ancient art of negotiation, cold calling, and closing orders.'
  },

  // Practical Skill courses
  {
    id: 'driving_license',
    name: 'Driving License',
    category: 'skill',
    cost: 5000,
    durationDays: 10,
    requiredAge: 18,
    skillBonus: 15,
    icon: 'Car',
    description: 'Learn standard car/van controls and pass the transport department test.'
  },
  {
    id: 'food_safety',
    name: 'Food Safety Hygiene',
    category: 'skill',
    cost: 3000,
    durationDays: 5,
    requiredAge: 18,
    skillBonus: 8,
    icon: 'Utensils',
    description: 'SOPs for sanitizing pots, safe deep freezing, and clean cooking.'
  },
  {
    id: 'mobile_repair_course',
    name: 'Mobile Repair Course',
    category: 'skill',
    cost: 6000,
    durationDays: 12,
    requiredAge: 18,
    skillBonus: 20,
    icon: 'Smartphone',
    description: 'Dismantle phones, replace glass pane screens, and wire processors.'
  },
  {
    id: 'electrician_course',
    name: 'Electrician Training',
    category: 'skill',
    cost: 7000,
    durationDays: 15,
    requiredAge: 18,
    skillBonus: 20,
    icon: 'Zap',
    description: 'Splicing cables, home circuit layout, and safety grounding.'
  },
  {
    id: 'plumbing_course',
    name: 'Plumbing Training',
    category: 'skill',
    cost: 6000,
    durationDays: 10,
    requiredAge: 18,
    skillBonus: 15,
    icon: 'Wrench',
    description: 'Laying drainage, gluing PVC systems, and clearing blockages.'
  },
  {
    id: 'tailoring_course',
    name: 'Tailoring & Stitching',
    category: 'skill',
    cost: 4000,
    durationDays: 8,
    requiredAge: 18,
    skillBonus: 12,
    icon: 'Scissors',
    description: 'Measure fabrics, stitch custom dress collars, and hem borders.'
  },
  {
    id: 'digital_marketing_course',
    name: 'Digital Marketing PM',
    category: 'skill',
    cost: 15000,
    durationDays: 25,
    requiredAge: 18,
    skillBonus: 25,
    icon: 'Megaphone',
    description: 'Learn modern SEO, paid Facebook ads, and bulk messaging strategies.'
  },

  // Higher Degrees
  {
    id: 'iti_cert',
    name: 'ITI Certificate',
    category: 'professional',
    cost: 20000,
    durationDays: 30,
    requiredAge: 19,
    requiredEducation: 'school_completed',
    skillBonus: 30,
    icon: 'Hammer',
    description: 'Industrial Trade certificate for advanced electrical/welding works.'
  },
  {
    id: 'diploma',
    name: 'Polytechnic Diploma',
    category: 'professional',
    cost: 35000,
    durationDays: 45,
    requiredAge: 19,
    requiredEducation: 'school_completed',
    skillBonus: 40,
    icon: 'Clipboard',
    description: 'Engineering diploma. Unlocks Contractor roles and advanced factory sites.'
  },
  {
    id: 'bcom',
    name: 'B.Com (Finance)',
    category: 'professional',
    cost: 45000,
    durationDays: 60,
    requiredAge: 19,
    requiredEducation: 'school_completed',
    skillBonus: 50,
    icon: 'BookOpen',
    description: 'Bachelor of Commerce degree focused in corporate finance & logistics.'
  },
  {
    id: 'bba',
    name: 'BBA (Management)',
    category: 'professional',
    cost: 50000,
    durationDays: 60,
    requiredAge: 19,
    requiredEducation: 'school_completed',
    skillBonus: 50,
    icon: 'Award',
    description: 'Bachelor of Business Administration covering brand management and HR.'
  },
  {
    id: 'hotel_management',
    name: 'B.Sc Hotel Management',
    category: 'professional',
    cost: 75000,
    durationDays: 75,
    requiredAge: 19,
    skillBonus: 60,
    icon: 'Hotel',
    description: 'Detailed training on world hospitality, restaurant ops, and buffet planning.'
  },
  {
    id: 'pharmacy_degree',
    name: 'D.Pharm (Pharmacy)',
    category: 'professional',
    cost: 80000,
    durationDays: 75,
    requiredAge: 19,
    skillBonus: 60,
    icon: 'Activity',
    description: 'Detailed pharmacology diploma course covering chemistry and medicine storage.'
  },
  {
    id: 'software_dev',
    name: 'Software Dev Boot',
    category: 'professional',
    cost: 50000,
    durationDays: 90,
    requiredAge: 19,
    requiredEducation: 'computer_basics',
    skillBonus: 70,
    icon: 'FileCode2',
    description: 'Learn Node.js, databases, and structural coding to become a true developer.'
  },
  {
    id: 'mba',
    name: 'MBA (Executive)',
    category: 'professional',
    cost: 150000,
    durationDays: 90,
    requiredAge: 21,
    requiredEducation: 'bba',
    skillBonus: 80,
    icon: 'GraduationCap',
    description: 'Top-tier master of business. Massively raises corporate performance bonuses.'
  },

  // Business Permits & Licenses
  {
    id: 'gst_reg',
    name: 'GST Registration',
    category: 'permit',
    cost: 5000,
    durationDays: 3,
    requiredAge: 18,
    icon: 'CheckSquare',
    description: 'Required legally to trade, sell items or services beyond standard village limits.'
  },
  {
    id: 'trade_license',
    name: 'Trade License',
    category: 'permit',
    cost: 3000,
    durationDays: 4,
    requiredAge: 18,
    icon: 'FileText',
    description: 'Commercial municipal permission allowing store setup in town centers.'
  },
  {
    id: 'food_license',
    name: 'FSSAI Food License',
    category: 'permit',
    cost: 10000,
    durationDays: 15,
    requiredAge: 18,
    icon: 'Coins',
    description: 'Safety registration authorizing setup of catering, sweet stores, and restaurants.'
  },
  {
    id: 'pharmacy_license',
    name: 'Drug Retail License',
    category: 'permit',
    cost: 120000,
    durationDays: 20,
    requiredAge: 21,
    requiredEducation: 'pharmacy_degree',
    icon: 'Shield',
    description: 'Mandatory license standard for operating pharmacies and clinical stocks.'
  },
  {
    id: 'iec_code',
    name: 'Import Export Code (IEC)',
    category: 'permit',
    cost: 15000,
    durationDays: 7,
    requiredAge: 21,
    icon: 'Globe',
    description: 'DGFT code mandatory for shipping or importing merchandise globally.'
  },
  {
    id: 'company_reg',
    name: 'Pvt Ltd Registration',
    category: 'permit',
    cost: 25000,
    durationDays: 10,
    requiredAge: 21,
    icon: 'Briefcase',
    description: 'Incorporates your brand as a legal enterprise to issue shares and bid on contracts.'
  },
  {
    id: 'petrol_dealership',
    name: 'OMC Fuel Dealership License',
    category: 'permit',
    cost: 500000,
    durationDays: 30,
    requiredAge: 21,
    icon: 'Fuel',
    description: 'Massive permit required to set up petrol bunks and deal in industrial fuel.'
  }
];
