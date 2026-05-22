import React, { createContext, useContext, useState, useEffect } from 'react';
import { GameState, Job, Business, Land, BankLoan, Asset, DaySummary } from './types';
import { BUSINESSES, LANDS, ASSETS } from './data';

const INITIAL_STATE: GameState = {
  cash: 1000,
  debt: 50000,
  energy: 100,
  maxEnergy: 100,
  reputation: 10,
  day: 1,
  ownedBusinesses: {},
  ownedLands: [],
  activeLoans: [],
  ownedVehicles: [],
  ownedHouses: [],
  daySummary: null,
  dayReports: [],
  offlineSummary: null,
  lastSaveTime: Date.now(),
  logs: ['Welcome to Gaon Se Crorepati. Start your journey!'],
  activeEventMsg: null,
};

type GameContextType = {
  state: GameState;
  doWork: (job: Job) => void;
  buyBusiness: (business: Business) => void;
  upgradeBusiness: (business: Business) => void;
  buyLand: (land: Land) => void;
  sellLand: (ownedLandId: string) => void;
  takeLoan: (loan: BankLoan, amount: number) => void;
  buyAsset: (asset: Asset) => void;
  nextDay: (isManual?: boolean) => void;
  closeDaySummary: () => void;
  closeOfflineSummary: () => void;
  getNetWorth: () => number;
  getRank: () => string;
  getDailyIncome: () => number;
  getDailyExpense: () => number;
  resetGame: () => void;
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within GameProvider');
  return context;
};

// Generates simple unique id
const generateId = () => Math.random().toString(36).substring(2, 9);

export const calculateNetWorthForState = (
  cash: number,
  debt: number,
  ownedBusinesses: Record<string, number>,
  ownedLands: { landId: string; currentValue: number }[],
  ownedVehicles: string[],
  ownedHouses: string[]
) => {
  let nw = cash - debt;
  Object.keys(ownedBusinesses).forEach(bId => {
    const b = BUSINESSES.find(x => x.id === bId);
    if (b) nw += b.purchaseCost * ownedBusinesses[bId];
  });
  ownedLands.forEach(l => {
    nw += l.currentValue;
  });
  ASSETS.forEach(a => {
    if (ownedVehicles.includes(a.id) || ownedHouses.includes(a.id)) {
      nw += a.cost / 2; // Assets deprecate
    }
  });
  return Math.floor(nw);
};

export const getRankForNetWorth = (nw: number) => {
  if (nw >= 1000000000) return 'Business Tycoon';
  if (nw >= 10000000) return 'Crorepati';
  if (nw >= 5000000) return 'Business Owner';
  if (nw >= 1000000) return 'Town Investor';
  if (nw >= 100000) return 'Local Businessman';
  if (nw >= 50000) return 'Small seller';
  if (nw >= 10000) return 'Worker';
  return 'Poor boy';
};

export interface GameEvent {
  id: string;
  title: string;
  description: string;
  cashEffect: number;
  incomeMultiplier: number;
  landMultiplier: number;
  severity: "minor" | "medium" | "major";
}

