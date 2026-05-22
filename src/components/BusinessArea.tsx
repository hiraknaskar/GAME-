import React, { useState } from 'react';
import { useGame } from '../GameContext';
import { BUSINESSES, formatCurrency, EDUCATION_COURSES, LANDS } from '../data';
import { Store, TrendingUp, Star, ArrowUpCircle, Key, Percent, Sparkles, Trash2, Home } from 'lucide-react';

export const BusinessArea = () => {
  const { state, buyBusiness, upgradeBusiness, sellBusiness } = useGame();
  
  // Tab states
  const [activeTab, setActiveTab] = useState<'all' | 'village' | 'town' | 'city' | 'luxury'>('all');
  
  // Active purchase modes per unowned card: 'buy' | 'rent'
  const [purchaseModes, setPurchaseModes] = useState<Record<string, 'buy' | 'rent'>>({});

  const filtered = BUSINESSES.filter(b => {
    if (activeTab === 'all') return true;
    return b.category.toLowerCase() === activeTab;
  });

  const togglePurchaseMode = (bId: string, mode: 'buy' | 'rent') => {
    setPurchaseModes(prev => ({ ...prev, [bId]: mode }));
  };

  return (
    <div className="flex flex-col gap-4 pb-24">
      {/* Banner card */}
      <div className="bg-white border border-stone-200 text-stone-800 p-4 rounded-2xl shadow-sm">
        <h2 className="text-lg font-serif font-bold text-[#C2410C]">Enterprises & Shops</h2>
        <p className="text-stone-500 text-xs mt-0.5">Rent locations or buy outright to spawn robust passive cashflow pipelines.</p>
      </div>

      {/* Tabs list */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 hide-scrollbar">
        {(['all', 'village', 'town', 'city', 'luxury'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize border transition-all shrink-0 ${
              activeTab === tab 
                ? 'bg-orange-600 text-white border-orange-600' 
                : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
            }`}
          >
            {tab === 'all' ? 'All Tiers' : `${tab}`}
          </button>
        ))}
      </div>

      {/* Grid rendering */}
      <div className="flex flex-col gap-4">
        {filtered.map(b => {
          const matchV2 = state.ownedBusinessesV2[b.id];
          const isOwned = matchV2 !== undefined;
          const currentLevel = matchV2 ? matchV2.level : 0;
          const isRented = matchV2 ? matchV2.isRented : false;
          
          const isMaxLevel = currentLevel >= b.maxLevel;
          
          // Verify constraints checks
          const hasSufficientRep = state.reputation >= b.requiredReputation;
          const hasMissingLicenses = b.requiredLicense && b.requiredLicense.some(lId => !state.education.includes(lId));
          const hasMissingEdu = b.requiredEducation && b.requiredEducation.some(eId => !state.education.includes(eId));
          const hasMissingLand = b.requiredLandType && !state.ownedLands.some(l => l.landId === b.requiredLandType);

          const isLocked = !isOwned && (hasMissingLicenses || hasMissingEdu || hasMissingLand || !hasSufficientRep);

          // Payout ranges
          const currentIncomeMin = isOwned ? b.dailyIncomeMin * Math.pow(b.incomeMult, currentLevel - 1) : b.dailyIncomeMin;
          const currentIncomeMax = isOwned ? b.dailyIncomeMax * Math.pow(b.incomeMult, currentLevel - 1) : b.dailyIncomeMax;
          let currentExpense = isOwned ? b.dailyExpense * currentLevel : b.dailyExpense;
          if (isOwned && isRented) {
            currentExpense += b.rentCost; 
          }

          // Purchase & renting costs
          const selectMode = purchaseModes[b.id] || 'buy';
          const upfrontCost = selectMode === 'rent' ? Math.floor(b.purchaseCost * 0.15) : b.purchaseCost;
          const canAffordBuy = state.cash >= upfrontCost;

          // Upgrade calculations
          const upgradeCost = Math.floor(b.purchaseCost * Math.pow(b.upgradeCostMult, currentLevel));
          const canAffordUpgrade = state.cash >= upgradeCost;

          // Sell refund estimate
          const sellRefund = isRented 
            ? Math.floor(b.purchaseCost * 0.10) 
            : Math.floor(b.purchaseCost * 0.5 * Math.pow(1.1, currentLevel - 1));

          return (
            <div 
              id={`biz-${b.id}`}
              key={b.id} 
              className={`bg-white p-4 rounded-2xl shadow-sm border transition-all ${
                isOwned 
                  ? isRented
                    ? 'border-yellow-200 bg-yellow-50/10'
                    : 'border-emerald-200 bg-emerald-50/10' 
                  : 'border-stone-200 hover:border-orange-200'
              } ${isLocked ? 'opacity-70 grayscale' : ''}`}
            >
              <div className="flex justify-between items-start gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-1 flex-wrap mb-1">
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-stone-100 text-stone-600 border border-stone-150 capitalize">
                      {b.category}
                    </span>
                    {isOwned && (
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${isRented ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-emerald-50 text-emerald-700 border-emerald-100'}`}>
                        {isRented ? 'Leased Space' : 'Props Owner'}
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif font-bold text-stone-850 text-base leading-tight flex items-center gap-1.5">
                    {b.name}
                  </h3>
                </div>
                {isOwned && (
                  <div className="bg-stone-50 text-stone-700 px-2.5 py-1 rounded-xl border border-stone-200 text-center shrink-0">
                    <span className="text-[8px] block font-bold uppercase tracking-wider leading-none">Rating</span>
                    <span className="font-bold text-xs">{currentLevel}/{b.maxLevel} ★</span>
                  </div>
                )}
              </div>

              <p className="text-xs text-stone-500 mb-3">{b.description}</p>

              {/* Inflow / Outflow metrics */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="bg-stone-50 border border-stone-100 p-2.5 rounded-xl flex flex-col">
                  <span className="text-[9px] font-bold uppercase text-stone-400 mb-0.5">Est. Daily Income</span>
                  <span className="font-bold text-green-700 font-mono text-xs">{formatCurrency(currentIncomeMin)} - {formatCurrency(currentIncomeMax)}</span>
                </div>
                <div className="bg-stone-50 border border-stone-100 p-2.5 rounded-xl flex flex-col">
                  <span className="text-[9px] font-bold uppercase text-stone-400 mb-0.5">Daily Expense</span>
                  <span className="font-bold text-red-600 font-mono text-xs">-{formatCurrency(currentExpense)}</span>
                </div>
              </div>

              {/* Requirement checks */}
              {isLocked && (
                <div className="bg-red-50 border border-red-100 p-2.5 rounded-xl text-[10px] text-red-900 font-bold space-y-1 my-3">
                  <p className="flex items-center gap-1 leading-none font-extrabold text-red-800">⚠️ Licensing & Zoning blocks:</p>
                  {!hasSufficientRep && (
                    <p className="font-semibold text-stone-500">• Social distrust: Requires {b.requiredReputation} Reputation</p>
                  )}
                  {hasMissingLicenses && b.requiredLicense && (
                    <p className="font-semibold text-stone-500">
                      • Missing administrative permit: "{b.requiredLicense.map(l => EDUCATION_COURSES.find(x => x.id === l)?.name || l).join(', ')}"
                    </p>
                  )}
                  {hasMissingEdu && b.requiredEducation && (
                    <p className="font-semibold text-stone-500">
                      • Missing course training: "{b.requiredEducation.map(e => EDUCATION_COURSES.find(x => x.id === e)?.name || e).join(', ')}"
                    </p>
                  )}
                  {hasMissingLand && b.requiredLandType && (
                    <p className="font-semibold text-stone-500">
                      • Real-estate constraint: Requires purchasing a "{LANDS.find(l => l.id === b.requiredLandType)?.name || b.requiredLandType}" plot in Land Market
                    </p>
                  )}
                </div>
              )}

              {/* Business upgrade/lease controller */}
              {!isOwned ? (
                isLocked ? (
                  <div className="w-full bg-[#FAF9F5] border border-stone-200 text-stone-400 font-bold py-2.5 rounded-xl text-center text-xs">
                    Incomplete Corporate Accreditations
                  </div>
                ) : (
                  <div className="space-y-3 pt-1">
                    {/* Toggle Selector between buy and rent */}
                    <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200">
                      <button
                        type="button"
                        onClick={() => togglePurchaseMode(b.id, 'buy')}
                        className={`flex-1 py-1 text-xs font-bold rounded-lg transition-all ${
                          selectMode === 'buy'
                            ? 'bg-white text-stone-800 shadow-xs'
                            : 'text-stone-400 hover:text-stone-600'
                        }`}
                      >
                        Buy equity
                      </button>
                      <button
                        type="button"
                        onClick={() => togglePurchaseMode(b.id, 'rent')}
                        className={`flex-1 py-1 text-xs font-bold rounded-lg transition-all ${
                          selectMode === 'rent'
                            ? 'bg-white text-stone-800 shadow-xs'
                            : 'text-stone-400 hover:text-stone-600'
                        }`}
                      >
                        Lease space (15% dep)
                      </button>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-stone-400 font-semibold px-1">
                      <span>{selectMode === 'rent' ? `Daily Rent: +${formatCurrency(b.rentCost)}` : 'No daily rent charges'}</span>
                      <span>Upfront: {formatCurrency(upfrontCost)}</span>
                    </div>

                    <button
                      onClick={() => buyBusiness(b, selectMode === 'rent')}
                      disabled={!canAffordBuy}
                      className={`w-full font-bold py-2.5 rounded-xl text-xs transition-all shadow-sm flex items-center justify-center gap-1.5
                        ${canAffordBuy 
                          ? 'bg-orange-600 text-white hover:bg-orange-700 active:scale-97' 
                          : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'}`}
                    >
                      Establish {selectMode === 'rent' ? 'Lease' : 'Ownership'}
                    </button>
                  </div>
                )
              ) : (
                <div className="space-y-2 pt-2 border-t border-stone-100 flex flex-col gap-1">
                  <div className="grid grid-cols-2 gap-2">
                    {isMaxLevel ? (
                      <div className="col-span-2 text-center text-stone-400 text-xs font-bold py-2 bg-stone-50 border border-stone-150 rounded-xl">
                        Maximum Tier Achieved
                      </div>
                    ) : (
                      <button
                        onClick={() => upgradeBusiness(b)}
                        disabled={!canAffordUpgrade}
                        className={`col-span-2 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm
                          ${canAffordUpgrade 
                            ? 'bg-stone-850 text-white hover:bg-stone-900 active:scale-[0.98]' 
                            : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'}`}
                      >
                        <ArrowUpCircle size={14} /> Upgrade Rating ({formatCurrency(upgradeCost)})
                      </button>
                    )}

                    <button
                      onClick={() => {
                        if (confirm(`Do you wish to shut down & liquidate "${b.name}"? This yields ${formatCurrency(sellRefund)} in cash.`)) {
                          sellBusiness(b.id);
                        }
                      }}
                      className="col-span-2 border border-red-200 text-red-600 bg-red-50/20 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 hover:bg-red-50 transition"
                    >
                      <Trash2 size={12} /> Liquidate Outpost (+{formatCurrency(sellRefund)})
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
