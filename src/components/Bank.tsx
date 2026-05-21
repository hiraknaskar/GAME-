import React from 'react';
import { useGame } from '../GameContext';
import { LOANS, formatCurrency } from '../data';
import { Landmark, CreditCard, AlertTriangle, CalendarDays, Percent } from 'lucide-react';

export const Bank = () => {
  const { state, takeLoan } = useGame();

  const totalEMI = state.activeLoans.reduce((sum, l) => sum + l.emi, 0);

  return (
    <div className="flex flex-col gap-4 pb-24">
      <div className="bg-white border border-stone-200 text-stone-800 p-4 rounded-xl shadow-sm">
        <h2 className="text-xl font-serif font-bold text-[#C2410C]">Village Bank</h2>
        <p className="text-stone-500 text-xs mt-1">Manage loans and clear your debt.</p>
        
        <div className="flex gap-4 mt-4">
          <div className="bg-[#FFF1F1] border border-red-50 p-2.5 rounded-xl flex-1">
            <span className="text-[9px] uppercase text-stone-500 font-bold block mb-0.5">Total Debt</span>
            <span className="font-bold text-red-600 font-mono text-base">{formatCurrency(state.debt)}</span>
          </div>
          <div className="bg-stone-50 border border-stone-100 p-2.5 rounded-xl flex-1">
            <span className="text-[9px] uppercase text-stone-500 font-bold block mb-0.5">Daily EMI</span>
            <span className="font-bold text-stone-700 font-mono text-base">{formatCurrency(totalEMI)}</span>
          </div>
        </div>
      </div>

      {state.activeLoans.length > 0 && (
        <div className="mb-2">
          <h3 className="text-[10px] font-bold uppercase text-stone-500 mb-2 ml-1">Active Loans</h3>
          <div className="flex flex-col gap-3">
            {state.activeLoans.map(loan => (
              <div key={loan.id} className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200">
                <div className="flex justify-between items-start mb-3 pb-3 border-b border-stone-100">
                  <h4 className="font-bold text-stone-800 flex items-center gap-1.5 text-sm">
                    <CreditCard size={16} className="text-stone-400"/> {loan.name}
                  </h4>
                  <span className="text-[10px] uppercase font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-lg border border-orange-100">{loan.remainingDays} days left</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-stone-500 font-bold uppercase">Principal</span>
                  <span className="font-bold text-stone-800 font-mono">{formatCurrency(loan.principal)}</span>
                </div>
                <div className="flex justify-between text-xs mt-2">
                  <span className="text-stone-500 font-bold uppercase">Daily EMI</span>
                  <span className="font-bold text-red-600 font-mono">{formatCurrency(loan.emi)}</span>
                </div>
                {loan.missedPayments > 0 && (
                  <div className="mt-3 text-[10px] bg-[#FFF1F1] text-red-600 p-2 rounded-lg border border-red-50 font-bold flex items-center justify-center gap-1.5 uppercase">
                    <AlertTriangle size={14}/> Missed {loan.missedPayments} EMI payments
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-[10px] font-bold uppercase text-stone-500 mb-2 ml-1">Loan Offers</h3>
        <div className="flex flex-col gap-3">
          {LOANS.map(loan => {
            const isLocked = state.reputation < loan.reqReputation;
            
            return (
              <div key={loan.id} className={`bg-white p-4 rounded-2xl shadow-sm border border-stone-200 ${isLocked ? 'opacity-60 grayscale' : ''}`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-stone-800 text-base flex items-center gap-2">
                      <Landmark size={16} className="text-orange-500"/> {loan.name}
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 flex flex-col">
                    <span className="text-[9px] font-bold uppercase text-stone-500 mb-0.5">Max Amount</span>
                    <span className="font-bold text-stone-800 font-mono text-sm">{formatCurrency(loan.maxAmount)}</span>
                  </div>
                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 flex flex-col">
                    <span className="text-[9px] font-bold uppercase text-stone-500 mb-0.5">Interest</span>
                    <span className="font-bold text-stone-800 font-mono text-sm flex items-center gap-0.5">{(loan.interestRate * 100).toFixed(1)}%/day</span>
                  </div>
                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 flex flex-col col-span-2 flex-row justify-between items-center">
                    <span className="text-[9px] font-bold uppercase text-stone-500">Duration</span>
                    <span className="font-bold text-stone-800 font-mono text-sm flex items-center gap-1.5"><CalendarDays size={14} className="text-stone-400"/> {loan.durationDays} Days</span>
                  </div>
                </div>

                {isLocked ? (
                  <div className="w-full bg-[#F5F5F4] text-stone-400 font-bold py-3 rounded-xl text-center flex items-center justify-center gap-2 text-sm border border-stone-200/50">
                    Requires {loan.reqReputation} Rep
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      const amount = prompt(`Enter loan amount (Max ${loan.maxAmount}):`, loan.maxAmount.toString());
                      if (amount && !isNaN(Number(amount))) {
                        takeLoan(loan, Number(amount));
                      }
                    }}
                    className="w-full bg-stone-800 text-white font-bold py-3 rounded-xl shadow-sm hover:bg-stone-900 active:scale-95 transition-all text-sm"
                  >
                    Apply for Loan
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