export const EVENTS: GameEvent[] = [
  {
    id: "worker_strike",
    title: "Worker Strike",
    description: "Workers are on strike. Zero business income today.",
    cashEffect: -100,
    incomeMultiplier: 0,
    landMultiplier: 1.0,
    severity: "minor"
  },
  {
    id: "theft",
    title: "Theft at Shop",
    description: "Lost ₹2,000 to a thief.",
    cashEffect: -2000,
    incomeMultiplier: 1.0,
    landMultiplier: 1.0,
    severity: "minor"
  },
  {
    id: "price_increase",
    title: "Supplier Price Increase",
    description: "Supplier raised prices. Profits hit (-₹1,000).",
    cashEffect: -1000,
    incomeMultiplier: 0.8,
    landMultiplier: 1.0,
    severity: "minor"
  },
  {
    id: "festival_boost",
    title: "Festival Sales Boost",
    description: "High demand during festival (+₹1,500)!",
    cashEffect: 1500,
    incomeMultiplier: 1.25,
    landMultiplier: 1.0,
    severity: "medium"
  },
  {
    id: "durga_puja",
    title: "Durga Puja Season",
    description: "Festive mood! Sales up 20%!",
    cashEffect: 0,
    incomeMultiplier: 1.2,
    landMultiplier: 1.0,
    severity: "medium"
  },
  {
    id: "diwali",
    title: "Diwali Festival",
    description: "High demand (+30%) during Diwali!",
    cashEffect: 0,
    incomeMultiplier: 1.3,
    landMultiplier: 1.0,
    severity: "medium"
  },
  {
    id: "govt_subsidy",
    title: "Govt Subsidy Received",
    description: "Received ₹5,000 rural development grant.",
    cashEffect: 5000,
    incomeMultiplier: 1.0,
    landMultiplier: 1.0,
    severity: "medium"
  },
  {
    id: "good_harvest",
    title: "Good Harvest",
    description: "Farm lands appreciate (+10%)",
    cashEffect: 0,
    incomeMultiplier: 1.0,
    landMultiplier: 1.1,
    severity: "medium"
  },
  {
    id: "viral_review",
    title: "Viral Business Review",
    description: "Social media buzz! Income increased +50%!",
    cashEffect: 0,
    incomeMultiplier: 1.5,
    landMultiplier: 1.0,
    severity: "medium"
  },
  {
    id: "highway_project",
    title: "New Highway Project",
    description: "Highway built next to farm! Land values surge (+80%)!",
    cashEffect: 0,
    incomeMultiplier: 1.0,
    landMultiplier: 1.8,
    severity: "major"
  },
  {
    id: "flood",
    title: "Flood in Region",
    description: "Severe flooding. Sales drop 40% and land hit.",
    cashEffect: 0,
    incomeMultiplier: 0.6,
    landMultiplier: 0.8,
    severity: "major"
  },
  {
    id: "market_crash",
    title: "Market Crash",
    description: "Economic recession. Land values plummet (-30%)!",
    cashEffect: 0,
    incomeMultiplier: 1.0,
    landMultiplier: 0.7,
    severity: "major"
  }
];

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GameState>(() => {
    const saved = localStorage.getItem('gaon_se_crorepati_save');
    if (saved) {
      try { 
        const parsed = JSON.parse(saved); 
        
        // Calculate offline earnings
        if (parsed.lastSaveTime) {
          const now = Date.now();
          const msPassed = now - parsed.lastSaveTime;
          const REAL_MS_PER_DAY = 10000;
          let daysPassed = Math.floor(msPassed / REAL_MS_PER_DAY);
          if (daysPassed > 30) daysPassed = 30; // Max 30 days offline

          if (daysPassed > 0) {
            // Reconstruct helper functions internally just for this block
            
            // 1. Calculate daily income/expense
            let bonus = 0;
            const allAssets = [...(parsed.ownedVehicles || []), ...(parsed.ownedHouses || [])].map((id:string) => ASSETS.find(a => a.id === id));
            for (const asset of allAssets) {
              if (asset && asset.bonusType === 'business_income') {
                bonus += asset.bonusValue;
              }
            }

            let income = 0;
            Object.keys(parsed.ownedBusinesses || {}).forEach(bId => {
              const b = BUSINESSES.find(x => x.id === bId);
              if (b) {
                const lv = parsed.ownedBusinesses[bId];
                const base = (b.dailyIncomeMin + b.dailyIncomeMax) / 2;
                income += base * Math.pow(b.incomeMult, lv - 1) * (1 + bonus);
              }
            });
            income = Math.floor(income);

            let exp = 0;
            Object.keys(parsed.ownedBusinesses || {}).forEach(bId => {
              const b = BUSINESSES.find(x => x.id === bId);
              if (b) exp += b.dailyExpense * parsed.ownedBusinesses[bId];
            });
            (parsed.activeLoans || []).forEach((l: any) => exp += l.emi);
            exp = Math.floor(exp);

            const totalIncome = income * daysPassed;
            const totalExp = exp * daysPassed;
            const netProfit = totalIncome - totalExp;

            parsed.cash += netProfit;
            if (parsed.cash < 0) {
              parsed.debt += Math.abs(parsed.cash);
              parsed.cash = 0;
            }

            parsed.day += daysPassed;
            parsed.offlineSummary = {
              daysPassed,
              incomeEarned: totalIncome,
              expenseIncurred: totalExp
            };
          }
        }
        return { ...INITIAL_STATE, ...parsed }; // merge to ensure new fields are populated
      } catch (e) { console.error('Failed to load save'); }
    }
    return INITIAL_STATE;
  });

  useEffect(() => {
    const stateToSave = { ...state, lastSaveTime: Date.now() };
    localStorage.setItem('gaon_se_crorepati_save', JSON.stringify(stateToSave));
  }, [state]);

  const addLog = (msg: string) => {
    setState(prev => ({
      ...prev,
      logs: [msg, ...prev.logs].slice(0, 50)
    }));
  };

  const getBonus = (type: 'work_reward' | 'business_income' | 'reputation') => {
    let bonus = 0;
    const allAssets = [...state.ownedVehicles, ...state.ownedHouses].map(id => ASSETS.find(a => a.id === id));
    for (const asset of allAssets) {
      if (asset && asset.bonusType === type) {
        bonus += asset.bonusValue;
      }
    }
    return bonus;
  };

  const doWork = (job: Job) => {
    if (state.energy < job.energyCost) {
      addLog(`Not enough energy for ${job.name}.`);
      return;
    }
    if (state.reputation < job.reqReputation) {
      addLog(`Need ${job.reqReputation} reputation for ${job.name}.`);
      return;
    }

    const success = Math.random() < job.successChance;
    
    setState(prev => {
      let newCash = prev.cash;
      let msg = '';
      if (success) {
        const baseReward = Math.floor(Math.random() * (job.rewardMax - job.rewardMin + 1)) + job.rewardMin;
        const rewardBonus = getBonus('work_reward');
        const finalReward = Math.floor(baseReward * (1 + rewardBonus));
        newCash += finalReward;
        msg = `Worked as ${job.name} and earned ₹${finalReward}.`;
      } else {
        msg = `Failed at ${job.name}. Got nothing.`;
      }
      return {
        ...prev,
        energy: prev.energy - job.energyCost,
        cash: newCash,
        logs: [msg, ...prev.logs].slice(0, 50)
      };
    });
  };

  const buyBusiness = (business: Business) => {
    if (state.cash < business.purchaseCost) return;
    if (state.ownedBusinesses[business.id]) return;
    
    setState(prev => ({
      ...prev,
      cash: prev.cash - business.purchaseCost,
      ownedBusinesses: { ...prev.ownedBusinesses, [business.id]: 1 },
      logs: [`Bought ${business.name} for ₹${business.purchaseCost}!`, ...prev.logs]
    }));
  };

  const upgradeBusiness = (business: Business) => {
    const currentLv = state.ownedBusinesses[business.id];
    if (!currentLv || currentLv >= business.maxLevel) return;
    const cost = Math.floor(business.purchaseCost * Math.pow(business.upgradeCostMult, currentLv));
    if (state.cash < cost) return;

    setState(prev => ({
      ...prev,
      cash: prev.cash - cost,
      ownedBusinesses: { ...prev.ownedBusinesses, [business.id]: currentLv + 1 },
      reputation: prev.reputation + 5,
      logs: [`Upgraded ${business.name} to Level ${currentLv + 1}!`, ...prev.logs]
    }));
  };

  const buyLand = (land: Land) => {
    if (state.cash < land.basePrice) return;
    
    setState(prev => ({
      ...prev,
      cash: prev.cash - land.basePrice,
      ownedLands: [...prev.ownedLands, { id: generateId(), landId: land.id, purchasePrice: land.basePrice, currentValue: land.basePrice }],
      logs: [`Bought ${land.name} for ₹${land.basePrice}`, ...prev.logs]
    }));
  };

  const sellLand = (ownedLandId: string) => {
    const land = state.ownedLands.find(l => l.id === ownedLandId);
    if (!land) return;

    setState(prev => ({
      ...prev,
      cash: prev.cash + land.currentValue,
      ownedLands: prev.ownedLands.filter(l => l.id !== ownedLandId),
      logs: [`Sold land for ₹${Math.floor(land.currentValue)}`, ...prev.logs]
    }));
  };

  const takeLoan = (loan: BankLoan, amount: number) => {
    if (amount > loan.maxAmount) return;
    const emi = Math.ceil((amount + (amount * loan.interestRate * loan.durationDays)) / loan.durationDays);
    
    setState(prev => ({
      ...prev,
      cash: prev.cash + amount,
      debt: prev.debt + amount,
      activeLoans: [...prev.activeLoans, {
        id: generateId(),
        name: loan.name,
        principal: amount,
        emi,
        remainingDays: loan.durationDays,
        missedPayments: 0
      }],
      logs: [`Took loan of ₹${amount}. EMI is ₹${emi}/day.`, ...prev.logs]
    }));
  };

  const buyAsset = (asset: Asset) => {
    if (state.cash < asset.cost) return;
    if (asset.type === 'vehicle' && state.ownedVehicles.includes(asset.id)) return;
    if (asset.type === 'house' && state.ownedHouses.includes(asset.id)) return;

    setState(prev => {
      let rep = prev.reputation;
      if (asset.bonusType === 'reputation') {
        rep += asset.bonusValue;
      }
      return {
        ...prev,
        cash: prev.cash - asset.cost,
        reputation: rep,
        ownedVehicles: asset.type === 'vehicle' ? [...prev.ownedVehicles, asset.id] : prev.ownedVehicles,
        ownedHouses: asset.type === 'house' ? [...prev.ownedHouses, asset.id] : prev.ownedHouses,
        logs: [`Bought ${asset.name}!`, ...prev.logs]
      }
    });
  };

  const getDailyIncome = () => {
    let income = 0;
    const bonus = getBonus('business_income');
    Object.keys(state.ownedBusinesses).forEach(bId => {
      const b = BUSINESSES.find(x => x.id === bId);
      if (b) {
        const lv = state.ownedBusinesses[bId];
        const base = (b.dailyIncomeMin + b.dailyIncomeMax) / 2;
        income += base * Math.pow(b.incomeMult, lv - 1) * (1 + bonus);
      }
    });
    return Math.floor(income);
  };

  const getDailyExpense = () => {
    let exp = 0;
    Object.keys(state.ownedBusinesses).forEach(bId => {
      const b = BUSINESSES.find(x => x.id === bId);
      if (b) exp += b.dailyExpense * state.ownedBusinesses[bId];
    });
    state.activeLoans.forEach(l => exp += l.emi);
    return Math.floor(exp);
  };

  const getNetWorth = () => {
    return calculateNetWorthForState(
      state.cash,
      state.debt,
      state.ownedBusinesses,
      state.ownedLands,
      state.ownedVehicles,
      state.ownedHouses
    );
  };

  const getRank = () => {
    return getRankForNetWorth(getNetWorth());
  };

  const nextDay = (isManual: boolean = false) => {
    setState(prev => {
      const income = getDailyIncome();
      const rawExp = getDailyExpense();
      
      let newCash = prev.cash + income;
      let newDebt = prev.debt;
      let newRep = prev.reputation;
      
      let emiPaid = 0;
      let loans = [...prev.activeLoans];
      let isMissedEMI = false;

      // Deducting loans
      loans = loans.map(l => {
        if (newCash >= l.emi) {
          newCash -= l.emi;
          emiPaid += l.emi;
          newDebt -= l.principal/l.remainingDays; 
          return { ...l, remainingDays: l.remainingDays - 1 };
        } else {
          newRep -= 5;
          isMissedEMI = true;
          return { ...l, missedPayments: l.missedPayments + 1 };
        }
      }).filter(l => l.remainingDays > 0);

      // Deducting business expenses
      let busExp = 0;
      Object.keys(prev.ownedBusinesses).forEach(bId => {
        const b = BUSINESSES.find(x => x.id === bId);
        if (b) busExp += b.dailyExpense * prev.ownedBusinesses[bId];
      });

      if (newCash >= busExp) {
        newCash -= busExp;
      } else {
        newCash = 0;
        newDebt += busExp; // add to debt if unable to pay
      }

      // Update lands and calculate value change
      let currentLandValue = 0;
      prev.ownedLands.forEach(l => currentLandValue += l.currentValue);
      let newLandValue = 0;

      let updatedLands = prev.ownedLands.map(l => {
        const ref = LANDS.find(x => x.id === l.landId);
        if(!ref) {
          newLandValue += l.currentValue;
          return l;
        }
        const change = 1 + (Math.random() * ref.growthRate * 2 - (ref.growthRate/1.5));
        const val = l.currentValue * change;
        newLandValue += val;
        return { ...l, currentValue: val };
      });
      const landValueChange = newLandValue - currentLandValue;

      // Random Event & Indian Events
      let eventMsg: string | null = null;
      let eventSeverity: "minor" | "medium" | "major" | null = null;
      let eventMultiplier = 1;

      if (Math.random() < 0.15) {
        const ev = EVENTS[Math.floor(Math.random() * EVENTS.length)];
        eventMsg = `${ev.title}: ${ev.description}`;
        eventSeverity = ev.severity;
        newCash += ev.cashEffect;
        if(newCash < 0) {
            newDebt += Math.abs(newCash);
            newCash = 0;
        }
        eventMultiplier = ev.incomeMultiplier;
        
        // Massive land fluctuation from event
        if (ev.landMultiplier !== 1.0) {
           updatedLands = updatedLands.map(l => ({ ...l, currentValue: l.currentValue * ev.landMultiplier }));
        }
      }

      // Re-calculate the income if event multiplier affected it
      const actualIncome = Math.floor(income * eventMultiplier);
      newCash += (actualIncome - income); // adjust cash for multiplier
      
      const newLandValuePostEvent = updatedLands.reduce((acc, curr) => acc + curr.currentValue, 0);
      const finalLandValueChange = newLandValuePostEvent - currentLandValue;

      if (newDebt < 0) newDebt = 0;

      const netProfit = actualIncome - rawExp - emiPaid + (eventMsg ? (newCash - (prev.cash + actualIncome - rawExp - emiPaid)) : 0);
      
      const oldNetWorth = calculateNetWorthForState(
        prev.cash,
        prev.debt,
        prev.ownedBusinesses,
        prev.ownedLands,
        prev.ownedVehicles,
        prev.ownedHouses
      );
      const oldRank = getRankForNetWorth(oldNetWorth);

      const newNetWorth = calculateNetWorthForState(
        newCash,
        newDebt,
        prev.ownedBusinesses,
        updatedLands,
        prev.ownedVehicles,
        prev.ownedHouses
      );
      const newRank = getRankForNetWorth(newNetWorth);
      const rankChanged = oldRank !== newRank;

      const milestones = [10000, 50000, 100000, 500000, 1000000, 5000000, 10000000, 1000000000];
      const milestoneCrossed = milestones.some(m => oldNetWorth < m && newNetWorth >= m);

      // Percentage land value change
      const landValuePercentChange = currentLandValue > 0 ? (finalLandValueChange / currentLandValue) * 100 : 0;
      const isLandValueChangeSignificant = Math.abs(landValuePercentChange) >= 25;

      const hasMajorEvent = !!(
        isMissedEMI ||
        rankChanged ||
        milestoneCrossed ||
        isLandValueChangeSignificant ||
        eventSeverity === "major"
      );

      // Rule: If day summary has all zero values and no event, do not show large popup.
      const isAllZeros = actualIncome === 0 && rawExp === 0 && emiPaid === 0 && finalLandValueChange === 0 && eventMsg === null;

      // Manual always opens popup, auto only if there is a major event
      const showLargeModal = !isAllZeros && (isManual ? true : hasMajorEvent);

      const daySummary: DaySummary = {
        day: prev.day,
        income: actualIncome,
        expense: rawExp,
        emiPaid,
        landValueChange: finalLandValueChange,
        eventMsg,
        eventSeverity,
        netProfit,
        cash: newCash,
        netWorth: newNetWorth,
        isMissedEMI,
        emiMissed: isMissedEMI,
        rankChanged,
        rankUpgraded: rankChanged,
        newRank,
        isManualTrigger: isManual,
        showLargeModal,
        landValuePercentChange,
        netWorthMilestone: milestoneCrossed,
        hasMajorEvent
      };

      return {
        ...prev,
        day: prev.day + 1,
        energy: prev.maxEnergy,
        cash: newCash,
        debt: newDebt,
        reputation: newRep < 0 ? 0 : newRep,
        activeLoans: loans,
        ownedLands: updatedLands,
        activeEventMsg: eventMsg,
        daySummary,
        dayReports: [daySummary, ...(prev.dayReports || [])],
        logs: [`Day ${prev.day} ended. Earned ₹${income}, Spent ₹${rawExp}.`, ...prev.logs]
      };
    });
  };

  const closeDaySummary = () => {
    setState(prev => ({ ...prev, daySummary: null }));
  };

  const closeOfflineSummary = () => {
    setState(prev => ({ ...prev, offlineSummary: null }));
  };

  const resetGame = () => {
    localStorage.removeItem('gaon_se_crorepati_save');
    setState(INITIAL_STATE);
  };

  return (
    <GameContext.Provider value={{
      state, doWork, buyBusiness, upgradeBusiness, buyLand, sellLand, takeLoan, buyAsset, nextDay, closeDaySummary, closeOfflineSummary,
      getNetWorth, getRank, getDailyIncome, getDailyExpense, resetGame
    }}>
      {children}
    </GameContext.Provider>
  );
};
