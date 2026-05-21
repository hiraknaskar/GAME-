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
  nextDay: () => void;
  closeDaySummary: () => void;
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

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GameState>(() => {
    const saved = localStorage.getItem('gaon_se_crorepati_save');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error('Failed to load save'); }
    }
    return INITIAL_STATE;
  });

  useEffect(() => {
    localStorage.setItem('gaon_se_crorepati_save', JSON.stringify(state));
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
    let nw = state.cash - state.debt;
    Object.keys(state.ownedBusinesses).forEach(bId => {
      const b = BUSINESSES.find(x => x.id === bId);
      if (b) nw += b.purchaseCost * state.ownedBusinesses[bId];
    });
    state.ownedLands.forEach(l => {
      nw += l.currentValue;
    });
    ASSETS.forEach(a => {
      if (state.ownedVehicles.includes(a.id) || state.ownedHouses.includes(a.id)) {
        nw += a.cost / 2; // Assets deprecate
      }
    });
    return Math.floor(nw);
  };

  const getRank = () => {
    const nw = getNetWorth();
    if (nw >= 1000000000) return 'Business Tycoon';
    if (nw >= 10000000) return 'Crorepati';
    if (nw >= 5000000) return 'Business Owner';
    if (nw >= 1000000) return 'Town Investor';
    if (nw >= 100000) return 'Local Businessman';
    if (nw >= 50000) return 'Small seller';
    if (nw >= 10000) return 'Worker';
    return 'Poor boy';
  };

  const nextDay = () => {
    setState(prev => {
      const income = getDailyIncome();
      const rawExp = getDailyExpense();
      
      let newCash = prev.cash + income;
      let newDebt = prev.debt;
      let newRep = prev.reputation;
      
      let emiPaid = 0;
      let loans = [...prev.activeLoans];

      // Deducting loans
      loans = loans.map(l => {
        if (newCash >= l.emi) {
          newCash -= l.emi;
          emiPaid += l.emi;
          newDebt -= l.principal/l.remainingDays; 
          return { ...l, remainingDays: l.remainingDays - 1 };
        } else {
          newRep -= 5;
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

      const updatedLands = prev.ownedLands.map(l => {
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

      // Random Event
      let eventMsg = null;
      if (Math.random() < 0.1) {
        // Trigger generic event (Simplified for now)
        const events = [
          { msg: 'Good Harvest! Extra ₹500', cash: 500 },
          { msg: 'Medical emergency. Lost ₹1000', cash: -1000 },
          { msg: 'Found wallet! ₹200 added', cash: 200 }
        ];
        const ev = events[Math.floor(Math.random() * events.length)];
        eventMsg = ev.msg;
        newCash += ev.cash;
        if(newCash < 0) {
            newDebt -= newCash;
            newCash = 0;
        }
      }

      if (newDebt < 0) newDebt = 0;

      const netProfit = income - rawExp - emiPaid + (eventMsg ? (newCash - (prev.cash + income - rawExp - emiPaid)) : 0);
      
      const daySummary: DaySummary = {
        day: prev.day,
        income,
        expense: rawExp,
        emiPaid,
        landValueChange,
        eventMsg,
        netProfit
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
        logs: [`Day ${prev.day} ended. Earned ₹${income}, Spent ₹${rawExp}.`, ...prev.logs]
      };
    });
  };

  const closeDaySummary = () => {
    setState(prev => ({ ...prev, daySummary: null }));
  };

  const resetGame = () => setState(INITIAL_STATE);

  return (
    <GameContext.Provider value={{
      state, doWork, buyBusiness, upgradeBusiness, buyLand, sellLand, takeLoan, buyAsset, nextDay, closeDaySummary,
      getNetWorth, getRank, getDailyIncome, getDailyExpense, resetGame
    }}>
      {children}
    </GameContext.Provider>
  );
};
