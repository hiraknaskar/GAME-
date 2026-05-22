import React, { useState } from 'react';
import { useGame } from '../GameContext';
import { BUSINESSES, formatCurrency } from '../data';
import { Store, TrendingUp, Star, ArrowUpCircle } from 'lucide-react';

export const BusinessArea = () => {
  const { state, buyBusiness, upgradeBusiness } = useGame();
  const [filter, setFilter] = useState<'All' | 'Village' | 'Town' | 'City'>('All');

  const categories = ['All', 'Village', 'Town', 'City'];

  const filtered = BUSINESSES.filter(b => filter === 'All' || b.category === filter);

  return (
    <div className="flex flex-col gap-4 pb-24">
      <div className="bg-white border border-stone-200 text-stone-800 p-4 rounded-xl shadow-sm">
        <h2 className="text-xl font-serif font-bold text-[#C2410C]">Your Businesses</h2>
        <p className="text-stone-500 text-xs mt-1">Buy businesses and generate daily income.</p>
      </div>

      <div className="flex gap-4 border-b border-stone-200 pb-2 overflow-x-auto hide-scrollbar">
        {categories.map(c => (
          <button 
            key={c}
            onClick={() => setFilter(c as any)}
            className={`pb-2 text-xs font-bold whitespace-nowrap border-b-2 transition-all 
              ${filter === c 
                ? 'border-orange-600 text-orange-600' 
                : 'border-transparent text-stone-400 hover:text-stone-600'}`}
          >
            {c.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {filtered.map(b => {
          const isOwned = state.ownedBusinesses[b.id] !== undefined;
          const currentLevel = state.ownedBusinesses[b.id] || 0;
          const isMaxLevel = currentLevel >= b.maxLevel;
          
          const isLocked = !isOwned && state.reputation < b.reqReputation;
          const canAffordBuy = state.cash >= b.purchaseCost;
          
          const upgradeCost = Math.floor(b.purchaseCost * Math.pow(b.upgradeCostMult, currentLevel));
          const canAffordUpgrade = state.cash >= upgradeCost;

          const currentIncomeMin = isOwned ? b.dailyIncomeMin * Math.pow(b.incomeMult, currentLevel - 1) : b.dailyIncomeMin;
          const currentIncomeMax = isOwned ? b.dailyIncomeMax * Math.pow(b.incomeMult, currentLevel - 1) : b.dailyIncomeMax;
          const currentExpense = isOwned ? b.dailyExpense * currentLevel : b.dailyExpense;

          return (
            <div key={b.id} className={`bg-white p-4 rounded-2xl shadow-sm border ${isOwned ? 'border-orange-200 bg-orange-50/20' : 'border-stone-200'} ${isLocked ? 'opacity-60 grayscale' : ''}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-stone-800 text-base flex items-center gap-2">
                    <Store size={16} className="text-orange-500"/> {b.name}
                  </h3>
                  <span className="text-[9px] font-bold uppercase text-stone-500 mt-1 inline-block">{b.category}</span>
                </div>
                {isOwned && (
                  <div className="bg-orange-100 text-orange-800 px-2.5 py-1 flex flex-col items-center justify-center rounded-lg border border-orange-200">
                    <span className="text-[8px] font-bold uppercase">Level</span>
                    <span className="font-bold text-xs">{currentLevel}/{b.maxLevel}</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="bg-stone-50 border border-stone-100 p-2.5 rounded-xl flex flex-col">
                  <span className="text-[9px] font-bold uppercase text-stone-500 mb-0.5">Est. Daily Income</span>
                  <span className="font-bold text-green-700 font-mono text-sm">{formatCurrency(currentIncomeMin)} - {formatCurrency(currentIncomeMax)}</span>
                </div>
                <div className="bg-stone-50 border border-stone-100 p-2.5 rounded-xl flex flex-col">
                  <span className="text-[9px] font-bold uppercase text-stone-500 mb-0.5">Daily Expense</span>
                  <span className="font-bold text-red-600 font-mono text-sm">-{formatCurrency(currentExpense)}</span>
                </div>
                {isOwned && (
                  <div className="col-span-2 bg-stone-50 border border-stone-100 p-2 rounded-xl flex justify-between items-center px-4">
                    <span className="text-[10px] font-bold uppercase text-stone-500">Staff Count</span>
                    <span className="font-bold text-stone-700 text-sm">{currentLevel * 3 + 2} Employees</span>
                  </div>
                )}
              </div>

              {!isOwned ? (
                isLocked ? (
                  <div className="w-full bg-[#F5F5F4] text-stone-400 font-bold py-3 rounded-xl text-center flex items-center justify-center gap-2 text-sm border border-stone-200/50">
                   <Star size={14} /> Requires {b.reqReputation} Rep
                  </div>
                ) : (
                  <button
                    onClick={() => buyBusiness(b)}
                    disabled={!canAffordBuy}
                    className={`w-full font-bold py-3 rounded-xl transition-all flex justify-center items-center gap-2 text-sm shadow-sm
                      ${canAffordBuy 
                        ? 'bg-orange-600 text-white hover:bg-orange-700 active:scale-95' 
                        : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'}`}
                  >
                    Buy for {formatCurrency(b.purchaseCost)}
                  </button>
                )
              ) : (
                isMaxLevel ? (
                   <div className="w-full bg-stone-100 text-stone-500 border border-stone-200/50 font-bold py-3 rounded-xl text-center text-sm">
                    Max Level Reached
                  </div>
                ) : (
                  <button
                    onClick={() => upgradeBusiness(b)}
                    disabled={!canAffordUpgrade}
                    className={`w-full font-bold py-3 rounded-xl transition-all flex justify-center items-center gap-2 text-sm shadow-sm
                      ${canAffordUpgrade 
                        ? 'bg-stone-800 text-white hover:bg-stone-900 active:scale-95' 
                        : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'}`}
                  >
                    <ArrowUpCircle size={16} /> Upgrade for {formatCurrency(upgradeCost)}
                  </button>
                )
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
