import { Opportunity } from '../types';

export const OPPORTUNITIES: Opportunity[] = [
  // ================= FESTIVAL OPPORTUNITIES =================
  {
    id: 'opt_durga',
    title: 'Durga Puja Food Stall',
    category: 'festival',
    durationDays: 5,
    investmentRequired: 10000,
    expectedReturnMin: 1.6,
    expectedReturnMax: 2.8,
    riskLevel: 'Medium',
    requiredEducation: ['food_safety'],
    successChance: 0.88,
    icon: 'Apple',
    description: 'Rent a temporary bamboo stall during puja week to sell egg rolls and chicken kababs.'
  },
  {
    id: 'opt_diwali',
    title: 'Diwali Sweet Supply Order',
    category: 'festival',
    durationDays: 5,
    investmentRequired: 25000,
    expectedReturnMin: 1.5,
    expectedReturnMax: 3.0,
    riskLevel: 'Low',
    requiredBusiness: 'b_sweet', // requires sweet shop!
    successChance: 0.92,
    icon: 'Cookie',
    description: 'Bulk buy milk fat and sugar to fulfill a corporate Diwali sweets gifting order.'
  },
  {
    id: 'opt_holi',
    title: 'Holi Organic Color Stall',
    category: 'festival',
    durationDays: 3,
    investmentRequired: 4000,
    expectedReturnMin: 1.4,
    expectedReturnMax: 2.4,
    riskLevel: 'Medium',
    successChance: 0.85,
    icon: 'Sun',
    description: 'Stock up on herbal gulals and water balloons to sell at the main town crossroads.'
  },
  {
    id: 'opt_wedding',
    title: 'Wedding Season Catering',
    category: 'festival',
    durationDays: 6,
    investmentRequired: 60000,
    expectedReturnMin: 1.8,
    expectedReturnMax: 3.2,
    riskLevel: 'Medium',
    requiredLicense: ['food_license'], // requires food license!
    successChance: 0.80,
    icon: 'Utensils',
    description: 'Supply traditional wedding buffet dinners for a wealthy Zamindar daughter.'
  },

  // ================= BUSINESS / TENDER OPPORTUNITIES =================
  {
    id: 'opt_highway_tender',
    title: 'Highway Drainage Tender',
    category: 'tender',
    durationDays: 12,
    investmentRequired: 300000,
    expectedReturnMin: 1.4,
    expectedReturnMax: 2.3,
    riskLevel: 'High',
    requiredBusiness: 'b_construction', // requires construction co!
    successChance: 0.70,
    icon: 'Wrench',
    description: 'Bid on the National Highway sub-drainage brick-laying concrete works.'
  },
  {
    id: 'opt_gov_road',
    title: 'Panchayat Village Road Cementing',
    category: 'tender',
    durationDays: 15,
    investmentRequired: 800000,
    expectedReturnMin: 1.5,
    expectedReturnMax: 2.6,
    riskLevel: 'High',
    requiredBusiness: 'b_construction',
    requiredLicense: ['company_reg'],
    successChance: 0.65,
    icon: 'Hammer',
    description: 'Government contract to cement the primary roads linking 3 nearby milk hubs.'
  },
  {
    id: 'opt_realestate',
    title: 'Kharif Plot Consolidation Deal',
    category: 'investment',
    durationDays: 20,
    investmentRequired: 1500000,
    expectedReturnMin: 1.6,
    expectedReturnMax: 3.0,
    riskLevel: 'Medium',
    requiredBusiness: 'b_realestate',
    requiredLicense: ['gst_reg'],
    successChance: 0.75,
    icon: 'Building',
    description: 'Buy out 4 small adjoining agricultural plots to resell to a high-end warehouse group.'
  },
  {
    id: 'opt_mobile_deal',
    title: 'Wholesale Smartphone Lot Price Drop',
    category: 'investment',
    durationDays: 8,
    investmentRequired: 150000,
    expectedReturnMin: 1.3,
    expectedReturnMax: 1.8,
    riskLevel: 'Low',
    requiredBusiness: 'b_mobile',
    successChance: 0.95,
    icon: 'Smartphone',
    description: 'A major electronics supplier bankrupt stock liquidation. Grab 40 premium 5G phones.'
  },
  {
    id: 'opt_export_mango',
    title: 'Alphonso Mango Export Order',
    category: 'contract',
    durationDays: 10,
    investmentRequired: 400000,
    expectedReturnMin: 1.5,
    expectedReturnMax: 2.8,
    riskLevel: 'Medium',
    requiredLicense: ['iec_code'], // requires import export code!
    successChance: 0.82,
    icon: 'Globe',
    description: 'Bulk buy and carton box vacuum-seal fresh pulp mangoes destined for Dubai supermarket chains.'
  }
];
