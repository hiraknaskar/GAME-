/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { GameProvider, useGame } from './GameContext';
import { Dashboard } from './components/Dashboard';
import { WorkShop } from './components/WorkShop';
import { BusinessArea } from './components/BusinessArea';
import { LandMarket } from './components/LandMarket';
import { Bank } from './components/Bank';
import { AssetsShowroom } from './components/AssetsShowroom';
import { Education } from './components/Education';
import { Opportunities } from './components/Opportunities';
import { Workers } from './components/Workers';
import { useTranslation } from 'react-i18next';
import { LayoutDashboard, Briefcase, Store, Map, Landmark, CarFront, BellRing, Play, Pause, FastForward, SkipForward, X, TrendingUp, TrendingDown, Clock, BookOpen, Sparkles, Users } from 'lucide-react';
import { DaySummary } from './types';

const GameMain = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [hideEvent, setHideEvent] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [gameSpeed, setGameSpeed] = useState(1);

  // States to manage report details
  const [activeDaySummary, setActiveDaySummary] = useState<DaySummary | null>(null);
  const [showToast, setShowToast] = useState<DaySummary | null>(null);
  const [showReportsHistory, setShowReportsHistory] = useState(false);
  const [selectedReport, setSelectedReport] = useState<DaySummary | null>(null);

  const { state, nextDay, resetGame, closeDaySummary, closeOfflineSummary, changeLanguage } = useGame();
  const { t } = useTranslation();
  
  // Timer Reference
  const dayTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setHideEvent(false);
  }, [state.day]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsVisible(document.visibilityState === 'visible');
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Sync daySummary to local state and instantly close in context
  useEffect(() => {
    if (state.daySummary) {
      const summary = state.daySummary;
      if (summary.showLargeModal) {
        setActiveDaySummary(summary);
      } else {
        setShowToast(summary);
      }
      closeDaySummary();
    }
  }, [state.daySummary, closeDaySummary]);

  // Toast self-dismiss timer
  useEffect(() => {
    if (showToast) {
      const t = setTimeout(() => {
        setShowToast(null);
      }, 2000);
      return () => clearTimeout(t);
    }
  }, [showToast]);

  const isAnyModalOpen = activeDaySummary !== null || state.offlineSummary !== null || showReportsHistory || selectedReport !== null;

  // Day auto timer cycle with useRef and clean reset triggers
  useEffect(() => {
    // Clear old interval before creating a new one
    if (dayTimerRef.current) {
      clearInterval(dayTimerRef.current);
      dayTimerRef.current = null;
    }

    if (isPaused || !isVisible || isAnyModalOpen) {
      return;
    }

    const getDayDuration = () => {
      if (gameSpeed === 1) return 15000;
      if (gameSpeed === 2) return 8000;
      if (gameSpeed === 5) return 3000;
      return 15000;
    };

    const dayDuration = getDayDuration();

    dayTimerRef.current = setInterval(() => {
      // Prevent day advancement if showDayModal (activeDaySummary) is open
      if (activeDaySummary !== null) {
        return;
      }
      nextDay(false); // Auto day trigger does not open large modal unless conditions met
    }, dayDuration);

    return () => {
      if (dayTimerRef.current) {
        clearInterval(dayTimerRef.current);
        dayTimerRef.current = null;
      }
    };
  }, [isPaused, isVisible, isAnyModalOpen, gameSpeed, nextDay, activeDaySummary]);

  const tabs = [
    { id: 'dashboard', label: t('tabs.dash', 'Dash'), icon: <LayoutDashboard size={18} /> },
    { id: 'work', label: t('tabs.work', 'Work'), icon: <Briefcase size={18} /> },
    { id: 'business', label: t('tabs.biz', 'Biz'), icon: <Store size={18} /> },
    { id: 'land', label: t('tabs.land', 'Land'), icon: <Map size={18} /> },
    { id: 'bank', label: t('tabs.bank', 'Bank'), icon: <Landmark size={18} /> },
    { id: 'assets', label: t('tabs.assets', 'Assets'), icon: <CarFront size={18} /> },
    { id: 'education', label: t('tabs.edu', 'Edu'), icon: <BookOpen size={18} /> },
    { id: 'opportunities', label: t('tabs.opps', 'Opps'), icon: <Sparkles size={18} /> },
    { id: 'workers', label: t('tabs.workers', 'Crew'), icon: <Users size={18} /> },
  ];

  return (
    <div className="w-full max-w-md mx-auto bg-[#FAF9F6] min-h-screen relative font-sans text-stone-800 shadow-2xl overflow-hidden flex flex-col">
      <header className="bg-white border-b border-stone-200 px-6 py-3 z-10 sticky top-0 shadow-sm flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <h1 className="text-[#C2410C] font-serif font-bold text-xl tracking-tight">Gaon Se Crorepati</h1>
          <div className="flex items-center gap-2">
             <button 
               onClick={() => setShowReportsHistory(true)} 
               className="text-[10px] text-orange-600 font-bold uppercase tracking-wider hover:underline flex items-center gap-1 bg-orange-50 px-2 py-0.5 rounded-md"
             >
                <Clock size={10} /> Reports
             </button>
             <span className="text-stone-300">|</span>
             <select
               value={state.selectedLanguage || 'en'}
               onChange={(e) => changeLanguage(e.target.value as 'en' | 'hi' | 'bn')}
               className="text-[10px] bg-stone-50 border border-stone-200 text-stone-700 font-bold uppercase rounded-md px-1.5 py-0.5 focus:outline-none cursor-pointer"
             >
               <option value="en">EN</option>
               <option value="hi">हिन्दी</option>
               <option value="bn">বাংলা</option>
             </select>
             <span className="text-stone-300">|</span>
             <button onClick={() => {if(confirm('Are you sure you want to reset all data?')) resetGame()}} className="text-[10px] text-stone-400 font-bold uppercase tracking-wider underline">RESET</button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-stone-500 uppercase font-semibold w-12 shrink-0">Day {state.day}</span>
          <div className="flex-1 h-[2px] bg-stone-100 rounded-full overflow-hidden relative">
             <div key={state.day} className="absolute inset-y-0 left-0 w-full bg-orange-400 origin-left" style={{ animation: `progress ${10000 / gameSpeed}ms linear forwards ${isPaused || isAnyModalOpen ? 'paused' : 'running'}` }}></div>
          </div>
          <div className="flex items-center gap-1 shrink-0 ml-2">
            <button 
              onClick={() => setIsPaused(!isPaused)} 
              className={`p-1.5 rounded-md ${isPaused ? 'bg-orange-100 text-orange-600' : 'bg-stone-100 text-stone-500 hover:bg-stone-200'}`}
              title={isPaused ? "Play" : "Pause"}
            >
              {isPaused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
            </button>
            <div className="flex rounded-md overflow-hidden border border-stone-200">
                <button onClick={() => setGameSpeed(1)} className={`px-2 py-1 text-[10px] font-bold ${gameSpeed === 1 ? 'bg-stone-700 text-white' : 'bg-white text-stone-500'}`}>1x</button>
                <button onClick={() => setGameSpeed(2)} className={`px-2 py-1 text-[10px] font-bold ${gameSpeed === 2 ? 'bg-stone-700 text-white' : 'bg-white text-stone-500'}`}>2x</button>
                <button onClick={() => setGameSpeed(5)} className={`px-2 py-1 text-[10px] font-bold ${gameSpeed === 5 ? 'bg-stone-700 text-white' : 'bg-white text-stone-500'}`}>5x</button>
            </div>
            <button onClick={() => nextDay(true)} className="p-1.5 bg-orange-600 text-white rounded-md hover:bg-orange-700" title="Skip to Next Day">
               <SkipForward size={14} />
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 hide-scrollbar">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'work' && <WorkShop />}
        {activeTab === 'business' && <BusinessArea />}
        {activeTab === 'land' && <LandMarket />}
        {activeTab === 'bank' && <Bank />}
        {activeTab === 'assets' && <AssetsShowroom />}
        {activeTab === 'education' && <Education />}
        {activeTab === 'opportunities' && <Opportunities />}
        {activeTab === 'workers' && <Workers />}
      </div>

      {state.activeEventMsg && !hideEvent && (
        <div 
          onClick={() => setHideEvent(true)}
          className="absolute top-24 left-4 right-4 bg-gradient-to-r from-orange-500 to-amber-500 p-3 rounded-xl shadow-md font-bold text-sm text-white flex items-center gap-3 z-50 cursor-pointer animate-in slide-in-from-top fade-in duration-300"
        >
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-lg"><BellRing size={18} /></div>
          <div>
            <p className="text-[10px] text-white/80 uppercase font-bold leading-tight">Current Event</p>
            <p className="text-white font-bold leading-tight">{state.activeEventMsg}</p>
          </div>
        </div>
      )}

      {showToast && (
        <div className="absolute top-24 left-4 right-4 bg-stone-900 border border-stone-800 text-white p-3 rounded-xl shadow-lg z-50 flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top-4 duration-300 animate-out fade-out slide-out-to-top duration-300">
          <div className="flex items-center gap-2">
            <div className="bg-orange-600 p-1 rounded-lg text-white">
              <TrendingUp size={12} />
            </div>
            <div>
              <p className="text-[9px] text-stone-400 font-bold uppercase leading-tight">Day {showToast.day} Report</p>
              <p className="text-xs font-bold leading-tight text-stone-100">
                {showToast.netProfit >= 0 ? `+₹${showToast.netProfit.toLocaleString()} profit` : `-₹${Math.abs(showToast.netProfit).toLocaleString()} loss`}
                {showToast.eventMsg ? ` • ${showToast.eventMsg}` : ''}
              </p>
            </div>
          </div>
          <button onClick={() => setShowToast(null)} className="text-stone-400 hover:text-white p-1">
            <X size={14} />
          </button>
        </div>
      )}

      {state.offlineSummary && (
        <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl flex flex-col">
            <div className="bg-blue-600 text-white p-4 flex justify-between items-center relative overflow-hidden">
               <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
               <div className="relative z-10 flex items-center gap-3">
                 <div className="bg-white/20 p-2 rounded-xl"><Clock size={24} /></div>
                 <div>
                   <h2 className="font-serif font-bold text-xl">Offline Earnings</h2>
                   <p className="text-[11px] text-blue-100 uppercase font-bold tracking-wider">While you were away</p>
                 </div>
               </div>
            </div>
            
            <div className="p-5 flex-1 space-y-4">
               <p className="text-sm text-stone-600 text-center">
                 You were away for <strong className="text-stone-800">{state.offlineSummary.daysPassed} game days</strong>. Your businesses continued running!
               </p>
               <div className="bg-stone-50 rounded-xl border border-stone-100 p-4 space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500 font-semibold">Total Income</span>
                    <span className="font-mono text-green-600 font-bold">+₹{state.offlineSummary.incomeEarned.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500 font-semibold">Total Expense</span>
                    <span className="font-mono text-red-500 font-bold">-₹{state.offlineSummary.expenseIncurred.toLocaleString()}</span>
                  </div>
                  <div className="h-[1px] bg-stone-200 w-full my-1"></div>
                  <div className="flex justify-between items-center text-base pt-1">
                    <span className="text-stone-800 font-bold">Net Profit</span>
                    <span className={`font-mono font-bold ${state.offlineSummary.incomeEarned - state.offlineSummary.expenseIncurred >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {(state.offlineSummary.incomeEarned - state.offlineSummary.expenseIncurred) >= 0 ? '+' : '-'}₹{Math.abs(state.offlineSummary.incomeEarned - state.offlineSummary.expenseIncurred).toLocaleString()}
                    </span>
                  </div>
               </div>
            </div>
            
            <div className="p-4 border-t border-stone-100 bg-stone-50">
              <button 
                onClick={closeOfflineSummary}
                className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors"
              >
                Collect & Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {activeDaySummary && (
        <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            <div className="bg-orange-600 text-white p-4 flex justify-between items-center relative overflow-hidden">
               <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
               <div className="relative z-10">
                 <h2 className="font-serif font-bold text-xl">Day {activeDaySummary.day} Ends</h2>
                 <p className="text-[11px] text-orange-100 uppercase font-bold tracking-wider">Summary Statement</p>
               </div>
               <button onClick={() => setActiveDaySummary(null)} className="relative z-10 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                 <X size={18} />
               </button>
            </div>
            
            <div className="p-5 flex-1 overflow-y-auto hide-scrollbar space-y-4">
               {/* Financials */}
               <div className="bg-stone-50 rounded-xl border border-stone-100 p-4 space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500 font-semibold flex items-center gap-2"><Store size={14} className="text-stone-400"/> Biz Income</span>
                    <span className="font-mono text-green-600 font-bold">+₹{activeDaySummary.income.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500 font-semibold flex items-center gap-2"><Briefcase size={14} className="text-stone-400"/> Biz Expense</span>
                    <span className="font-mono text-red-500 font-bold">-₹{activeDaySummary.expense.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500 font-semibold flex items-center gap-2"><Landmark size={14} className="text-stone-400"/> Loan EMI</span>
                    <span className="font-mono text-red-500 font-bold">-₹{activeDaySummary.emiPaid.toLocaleString()}</span>
                  </div>
                  
                  <div className="h-[1px] bg-stone-200 w-full my-1"></div>
                  
                  <div className="flex justify-between items-center text-base pt-1">
                    <span className="text-stone-800 font-bold">Net Profit</span>
                    <span className={`font-mono font-bold ${activeDaySummary.netProfit >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {activeDaySummary.netProfit >= 0 ? '+' : '-'}₹{Math.abs(activeDaySummary.netProfit).toLocaleString()}
                    </span>
                  </div>
               </div>

               {/* Meta Context */}
               <div className="bg-stone-50 rounded-xl border border-stone-100 p-4 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-stone-500">Current Cash</span>
                    <span className="font-mono font-bold text-stone-800">₹{activeDaySummary.cash.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-stone-500">Current Net Worth</span>
                    <span className="font-mono font-bold text-stone-800">₹{activeDaySummary.netWorth.toLocaleString()}</span>
                  </div>
                  {activeDaySummary.rankChanged && (
                    <div className="text-[11px] text-orange-700 bg-orange-100 border border-orange-200 py-1.5 px-3 rounded-lg font-bold text-center">
                      🌟 Rank Upgraded to: {activeDaySummary.newRank}!
                    </div>
                  )}
               </div>

               {/* Market & Events */}
               <div className="grid grid-cols-2 gap-3">
                 <div className="bg-stone-50 rounded-xl border border-stone-100 p-3 flex flex-col justify-center items-center text-center">
                    <Map size={16} className="text-stone-400 mb-1" />
                    <span className="text-[10px] text-stone-500 uppercase font-bold text-center">Land Value</span>
                    <div className={`mt-1 font-mono font-bold text-xs flex items-center gap-0.5 ${activeDaySummary.landValueChange >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                       {activeDaySummary.landValueChange >= 0 ? <TrendingUp size={11}/> : <TrendingDown size={11}/>}
                       ₹{Math.abs(Math.floor(activeDaySummary.landValueChange)).toLocaleString()}
                    </div>
                 </div>
                 
                 <div className="bg-stone-50 rounded-xl border border-stone-100 p-3 flex flex-col justify-center items-center text-center">
                    <BellRing size={16} className="text-stone-400 mb-1" />
                    <span className="text-[10px] text-stone-500 uppercase font-bold text-center">Event trigger</span>
                    <div className="mt-1 font-sans font-bold text-[11px] text-stone-700 max-w-full truncate px-1">
                       {activeDaySummary.eventMsg || "Standard Day"}
                    </div>
                 </div>
               </div>
            </div>
            
            <div className="p-4 border-t border-stone-100 bg-stone-50">
              <button 
                onClick={() => setActiveDaySummary(null)}
                className="w-full bg-stone-800 text-white font-bold py-3 rounded-xl hover:bg-stone-900 transition-colors"
              >
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}

      {showReportsHistory && (
        <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl flex flex-col max-h-[80vh]">
            <div className="bg-stone-800 text-white p-4 flex justify-between items-center">
              <div>
                <h2 className="font-serif font-bold text-lg">Report Archives</h2>
                <p className="text-[10px] text-stone-400 uppercase font-bold tracking-wider">Review previous summaries</p>
              </div>
              <button onClick={() => setShowReportsHistory(false)} className="p-2 text-stone-400 hover:text-white rounded-full">
                <X size={18} />
              </button>
            </div>
            
            <div className="p-4 flex-1 overflow-y-auto hide-scrollbar space-y-2 max-h-[50vh]">
               {(state.dayReports && state.dayReports.length > 0) ? (
                 state.dayReports.slice().reverse().map((report, idx) => (
                   <button 
                     key={idx}
                     onClick={() => {
                       setSelectedReport(report);
                     }}
                     className="w-full text-left bg-stone-50 border border-stone-100 hover:bg-stone-100 p-3 rounded-xl flex justify-between items-center transition-all duration-150"
                   >
                     <div>
                       <p className="text-xs font-bold text-stone-800">Day {report.day} Report</p>
                       <p className="text-[10px] text-stone-500 truncate max-w-[180px]">
                         {report.eventMsg ? report.eventMsg : 'Standard Operation'}
                       </p>
                     </div>
                     <div className="text-right">
                       <p className={`font-mono font-bold text-xs ${report.netProfit >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                         {report.netProfit >= 0 ? '+' : '-'}₹{Math.abs(report.netProfit).toLocaleString()}
                       </p>
                       <p className="text-[9px] text-stone-400 underline font-semibold">View details</p>
                     </div>
                   </button>
                 ))
               ) : (
                 <div className="text-center py-12 text-stone-400">
                    <Clock size={32} className="mx-auto mb-2 opacity-50 text-stone-300" />
                    <p className="text-xs font-semibold">No reports generated yet</p>
                    <p className="text-[10px] max-w-[200px] mx-auto text-stone-400 mt-1">Archive completes after days shift.</p>
                 </div>
               )}
            </div>
            
            <div className="p-4 border-t border-stone-100 bg-stone-50">
               <button onClick={() => setShowReportsHistory(false)} className="w-full bg-stone-800 text-white font-bold py-2.5 rounded-xl hover:bg-stone-900 transition-colors">
                 Close List
               </button>
            </div>
          </div>
        </div>
      )}

      {selectedReport && (
        <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl flex flex-col max-h-[80vh]">
            <div className="bg-stone-700 text-white p-4 flex justify-between items-center relative overflow-hidden">
               <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
               <div className="relative z-10">
                 <h2 className="font-serif font-bold text-xl">Day {selectedReport.day} Ends</h2>
                 <p className="text-[11px] text-stone-300 uppercase font-bold tracking-wider">Archived Report Details</p>
               </div>
               <button onClick={() => setSelectedReport(null)} className="relative z-10 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                 <X size={18} />
               </button>
            </div>
            
            <div className="p-5 flex-1 overflow-y-auto hide-scrollbar space-y-4">
               {/* Financials */}
               <div className="bg-stone-50 rounded-xl border border-stone-100 p-4 space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500 font-semibold flex items-center gap-2"><Store size={14} className="text-stone-400"/> Biz Income</span>
                    <span className="font-mono text-green-600 font-bold">+₹{selectedReport.income.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500 font-semibold flex items-center gap-2"><Briefcase size={14} className="text-stone-400"/> Biz Expense</span>
                    <span className="font-mono text-red-500 font-bold">-₹{selectedReport.expense.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500 font-semibold flex items-center gap-2"><Landmark size={14} className="text-stone-400"/> Loan EMI</span>
                    <span className="font-mono text-red-500 font-bold">-₹{selectedReport.emiPaid.toLocaleString()}</span>
                  </div>
                  
                  <div className="h-[1px] bg-stone-200 w-full my-1"></div>
                  
                  <div className="flex justify-between items-center text-base pt-1">
                    <span className="text-stone-800 font-bold">Net Profit</span>
                    <span className={`font-mono font-bold ${selectedReport.netProfit >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {selectedReport.netProfit >= 0 ? '+' : '-'}₹{Math.abs(selectedReport.netProfit).toLocaleString()}
                    </span>
                  </div>
               </div>

               {/* Extra Info */}
               <div className="bg-stone-100 rounded-xl p-3 space-y-2 border border-stone-200">
                 <div className="flex justify-between items-center text-xs text-stone-600">
                   <span>Cash on Day End:</span>
                   <span className="font-mono font-bold text-stone-800">₹{selectedReport.cash ? selectedReport.cash.toLocaleString() : 'N/A'}</span>
                 </div>
                 <div className="flex justify-between items-center text-xs text-stone-600">
                   <span>Net Worth:</span>
                   <span className="font-mono font-bold text-stone-800">₹{selectedReport.netWorth ? selectedReport.netWorth.toLocaleString() : 'N/A'}</span>
                 </div>
               </div>

               {/* Market & Events */}
               <div className="grid grid-cols-2 gap-3">
                 <div className="bg-stone-50 rounded-xl border border-stone-100 p-3 flex flex-col justify-center items-center text-center">
                    <Map size={16} className="text-stone-400 mb-1" />
                    <span className="text-[10px] text-stone-500 uppercase font-bold">Land Value</span>
                    <div className={`mt-1 font-mono font-bold text-xs flex items-center gap-1 ${selectedReport.landValueChange >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                       {selectedReport.landValueChange >= 0 ? <TrendingUp size={11}/> : <TrendingDown size={11}/>}
                       ₹{Math.abs(Math.floor(selectedReport.landValueChange)).toLocaleString()}
                    </div>
                 </div>
                 
                 <div className="bg-stone-50 rounded-xl border border-stone-100 p-3 flex flex-col justify-center items-center text-center">
                    <BellRing size={16} className="text-stone-400 mb-1" />
                    <span className="text-[10px] text-stone-500 uppercase font-bold">Daily Event</span>
                    <div className="mt-1 font-sans font-bold text-[11px] text-stone-700 max-w-full truncate px-1" title={selectedReport.eventMsg || "None today"}>
                       {selectedReport.eventMsg || "None today"}
                    </div>
                 </div>
               </div>
            </div>
            
            <div className="p-4 border-t border-stone-100 bg-stone-50">
              <button 
                onClick={() => setSelectedReport(null)}
                className="w-full bg-stone-700 text-white font-bold py-2.5 rounded-xl hover:bg-stone-800 transition-colors"
              >
                Back to Archives
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white border-t border-stone-200 fixed bottom-0 w-full max-w-md z-20 pb-safe shrink-0">
        <div className="flex justify-between items-center p-1.5 overflow-x-auto space-x-1 hide-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center shrink-0 w-11 h-12 rounded-xl transition-all ${
                activeTab === tab.id ? 'text-orange-600 scale-105 bg-stone-50 font-bold' : 'text-stone-400 hover:text-stone-600'
              }`}
            >
              <div className="mb-0.5">{tab.icon}</div>
              <span className="text-[8px] font-bold uppercase tracking-wider">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <GameMain />
    </GameProvider>
  );
}
