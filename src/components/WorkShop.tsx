import React from 'react';
import { useGame } from '../GameContext';
import { JOBS, formatCurrency } from '../data';
import { Briefcase, Battery, Star, AlertCircle } from 'lucide-react';

export const WorkShop = () => {
  const { state, doWork } = useGame();

  return (
    <div className="flex flex-col gap-4 pb-24">
      <div className="bg-white border border-stone-200 text-stone-800 p-4 rounded-xl shadow-sm flex justify-between items-center">
        <div>
          <h2 className="text-xl font-serif font-bold text-[#C2410C]">Daily Jobs</h2>
          <p className="text-stone-500 text-xs mt-1">Work hard to earn starting cash.</p>
        </div>
        <div className="bg-orange-50 border border-orange-100 px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold text-orange-700 shadow-sm">
          <Battery size={14} /> {state.energy}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {JOBS.map(job => {
          const isLocked = state.reputation < job.reqReputation;
          const canAffordEnergy = state.energy >= job.energyCost;

          return (
            <div key={job.id} className={`bg-white p-4 rounded-2xl shadow-sm border border-stone-200 ${isLocked ? 'opacity-60 grayscale' : ''}`}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-stone-800 text-base flex items-center gap-2">
                  <Briefcase size={16} className="text-orange-500"/> {job.name}
                </h3>
              </div>
              
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="flex flex-col bg-stone-50 border border-stone-100 p-2.5 rounded-xl">
                  <span className="text-[9px] font-bold uppercase text-stone-500 mb-0.5">Reward Range</span>
                  <span className="font-bold text-green-700 font-mono text-sm">{formatCurrency(job.rewardMin)} - {formatCurrency(job.rewardMax)}</span>
                </div>
                <div className="flex flex-col bg-stone-50 border border-stone-100 p-2.5 rounded-xl">
                  <span className="text-[9px] font-bold uppercase text-stone-500 mb-0.5">Energy Cost</span>
                  <span className="font-bold text-orange-600 font-mono text-sm flex items-center gap-1"><Battery size={12}/> -{job.energyCost}</span>
                </div>
              </div>

              {isLocked ? (
                <div className="w-full bg-[#F5F5F4] text-stone-400 font-bold py-3 rounded-xl text-center flex items-center justify-center gap-2 text-sm border border-stone-200/50">
                  <Star size={14} /> Requires {job.reqReputation} Rep
                </div>
              ) : (
                <button
                  onClick={() => doWork(job)}
                  disabled={!canAffordEnergy}
                  className={`w-full font-bold py-3 rounded-xl transition-all flex justify-center items-center gap-2 text-sm shadow-sm
                    ${canAffordEnergy 
                      ? 'bg-orange-600 text-white hover:bg-orange-700 active:scale-95' 
                      : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'}`}
                >
                  {canAffordEnergy ? 'Do Work' : 'Not enough energy'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
