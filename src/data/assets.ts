import { Asset } from '../types';

export const ASSETS: Asset[] = [
  // ================= VEHICLES =================
  {
    id: 'a_bicycle',
    name: 'Old Bicycle',
    category: 'vehicle',
    cost: 1800,
    bonusDesc: '+5% Job payout',
    bonusType: 'work_reward',
    bonusValue: 0.05,
    icon: 'Bike',
    description: 'A rusty cycle that gets you around village paths.'
  },
  {
    id: 'a_scooter',
    name: 'Scooter (Activa)',
    category: 'vehicle',
    cost: 35000,
    bonusDesc: '+10% Job payout',
    bonusType: 'work_reward',
    bonusValue: 0.10,
    icon: 'Pocket',
    description: 'Convenient gearless scooter to zip around town lanes.'
  },
  {
    id: 'a_bike',
    name: 'Bike (Splendor)',
    category: 'vehicle',
    cost: 65000,
    bonusDesc: '+15% Job payout',
    bonusType: 'work_reward',
    bonusValue: 0.15,
    icon: 'Bike',
    description: 'Reliable high-mileage motorcycle for robust transits.'
  },
  {
    id: 'a_auto',
    name: 'Auto Rickshaw',
    category: 'vehicle',
    cost: 150000,
    bonusDesc: '+25% Job payout',
    bonusType: 'work_reward',
    bonusValue: 0.25,
    icon: 'Car',
    description: 'Three-wheeler which bypasses gridlocks and carriers products.'
  },
  {
    id: 'a_truck',
    name: 'Mini Pickup Van',
    category: 'vehicle',
    cost: 450000,
    bonusDesc: '+10% Business income',
    bonusType: 'business_income',
    bonusValue: 0.10,
    icon: 'Truck',
    description: 'Compact diesel carrier ideal for retail logistics.'
  },
  {
    id: 'a_suv',
    name: 'Mahindra Thar SUV',
    category: 'vehicle',
    cost: 1600000,
    bonusDesc: '+15% Business income, +500 Reputation',
    bonusType: 'business_income',
    bonusValue: 0.15,
    icon: 'CarFront',
    description: 'Command massive road presence. Pure power move!'
  },
  {
    id: 'a_helicopter',
    name: 'Private Helicopter',
    category: 'vehicle',
    cost: 180000000,
    bonusDesc: '+10000 Reputation, +40% Business income',
    bonusType: 'reputation',
    bonusValue: 10000,
    icon: 'Car',
    description: 'Fly above gridlocks and look down at your empire.'
  },

  // ================= HOUSES =================
  {
    id: 'a_mud',
    name: 'Mud House (Kaccha)',
    category: 'house',
    cost: 5000,
    bonusDesc: '+5 Reputation',
    bonusType: 'reputation',
    bonusValue: 5,
    icon: 'Home',
    description: 'Simple thatched roof. Cozy but vulnerable to monsoon.'
  },
  {
    id: 'a_small',
    name: 'Small Brick House',
    category: 'house',
    cost: 120000,
    bonusDesc: '+60 Reputation',
    bonusType: 'reputation',
    bonusValue: 60,
    icon: 'Home',
    description: 'One room concrete house with sturdy walls and plumbing.'
  },
  {
    id: 'a_concrete',
    name: 'Two Story Bungalow',
    category: 'house',
    cost: 650000,
    bonusDesc: '+350 Reputation',
    bonusType: 'reputation',
    bonusValue: 350,
    icon: 'Home',
    description: 'A spacious layout with columns and a compound fence.'
  },
  {
    id: 'a_farmhouse',
    name: 'Scenic Farmhouse',
    category: 'house',
    cost: 2500000,
    bonusDesc: '+3% Land land value growth, +1200 Reputation',
    bonusType: 'land_growth',
    bonusValue: 0.03,
    icon: 'Trees',
    description: 'Plush garden bypass, mango groves and clean scenery.'
  },
  {
    id: 'a_villa',
    name: 'Luxury Town Mansion',
    category: 'house',
    cost: 15000000,
    bonusDesc: '+6000 Reputation',
    bonusType: 'reputation',
    bonusValue: 6000,
    icon: 'Building',
    description: 'Premium gates and fountains. A secure symbol of wealth.'
  },

  // ================= LIFESTYLE =================
  {
    id: 'a_smartphone',
    name: 'Redmi Smartphone',
    category: 'lifestyle',
    cost: 12000,
    bonusDesc: '+5% Job success chance',
    bonusType: 'work_reward',
    bonusValue: 0.05,
    icon: 'Smartphone',
    description: 'Fast internet to chat and check crops/rates online.'
  },
  {
    id: 'a_laptop',
    name: 'Lenovo Laptop',
    category: 'lifestyle',
    cost: 45000,
    bonusDesc: '+10% Job success chance',
    bonusType: 'work_reward',
    bonusValue: 0.10,
    icon: 'Laptop',
    description: 'Great tool to code, study courses, or edit balances.'
  },
  {
    id: 'a_goldchain',
    name: 'Heavy Gold Chain',
    category: 'lifestyle',
    cost: 110000,
    bonusDesc: '+80 Reputation boost',
    bonusType: 'reputation',
    bonusValue: 80,
    icon: 'Sparkles',
    description: 'Pure 24-carat local gold chain worn boldly at tea stalls.'
  },
  {
    id: 'a_watch',
    name: 'Rolex Luxury Watch',
    category: 'lifestyle',
    cost: 750000,
    bonusDesc: '+400 Reputation',
    bonusType: 'reputation',
    bonusValue: 400,
    icon: 'Clock',
    description: 'High mechanical excellence. Glints at negotiations.'
  },

  // ================= BUSINESS TOOLS =================
  {
    id: 'a_fridge',
    name: 'Commercial Deep Freezer',
    category: 'business_tool',
    cost: 30000,
    bonusDesc: '-5% General Business expenses',
    bonusType: 'expense_reduction',
    bonusValue: 0.05,
    icon: 'Snowflake',
    description: 'Preserve milk, sweets and food items, eliminating waste.'
  },
  {
    id: 'a_billing_m',
    name: 'Billing & POS System',
    category: 'business_tool',
    cost: 15000,
    bonusDesc: '+3% Business Income',
    bonusType: 'business_income',
    bonusValue: 0.03,
    icon: 'Printer',
    description: 'Fast print receipts and track stock securely.'
  },
  {
    id: 'a_cctv',
    name: 'CCTV Security Setup',
    category: 'business_tool',
    cost: 25000,
    bonusDesc: '-5% Business loss risks',
    bonusType: 'expense_reduction',
    bonusValue: 0.05,
    icon: 'Eye',
    description: 'Keep 4 bullet cameras recording. Repels thieves.'
  },
  {
    id: 'a_website',
    name: 'E-commerce Website',
    category: 'business_tool',
    cost: 50000,
    bonusDesc: '+10% Business income',
    bonusType: 'business_income',
    bonusValue: 0.10,
    icon: 'Globe',
    description: 'Accept custom deliveries and double store client count.'
  },

  // ================= INVESTMENT ASSETS =================
  {
    id: 'a_gold_coin',
    name: 'Physical Gold Bars',
    category: 'investment',
    cost: 300000,
    bonusDesc: 'Priceless inflation hedge + appreciates passively (+₹50/day)',
    bonusType: 'rent_income',
    bonusValue: 50,
    icon: 'Sparkles',
    description: 'Solid store of brick sovereign gold locked in bank vault.'
  },
  {
    id: 'a_mutual_fund',
    name: 'IndiGrow Mutual Fund',
    category: 'investment',
    cost: 500000,
    bonusDesc: 'Passive daily dividends (₹100/day cash)',
    bonusType: 'rent_income',
    bonusValue: 100,
    icon: 'TrendingUp',
    description: 'Basket of blue chip corporate stocks managed by experts.'
  },
  {
    id: 'a_rental_flat',
    name: 'Rented Suburban Flat',
    category: 'investment',
    cost: 1800000,
    bonusDesc: 'Generates daily tenant rent (+₹400/day)',
    bonusType: 'rent_income',
    bonusValue: 400,
    icon: 'Home',
    description: 'Two-bedroom apartment in town centers generating passive cash.'
  },
  {
    id: 'a_apartment_complex',
    name: 'City Commercial Building',
    category: 'investment',
    cost: 8500000,
    bonusDesc: 'Generates massive lease rent (+₹2200/day)',
    bonusType: 'rent_income',
    bonusValue: 2200,
    icon: 'Building2',
    description: 'Triple floor shopping block currently leased out to bank branches.'
  }
];
export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};
