import React, { useState } from 'react';
import { useGame } from '../GameContext';
import { OPPORTUNITIES, formatCurrency, BUSINESSES, EDUCATION_COURSES } from '../data';
import { Sparkles, Calendar, Target, Shield, AlertTriangle, Play, HelpCircle, CheckCircle, XCircle } from 'lucide-react';
import { Opportunity } from '../types';

export const Opportunities = () => {
  const { state, investOpportunity } = useGame();
  
  // Available vs Active vs Finished list groupings
  const activeAndFinished = state.activeOpportunities;
  const currentDays = state.day;

  // Filter out opportunities that are available for subscription
  // An opportunity is available if it has not been completed, or is not in the active state
  const runningIds = activeAndFinished.filter(o => o.status === 'active').map(o => o.optId);

  const availableOpportunities = OPPORTUNITIES.filter(opt => {
    // Hide if currently running or finished successfully
    const completedOrRunning = activeAndFinished.some(o => o.optId === opt.id && (o.status === 'active' || o.status === 'success'));
    return !completedOrRunning;
  });

  const runningInvestments = activeAndFinished.filter(o => o.status === 'active');
  const pastInvestments = activeAndFinished.filter(o => o.status !== 'active');

  const getRiskBadge = (risk: string) => {
    switch(risk) {
      case 'Low': return 'bg-green-50 text-green-700 border-green-100';
      case 'Medium': return 'bg-orange-50 text-orange-700 border-orange-100';
      case 'High': return 'bg-red-50 text-red-700 border-red-100';
      default: return 'bg-stone-50 text-stone-700 border-stone-100';
    }
  };

  return (
    <div className="flex flex-col gap-4 pb-24">
      {/* Active Investments Tracking */}
      {runningInvestments.length > 0 && (
        <div className="space-y-3 shrink-0">
          <h2 className="text-[10px] text-stone-500 uppercase font-bold tracking-wider ml-1">Running Contracts ({runningInvestments.length})</h2>
          <div className="flex flex-col gap-2.5">
            {runningInvestments.map((act) => {
              const matchedStatic = OPPORTUNITIES.find(x => x.id === act.optId);
              if (!matchedStatic) return null;
              
              const totalDays = matchedStatic.durationDays;
              const completedDays = totalDays - act.daysRemaining;

              return (
                <div key={act.id} className="bg-[#FAFDFB] rounded-2xl p-4 border border-emerald-200 shadow-sm space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[9px] text-emerald-700 uppercase font-bold tracking-wider flex items-center gap-1.5"><Calendar size={11}/> Capital Lock</p>
                      <h3 className="font-serif font-bold text-stone-800 text-sm leading-tight">{matchedStatic.title}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-stone-500 font-mono">Principal</p>
                      <p className="font-bold font-mono text-stone-800 leading-tight">{formatCurrency(act.amountInvested)}</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[11px] font-bold text-stone-500">
                      <span>Refining logistics...</span>
                      <span>{act.daysRemaining} Days left</span>
                    </div>
                    <div className="h-2 bg-stone-100 rounded-full overflow-hidden border border-stone-200">
                      <div className="h-full bg-emerald-500" style={{ width: `${(completedDays / totalDays) * 100}%` }}></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Available Opportunities list */}
      <div className="space-y-3">
        <h2 className="text-[10px] text-stone-500 uppercase font-bold tracking-wider ml-1">Available Bids</h2>
        {availableOpportunities.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 border border-stone-200 text-center py-10">
            <Sparkles size={32} className="mx-auto text-orange-200 mb-2" />
            <p className="text-xs font-semibold text-stone-500">No active bids right now</p>
            <p className="text-[10px] text-stone-400 mt-1 max-w-[200px] mx-auto">Complete more manual daily jobs to discover hot business leads in local circles!</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {availableOpportunities.map((opt) => {
              // Prerequisites
              const hasBizPrereq = !opt.requiredBusiness || state.ownedBusinessesV2[opt.requiredBusiness];
              const hasEduPrereq = !opt.requiredEducation || opt.requiredEducation.every(e => state.education.includes(e));
              const satisfiesAll = hasBizPrereq && hasEduPrereq;

              return (
                <div key={opt.id} className="bg-white rounded-2xl p-4 border border-stone-200 space-y-3 shadow-sm hover:border-orange-200 transition-all">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap mb-1">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${getRiskBadge(opt.riskLevel)}`}>
                          {opt.riskLevel} Risk
                        </span>
                        <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">{opt.category}</span>
                      </div>
                      <h3 className="font-serif font-bold text-stone-800 text-base leading-tight">{opt.title}</h3>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[9px] text-stone-400 uppercase font-bold leading-none">Min Bid Cost</p>
                      <p className="font-mono font-bold text-orange-800 text-base">{formatCurrency(opt.investmentRequired)}</p>
                    </div>
                  </div>

                  <p className="text-xs text-stone-500">{opt.description}</p>

                  {/* Conditions check */}
                  {!satisfiesAll && (
                    <div className="bg-red-50 border border-red-100 py-2 px-3 rounded-xl space-y-1">
                      <p className="text-[10px] text-red-800 font-bold flex items-center gap-1.5 leading-none mb-1"><AlertTriangle size={12}/> Prerequisites Unmet:</p>
                      {opt.requiredBusiness && !state.ownedBusinessesV2[opt.requiredBusiness] && (
                        <p className="text-[10px] text-stone-500 font-semibold">• Must own established: "{BUSINESSES.find(x => x.id === opt.requiredBusiness)?.name}"</p>
                      )}
                      {opt.requiredEducation && opt.requiredEducation.some(e => !state.education.includes(e)) && (
                        <p className="text-[10px] text-stone-500 font-semibold">• Study course: "{opt.requiredEducation.map(e => EDUCATION_COURSES.find(x => x.id === e)?.name || e).join(', ')}"</p>
                      )}
                    </div>
                  )}

                  {/* Projections meta */}
                  <div className="bg-stone-50 rounded-xl border border-stone-100 p-2.5 grid grid-cols-3 gap-2 text-center">
                    <div>
                      <span className="text-[9px] text-stone-400 block font-bold leading-none">Maturation</span>
                      <span className="text-xs font-mono font-bold text-stone-700">{opt.durationDays} Days</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-stone-400 block font-bold leading-none">Est Pay multiplier</span>
                      <span className="text-xs font-mono font-bold text-green-600">{opt.expectedReturnMin}x - {opt.expectedReturnMax}x</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-stone-400 block font-bold leading-none">Odds of Success</span>
                      <span className="text-xs font-mono font-bold text-amber-600">{Math.round(opt.successChance * 100)}%</span>
                    </div>
                  </div>

                  {/* Invest Action */}
                  <div className="flex justify-between items-center gap-4 pt-2 border-t border-stone-100">
                    <span className="text-[9px] text-stone-400 font-bold uppercase leading-none">Verify returns before bidding</span>
                    <button
                      onClick={() => investOpportunity(opt, opt.investmentRequired)}
                      disabled={!satisfiesAll || state.cash < opt.investmentRequired}
                      className="bg-orange-600 text-white text-xs font-bold py-2.5 px-4 rounded-xl border border-orange-700 shadow-sm hover:bg-orange-700 disabled:opacity-40 transition-all flex items-center gap-1.5 shrink-0"
                    >
                      <Play size={12} fill="currentColor" /> Bid {formatCurrency(opt.investmentRequired)}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Finished Opportunities list */}
      {pastInvestments.length > 0 && (
        <div className="space-y-3 shrink-0 pt-2">
          <h2 className="text-[10px] text-stone-500 uppercase font-bold tracking-wider ml-1">Previous Deal Logs ({pastInvestments.length})</h2>
          <div className="flex flex-col gap-2 max-h-52 overflow-y-auto pr-1 hide-scrollbar">
            {pastInvestments.slice().reverse().map((past) => {
              const staticO = OPPORTUNITIES.find(x => x.id === past.optId);
              if (!staticO) return null;

              const isWin = past.status === 'success';

              return (
                <div key={past.id} className={`p-3 rounded-xl border text-xs flex gap-3 items-start justify-between ${isWin ? 'border-emerald-100 bg-emerald-50/15' : 'border-red-100 bg-red-50/15'}`}>
                  <div className="flex items-start gap-2.5 flex-1 min-w-0">
                    {isWin ? (
                      <CheckCircle size={16} className="text-emerald-600 mt-0.5 shrink-0" fill="currentColor" />
                    ) : (
                      <XCircle size={16} className="text-red-500 mt-0.5 shrink-0" fill="currentColor" />
                    )}
                    <div className="min-w-0">
                      <p className="font-serif font-bold text-stone-800 leading-tight truncate">{staticO.title}</p>
                      <p className="text-[10px] text-stone-500 leading-tight font-semibold mt-0.5">{past.reportMsg}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold font-mono text-stone-500">{formatCurrency(past.amountInvested)}</p>
                    <p className={`text-[10px] font-bold uppercase ${isWin ? 'text-green-600' : 'text-red-500'}`}>{past.status}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
