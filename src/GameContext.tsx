import React, { createContext, useContext, useState, useEffect } from 'react';
import { GameState, Job, Business, Land, BankLoan, Asset, DaySummary, ActiveLoan, EducationCourse, LandUpgrade, Opportunity, InventoryItem, ActiveOpportunity, ActiveLandUpgrade, BusinessState } from './types';
import { BUSINESSES, LANDS, ASSETS, LOANS, EDUCATION_COURSES, LAND_UPGRADES, OPPORTUNITIES, RANKS, LEASE_PROPERTIES } from './data';

const INITIAL_STATE: GameState = {
  cash: 1000,
  debt: 50000,
  familyDebt: 50000,
  energy: 100,
  maxEnergy: 100,
  reputation: 10,
  day: 1,
  
  daySummary: null,
  dayReports: [],
  offlineSummary: null,
  lastSaveTime: Date.now(),
  logs: ['Welcome to Gaon Se Crorepati. Grow from a poor village boy to an industrial tycoon!'],
  activeEventMsg: null,

  // Backwards compatibility keys
  ownedBusinesses: {},
  ownedBusinessesV2: {},
  ownedLands: [],
  activeLoans: [],
  ownedVehicles: [],
  ownedHouses: [],
  ownedLifestyle: [],
  ownedBusinessTools: [],
  ownedInvestments: [],

  // New features
  education: ['school_completed'],
  skills: { logistics: 0, cooking: 0, sales: 0, construction: 0, farming: 0, electrical: 0, plumbing: 0, hardware: 0, mechanics: 0, tailoring: 0, finance: 0, management: 0, it: 0 },
  activeEducation: null,
  inventory: [],
  activeOpportunities: [],
  leasedProperties: [],
  activeLandUpgrades: []
};

type GameContextType = {
  state: GameState;
  doWork: (job: Job) => void;
  buyBusiness: (business: Business, isRented: boolean) => void;
  upgradeBusiness: (business: Business) => void;
  sellBusiness: (businessId: string) => void;
  buyLand: (land: Land) => void;
  sellLand: (ownedLandId: string) => void;
  takeLoan: (loan: BankLoan, amount: number) => void;
  repayLoanEarly: (loanId: string) => void;
  repayDebt: (amount: number) => void;
  buyAsset: (asset: Asset) => void;
  nextDay: (isManual?: boolean) => void;
  closeDaySummary: () => void;
  closeOfflineSummary: () => void;
  getNetWorth: () => number;
  getRank: () => string;
  getDailyIncome: () => number;
  getDailyExpense: () => number;
  resetGame: () => void;
  startEducation: (course: EducationCourse) => void;
  startLandUpgrade: (ownedLandId: string, upgrade: LandUpgrade) => void;
  investOpportunity: (opportunity: Opportunity, amount: number) => void;
  sellInventoryItem: (itemId: string, quantity: number) => void;
  sellAllInventory: () => void;
  getSynergies: () => { name: string; bonus: string; description: string; active: boolean }[];
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within GameProvider');
  return context;
};

const generateId = () => Math.random().toString(36).substring(2, 9);

export const calculateNetWorthForState = (
  cash: number,
  debt: number,
  ownedBusinessesV2: Record<string, { level: number; isRented: boolean }>,
  ownedLands: { landId: string; currentValue: number; upgrades?: string[] }[],
  ownedVehicles: string[],
  ownedHouses: string[],
  ownedLifestyle: string[] = [],
  ownedBusinessTools: string[] = [],
  ownedInvestments: string[] = []
) => {
  let nw = cash - debt;
  
  // Business valuations
  Object.keys(ownedBusinessesV2 || {}).forEach(bId => {
    const b = BUSINESSES.find(x => x.id === bId);
    if (b) {
      const bizState = ownedBusinessesV2[bId];
      // Rented business has less capital valuation, owned shop has higher
      const capitalValue = bizState.isRented ? b.purchaseCost * 0.4 : b.purchaseCost;
      nw += capitalValue * Math.pow(1.2, bizState.level - 1);
    }
  });

  // Lands valuations
  ownedLands.forEach(l => {
    nw += l.currentValue;
    // Add value of completed upgrades on land
    if (l.upgrades) {
      l.upgrades.forEach(upId => {
        const up = LAND_UPGRADES.find(x => x.id === upId);
        if (up) nw += up.cost * 0.8; // Upgrades add equity
      });
    }
  });

  // Assets valuations (depreciates 10-30% on paper)
  const additionals = [...ownedVehicles, ...ownedHouses, ...ownedLifestyle, ...ownedBusinessTools, ...ownedInvestments];
  additionals.forEach(aId => {
    const a = ASSETS.find(x => x.id === aId);
    if (a) {
      const depMult = a.category === 'investment' ? 1.05 : 0.75; // Investments appreciate slightly
      nw += a.cost * depMult;
    }
  });

  return Math.floor(nw);
};

