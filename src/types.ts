export interface OfflineSummary {
  daysPassed: number;
  incomeEarned: number;
  expenseIncurred: number;
}

export interface DaySummary {
  day: number;
  income: number;
  expense: number;
  emiPaid: number;
  landValueChange: number;
  eventMsg: string | null;
  netProfit: number;
  cash: number;
  netWorth: number;
  isMissedEMI: boolean;
  emiMissed?: boolean;
  rankChanged: boolean;
  rankUpgraded?: boolean;
  newRank: string;
  isManualTrigger?: boolean;
  showLargeModal: boolean;
  eventSeverity?: "minor" | "medium" | "major" | null;
  landValuePercentChange?: number;
  netWorthMilestone?: boolean;
  hasMajorEvent?: boolean;
}

export interface BusinessState {
  level: number;
  isRented: boolean;
  rentPropertyId?: string;
}

export interface InventoryItem {
  itemId: string;
  name: string;
  quantity: number;
  averageCost: number;
  sellPrice: number;
}

export interface ActiveOpportunity {
  id: string;
  optId: string;
  daysRemaining: number;
  amountInvested: number;
  status: 'active' | 'success' | 'failed';
  reportMsg?: string;
}

export interface ActiveLandUpgrade {
  id: string;
  ownedLandId: string;
  upgradeId: string;
  daysRemaining: number;
}

export interface OwnedLand {
  id: string;
  landId: string;
  purchasePrice: number;
  currentValue: number;
  upgrades?: string[];
  isLeasedOut?: boolean;
  leaseIncomePerDay?: number;
}

export interface GameState {
  cash: number;
  debt: number;
  familyDebt: number;
  energy: number;
  maxEnergy: number;
  reputation: number;
  day: number;
  daySummary: DaySummary | null;
  dayReports: DaySummary[];
  offlineSummary: OfflineSummary | null;
  lastSaveTime: number;
  
  // Backwards compatible structures
  ownedBusinesses: Record<string, number>; // Maps businessId -> level (keep for migration and fallback)
  ownedBusinessesV2: Record<string, BusinessState>; // businessId -> structured state
  
  ownedLands: OwnedLand[];
  activeLoans: ActiveLoan[];
  ownedVehicles: string[];
  ownedHouses: string[];
  ownedLifestyle: string[]; // lifestyle asset IDs
  ownedBusinessTools: string[]; // business tool asset IDs
  ownedInvestments: string[]; // passive investment asset IDs
  
  // Tycoon Assets lists
  ownedTrucks: string[];
  ownedFarming: string[];
  ownedAircraft: string[];
  ownedBoats: string[];
  ownedIslands: string[];
  ownedSecurity: string[];
  
  // Home Upgrade System
  currentHomeId: string; // Active Home Level ID
  ownedHomeUpgrades: string[]; // List of purchased interior upgrade IDs

  logs: string[];
  activeEventMsg: string | null;

  // New Systems
  education: string[]; // list of completed course IDs
  skills: Record<string, number>; // skillName -> experience/level
  activeEducation: { courseId: string; daysRemaining: number } | null;
  inventory: InventoryItem[];
  activeOpportunities: ActiveOpportunity[];
  leasedProperties: string[]; // leased property IDs which player currently pays rent for
  activeLandUpgrades: ActiveLandUpgrade[];
  workers: HiredWorker[];
  selectedLanguage: 'en' | 'hi' | 'bn';

  // Trading and Investment System
  marketAssets?: any[]; // We will cast to MarketAsset if needed, or import/declare it
  tradingHoldings?: any[];
  tradingTransactions?: any[];
  tradingSIPs?: any[];
  watchlist?: string[];
  activeMarketEvent?: { eventId: string; daysRemaining: number } | null;
}

export interface Job {
  id: string;
  name: string;
  category: 'daily' | 'skilled' | 'professional' | 'high_income';
  rewardMin: number;
  rewardMax: number;
  energyCost: number;
  successChance: number;
  reqReputation: number;
  requiredEducation?: string[];
  requiredAge?: number;
  risk?: number;
  skillGain?: { skillName: string; amount: number };
  reputationGain?: number;
  icon: string;
  description: string;
}

export interface EducationCourse {
  id: string;
  name: string;
  category: 'basic' | 'skill' | 'professional' | 'permit';
  cost: number;
  durationDays: number;
  requiredAge: number;
  requiredEducation?: string;
  skillBonus?: number;
  businessBonus?: number;
  unlockJobs?: string[];
  unlockBusinesses?: string[];
  icon: string;
  description: string;
}

export interface Business {
  id: string;
  name: string;
  category: 'Village' | 'Town' | 'City' | 'Luxury';
  purchaseCost: number;
  dailyIncomeMin: number;
  dailyIncomeMax: number;
  dailyExpense: number;
  rentCost: number;
  staffCost: number;
  maxLevel: number;
  upgradeCostMult: number;
  incomeMult: number;
  requiredEducation?: string[];
  requiredLicense?: string[];
  requiredReputation: number;
  requiredNetWorth?: number;
  requiredAsset?: string[];
  requiredLandType?: string;
  icon: string;
  imageKey?: string;
  description: string;
}

