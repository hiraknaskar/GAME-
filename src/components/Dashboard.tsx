import React from 'react';
import { useGame } from '../GameContext';
import { formatCurrency, HOME_LEVELS, ASSETS } from '../data';
import { Wallet, Star, Calendar, Battery, ShieldAlert, Award, Grid, ArrowRight, Flame, Home, Car } from 'lucide-react';

export const Dashboard = () => {
  const { state, getNetWorth, getRank, getDailyIncome, getDailyExpense, nextDay, getSynergies, sellAllInventory } = useGame();

  const netWorth = getNetWorth();
  const rank = getRank();
  const income = getDailyIncome();
  const expense = getDailyExpense();

  // Home progressions helper
  const currentHomeIndex = HOME_LEVELS.findIndex(h => h.id === state.currentHomeId);
  const activeHomeLevel = HOME_LEVELS[currentHomeIndex === -1 ? 0 : currentHomeIndex];
  const nextHomeLevel = currentHomeIndex < HOME_LEVELS.length - 1 ? HOME_LEVELS[currentHomeIndex + 1] : null;

  // Vehicle progressions helper
  const ownedVehiclesList = ASSETS.filter(a => a.category === 'vehicle' && state.ownedVehicles.includes(a.id));
  const bestVehicleOwned = ownedVehiclesList.length > 0 
    ? [...ownedVehiclesList].sort((a, b) => a.cost - b.cost)[ownedVehiclesList.length - 1] 
    : null;
  const nextVehicleUpgrade = ASSETS.filter(a => a.category === 'vehicle')
    .sort((a, b) => a.cost - b.cost)
    .find(v => !state.ownedVehicles.includes(v.id) && (!bestVehicleOwned || v.cost > bestVehicleOwned.cost));

  // Calculate Age and Life Stage
  const currentAge = 18 + Math.floor((state.day - 1) / 30);
  const getLifeStage = (age: number) => {
    if (age <= 21) return 'Student / Daily Worker';
    if (age <= 30) return 'Career Builder';
    if (age <= 45) return 'Business Growth';
    return 'Investor / Tycoon';
  };

  const activeSynergies = getSynergies().filter(s => s.active);
  const hasInventory = state.inventory && state.inventory.some(i => i.quantity > 0);

  return (
    <div className="flex flex-col gap-4 pb-24">
      {/* Age & Rank Header card */}
      <div className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] p-4 rounded-2xl text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-10">
          <Award size={100} />
        </div>
        <div className="relative z-10 flex justify-between items-start">
          <div>
            <span className="text-orange-400 font-bold uppercase tracking-widest text-[10px]">Title Status</span>
            <h1 className="text-xl font-serif font-bold text-stone-100">{rank}</h1>
            <p className="text-xs text-stone-300 mt-1 flex items-center gap-1">
              <span>Age {currentAge}</span>
              <span className="text-stone-500">•</span>
              <span className="text-orange-300 font-semibold">{getLifeStage(currentAge)}</span>
            </p>
          </div>
          <div className="bg-white/10 border border-white/20 text-white rounded-xl px-2.5 py-1 text-center shrink-0">
            <span className="text-[9px] block text-stone-300 uppercase font-bold tracking-wider leading-none">Reputation</span>
            <span className="font-bold text-sm flex items-center justify-center gap-1 mt-0.5"><Star size={12} className="text-amber-400" fill="currentColor"/> {state.reputation}</span>
          </div>
        </div>
      </div>

      {/* Main metrics grid */}
      <section className="grid grid-cols-2 gap-3">
        <div className="bg-[#FDF6E3] p-4 rounded-2xl border border-orange-100 shadow-sm flex flex-col justify-between">
          <p className="text-[10px] text-stone-500 uppercase font-bold mb-1">Available Cash</p>
          <p className="text-lg font-bold text-green-700 font-mono tracking-tight">{formatCurrency(state.cash)}</p>
        </div>
        <div className="bg-[#FFF1F1] p-4 rounded-2xl border border-red-100 shadow-sm flex flex-col justify-between">
          <p className="text-[10px] text-stone-500 uppercase font-bold mb-1">Total Debt</p>
          <p className="text-lg font-bold text-red-600 font-mono tracking-tight">{formatCurrency(state.debt)}</p>
        </div>
        
        <div className="col-span-2 bg-white p-4 rounded-2xl shadow-sm border border-stone-150">
          <div className="flex justify-between items-center mb-1">
            <p className="text-[10px] text-stone-500 uppercase font-bold">Consolidated Net Worth</p>
            <span className="text-[9px] text-[#C2410C] font-bold uppercase shrink-0">Progressing</span>
          </div>
          <p className="text-2xl font-bold text-stone-800 font-mono tracking-tight">{formatCurrency(netWorth)}</p>
        </div>

        {/* Energy meter */}
        <div className="bg-white border border-stone-200 p-4 rounded-2xl col-span-2 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] text-stone-500 uppercase font-bold">Physical Stamina (Energy)</span>
            <span className="text-[10px] text-stone-700 font-bold font-mono">{state.energy}/{state.maxEnergy}</span>
          </div>
          <div className="h-2 bg-stone-100 rounded-full overflow-hidden relative">
            <div className="h-full bg-orange-500 rounded-full transition-all duration-300" style={{ width: `${(state.energy / state.maxEnergy) * 100}%` }}></div>
          </div>
        </div>
      </section>

      {/* Residence & Comfort */}
      <div className="bg-white border border-stone-200 p-4 rounded-2xl shadow-sm space-y-3">
        <div className="flex justify-between items-center pb-2 border-b border-stone-100">
          <h3 className="text-[10px] text-stone-500 uppercase font-bold flex items-center gap-1.5"><Home size={12} className="text-[#C2410C]" /> Residence & Comfort</h3>
          <span className="bg-orange-600/10 text-[#C2410C] font-bold text-[9px] px-2 py-0.5 rounded-full border border-orange-500/10 uppercase">
            <strong>Home Level:</strong> {activeHomeLevel.level} / 12
          </span>
        </div>
        
        <div className="flex justify-between items-start gap-4">
          <div>
            <h4 className="font-serif font-black text-stone-850 text-base">
              <span className="text-xs text-stone-400 font-sans font-medium block">Current Home:</span>
              {activeHomeLevel.name}
            </h4>
            <p className="text-stone-500 text-xs italic mt-1 font-serif leading-tight">"{activeHomeLevel.description}"</p>
          </div>
          <div className="text-right flex flex-col items-end shrink-0 gap-1.5">
            <span className="text-[10px] uppercase text-stone-400 font-bold font-sans">Home Bonus:</span>
            <span className="text-[10px] bg-sky-50 text-sky-700 border border-sky-200 font-bold px-2 py-0.5 rounded-lg">
              +{activeHomeLevel.bonuses.energy_recovery} Stamina Reset
            </span>
            {activeHomeLevel.bonuses.rent_income && activeHomeLevel.bonuses.rent_income > 0 && (
              <span className="text-[10px] bg-green-50 text-green-700 border border-green-200 font-bold px-2 py-0.5 rounded-lg">
                +{formatCurrency(activeHomeLevel.bonuses.rent_income)}/day Yield
              </span>
            )}
          </div>
        </div>

        {nextHomeLevel ? (
          <div className="bg-stone-50 border border-stone-200 p-2.5 rounded-xl flex justify-between items-center text-[11px] mt-1 font-sans">
            <div className="text-stone-500">
              <strong>Next Home Upgrade:</strong> <span className="font-bold text-stone-800">{nextHomeLevel.name}</span>
            </div>
            <span className="font-black text-orange-600 font-mono text-xs">{formatCurrency(nextHomeLevel.cost)}</span>
          </div>
        ) : (
          <div className="bg-[#FAFDFB] border border-emerald-100 p-2.5 rounded-xl text-center text-xs font-black text-emerald-800 uppercase mt-1 flex items-center justify-center gap-1">
            👑 Peak Royal Palace acquired!
          </div>
        )}
      </div>

      {/* Vehicle & Mobility */}
      <div className="bg-white border border-stone-200 p-4 rounded-2xl shadow-sm space-y-3">
        <div className="flex justify-between items-center pb-2 border-b border-stone-100">
          <h3 className="text-[10px] text-stone-500 uppercase font-bold flex items-center gap-1.5"><Car size={12} className="text-[#C2410C]" /> Vehicle & Mobility</h3>
          <span className="bg-orange-600/10 text-[#C2410C] font-bold text-[9px] px-2 py-0.5 rounded-full border border-orange-500/10 uppercase">
            {bestVehicleOwned ? 'Mobile' : 'Walking'}
          </span>
        </div>
        
        <div className="flex justify-between items-start gap-4">
          <div>
            <h4 className="font-serif font-black text-stone-850 text-base">
              {bestVehicleOwned ? bestVehicleOwned.name : "Walking / Old Bicycle"}
            </h4>
            <p className="text-stone-500 text-xs italic mt-0.5 leading-tight">
              {bestVehicleOwned ? bestVehicleOwned.description : "Slow, standard rural transport. Basic village accessibility."}
            </p>
          </div>
          <div className="text-right flex flex-col items-end shrink-0">
            {bestVehicleOwned ? (
              <span className="text-[10px] bg-green-50 text-green-700 border border-green-150 font-bold px-2 py-0.5 rounded-lg text-xs leading-none">
                {bestVehicleOwned.bonusDesc}
              </span>
            ) : (
              <span className="text-[10px] bg-stone-50 text-stone-500 border border-stone-150 font-bold px-2 py-0.5 rounded-lg">
                No active multiplier
              </span>
            )}
          </div>
        </div>

        {nextVehicleUpgrade ? (
          <div className="bg-stone-50 border border-stone-150 p-2.5 rounded-xl flex justify-between items-center text-[11px] mt-1">
            <div className="text-stone-500">
              Next Upgrade: <span className="font-bold text-stone-800">{nextVehicleUpgrade.name}</span>
            </div>
            <span className="font-black text-orange-600 font-mono text-xs">{formatCurrency(nextVehicleUpgrade.cost)}</span>
          </div>
        ) : (
          <div className="bg-[#FAFDFB] border border-emerald-100 p-2.5 rounded-xl text-center text-xs font-black text-emerald-800 uppercase mt-1 flex items-center justify-center gap-1">
            👑 Ultimate Wheels acquired!
          </div>
        )}
      </div>

      {/* Synergies Active Section */}
      {activeSynergies.length > 0 && (
        <div className="bg-[#FAFDFB] border border-emerald-200 rounded-2xl p-4 shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-xs text-emerald-800 uppercase font-bold tracking-wider flex items-center gap-1.5 leading-none"><Flame size={14} className="text-emerald-600" fill="currentColor"/> Active Supply chains ({activeSynergies.length})</h3>
            <span className="px-2 py-0.5 bg-emerald-100 border border-emerald-200 text-emerald-800 rounded-md text-[9px] font-bold">Discounts Enabled</span>
          </div>
          <div className="flex flex-col gap-2">
            {activeSynergies.map((syn, idx) => (
              <div key={idx} className="bg-white border border-stone-100 rounded-xl p-2.5 flex justify-between items-center gap-2">
                <div>
                  <h4 className="font-serif font-bold text-stone-800 text-xs">{syn.name}</h4>
                  <p className="text-[10px] text-stone-500">{syn.description}</p>
                </div>
                <span className="text-[10px] font-bold text-emerald-600 shrink-0 text-right">{syn.bonus}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Daily Cash Flow card */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-stone-150">
        <h3 className="text-[10px] text-stone-500 uppercase font-bold mb-3">Daily Ledger</h3>
        <div className="flex justify-between items-center mb-2 text-xs">
          <span className="font-semibold text-stone-600">Total Inflows (Passive + Profits)</span>
          <span className="text-green-600 font-bold font-mono">+{formatCurrency(income)}</span>
        </div>
        <div className="flex justify-between items-center bg-[#FFF1F1] px-2 py-2 rounded-xl border border-red-50 text-xs">
          <span className="font-semibold text-red-600">Total Outflows (Rent + EMIs + Maintenance)</span>
          <span className="text-red-700 font-bold font-mono">-{formatCurrency(expense)}</span>
        </div>
        <div className="flex justify-between items-center mt-3 pt-3 border-t border-stone-100">
          <span className="text-xs font-bold text-stone-800 uppercase tracking-widest">Net Daily Balance</span>
          <span className={`font-bold font-mono text-base ${income - expense >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {income - expense >= 0 ? '+' : ''}{formatCurrency(income - expense)}
          </span>
        </div>
      </div>

      {/* Farming Granary/Inventory shed */}
      {hasInventory && (
        <div className="bg-[#FAF9FB] border border-purple-100 rounded-2xl p-4 shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-xs text-purple-800 uppercase font-bold tracking-wider leading-none">Granary & Dairy Stocks</h3>
            <button 
              onClick={sellAllInventory}
              className="px-2.5 py-1 text-[10px] bg-purple-600 text-white font-bold rounded-lg border border-purple-700 hover:bg-purple-700 transition"
            >
              Sell All Crops
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {state.inventory.filter(item => item.quantity > 0).map((item) => (
              <div key={item.itemId} className="bg-white border border-stone-100 p-2 rounded-xl flex justify-between items-center gap-1 shadow-xs">
                <div>
                  <p className="font-serif font-bold text-stone-850 text-xs">{item.name}</p>
                  <p className="text-[10px] text-stone-400 font-bold font-mono">{item.quantity} Units</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold text-purple-700 font-mono block">@{formatCurrency(item.sellPrice)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skip/Advance Button */}
      <button 
        onClick={() => nextDay(true)}
        className="w-full bg-orange-600 text-white font-bold text-base py-3.5 rounded-2xl shadow-md hover:bg-orange-700 active:scale-98 transition-all flex items-center justify-center gap-2"
      >
        <span>End Day (Tick Time)</span>
        <ArrowRight size={16} />
      </button>

      {/* Diary Logs */}
      <div>
        <h3 className="text-[10px] text-stone-500 uppercase font-bold mb-2 ml-1">Daily Log (Sarbajit's Diary)</h3>
        <div className="bg-white p-4 rounded-2xl border border-stone-200">
          <div className="flex flex-col gap-2 max-h-40 overflow-y-auto text-xs font-mono text-stone-600 hide-scrollbar">
            {state.logs.length === 0 && <span className="italic text-stone-400">No recent actions</span>}
            {state.logs.map((log, i) => (
              <div key={i} className="pb-2 border-b border-stone-100 last:border-0 last:pb-0">{log}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
