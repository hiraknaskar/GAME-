import React from 'react';
import { useGame } from '../GameContext';
import { formatCurrency } from '../data';
import { Activity, Wallet, TrendingUp, Star, Calendar, Battery, Target } from 'lucide-react';

export const Dashboard = () => {
  const { state, getNetWorth, getRank, getDailyIncome, getDailyExpense, nextDay } = useGame();

  const netWorth = getNetWorth();
  const rank = getRank();
  const income = getDailyIncome();
  const expense = getDailyExpense();

  return (
    <div className="flex flex-col gap-4 pb-24">
      <div className="bg-white border border-orange-100 px-4 py-3 rounded-2xl flex justify-between items-center shadow-sm">
         <span className="text-orange-700 font-bold uppercase tracking-wider text-xs">Current Rank</span>
         <div className="bg-orange-100 text-orange-700 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-orange-200">
           {rank}
         </div>
      </div>

      <section className="grid grid-cols-2 gap-3">
        <div className="bg-[#FDF6E3] p-4 rounded-2xl border border-orange-100 shadow-sm flex flex-col justify-between">
          <p className="text-[10px] text-stone-500 uppercase font-bold mb-1">Available Cash</p>
          <p className="text-xl font-bold text-green-700 font-mono">{formatCurrency(state.cash)}</p>
        </div>
        <div className="bg-[#FFF1F1] p-4 rounded-2xl border border-red-100 shadow-sm flex flex-col justify-between">
          <p className="text-[10px] text-stone-500 uppercase font-bold mb-1">Total Debt</p>
          <p className="text-xl font-bold text-red-600 font-mono">{formatCurrency(state.debt)}</p>
        </div>
        
        <div className="col-span-2 bg-gradient-to-br from-stone-50 to-white p-4 rounded-2xl shadow-sm border border-stone-200">
          <p className="text-[10px] text-stone-500 uppercase font-bold mb-1">Net Worth</p>
          <p className="text-3xl font-bold text-stone-800 font-mono">{formatCurrency(netWorth)}</p>
        </div>

        <div className="bg-white border border-stone-200 p-4 rounded-2xl flex flex-col justify-between">
          <p className="text-[10px] text-stone-500 uppercase font-bold mb-1">Energy</p>
          <div className="flex items-center gap-2 mt-1">
             <div className="flex-1 h-2 bg-stone-100 rounded-full overflow-hidden">
               <div className="h-full bg-orange-500" style={{ width: `${(state.energy / state.maxEnergy) * 100}%` }}></div>
             </div>
             <span className="text-[11px] font-bold text-stone-700">{state.energy}/{state.maxEnergy}</span>
          </div>
        </div>
        <div className="bg-white border border-stone-200 p-4 rounded-2xl flex flex-col justify-between">
          <p className="text-[10px] text-stone-500 uppercase font-bold mb-1">Reputation</p>
          <div className="flex items-center gap-1 mt-1 font-bold text-stone-800 text-lg">
             <Star size={16} className="text-amber-500" fill="currentColor"/> {state.reputation}
          </div>
        </div>
      </section>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200">
        <h3 className="text-[10px] text-stone-500 uppercase font-bold mb-3">Daily Cash Flow</h3>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-stone-600">Total Income</span>
          <span className="text-green-600 font-bold font-mono">+{formatCurrency(income)}</span>
        </div>
        <div className="flex justify-between items-center bg-[#FFF1F1] px-2 py-1.5 rounded-lg border border-red-50">
          <span className="text-sm font-semibold text-red-600">Total Expense</span>
          <span className="text-red-600 font-bold font-mono">-{formatCurrency(expense)}</span>
        </div>
        <div className="flex justify-between items-center mt-3 pt-3 border-t border-stone-100">
          <span className="text-sm font-bold text-stone-800 uppercase tracking-wider">Net Daily</span>
          <span className={`font-bold font-mono text-lg ${income - expense >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {income - expense >= 0 ? '+' : ''}{formatCurrency(income - expense)}
          </span>
        </div>
      </div>

      <button 
        onClick={nextDay}
        className="w-full bg-orange-600 text-white font-bold text-lg py-4 rounded-2xl shadow-md mt-2 hover:bg-orange-700 active:scale-95 transition-all flex items-center justify-center gap-2"
      >
        <span>Next Day</span>
        <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs">⏭️</div>
      </button>

      <div className="mt-2">
        <h3 className="text-[10px] text-stone-500 uppercase font-bold mb-2 ml-1">Diary Entries (Logs)</h3>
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
