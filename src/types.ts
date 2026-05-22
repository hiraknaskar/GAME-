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

export interface GameState {
  cash: number;
  debt: number;
  energy: number;
  maxEnergy: number;
  reputation: number;
  day: number;
  daySummary: DaySummary | null;
  dayReports: DaySummary[];
  offlineSummary: OfflineSummary | null;
  lastSaveTime: number;
  
  ownedBusinesses: Record<string, number>; // businessId -> level
  ownedLands: { id: string; landId: string; purchasePrice: number; currentValue: number }[];
  activeLoans: { id: string; name: string; principal: number; emi: number; remainingDays: number; missedPayments: number }[];
  ownedVehicles: string[];
  ownedHouses: string[];
  
  logs: string[];
  activeEventMsg: string | null;
}

export interface Job {
  id: string;
  name: string;
  rewardMin: number;
  rewardMax: number;
  energyCost: number;
  successChance: number;
  reqReputation: number;
}

export interface Business {
  id: string;
  name: string;
  category: string;
  purchaseCost: number;
  dailyIncomeMin: number;
  dailyIncomeMax: number;
  dailyExpense: number;
  maxLevel: number;
  upgradeCostMult: number;
  incomeMult: number;
  reqReputation: number;
}

export interface Land {
  id: string;
  name: string;
  locationType: string;
  basePrice: number;
  growthRate: number;
  riskLevel: number;
}

export interface Asset {
  id: string;
  name: string;
  type: 'vehicle' | 'house';
  cost: number;
  bonusDesc: string;
  bonusType: 'work_reward' | 'business_income' | 'reputation';
  bonusValue: number;
}

export interface BankLoan {
  id: string;
  name: string;
  maxAmount: number;
  interestRate: number;
  durationDays: number;
  reqReputation: number;
}