export interface LeaseProperty {
  id: string;
  name: string;
  dailyRent: number;
  deposit: number;
  suitableBusinessTypes: string[];
  locationType: 'Village' | 'Town' | 'City';
  durationDays?: number;
  icon: string;
  description: string;
}

export interface Land {
  id: string;
  name: string;
  locationType: 'Village' | 'Town' | 'City';
  basePrice: number;
  growthRate: number;
  riskLevel: number;
  description: string;
  suitableUpgrades?: string[];
}

export interface LandUpgrade {
  id: string;
  landId: string; // valid for which Land types (e.g. l_farm, l_pond)
  name: string;
  cost: number;
  durationDays: number;
  incomeBonus: number; // daily passive income generated by this upgrade
  businessCostReduction?: { targetBusinessId: string; percentReduction: number }; // synergy multiplier
  landValueIncrease: number; // percentage or fixed increase in land value on buy
  unlockBusiness?: string[];
  icon: string;
  description: string;
}

export interface Asset {
  id: string;
  name: string;
  category: 'vehicle' | 'truck' | 'farming' | 'aircraft' | 'boat' | 'island' | 'security' | 'house' | 'lifestyle' | 'business_tool' | 'investment';
  cost: number;
  bonusDesc: string;
  bonusType: string;
  bonusValue: number;
  requiredNetWorth?: number;
  requiredReputation?: number;
  maintenanceCost?: number;
  imageKey?: string;
  icon: string;
  description: string;
  resaleValuePercent?: number;
}

export interface HomeLevel {
  id: string;
  name: string;
  cost: number;
  requiredNetWorth: number;
  requiredReputation: number;
  level: number;
  imageKey: string;
  bonuses: {
    reputation?: number;
    energy_recovery?: number;
    business_income?: number;
    rent_income?: number;
  };
  description: string;
}

export interface HomeInteriorUpgrade {
  id: string;
  name: string;
  cost: number;
  bonuses: {
    energy_recovery?: number;
    reputation?: number;
    education_speed?: number;
    business_income?: number;
    theft_risk_reduction?: number;
    electricity_cost_reduction?: number;
    vehicle_income?: number;
    farming_income?: number;
  };
  description: string;
  icon: string;
}

export interface BankLoan {
  id: string;
  name: string;
  maxAmount: number;
  interestRate: number;
  durationDays: number;
  reqReputation: number;
}

export interface ActiveLoan {
  id: string;
  name: string;
  principalAmount: number;
  totalPayable: number;
  interestRate: number;
  durationDays: number;
  emiPerDay: number;
  remainingAmount: number;
  remainingDays: number;
  isActive: boolean;
  missedPayments: number;
}

export interface Opportunity {
  id: string;
  title: string;
  category: 'festival' | 'tender' | 'investment' | 'contract';
  startDay?: number; // if specified, only shows up near this day
  durationDays: number; // how long it takes to mature
  investmentRequired: number;
  expectedReturnMin: number; // multiplier of investment e.g. 1.2
  expectedReturnMax: number; // multiplier of investment e.g. 2.0
  riskLevel: 'Low' | 'Medium' | 'High';
  requiredBusiness?: string;
  requiredEducation?: string[];
  requiredAsset?: string[];
  requiredLicense?: string[];
  successChance: number; // value from 0 to 1
  description: string;
  icon: string;
}

export interface Rank {
  name: string;
  minNetWorth: number;
  icon: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  reqMetric: string;
  reqValue: number;
}

export interface HiredWorker {
  id: string;
  workerTypeId: string;
  name: string;
  role: 'Helper' | 'Salesman' | 'Cashier' | 'Cook' | 'Driver' | 'Accountant' | 'Manager' | 'Security Guard' | 'Mechanic' | 'Electrician' | 'Farm Worker' | 'Delivery Boy' | 'Cleaner' | 'Marketing Agent' | 'Software Developer' | 'HR Manager' | 'Factory Worker' | 'Machine Operator';
  salaryPerDay: number;
  skillLevel: number;
  trustLevel: number;
  productivityBonus: number;
  suitableBusinessTypes: string[];
  assignedBusinessId: string | null;
  hireCost: number;
  trainingCost: number;
  risk: number;
  icon: string;
}

export interface TradingHolding {
  assetId: string;
  units: number;
  averageBuyPrice: number;
}

export interface TradingTransaction {
  id: string;
  assetId: string;
  type: 'buy' | 'sell';
  amount: number;
  units: number;
  pricePerUnit: number;
  day: number;
  fee: number;
  timestamp: number;
}

export interface TradingSIP {
  id: string;
  assetId: string;
  amount: number;
  frequency: 'weekly' | 'monthly';
  nextDueDay: number;
  isActive: boolean;
  totalInvested: number;
}


