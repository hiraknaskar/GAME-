import { Job, Business, Land, Asset, BankLoan } from './types';

export const JOBS: Job[] = [
  { id: 'j_milk', name: 'Milk Delivery', rewardMin: 50, rewardMax: 100, energyCost: 15, successChance: 0.9, reqReputation: 0 },
  { id: 'j_tea', name: 'Tea Stall Helper', rewardMin: 80, rewardMax: 150, energyCost: 20, successChance: 0.95, reqReputation: 10 },
  { id: 'j_fish', name: 'Fish Seller', rewardMin: 150, rewardMax: 300, energyCost: 25, successChance: 0.8, reqReputation: 50 },
  { id: 'j_veg', name: 'Vegetable Seller', rewardMin: 120, rewardMax: 250, energyCost: 20, successChance: 0.85, reqReputation: 30 },
  { id: 'j_news', name: 'Newspaper Delivery', rewardMin: 60, rewardMax: 120, energyCost: 15, successChance: 0.95, reqReputation: 0 },
  { id: 'j_courier', name: 'Courier Delivery', rewardMin: 200, rewardMax: 400, energyCost: 30, successChance: 0.75, reqReputation: 100 },
];

export const BUSINESSES: Business[] = [
  { id: 'b_tea', name: 'Tea Stall', category: 'Village', purchaseCost: 1000, dailyIncomeMin: 100, dailyIncomeMax: 200, dailyExpense: 50, maxLevel: 4, upgradeCostMult: 2.5, incomeMult: 1.8, reqReputation: 10 },
  { id: 'b_puchka', name: 'Puchka Stall', category: 'Village', purchaseCost: 2500, dailyIncomeMin: 250, dailyIncomeMax: 400, dailyExpense: 100, maxLevel: 3, upgradeCostMult: 2, incomeMult: 1.5, reqReputation: 50 },
  { id: 'b_kirana', name: 'Kirana Shop', category: 'Village', purchaseCost: 10000, dailyIncomeMin: 800, dailyIncomeMax: 1500, dailyExpense: 300, maxLevel: 5, upgradeCostMult: 3, incomeMult: 2, reqReputation: 200 },
  { id: 'b_dairy', name: 'Dairy Farm', category: 'Village', purchaseCost: 25000, dailyIncomeMin: 2000, dailyIncomeMax: 3500, dailyExpense: 800, maxLevel: 5, upgradeCostMult: 3, incomeMult: 1.8, reqReputation: 500 },
  
  { id: 'b_mobile', name: 'Mobile Shop', category: 'Town', purchaseCost: 50000, dailyIncomeMin: 4000, dailyIncomeMax: 7000, dailyExpense: 1500, maxLevel: 5, upgradeCostMult: 3, incomeMult: 2, reqReputation: 1000 },
  { id: 'b_sweet', name: 'Sweet Shop', category: 'Town', purchaseCost: 75000, dailyIncomeMin: 6000, dailyIncomeMax: 10000, dailyExpense: 2000, maxLevel: 5, upgradeCostMult: 2.5, incomeMult: 1.6, reqReputation: 2000 },
  { id: 'b_restaurant', name: 'Restaurant', category: 'Town', purchaseCost: 150000, dailyIncomeMin: 12000, dailyIncomeMax: 20000, dailyExpense: 5000, maxLevel: 5, upgradeCostMult: 2.5, incomeMult: 1.7, reqReputation: 5000 },
  
  { id: 'b_hotel', name: 'Hotel', category: 'City', purchaseCost: 500000, dailyIncomeMin: 40000, dailyIncomeMax: 70000, dailyExpense: 15000, maxLevel: 5, upgradeCostMult: 3, incomeMult: 1.8, reqReputation: 10000 },
  { id: 'b_realestate', name: 'Real Estate Co.', category: 'City', purchaseCost: 2000000, dailyIncomeMin: 150000, dailyIncomeMax: 300000, dailyExpense: 50000, maxLevel: 5, upgradeCostMult: 4, incomeMult: 2, reqReputation: 50000 },
  { id: 'b_factory', name: 'Factory', category: 'City', purchaseCost: 5000000, dailyIncomeMin: 400000, dailyIncomeMax: 800000, dailyExpense: 150000, maxLevel: 5, upgradeCostMult: 3, incomeMult: 2, reqReputation: 100000 },
];

export const LANDS: Land[] = [
  { id: 'l_farm', name: 'Village Farmland', locationType: 'Village', basePrice: 20000, growthRate: 0.02, riskLevel: 0.05 },
  { id: 'l_road', name: 'Roadside Plot', locationType: 'Village', basePrice: 50000, growthRate: 0.05, riskLevel: 0.1 },
  { id: 'l_pond', name: 'Pond Land', locationType: 'Village', basePrice: 35000, growthRate: 0.03, riskLevel: 0.08 },
  { id: 'l_town', name: 'Town Shop Land', locationType: 'Town', basePrice: 150000, growthRate: 0.06, riskLevel: 0.15 },
  { id: 'l_comm', name: 'Commercial Land', locationType: 'City', basePrice: 1000000, growthRate: 0.08, riskLevel: 0.2 },
  { id: 'l_apt', name: 'Apartment Land', locationType: 'City', basePrice: 2500000, growthRate: 0.07, riskLevel: 0.25 },
];

export const ASSETS: Asset[] = [
  { id: 'a_bicycle', name: 'Old Bicycle', type: 'vehicle', cost: 2000, bonusDesc: '+5% Work Reward', bonusType: 'work_reward', bonusValue: 0.05 },
  { id: 'a_bike', name: 'Bike', type: 'vehicle', cost: 50000, bonusDesc: '+15% Work Reward', bonusType: 'work_reward', bonusValue: 0.15 },
  { id: 'a_auto', name: 'Auto Rikshaw', type: 'vehicle', cost: 150000, bonusDesc: '+25% Work Reward', bonusType: 'work_reward', bonusValue: 0.25 },
  { id: 'a_truck', name: 'Mini Truck', type: 'vehicle', cost: 500000, bonusDesc: '+10% Business Income', bonusType: 'business_income', bonusValue: 0.10 },
  
  { id: 'a_mud', name: 'Mud House', type: 'house', cost: 10000, bonusDesc: '+10 Reputation', bonusType: 'reputation', bonusValue: 10 },
  { id: 'a_small', name: 'Small House', type: 'house', cost: 100000, bonusDesc: '+50 Reputation', bonusType: 'reputation', bonusValue: 50 },
  { id: 'a_concrete', name: 'Concrete House', type: 'house', cost: 500000, bonusDesc: '+200 Reputation', bonusType: 'reputation', bonusValue: 200 },
  { id: 'a_bungalow', name: 'Bungalow', type: 'house', cost: 5000000, bonusDesc: '+1000 Reputation', bonusType: 'reputation', bonusValue: 1000 },
  { id: 'a_villa', name: 'Luxury Villa', type: 'house', cost: 20000000, bonusDesc: '+5000 Reputation', bonusType: 'reputation', bonusValue: 5000 },
];

export const LOANS: BankLoan[] = [
  { id: 'loan_small', name: 'Small Business Loan', maxAmount: 50000, interestRate: 0.02, durationDays: 30, reqReputation: 0 },
  { id: 'loan_vehicle', name: 'Vehicle Loan', maxAmount: 200000, interestRate: 0.015, durationDays: 60, reqReputation: 200 },
  { id: 'loan_prop', name: 'Property Loan', maxAmount: 10000000, interestRate: 0.01, durationDays: 90, reqReputation: 1000 },
];

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};
