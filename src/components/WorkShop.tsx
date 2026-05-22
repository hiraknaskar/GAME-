import React, { useState } from 'react';
import { useGame } from '../GameContext';
import { JOBS, formatCurrency, EDUCATION_COURSES } from '../data';
import { Briefcase, Battery, Star, Lock, Hammer, ShieldAlert, Award, ChevronRight, HelpCircle } from 'lucide-react';

export const WorkShop = () => {
  const { state, doWork } = useGame();
  const [activeTab, setActiveTab] = useState<'all' | 'daily' | 'skilled' | 'professional'>('all');

  const currentAge = 18 + Math.floor((state.day - 1) / 30);

  const filteredJobs = JOBS.filter(job => {
    if (activeTab === 'all') return true;
    return job.category === activeTab;
  });

  const getEducationLabel = (id: string) => {
    return EDUCATION_COURSES.find(x => x.id === id)?.name || id;
  };

  return (
    <div className="flex flex-col gap-4 pb-24">
      {/* Stamina & Banner header */}
      <div className="bg-white border border-stone-200 text-stone-800 p-4 rounded-2xl shadow-sm flex justify-between items-center">
        <div>
          <h2 className="text-lg font-serif font-bold text-[#C2410C]">Work Workshop</h2>
          <p className="text-stone-500 text-xs mt-0.5">Physical exertion builds your initial savings.</p>
        </div>
        <div className="bg-orange-50 border border-orange-100 px-3 py-2 rounded-xl flex items-center gap-1.5 font-bold text-orange-700 shadow-xs">
          <Battery size={16} fill="currentColor" />
          <span className="font-mono text-sm">{state.energy}/{state.maxEnergy}</span>
        </div>
      </div>

      {/* Tabs list */}
      <div className="flex gap-1 overflow-x-auto pb-1 hide-scrollbar">
        {(['all', 'daily', 'skilled', 'professional'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize border transition-all shrink-0 ${
              activeTab === tab 
                ? 'bg-orange-600 text-white border-orange-600' 
                : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
            }`}
          >
            {tab === 'all' ? 'All Jobs' : `${tab} lines`}
          </button>
        ))}
      </div>

      {/* Grid List */}
      <div className="flex flex-col gap-3">
        {filteredJobs.map(job => {
          // Locks
          const locksRep = state.reputation < job.reqReputation;
          const locksEdu = job.requiredEducation && !job.requiredEducation.every(e => state.education.includes(e));
          const locksAge = job.requiredAge && currentAge < job.requiredAge;
          
          const isLocked = locksRep || locksEdu || locksAge;
          const canAffordEnergy = state.energy >= job.energyCost;

          return (
            <div 
              id={`job-${job.id}`}
              key={job.id} 
              className={`bg-white p-4 rounded-2xl shadow-xs border transition-all ${
                isLocked 
                  ? 'border-stone-205 bg-stone-50/40 opacity-75' 
                  : 'border-stone-200 hover:border-orange-200'
              }`}
            >
              <div className="flex justify-between items-start gap-2 mb-2">
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap mb-1">
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-stone-100 text-stone-600 border border-stone-150 capitalize">
                      {job.category}
                    </span>
                    {job.requiredAge && (
                      <span className="text-[9px] text-stone-500 font-bold bg-orange-50 border border-orange-100 px-1 rounded">
                        Age {job.requiredAge}+
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif font-bold text-stone-850 text-base leading-tight">
                    {job.name}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[9px] text-stone-400 font-bold uppercase leading-none">Yield Estimate</p>
                  <p className="font-mono font-bold text-green-700 text-sm leading-tight">
                    {formatCurrency(job.rewardMin)} - {formatCurrency(job.rewardMax)}
                  </p>
                </div>
              </div>

              <p className="text-xs text-stone-500 leading-normal mb-3">{job.description}</p>

              {/* Requirement Warnings */}
              {isLocked && (
                <div className="mb-3 bg-red-50/80 border border-red-100 px-3 py-2 rounded-xl text-[10px] text-red-900 font-bold space-y-0.5">
                  <p className="flex items-center gap-1 leading-none mb-1"><Lock size={12}/> Locked Requirements:</p>
                  {locksRep && <p className="font-semibold text-stone-500">• Requires {job.reqReputation} Reputation (You have {state.reputation})</p>}
                  {locksEdu && job.requiredEducation && (
                    <p className="font-semibold text-stone-500">
                      • Requires specialized training: "{job.requiredEducation.map(getEducationLabel).join(', ')}"
                    </p>
                  )}
                  {locksAge && job.requiredAge && <p className="font-semibold text-stone-500">• Reaches minimal age: {job.requiredAge} (You are {currentAge})</p>}
                </div>
              )}

              {/* Energy cost details */}
              <div className="flex justify-between items-center bg-stone-50 border border-stone-100/50 p-2 rounded-xl mb-4 text-[11px] font-mono">
                <span className="text-stone-500 font-semibold uppercase flex items-center gap-1"><Battery size={13} fill="currentColor" className="text-orange-500"/> Energy cost</span>
                <span className="text-stone-800 font-bold">-{job.energyCost} Stamina</span>
              </div>

              {/* Work action */}
              <div>
                {isLocked ? (
                  <button
                    disabled
                    className="w-full bg-stone-100 text-stone-300 font-bold py-2.5 rounded-xl text-center flex items-center justify-center gap-1.5 text-xs border border-stone-200 cursor-not-allowed"
                  >
                    <Lock size={12} /> Lacks Qualified Specialty
                  </button>
                ) : (
                  <button
                    onClick={() => doWork(job)}
                    disabled={!canAffordEnergy}
                    className={`w-full font-bold py-2.5 rounded-xl transition-all flex justify-center items-center gap-1.5 text-xs cursor-pointer shadow-xs
                      ${canAffordEnergy 
                        ? 'bg-orange-600 text-white hover:bg-orange-700 active:scale-97' 
                        : 'bg-stone-100 text-stone-400 border border-stone-250 cursor-not-allowed'}`}
                  >
                    {canAffordEnergy ? 'Do Shift' : 'Physically Exhausted'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