export const getRankForNetWorth = (nw: number) => {
  const match = [...RANKS].reverse().find(r => nw >= r.minNetWorth);
  return match ? match.name : RANKS[0].name;
};

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GameState>(() => {
    const saved = localStorage.getItem('gaon_se_crorepati_save');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        // State migration and defaults backfill
        if (!parsed.education) parsed.education = ['school_completed'];
        if (!parsed.skills) parsed.skills = { logistics: 0, cooking: 0, sales: 0, construction: 0, farming: 0, electrical: 0, plumbing: 0, hardware: 0, mechanics: 0, tailoring: 0, finance: 0, management: 0, it: 0 };
        if (parsed.activeEducation === undefined) parsed.activeEducation = null;
        if (!parsed.inventory) parsed.inventory = [];
        if (!parsed.activeOpportunities) parsed.activeOpportunities = [];
        if (!parsed.leasedProperties) parsed.leasedProperties = [];
        if (!parsed.activeLandUpgrades) parsed.activeLandUpgrades = [];
        if (!parsed.ownedLifestyle) parsed.ownedLifestyle = [];
        if (!parsed.ownedBusinessTools) parsed.ownedBusinessTools = [];
        if (!parsed.ownedInvestments) parsed.ownedInvestments = [];

        // Migrate Old ownedBusinesses -> ownedBusinessesV2
        if (!parsed.ownedBusinessesV2) {
          parsed.ownedBusinessesV2 = {};
          if (parsed.ownedBusinesses) {
            Object.keys(parsed.ownedBusinesses).forEach(bId => {
              const b = BUSINESSES.find(x => x.id === bId);
              if (b) {
                parsed.ownedBusinessesV2[bId] = {
                  level: parsed.ownedBusinesses[bId] || 1,
                  isRented: false
                };
              }
            });
          }
        }

        // Offline progress calculations
        if (parsed.lastSaveTime) {
          const now = Date.now();
          const msPassed = now - parsed.lastSaveTime;
          const REAL_MS_PER_DAY = 10000;
          let daysPassed = Math.floor(msPassed / REAL_MS_PER_DAY);
          if (daysPassed > 30) daysPassed = 30; // Caps at 30 days offline

          if (daysPassed > 0) {
            // Reconstruct offline helper logic
            let totalIncome = 0;
            let totalExpense = 0;

            for (let d = 0; d < daysPassed; d++) {
              // Calculate daily metrics based on static config for offline simulation
              let dailyIn = 0;
              let dailyExp = 0;

              // Passive investment rents
              const investIds = parsed.ownedInvestments || [];
              investIds.forEach((id: string) => {
                const a = ASSETS.find(x => x.id === id);
                if (a && a.bonusType === 'rent_income') dailyIn += a.bonusValue;
              });

              // Upgraded land passives
              (parsed.ownedLands || []).forEach((ln: any) => {
                if (ln.upgrades) {
                  ln.upgrades.forEach((upId: string) => {
                    const up = LAND_UPGRADES.find(x => x.id === upId);
                    if (up) dailyIn += up.incomeBonus;
                  });
                }
              });

              // Businesses incomes
              const assetBonuses = [...(parsed.ownedVehicles || []), ...(parsed.ownedHouses || []), ...(parsed.ownedLifestyle || []), ...(parsed.ownedBusinessTools || []), ...(parsed.ownedInvestments || [])]
                .map(id => ASSETS.find(a => a.id === id));
              
              let bizBonusMod = 0;
              assetBonuses.forEach(ab => {
                if (ab && ab.bonusType === 'business_income') bizBonusMod += ab.bonusValue;
              });

              // Educational business bonus modifiers
              (parsed.education || []).forEach((eduId: string) => {
                const course = EDUCATION_COURSES.find(x => x.id === eduId);
                if (course && course.businessBonus) bizBonusMod += course.businessBonus;
              });

              // Synergy bonus calculations
              const hasFarm = (parsed.ownedBusinessesV2['b_dairy'] || parsed.ownedBusinessesV2['b_poultry'] || (parsed.ownedLands || []).some((l: any) => l.upgrades && l.upgrades.includes('lu_farming')));
              const hasSweet = parsed.ownedBusinessesV2['b_sweet'];
              const hasDairy = parsed.ownedBusinessesV2['b_dairy'];
              const hasPondFish = (parsed.ownedBusinessesV2['b_fish_pond'] || (parsed.ownedLands || []).some((l: any) => l.upgrades && l.upgrades.includes('lu_fish_farming')));
              const hasRestaurant = parsed.ownedBusinessesV2['b_restaurant'];
              const hasPoultry = parsed.ownedBusinessesV2['b_poultry'];
              const hasMill = parsed.ownedBusinessesV2['b_rice_mill'];
              const hasKirana = parsed.ownedBusinessesV2['b_kirana'];

              Object.keys(parsed.ownedBusinessesV2 || {}).forEach(bId => {
                const b = BUSINESSES.find(x => x.id === bId);
                if (b) {
                  const stateObj = parsed.ownedBusinessesV2[bId];
                  const baseIn = (b.dailyIncomeMin + b.dailyIncomeMax) / 2;
                  let mult = Math.pow(b.incomeMult, stateObj.level - 1);

                  // Synergy modifiers
                  if (bId === 'b_kirana' && hasMill) mult *= 1.15; // +15% kirana income

                  dailyIn += baseIn * mult * (1 + bizBonusMod);

                  // General cost modifiers
                  let costMod = 1.0;
                  assetBonuses.forEach(ab => {
                    if (ab && ab.bonusType === 'expense_reduction') costMod -= ab.bonusValue;
                  });

                  // Synergies on costs
                  if (bId === 'b_restaurant' && hasFarm) costMod -= 0.30;
                  if (bId === 'b_sweet' && hasDairy) costMod -= 0.25;
                  if (bId === 'b_restaurant' && hasPondFish) costMod -= 0.20;
                  if (bId === 'b_restaurant' && hasPoultry) costMod -= 0.20;

                  if (costMod < 0.3) costMod = 0.3; // Floor at 30% minimum expense

                  let expBase = b.dailyExpense * stateObj.level * costMod;
                  if (stateObj.isRented) {
                    expBase += b.rentCost;
                  }
                  dailyExp += expBase;
                }
              });

              // EMIs
              (parsed.activeLoans || []).forEach((l: any) => {
                dailyExp += l.emiPerDay;
              });

              totalIncome += dailyIn;
              totalExpense += dailyExp;
            }

            totalIncome = Math.floor(totalIncome);
            totalExpense = Math.floor(totalExpense);
            const offlineProfit = totalIncome - totalExpense;

            parsed.cash += offlineProfit;
            if (parsed.cash < 0) {
              parsed.debt += Math.abs(parsed.cash);
              parsed.cash = 0;
            }

            parsed.day += daysPassed;
            parsed.offlineSummary = {
              daysPassed,
              incomeEarned: totalIncome,
              expenseIncurred: totalExpense
            };
          }
        }

        if (parsed.familyDebt === undefined) {
          const activeLoansTotal = (parsed.activeLoans || []).reduce((sum: number, l: any) => sum + (l.remainingAmount || 0), 0);
          parsed.familyDebt = Math.max(0, (parsed.debt !== undefined ? parsed.debt : 50000) - activeLoansTotal);
        }

        return { ...INITIAL_STATE, ...parsed };
      } catch (e) {
        console.error('Failed to parse save game. Resetting to initial state.');
      }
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

  const getBonus = (type: 'work_reward' | 'business_income' | 'reputation' | 'expense_reduction' | 'land_growth' | 'loan_interest_reduction') => {
    let bonus = 0;
    const allAssetIds = [...state.ownedVehicles, ...state.ownedHouses, ...state.ownedLifestyle, ...state.ownedBusinessTools, ...state.ownedInvestments];
    
    // Sum asset bonuses
    allAssetIds.forEach(id => {
      const a = ASSETS.find(x => x.id === id);
      if (a && a.bonusType === type) {
        bonus += a.bonusValue;
      }
    });

    // Sum educational achievements
    state.education.forEach(eduId => {
      const course = EDUCATION_COURSES.find(x => x.id === eduId);
      if (course) {
        if (type === 'business_income' && course.businessBonus) {
          bonus += course.businessBonus;
        }
        if (type === 'work_reward' && course.skillBonus) {
          bonus += course.skillBonus / 100; // skills bonus translates to reward multiplier percent
        }
      }
    });

    return bonus;
  };

  const getSynergies = () => {
    const out: { name: string; bonus: string; description: string; active: boolean }[] = [];
    const keys = Object.keys(state.ownedBusinessesV2);
    
    const hasFarm = keys.includes('b_dairy') || keys.includes('b_poultry') || state.ownedLands.some(l => l.upgrades && l.upgrades.includes('lu_farming'));
    const hasDairy = keys.includes('b_dairy');
    const hasPondFish = keys.includes('b_fish_pond') || state.ownedLands.some(l => l.upgrades && l.upgrades.includes('lu_fish_farming'));
    const hasPoultry = keys.includes('b_poultry');
    const hasMill = keys.includes('b_rice_mill');
    const hasKirana = keys.includes('b_kirana');
    const hasSweet = keys.includes('b_sweet');
    const hasRestaurant = keys.includes('b_restaurant');
    const hasConstruction = keys.includes('b_construction');
    const hasPump = keys.includes('b_petrol_pump');

    out.push({
      name: 'Farm-to-Table Freshness',
      bonus: 'Restaurant expenses reduced by 30%',
      description: 'Supplying grain, greens, or chickens directly from fields to restaurant pans.',
      active: hasFarm && hasRestaurant
    });

    out.push({
      name: 'Dairy Sweet Synergy',
      bonus: 'Sweet Shop cost reduced by 25%',
      description: 'Feeding pure cow butter (Ghee) and dense milk fat directly to dessert kitchens.',
      active: hasDairy && hasSweet
    });

    out.push({
      name: 'Sweetwater Bounty',
      bonus: 'Restaurant food costs reduced by 20%',
      description: 'Breeding Rohu/Katla in pond plots to serve savory tandoori fish dishes.',
      active: hasPondFish && hasRestaurant
    });

    out.push({
      name: 'Poultry Kitchen Link',
      bonus: 'Restaurant food costs reduced by 20%',
      description: 'Direct delivery of fresh farm eggs and fry broilers for biryani dishes.',
      active: hasPoultry && hasRestaurant
    });

    out.push({
      name: 'Integrated Food Supply',
      bonus: 'Kirana Store incoming sales earnings increased by 15%',
      description: 'Polishing premium crops at Rice Mill and packing them for direct store sale.',
      active: hasMill && hasKirana
    });

    out.push({
      name: 'Commercial Logistics Edge',
      bonus: 'Business fuel expenses reduced by 25%',
      description: 'Feeding delivery vans and transporters from licensed private fuel bunks.',
      active: hasPump && (state.ownedVehicles.length > 2 || keys.length > 2)
    });

    return out;
  };

  const doWork = (job: Job) => {
    if (state.energy < job.energyCost) {
      addLog(`Not enough energy for ${job.name}. Rest/wait until day changes.`);
      return;
    }
    if (state.reputation < job.reqReputation) {
      addLog(`Need ${job.reqReputation} reputation for ${job.name}.`);
      return;
    }

    // Checking education pre-requisites
    if (job.requiredEducation) {
      const missing = job.requiredEducation.some(cId => !state.education.includes(cId));
      if (missing) {
        const labels = job.requiredEducation.map(cId => EDUCATION_COURSES.find(x => x.id === cId)?.name || cId).join(', ');
        addLog(`Missing training prerequisites. Requires study: ${labels}`);
        return;
      }
    }

    const success = Math.random() < job.successChance;
    
    setState(prev => {
      let newCash = prev.cash;
      let newRep = prev.reputation;
      let msg = '';
      const updatedSkills = { ...prev.skills };

      if (success) {
        const baseReward = Math.floor(Math.random() * (job.rewardMax - job.rewardMin + 1)) + job.rewardMin;
        const rewardBonus = getBonus('work_reward');
        const finalReward = Math.floor(baseReward * (1 + rewardBonus));
        newCash += finalReward;
        
        // Reputation Gain
        const repGain = job.reputationGain || Math.ceil(finalReward / 200);
        newRep += repGain > 0 ? repGain : 1;

        // Skill Accumulations
        if (job.skillGain) {
          const currentSk = updatedSkills[job.skillGain.skillName] || 0;
          updatedSkills[job.skillGain.skillName] = currentSk + job.skillGain.amount;
        }

        msg = `Worked successfully as "${job.name}". Earned ₹${finalReward} and +${repGain || 1} Reputation.`;

        // 5% chance to hook interactive opportunities leads
        if (Math.random() < 0.12 && OPPORTUNITIES.length > 0) {
          const randomOpt = OPPORTUNITIES[Math.floor(Math.random() * OPPORTUNITIES.length)];
          const optActiveIds = prev.activeOpportunities.map(o => o.optId);
          if (!optActiveIds.includes(randomOpt.id)) {
            prev.activeOpportunities.push({
              id: generateId(),
              optId: randomOpt.id,
              daysRemaining: randomOpt.durationDays,
              amountInvested: 0,
              status: 'active'
            });
            msg += ` Found a lead: "${randomOpt.title}" opportunity is now open under career tabs!`;
          }
        }

      } else {
        const faultPain = job.risk ? Math.floor(job.risk * 80) : 50;
        newCash = Math.max(0, newCash - faultPain);
        newRep = Math.max(0, newRep - 2);
        msg = `Accident or error working "${job.name}". Paid ₹${faultPain} in compensation damages. -2 Reputation.`;
      }

      return {
        ...prev,
        energy: prev.energy - job.energyCost,
        cash: newCash,
        reputation: newRep,
        skills: updatedSkills,
        logs: [msg, ...prev.logs].slice(0, 50)
      };
    });
  };

  const buyBusiness = (business: Business, isRented: boolean) => {
    const match = state.ownedBusinessesV2[business.id];
    if (match) {
      addLog(`You already own or lease ${business.name}.`);
      return;
    }

    // Verify licensing
    if (business.requiredLicense) {
      const missing = business.requiredLicense.some(lId => !state.education.includes(lId));
      if (missing) {
        const label = business.requiredLicense.map(lId => EDUCATION_COURSES.find(x => x.id === lId)?.name || lId).join(', ');
        addLog(`Regulator Blocks: Opening this requires permits: ${label}`);
        return;
      }
    }

    // Verify education
    if (business.requiredEducation) {
      const missing = business.requiredEducation.some(eId => !state.education.includes(eId));
      if (missing) {
        const label = business.requiredEducation.map(eId => EDUCATION_COURSES.find(x => x.id === eId)?.name || eId).join(', ');
        addLog(`Knowledge Required: Opening this requires certifications: ${label}`);
        return;
      }
    }

    // Land specific checks (e.g., Petrol Pump needs a Roadside Plot l_road)
    if (business.requiredLandType) {
      const matchesLand = state.ownedLands.some(l => l.landId === business.requiredLandType);
      if (!matchesLand) {
        const lName = LANDS.find(x => x.id === business.requiredLandType)?.name || business.requiredLandType;
        addLog(`Zoning requirements: Requires owning a "${lName}" plot in your inventory.`);
        return;
      }
    }

    // Reputation Check
    if (state.reputation < business.requiredReputation) {
      addLog(`Social distrust: Citizens wont support. Requires ${business.requiredReputation} Reputation.`);
      return;
    }

    // Calculate upfront pay
    const cost = isRented ? Math.floor(business.purchaseCost * 0.15) : business.purchaseCost; // 15% deposit to rent
    if (state.cash < cost) {
      addLog(`Insufficient funds. Need ₹${cost} as cash.`);
      return;
    }

    setState(prev => {
      const updatedV2 = { ...prev.ownedBusinessesV2 };
      updatedV2[business.id] = {
        level: 1,
        isRented: isRented
      };

      return {
        ...prev,
        cash: prev.cash - cost,
        ownedBusinessesV2: updatedV2,
        logs: [isRented 
          ? `Leased shop space to open "${business.name}" (Paid ₹${cost} security deposit).` 
          : `Bought and established "${business.name}" fully (Spent ₹${cost} development cost).`, 
          ...prev.logs
        ]
      };
    });
  };

  const sellBusiness = (businessId: string) => {
    const biz = state.ownedBusinessesV2[businessId];
    if (!biz) return;

    const b = BUSINESSES.find(x => x.id === businessId);
    if (!b) return;

    // Sell returns 50% equity if owned, or recovers deposit if leased
    const returnCash = biz.isRented ? Math.floor(b.purchaseCost * 0.10) : Math.floor(b.purchaseCost * 0.5 * Math.pow(1.1, biz.level - 1));

    setState(prev => {
      const updated = { ...prev.ownedBusinessesV2 };
      delete updated[businessId];
      return {
        ...prev,
        cash: prev.cash + returnCash,
        ownedBusinessesV2: updated,
        logs: [`Closed and liquidated "${b.name}" (Recovered value: ₹${returnCash}).`, ...prev.logs]
      };
    });
  };

  const upgradeBusiness = (business: Business) => {
    const currentObj = state.ownedBusinessesV2[business.id];
    if (!currentObj || currentObj.level >= business.maxLevel) return;

    const upgradeCost = Math.floor(business.purchaseCost * Math.pow(business.upgradeCostMult, currentObj.level));
    if (state.cash < upgradeCost) {
      addLog(`Need ₹${upgradeCost} to upgrade ${business.name}.`);
      return;
    }

    setState(prev => {
      const updated = { ...prev.ownedBusinessesV2 };
      updated[business.id] = {
        ...currentObj,
        level: currentObj.level + 1
      };

      return {
        ...prev,
        cash: prev.cash - upgradeCost,
        ownedBusinessesV2: updated,
        reputation: prev.reputation + 15,
        logs: [`Upgraded ${business.name} to level ${currentObj.level + 1} (Spent ₹${upgradeCost}).`, ...prev.logs]
      };
    });
  };

  const buyLand = (land: Land) => {
    if (state.cash < land.basePrice) {
      addLog(`Need ₹${land.basePrice} to buy this plot.`);
      return;
    }
    
    setState(prev => ({
      ...prev,
      cash: prev.cash - land.basePrice,
      ownedLands: [...prev.ownedLands, { id: generateId(), landId: land.id, purchasePrice: land.basePrice, currentValue: land.basePrice, upgrades: [] }],
      logs: [`Purchased "${land.name}" plot in village borders for ₹${land.basePrice}.`, ...prev.logs]
    }));
  };

  const sellLand = (ownedLandId: string) => {
    const land = state.ownedLands.find(l => l.id === ownedLandId);
    if (!land) return;

    setState(prev => ({
      ...prev,
      cash: prev.cash + land.currentValue,
      ownedLands: prev.ownedLands.filter(l => l.id !== ownedLandId),
      logs: [`Sold landed property for ₹${Math.floor(land.currentValue)}.`, ...prev.logs]
    }));
  };

  const takeLoan = (loan: BankLoan, amount: number) => {
    if (amount > loan.maxAmount) return;
    if (state.reputation < loan.reqReputation) {
      addLog(`Credit rejected. Bank demands ${loan.reqReputation} reputation for security check.`);
      return;
    }

    const interest = Math.ceil(amount * loan.interestRate);
    const totalPayable = amount + interest;
    const emiPerDay = Math.ceil(totalPayable / loan.durationDays);
    
    setState(prev => ({
      ...prev,
      cash: prev.cash + amount,
      debt: prev.debt + totalPayable,
      activeLoans: [...prev.activeLoans, {
        id: generateId(),
        name: loan.name,
        principalAmount: amount,
        totalPayable: totalPayable,
        interestRate: loan.interestRate,
        durationDays: loan.durationDays,
        emiPerDay,
        remainingAmount: totalPayable,
        remainingDays: loan.durationDays,
        isActive: true,
        missedPayments: 0
      }],
      logs: [`Landed bank credit of ₹${amount}. Daily EMI set: ₹${emiPerDay}/day for ${loan.durationDays} days.`, ...prev.logs]
    }));
  };

  const repayLoanEarly = (loanId: string) => {
    setState(prev => {
      const loan = prev.activeLoans.find(l => l.id === loanId);
      if (!loan) return prev;
      if (prev.cash < loan.remainingAmount) {
        return prev;
      }
      const updatedLoans = prev.activeLoans.filter(l => l.id !== loanId);
      const remainingAmount = loan.remainingAmount;
      const newCash = prev.cash - remainingAmount;
      const newDebt = Math.max(0, prev.debt - remainingAmount);
      return {
        ...prev,
        cash: newCash,
        debt: newDebt,
        activeLoans: updatedLoans,
        reputation: prev.reputation + 25,
        logs: [`Early closure of loan "${loan.name}"! Paid settling ₹${remainingAmount}. +25 Reputation.`, ...prev.logs]
      };
    });
  };

  const repayDebt = (amount: number) => {
    setState(prev => {
      if (prev.cash <= 0 || amount <= 0) return prev;
      const maxRepayable = Math.min(amount, prev.cash, prev.debt);
      if (maxRepayable <= 0) return prev;

      let remainingToDeduct = maxRepayable;
      let newFamilyDebt = prev.familyDebt !== undefined ? prev.familyDebt : 0;
      
      if (newFamilyDebt > 0) {
        const deduct = Math.min(remainingToDeduct, newFamilyDebt);
        newFamilyDebt -= deduct;
        remainingToDeduct -= deduct;
      }
      
      let updatedLoans = [...prev.activeLoans];
      if (remainingToDeduct > 0) {
        updatedLoans = updatedLoans.map(loan => {
          if (remainingToDeduct <= 0) return loan;
          const deduct = Math.min(remainingToDeduct, loan.remainingAmount);
          remainingToDeduct -= deduct;
          const newRemaining = Math.max(0, loan.remainingAmount - deduct);
          return {
            ...loan,
            remainingAmount: newRemaining,
            remainingDays: newRemaining <= 0 ? 0 : Math.ceil(newRemaining / loan.emiPerDay)
          };
        }).filter(loan => loan.remainingAmount > 0 && loan.remainingDays > 0);
      }

      const newCash = prev.cash - maxRepayable;
      const newDebt = Math.max(0, prev.debt - maxRepayable);
      
      const reputationGain = Math.floor(maxRepayable / 1500); // 1 rep per 1500
      let newRep = prev.reputation + (reputationGain > 0 ? reputationGain : 1);

      const logs = [`Repaid ₹${maxRepayable} towards debt principal.`, ...prev.logs];
      if (newDebt === 0 && prev.debt > 0) {
        newRep += 50; // extra boost
        logs.unshift("Congratulations: Debt Cleared! Achievement Unlocked: Debt Free Life !");
      }

      return {
        ...prev,
        cash: newCash,
        debt: newDebt,
        familyDebt: newFamilyDebt,
        activeLoans: updatedLoans,
        reputation: newRep,
        logs: logs.slice(0, 50)
      };
    });
  };

  const buyAsset = (asset: Asset) => {
    if (state.cash < asset.cost) return;

    setState(prev => {
      let rep = prev.reputation;
      if (asset.bonusType === 'reputation') {
        rep += asset.bonusValue;
      }
      
      const nextCash = prev.cash - asset.cost;
      const logMsg = `Acquired Asset: Purchased "${asset.name}"! ${asset.bonusDesc}.`;

      // Distribute to arrays
      let vehicles = [...prev.ownedVehicles];
      let houses = [...prev.ownedHouses];
      let lifestyle = [...prev.ownedLifestyle];
      let tools = [...prev.ownedBusinessTools];
      let investments = [...prev.ownedInvestments];

      if (asset.category === 'vehicle') vehicles.push(asset.id);
      else if (asset.category === 'house') houses.push(asset.id);
      else if (asset.category === 'lifestyle') lifestyle.push(asset.id);
      else if (asset.category === 'business_tool') tools.push(asset.id);
      else if (asset.category === 'investment') investments.push(asset.id);

      return {
        ...prev,
        cash: nextCash,
        reputation: rep,
        ownedVehicles: vehicles,
        ownedHouses: houses,
        ownedLifestyle: lifestyle,
        ownedBusinessTools: tools,
        ownedInvestments: investments,
        logs: [logMsg, ...prev.logs]
      };
    });
  };

  const startEducation = (course: EducationCourse) => {
    if (state.cash < course.cost) {
      addLog(`Need ₹${course.cost} tuition fee to study ${course.name}.`);
      return;
    }
    if (state.education.includes(course.id)) {
      addLog(`Already completed ${course.name}.`);
      return;
    }
    if (state.activeEducation) {
      addLog(`Already studying "${EDUCATION_COURSES.find(x => x.id === state.activeEducation?.courseId)?.name}". Finish that first!`);
      return;
    }
    const currentAge = 18 + Math.floor((state.day - 1) / 30);
    if (currentAge < course.requiredAge) {
      addLog(`Too young. Requires age ${course.requiredAge} to enroll in this specialization.`);
      return;
    }
    if (course.requiredEducation && !state.education.includes(course.requiredEducation)) {
      const prior = EDUCATION_COURSES.find(x => x.id === course.requiredEducation)?.name || course.requiredEducation;
      addLog(`Pre-requisite blocked: Enroll in "${prior}" course first.`);
      return;
    }

    setState(prev => ({
      ...prev,
      cash: prev.cash - course.cost,
      activeEducation: { courseId: course.id, daysRemaining: course.durationDays },
      logs: [`Enrolled in "${course.name}" (${course.durationDays} days). Paid course tuition of ₹${course.cost}.`, ...prev.logs]
    }));
  };

  const startLandUpgrade = (ownedLandId: string, upgrade: LandUpgrade) => {
    const targetLand = state.ownedLands.find(l => l.id === ownedLandId);
    if (!targetLand) return;
    if (state.cash < upgrade.cost) {
      addLog(`Need ₹${upgrade.cost} capital to buy ${upgrade.name}.`);
      return;
    }
    if (targetLand.upgrades && targetLand.upgrades.includes(upgrade.id)) {
      addLog(`Land already has this upgrade built.`);
      return;
    }

    setState(prev => ({
      ...prev,
      cash: prev.cash - upgrade.cost,
      activeLandUpgrades: [...prev.activeLandUpgrades, { id: generateId(), ownedLandId, upgradeId: upgrade.id, daysRemaining: upgrade.durationDays }],
      logs: [`Began development of "${upgrade.name}" on your lot. Paid constructors ₹${upgrade.cost}.`, ...prev.logs]
    }));
  };

  const investOpportunity = (opportunity: Opportunity, amount: number) => {
    if (state.cash < amount) {
      addLog(`Not enough cash.`);
      return;
    }
    
    // Check prerequisites
    if (opportunity.requiredBusiness && !state.ownedBusinessesV2[opportunity.requiredBusiness]) {
      const bName = BUSINESSES.find(x => x.id === opportunity.requiredBusiness)?.name || opportunity.requiredBusiness;
      addLog(`Blocked: Requires owning active "${bName}" to participate.`);
      return;
    }
    if (opportunity.requiredLicense) {
      const missing = opportunity.requiredLicense.some(lId => !state.education.includes(lId));
      if (missing) {
        addLog(`Blocked: Missing legal permit needed: ${opportunity.requiredLicense.join(', ')}.`);
        return;
      }
    }

    setState(prev => {
      // Deduct cash and register opportunity
      const activeList = [...prev.activeOpportunities];
      
      // If it exists but is inactive, activate it
      const existingMatchIdx = activeList.findIndex(o => o.optId === opportunity.id && o.status === 'active');
      if (existingMatchIdx >= 0) {
        activeList[existingMatchIdx].amountInvested += amount;
      } else {
        activeList.push({
          id: generateId(),
          optId: opportunity.id,
          daysRemaining: opportunity.durationDays,
          amountInvested: amount,
          status: 'active'
        });
      }

      return {
        ...prev,
        cash: prev.cash - amount,
        activeOpportunities: activeList,
        logs: [`Invested capital of ₹${amount} into "${opportunity.title}" deals. Matures in ${opportunity.durationDays} days.`, ...prev.logs]
      };
    });
  };

  const sellInventoryItem = (itemId: string, quantity: number) => {
    setState(prev => {
      const itemIdx = prev.inventory.findIndex(i => i.itemId === itemId);
      if (itemIdx < 0) return prev;

      const itemObj = prev.inventory[itemIdx];
      const sellQty = Math.min(quantity, itemObj.quantity);
      if (sellQty <= 0) return prev;

      const cashInflow = sellQty * itemObj.sellPrice;
      const remains = itemObj.quantity - sellQty;

      let updatedInventory = [...prev.inventory];
      if (remains <= 0) {
        updatedInventory = updatedInventory.filter(i => i.itemId !== itemId);
      } else {
        updatedInventory[itemIdx] = { ...itemObj, quantity: remains };
      }

      return {
        ...prev,
        cash: prev.cash + cashInflow,
        inventory: updatedInventory,
        logs: [`Sold ${sellQty} unit of "${itemObj.name}" for ₹${cashInflow}.`, ...prev.logs]
      };
    });
  };

  const sellAllInventory = () => {
    setState(prev => {
      if (prev.inventory.length === 0) return prev;
      let cashInflow = 0;
      prev.inventory.forEach(i => {
        cashInflow += i.quantity * i.sellPrice;
      });

      return {
        ...prev,
        cash: prev.cash + cashInflow,
        inventory: [],
        logs: [`Sold full granary stocks! Earned total liquid clearance of ₹${cashInflow}.`, ...prev.logs]
      };
    });
  };

  const getDailyIncome = () => {
    let income = 0;

    // Summations of passive asset yields
    state.ownedInvestments.forEach(id => {
      const a = ASSETS.find(x => x.id === id);
      if (a && a.bonusType === 'rent_income') {
        income += a.bonusValue;
      }
    });

    // Upgraded land passives
    state.ownedLands.forEach(l => {
      if (l.upgrades) {
        l.upgrades.forEach(upId => {
          const up = LAND_UPGRADES.find(x => x.id === upId);
          if (up) income += up.incomeBonus;
        });
      }
    });

    // Business returns
    const bMod = getBonus('business_income');
    const synergies = getSynergies();
    const hasMillKirana = synergies.find(s => s.name === 'Integrated Food Supply')?.active || false;

    Object.keys(state.ownedBusinessesV2).forEach(bId => {
      const b = BUSINESSES.find(x => x.id === bId);
      if (b) {
        const lvObj = state.ownedBusinessesV2[bId];
        const base = (b.dailyIncomeMin + b.dailyIncomeMax) / 2;
        let scale = Math.pow(b.incomeMult, lvObj.level - 1);

        if (bId === 'b_kirana' && hasMillKirana) {
          scale *= 1.15; // Synergy boosts revenue by +15%
        }

        income += base * scale * (1 + bMod);
      }
    });

    return Math.floor(income);
  };

  const getDailyExpense = () => {
    let exp = 0;
    const allSynergies = getSynergies();

    const hasFarmRest = allSynergies.find(s => s.name === 'Farm-to-Table Freshness')?.active || false;
    const hasDairySweet = allSynergies.find(s => s.name === 'Dairy Sweet Synergy')?.active || false;
    const hasPondRest = allSynergies.find(s => s.name === 'Sweetwater Bounty')?.active || false;
    const hasPoultryRest = allSynergies.find(s => s.name === 'Poultry Kitchen Link')?.active || false;

    Object.keys(state.ownedBusinessesV2).forEach(bId => {
      const b = BUSINESSES.find(x => x.id === bId);
      if (b) {
        const lvObj = state.ownedBusinessesV2[bId];
        
        let costMod = 1.0;
        const eRedScale = getBonus('expense_reduction');
        costMod -= eRedScale;

        // Apply Synergistic discounts
        if (bId === 'b_restaurant' && hasFarmRest) costMod -= 0.30;
        if (bId === 'b_sweet' && hasDairySweet) costMod -= 0.25;
        if (bId === 'b_restaurant' && hasPondRest) costMod -= 0.20;
        if (bId === 'b_restaurant' && hasPoultryRest) costMod -= 0.20;

        if (costMod < 0.25) costMod = 0.25; // Floor total discount at 25% cost

        let bExp = b.dailyExpense * lvObj.level * costMod;
        
        // Add rent costs if leased property is used
        if (lvObj.isRented) {
          bExp += b.rentCost;
        }

        exp += bExp;
      }
    });

    // Loan daily payments
    state.activeLoans.forEach(l => {
      exp += l.emiPerDay;
    });

    return Math.floor(exp);
  };

  const getNetWorth = () => {
    return calculateNetWorthForState(
      state.cash,
      state.debt,
      state.ownedBusinessesV2,
      state.ownedLands,
      state.ownedVehicles,
      state.ownedHouses,
      state.ownedLifestyle,
      state.ownedBusinessTools,
      state.ownedInvestments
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

      // Loans EMI settlement
      loans = loans.map(l => {
        if (newCash >= l.emiPerDay) {
          newCash -= l.emiPerDay;
          emiPaid += l.emiPerDay;
          const newRemaining = Math.max(0, l.remainingAmount - l.emiPerDay);
          newDebt = Math.max(0, newDebt - l.emiPerDay);
          return {
            ...l,
            remainingDays: l.remainingDays - 1,
            remainingAmount: newRemaining
          };
        } else {
          newRep = Math.max(0, newRep - 5);
          isMissedEMI = true;
          return { ...l, missedPayments: l.missedPayments + 1 };
        }
      }).filter(l => l.remainingDays > 0 && l.remainingAmount > 0);

      // Deduct business maintenance costs
      let busExp = 0;
      const allSynergies = getSynergies();
      const hasFarmRest = allSynergies.find(s => s.name === 'Farm-to-Table Freshness')?.active || false;
      const hasDairySweet = allSynergies.find(s => s.name === 'Dairy Sweet Synergy')?.active || false;
      const hasPondRest = allSynergies.find(s => s.name === 'Sweetwater Bounty')?.active || false;
      const hasPoultryRest = allSynergies.find(s => s.name === 'Poultry Kitchen Link')?.active || false;

      Object.keys(prev.ownedBusinessesV2).forEach(bId => {
        const b = BUSINESSES.find(x => x.id === bId);
        if (b) {
          const lvObj = prev.ownedBusinessesV2[bId];
          let costMod = 1.0;
          
          let abRed = 0;
          const allAssetIds = [...prev.ownedVehicles, ...prev.ownedHouses, ...prev.ownedLifestyle, ...prev.ownedBusinessTools, ...prev.ownedInvestments];
          allAssetIds.forEach(id => {
            const a = ASSETS.find(x => x.id === id);
            if (a && a.bonusType === 'expense_reduction') abRed += a.bonusValue;
          });
          costMod -= abRed;

          if (bId === 'b_restaurant' && hasFarmRest) costMod -= 0.30;
          if (bId === 'b_sweet' && hasDairySweet) costMod -= 0.25;
          if (bId === 'b_restaurant' && hasPondRest) costMod -= 0.20;
          if (bId === 'b_restaurant' && hasPoultryRest) costMod -= 0.20;

          if (costMod < 0.25) costMod = 0.25;
          let bExp = b.dailyExpense * lvObj.level * costMod;

          if (lvObj.isRented) {
            bExp += b.rentCost;
          }
          busExp += bExp;
        }
      });

      if (newCash >= busExp) {
        newCash -= busExp;
      } else {
        newCash = 0;
        newDebt += busExp; // maintenance debt accrual
      }

      // Crop/Fish Daily Farming harvesting to Inventory!
      const finalInventory = [...prev.inventory];
      const keys = Object.keys(prev.ownedBusinessesV2);

      const hasPoultryBiz = keys.includes('b_poultry');
      const hasDairyBiz = keys.includes('b_dairy');

      // 1. Check if Farmland has Organic crop cultivation
      const hasOrganicFarmland = prev.ownedLands.some(l => l.landId === 'l_farm' && l.upgrades && l.upgrades.includes('lu_farming'));
      if (hasOrganicFarmland) {
        // Add Veggies (+5)
        const vIdx = finalInventory.findIndex(i => i.itemId === 'veg');
        if (vIdx >= 0) {
          finalInventory[vIdx].quantity += 5;
        } else {
          finalInventory.push({ itemId: 'veg', name: 'Fresh Organic Greens', quantity: 5, averageCost: 0, sellPrice: 20 });
        }
        // Add Paddy/Rice (+10)
        const rIdx = finalInventory.findIndex(i => i.itemId === 'rice');
        if (rIdx >= 0) {
          finalInventory[rIdx].quantity += 10;
        } else {
          finalInventory.push({ itemId: 'rice', name: 'Paddy Basmati Rice', quantity: 10, averageCost: 0, sellPrice: 35 });
        }
      }

      // 2. Check Fish Breeding
      const hasFishFarming = prev.ownedLands.some(l => l.landId === 'l_pond' && l.upgrades && l.upgrades.includes('lu_fish_farming'));
      if (hasFishFarming) {
        const fIdx = finalInventory.findIndex(i => i.itemId === 'fish');
        if (fIdx >= 0) {
          finalInventory[fIdx].quantity += 6;
        } else {
          finalInventory.push({ itemId: 'fish', name: 'Raw Sweetwater Rohu', quantity: 6, averageCost: 0, sellPrice: 80 });
        }
      }

      // 3. Dairy yields
      if (hasDairyBiz) {
        const amt = prev.ownedBusinessesV2['b_dairy'].level * 15;
        const mIdx = finalInventory.findIndex(i => i.itemId === 'milk');
        if (mIdx >= 0) {
          finalInventory[mIdx].quantity += amt;
        } else {
          finalInventory.push({ itemId: 'milk', name: 'Fresh Cow Milk', quantity: amt, averageCost: 0, sellPrice: 40 });
        }
      }

      // 4. Poultry yields
      if (hasPoultryBiz) {
        const eggsCount = prev.ownedBusinessesV2['b_poultry'].level * 25;
        const eIdx = finalInventory.findIndex(i => i.itemId === 'eggs');
        if (eIdx >= 0) {
          finalInventory[eIdx].quantity += eggsCount;
        } else {
          finalInventory.push({ itemId: 'eggs', name: 'Country Eggs', quantity: eggsCount, averageCost: 0, sellPrice: 6 });
        }
      }

      // Land standard market appreciation
      let currentLandValue = 0;
      prev.ownedLands.forEach(l => currentLandValue += l.currentValue);
      let newLandValue = 0;

      let lBonus = getBonus('land_growth');

      let updatedLands = prev.ownedLands.map(l => {
        const ref = LANDS.find(x => x.id === l.landId);
        if(!ref) {
          newLandValue += l.currentValue;
          return l;
        }
        const growthBonus = lBonus;
        const change = 1 + (Math.random() * (ref.growthRate + growthBonus) * 2 - (ref.growthRate/1.5));
        const val = l.currentValue * change;
        newLandValue += val;
        return { ...l, currentValue: val };
      });
      const landValueChange = newLandValue - currentLandValue;

      // Increment education days remaining
      let activeEdu = prev.activeEducation;
      let completedEdu = [...prev.education];
      if (activeEdu) {
        const nextRem = activeEdu.daysRemaining - 1;
        if (nextRem <= 0) {
          completedEdu.push(activeEdu.courseId);
          const cObj = EDUCATION_COURSES.find(x => x.id === activeEdu.courseId);
          addLog(`Congratulations: Completed classroom training course "${cObj?.name || activeEdu.courseId}"! Special privileges unlocked.`);
          activeEdu = null;
        } else {
          activeEdu = { ...activeEdu, daysRemaining: nextRem };
        }
      }

      // Increment active land upgrades
      let activeLUs = [...prev.activeLandUpgrades];
      activeLUs = activeLUs.map(lu => ({ ...lu, daysRemaining: lu.daysRemaining - 1 }));
      
      const finishedLUs = activeLUs.filter(lu => lu.daysRemaining <= 0);
      activeLUs = activeLUs.filter(lu => lu.daysRemaining > 0);

      updatedLands = updatedLands.map(l => {
        const lUpgrades = [...(l.upgrades || [])];
        finishedLUs.forEach(flu => {
          if (flu.ownedLandId === l.id) {
            lUpgrades.push(flu.upgradeId);
            const upObj = LAND_UPGRADES.find(x => x.id === flu.upgradeId);
            addLog(`Renovation Complete: Installed "${upObj?.name}" on your plot successfully.`);
          }
        });
        return { ...l, upgrades: lUpgrades };
      });

      // Increment opportunities
      let activeOpps = prev.activeOpportunities.map(o => {
        if (o.status === 'active') {
          const rem = o.daysRemaining - 1;
          if (rem <= 0) {
            const staticOpt = OPPORTUNITIES.find(x => x.id === o.optId);
            if (staticOpt) {
              const rolls = Math.random();
              const isWin = rolls < staticOpt.successChance;
              if (isWin) {
                const multi = Math.random() * (staticOpt.expectedReturnMax - staticOpt.expectedReturnMin) + staticOpt.expectedReturnMin;
                const pay = Math.floor(o.amountInvested * multi);
                newCash += pay;
                newRep += 30;
                addLog(`Deal Matured SUCCESSFULLY: "${staticOpt.title}" completed! Received ₹${pay} return value.`);
                return {
                  ...o,
                  daysRemaining: 0,
                  status: 'success' as const,
                  reportMsg: `Deal settled! Earned capital return of ₹${pay} (Interest payout mult: ${multi.toFixed(2)}x) across festival markets!`
                };
              } else {
                newRep = Math.max(0, newRep - 10);
                addLog(`Deal Matured FAILED: "${staticOpt.title}" ran into logistics trouble. Full investment lost.`);
                return {
                  ...o,
                  daysRemaining: 0,
                  status: 'failed' as const,
                  reportMsg: `Deal failed. Heavy monsoons or legal complications ruined the local logistics. Fully lost invested capital.`
                };
              }
            }
          }
          return { ...o, daysRemaining: rem };
        }
        return o;
      });

      // Trigger random news events
      const EVENTS = [
        {
          title: "Bountiful Village Harvest",
          description: "A perfect seasonal monsoon boosts all crop fields and dairy yields. Food prices drop but volume skyrockets!",
          severity: "minor" as const,
          cashEffect: 800,
          incomeMultiplier: 1.25,
          landMultiplier: 1.05
        },
        {
          title: "State Highway Hype",
          description: "Civil planners propose an extension of the state highway. Roadside lands gain major demand interest!",
          severity: "medium" as const,
          cashEffect: 0,
          incomeMultiplier: 1.0,
          landMultiplier: 1.15
        },
        {
          title: "Local Melā Festival",
          description: "The annual grand fair triggers high crowd footfall. Sweet stalls and grocery stores are overloaded!",
          severity: "minor" as const,
          cashEffect: 1500,
          incomeMultiplier: 1.35,
          landMultiplier: 1.0
        },
        {
          title: "Government Agrarian Grant",
          description: "Rural cooperative councils disburse welfare grants directly to aspiring village entrepreneurs.",
          severity: "minor" as const,
          cashEffect: 3500,
          incomeMultiplier: 1.0,
          landMultiplier: 1.0
        },
        {
          title: "Pest Attack in Lanes",
          description: "Locust swarms cross local crop settlements. Farmers have to spend cash on emergency crop chemical sprays.",
          severity: "minor" as const,
          cashEffect: -600,
          incomeMultiplier: 0.85,
          landMultiplier: 0.95
        },
        {
          title: "Typhoon Power Outage",
          description: "Heavy storm winds damage overhead feeders, forcing businesses to run on costly backup diesel generation.",
          severity: "medium" as const,
          cashEffect: -1205,
          incomeMultiplier: 0.90,
          landMultiplier: 1.0
        }
      ];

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
        
        if (ev.landMultiplier !== 1.0) {
           updatedLands = updatedLands.map(l => ({ ...l, currentValue: l.currentValue * ev.landMultiplier }));
        }
      }

      const actualIncome = Math.floor(income * eventMultiplier);
      newCash += (actualIncome - income); 
      
      const newLandValuePostEvent = updatedLands.reduce((acc, curr) => acc + curr.currentValue, 0);
      const finalLandValueChange = newLandValuePostEvent - currentLandValue;

      if (newDebt < 0) newDebt = 0;

      const netProfit = actualIncome - rawExp - emiPaid;
      
      const oldNetWorth = calculateNetWorthForState(
        prev.cash,
        prev.debt,
        prev.ownedBusinessesV2,
        prev.ownedLands,
        prev.ownedVehicles,
        prev.ownedHouses,
        prev.ownedLifestyle,
        prev.ownedBusinessTools,
        prev.ownedInvestments
      );
      const oldRank = getRankForNetWorth(oldNetWorth);

      const newNetWorth = calculateNetWorthForState(
        newCash,
        newDebt,
        prev.ownedBusinessesV2,
        updatedLands,
        prev.ownedVehicles,
        prev.ownedHouses,
        prev.ownedLifestyle,
        prev.ownedBusinessTools,
        prev.ownedInvestments
      );
      const newRank = getRankForNetWorth(newNetWorth);
      const rankChanged = oldRank !== newRank;

      const milestones = [10000, 50000, 150000, 500000, 1500000, 5000000, 10000000, 100000000, 1000000000];
      const milestoneCrossed = milestones.some(m => oldNetWorth < m && newNetWorth >= m);

      // Land value fluctuations triggers alerts
      const landValuePercentChange = currentLandValue > 0 ? (finalLandValueChange / currentLandValue) * 100 : 0;
      const isLandValueChangeSignificant = Math.abs(landValuePercentChange) >= 25;

      const hasMajorEvent = !!(
        isMissedEMI ||
        rankChanged ||
        milestoneCrossed ||
        isLandValueChangeSignificant ||
        eventSeverity === "major"
      );

      const isAllZeros = actualIncome === 0 && rawExp === 0 && emiPaid === 0 && finalLandValueChange === 0 && eventMsg === null;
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

      const nextDayCount = prev.day + 1;

      return {
        ...prev,
        day: nextDayCount,
        energy: prev.maxEnergy,
        cash: newCash,
        debt: newDebt,
        reputation: newRep < 0 ? 0 : newRep,
        activeLoans: loans,
        ownedLands: updatedLands,
        activeEventMsg: eventMsg,
        daySummary,
        dayReports: [daySummary, ...(prev.dayReports || [])],
        education: completedEdu,
        activeEducation: activeEdu,
        activeLandUpgrades: activeLUs,
        activeOpportunities: activeOpps,
        inventory: finalInventory,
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
      state, doWork, buyBusiness, upgradeBusiness, sellBusiness, buyLand, sellLand, takeLoan, repayLoanEarly, repayDebt, buyAsset, nextDay, closeDaySummary, closeOfflineSummary,
      getNetWorth, getRank, getDailyIncome, getDailyExpense, resetGame,
      startEducation, startLandUpgrade, investOpportunity, sellInventoryItem, sellAllInventory, getSynergies
    }}>
      {children}
    </GameContext.Provider>
  );
};
