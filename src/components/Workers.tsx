import React, { useState } from 'react';
import { useGame } from '../GameContext';
import { WORKER_TEMPLATES, WorkerTemplate } from '../data/workers';
import { BUSINESSES, formatCurrency } from '../data';
import { useTranslation } from 'react-i18next';
import { 
  User, Trash2, Bike, Sprout, UtensilsCrossed, BadgeCheck, Calculator, 
  Wrench, Zap, Megaphone, ShieldAlert, Sparkles, TrendingUp, UserCheck, 
  GraduationCap, Briefcase, HelpCircle, Star, Shield
} from 'lucide-react';

export const Workers = () => {
  const { t } = useTranslation();
  const { state, hireWorker, assignWorker, trainWorker, fireWorker } = useGame();
  const [selectedWorkerForAssign, setSelectedWorkerForAssign] = useState<string | null>(null);

  // Filter out workers and match with templates
  const hiredWorkers = state.workers || [];
  
  // Icon finder
  const getRoleIcon = (roleName: string) => {
    switch (roleName) {
      case 'Helper': return <User size={18} className="text-orange-500" />;
      case 'Cleaner': return <Trash2 size={18} className="text-stone-400" />;
      case 'Delivery Boy': return <Bike size={18} className="text-blue-500" />;
      case 'Farm Worker': return <Sprout size={18} className="text-green-500" />;
      case 'Cook': return <UtensilsCrossed size={18} className="text-red-500" />;
      case 'Salesman': return <BadgeCheck size={18} className="text-yellow-600" />;
      case 'Cashier': return <Calculator size={18} className="text-emerald-500" />;
      case 'Mechanic': return <Wrench size={18} className="text-zinc-600" />;
      case 'Electrician': return <Zap size={18} className="text-amber-500" />;
      case 'Marketing Agent': return <Megaphone size={18} className="text-sky-500" />;
      case 'Security Guard': return <Shield size={18} className="text-indigo-600" />;
      default: return <UserCheck size={18} className="text-stone-600" />;
    }
  };

  // List of player owned businesses to assign helpers to
  const ownedBizIds = Object.keys(state.ownedBusinessesV2 || {});
  const ownedBizList = ownedBizIds.map(id => {
    const staticBiz = BUSINESSES.find(b => b.id === id);
    return {
      id,
      name: staticBiz ? staticBiz.name : 'Unknown Business',
      level: state.ownedBusinessesV2[id].level || 1
    };
  });

  return (
    <div className="flex flex-col gap-4 pb-24 text-stone-800">
      {/* Header Banner */}
      <div className="bg-white border border-stone-200 p-5 rounded-xl shadow-sm relative overflow-hidden">
        <h2 className="text-xl font-serif font-bold text-[#C2410C] flex items-center gap-2">
          <Briefcase className="text-[#C2410C]" size={20} />
          {t('worker.title', 'Workforce & Recruits')}
        </h2>
        <p className="text-stone-500 text-xs mt-1 leading-relaxed">
          {t('worker.description', 'Recruit helpers, seasoned technicians, and elites to amplify your enterprise yields, while managing risk.')}
        </p>
        
        {/* Core Quick Stats */}
        <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-stone-100 text-xs text-stone-600">
          <div className="bg-stone-50 border border-stone-100 p-2.5 rounded-lg">
            <span className="text-stone-400 block text-[9px] uppercase font-bold tracking-wider">Crew Size</span>
            <span className="font-bold text-stone-800 text-sm mt-0.5 block">{hiredWorkers.length} Hired Members</span>
          </div>
          <div className="bg-orange-50/50 border border-orange-100 p-2.5 rounded-lg">
            <span className="text-orange-700 font-bold block text-[9px] uppercase tracking-wider">Staff Ledger</span>
            <span className="font-bold text-orange-600 text-sm mt-0.5 block">
              ₹{hiredWorkers.reduce((acc, curr) => acc + curr.salaryPerDay, 0).toLocaleString()} /day
            </span>
          </div>
        </div>
      </div>

      {/* Active Crew Section */}
      <div className="flex flex-col gap-3">
        <h3 className="font-serif font-bold text-stone-800 text-base md:text-lg flex items-center gap-1.5 px-1">
          <UserCheck size={18} className="text-orange-600" />
          {t('worker.hiredHeader', 'Active On-Roll Labor ({{count}})', { count: hiredWorkers.length })}
        </h3>

        {hiredWorkers.length === 0 ? (
          <div className="bg-white border border-stone-200 p-8 rounded-xl text-center shadow-sm">
            <p className="text-stone-400 text-sm italic">{t('worker.unassigned', 'Idle / Waiting on Bench')}</p>
            <p className="text-stone-300 text-[10px] mt-1">Hire members below to assign to your local operations.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {hiredWorkers.map(worker => {
              const assignedBiz = ownedBizList.find(b => b.id === worker.assignedBusinessId);
              const isAssigningThisOne = selectedWorkerForAssign === worker.id;

              return (
                <div key={worker.id} className="bg-white border border-stone-200 rounded-xl p-4 shadow-sm flex flex-col gap-3 relative overflow-hidden">
                  <div className="flex justify-between items-start">
                    <div className="flex gap-3">
                      <div className="bg-stone-50 border border-stone-200 p-2.5 rounded-lg h-fit">
                        {getRoleIcon(worker.role)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-serif font-bold text-stone-900 text-sm">{worker.name}</h4>
                          <span className="text-[10px] bg-stone-100 text-stone-600 font-bold px-1.5 py-0.5 rounded">
                            {worker.role}
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-400 font-bold">
                          {t('worker.salaryText', 'Salary: ₹{{salary}}/day', { salary: worker.salaryPerDay })}
                        </p>
                      </div>
                    </div>

                    {/* Fire Button */}
                    <button 
                      onClick={() => {
                        if (confirm(`Are you sure you want to fire ${worker.name}?`)) {
                          fireWorker(worker.id);
                        }
                      }}
                      className="text-stone-400 hover:text-red-600 p-1 rounded-lg hover:bg-stone-50 transition-all"
                      title={t('buttons.fire', 'Discharge Crew')}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {/* Worker Stats */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] bg-stone-50 border border-stone-100 p-2.5 rounded-lg">
                    <div>
                      <span className="text-stone-400 uppercase text-[9px] block">
                        {t('worker.skillText', 'Crew Skill: Lvl {{level}}', { level: worker.skillLevel })}
                      </span>
                      <div className="flex gap-0.5 mt-1">
                        {[1, 2, 3, 4, 5].map(st => (
                          <div 
                            key={st} 
                            className={`h-1.5 flex-1 rounded-full ${st <= worker.skillLevel ? 'bg-orange-500' : 'bg-stone-200'}`}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-stone-400 uppercase text-[9px] block">
                        {t('worker.trustText', 'Trust Factor: {{percent}}%', { percent: worker.trustLevel })}
                      </span>
                      <div className="h-1.5 w-full bg-stone-200 rounded-full overflow-hidden mt-1 relative">
                        <div 
                          className={`absolute top-0 bottom-0 left-0 transition-all ${worker.trustLevel >= 75 ? 'bg-green-600' : worker.trustLevel >= 45 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${worker.trustLevel}%` }}
                        />
                      </div>
                    </div>

                    <div className="col-span-2 pt-1.5 border-t border-stone-200 flex justify-between items-center text-[10px]">
                      <span className="font-bold text-green-600 flex items-center gap-1">
                        <TrendingUp size={11} />
                        {t('worker.bonusText', 'Income Booster: +{{percent}}%', { percent: Math.round(worker.productivityBonus * 100) })}
                      </span>
                      <span className="text-stone-500 font-semibold flex items-center gap-1">
                        <ShieldAlert size={11} className={worker.risk > 15 ? 'text-red-500 animate-pulse' : 'text-stone-400'} />
                        {t('worker.riskText', 'Internal Risk: {{percent}}%', { percent: worker.risk })}
                      </span>
                    </div>
                  </div>

                  {/* Business Assignment Indicator & Controls */}
                  <div className="flex flex-col gap-2 pt-2 border-t border-stone-100">
                    <div className="flex justify-between items-center text-xs">
                      <div>
                        <span className="text-stone-400 block text-[9px] uppercase font-bold tracking-wider">Assignment</span>
                        <span className="font-bold text-stone-700">
                          {assignedBiz ? (
                            <span className="text-orange-700">
                              {t('worker.assignedTo', 'Assigned at: {{name}} (Level {{level}})', { name: assignedBiz.name, level: assignedBiz.level })}
                            </span>
                          ) : (
                            <span className="text-stone-400 italic">Bench (Idle, not earning bonuses)</span>
                          )}
                        </span>
                      </div>
                      
                      <button 
                        onClick={() => setSelectedWorkerForAssign(isAssigningThisOne ? null : worker.id)}
                        className="text-orange-600 hover:orange-700 text-[11px] font-bold underline"
                      >
                        {isAssigningThisOne ? t('buttons.close', 'Dismiss Window') : t('buttons.assign', 'Assign')}
                      </button>
                    </div>

                    {/* Workplace Assignment Dropdown List */}
                    {isAssigningThisOne && (
                      <div className="bg-stone-50 border border-stone-200 rounded-lg p-2.5 space-y-1.5 animate-in slide-in-from-top-1">
                        <label className="text-[10px] uppercase text-stone-400 font-bold block">
                          {t('worker.selectBiz', 'Select Associated Workplace')}
                        </label>
                        <div className="grid grid-cols-1 gap-1">
                          <button 
                            onClick={() => {
                              assignWorker(worker.id, null);
                              setSelectedWorkerForAssign(null);
                            }}
                            className={`text-left text-xs p-2 rounded border transition-all ${!worker.assignedBusinessId ? 'bg-orange-600 text-white border-orange-700' : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'}`}
                          >
                            ✓ {t('worker.unassigned', 'Idle / Waiting on Bench')}
                          </button>
                          {ownedBizList.map(biz => (
                            <button 
                              key={biz.id}
                              onClick={() => {
                                assignWorker(worker.id, biz.id);
                                setSelectedWorkerForAssign(null);
                              }}
                              className={`text-left text-xs p-2 rounded border transition-all flex justify-between items-center ${worker.assignedBusinessId === biz.id ? 'bg-orange-600 text-white border-orange-700' : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'}`}
                            >
                              <span>{biz.name} (Lvl {biz.level})</span>
                              {worker.assignedBusinessId === biz.id && <span className="font-bold text-[10px] bg-orange-700 text-white px-1.5 py-0.5 rounded">✓ Active</span>}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Skill Up Action Block */}
                    <button 
                      onClick={() => trainWorker(worker.id)}
                      disabled={state.cash < worker.trainingCost || worker.skillLevel >= 5}
                      className={`w-full py-2 px-3 text-xs rounded-lg font-bold flex justify-center items-center gap-1.5 border shadow-sm transition-all
                        ${worker.skillLevel >= 5 
                          ? 'bg-stone-100 text-stone-400 cursor-not-allowed border-stone-200'
                          : state.cash >= worker.trainingCost
                            ? 'bg-orange-600 text-white hover:bg-orange-700 active:scale-95 border-orange-700'
                            : 'bg-stone-50 text-stone-400 border-stone-200 cursor-not-allowed'}`}
                    >
                      <GraduationCap size={14} />
                      {worker.skillLevel >= 5 
                        ? 'Master skill limit reached' 
                        : `${t('buttons.train', 'Impart Training')} (+5% Multiplier) — ${formatCurrency(worker.trainingCost)}`
                      }
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Available Labor Market */}
      <div className="flex flex-col gap-3">
        <h3 className="font-serif font-bold text-stone-800 text-base md:text-lg flex items-center gap-1.5 px-1">
          <Sparkles size={18} className="text-orange-500 animate-pulse" />
          {t('worker.availableHeader', 'Available Labor Market')}
        </h3>

        <div className="grid grid-cols-1 gap-3">
          {WORKER_TEMPLATES.map(cand => {
            const alreadyHiredCount = hiredWorkers.filter(w => w.workerTypeId === cand.id).length;
            const canAfford = state.cash >= cand.hireCost;

            return (
              <div key={cand.id} className="bg-white border border-stone-200 rounded-xl p-4 shadow-sm flex flex-col gap-2 transition-all hover:border-orange-200 hover:shadow-md relative">
                
                {alreadyHiredCount > 0 && (
                  <span className="absolute top-3 right-3 bg-stone-100 text-stone-500 px-2 py-0.5 rounded text-[9px] font-bold">
                    {alreadyHiredCount} Hired
                  </span>
                )}

                <div className="flex gap-3">
                  <div className="bg-[#FAF9F6] border border-stone-200 p-2.5 rounded-lg h-fit">
                    {getRoleIcon(cand.role)}
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-stone-900 text-sm flex items-center gap-1.5">
                      {cand.role}
                    </h4>
                    <p className="text-[11px] text-stone-500 leading-normal mt-0.5 max-w-[85%]">{cand.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-2 py-2 border-y border-stone-100 text-[10px] text-stone-500">
                  <div>
                    <span className="block text-stone-400">Daily wage</span>
                    <span className="font-bold text-stone-700">₹{cand.salaryPerDay}/day</span>
                  </div>
                  <div>
                    <span className="block text-stone-400">Risk Factor</span>
                    <span className="font-bold text-stone-700">{cand.risk}%</span>
                  </div>
                  <div>
                    <span className="block text-stone-400 font-bold">Efficiency</span>
                    <span className="font-bold text-green-600">+{Math.round(cand.productivityBonus * 100)}% Income</span>
                  </div>
                </div>

                <div className="text-[10px] text-stone-400 flex items-center gap-1">
                  <span className="font-bold text-[9px] uppercase">Suitability:</span>
                  <span>{cand.suitableBusinessTypes.join(', ')} Markets</span>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={() => hireWorker(cand.id)}
                    disabled={!canAfford}
                    className={`w-full py-2 px-3 text-xs rounded-lg font-bold flex justify-center items-center gap-1 transition-all border shadow-sm
                      ${canAfford
                        ? 'bg-stone-800 text-white hover:bg-stone-900 active:scale-95 border-stone-900'
                        : 'bg-stone-50 text-stone-400 border border-stone-200 cursor-not-allowed'}`}
                  >
                    <span>{t('buttons.hire', 'Recruit Direct')}</span>
                    <span className="font-mono text-[11px] ml-1">({formatCurrency(cand.hireCost)})</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
