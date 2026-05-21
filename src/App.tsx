/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { GameProvider, useGame } from './GameContext';
import { Dashboard } from './components/Dashboard';
import { WorkShop } from './components/WorkShop';
import { BusinessArea } from './components/BusinessArea';
import { LandMarket } from './components/LandMarket';
import { Bank } from './components/Bank';
import { AssetsShowroom } from './components/AssetsShowroom';
import { LayoutDashboard, Briefcase, Store, Map, Landmark, CarFront, BellRing, Play, Pause, FastForward, SkipForward, X, TrendingUp, TrendingDown } from 'lucide-react';

const GameMain = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [hideEvent, setHideEvent] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [gameSpeed, setGameSpeed] = useState(1);
  const { state, nextDay, resetGame, closeDaySummary } = useGame();

  useEffect(() => {
    setHideEvent(false);
  }, [state.day]);

  useEffect(() => {
    if (isPaused || state.daySummary) return;
    const dayDuration = 10000 / gameSpeed;
    const timer = setInterval(() => {
      nextDay();
    }, dayDuration);
    return () => clearInterval(timer);
  }, [isPaused, state.daySummary, gameSpeed, nextDay]);

  const tabs = [
    { id: 'dashboard', label: 'Dash', icon: <LayoutDashboard size={20} /> },
    { id: 'work', label: 'Work', icon: <Briefcase size={20} /> },
    { id: 'business', label: 'Biz', icon: <Store size={20} /> },
    { id: 'land', label: 'Land', icon: <Map size={20} /> },
    { id: 'bank', label: 'Bank', icon: <Landmark size={20} /> },
    { id: 'assets', label: 'Assets', icon: <CarFront size={20} /> },
  ];

  return (
    <div className="w-full max-w-md mx-auto bg-[#FAF9F6] min-h-screen relative font-sans text-stone-800 shadow-2xl overflow-hidden flex flex-col">
      <header className="bg-white border-b border-stone-200 px-6 py-3 z-10 sticky top-0 shadow-sm flex flex-col gap-2">
        <div className="flex justify-between items-baseline">
          <h1 className="text-[#C2410C] font-serif font-bold text-xl tracking-tight">Gaon Se Crorepati</h1>
          <button onClick={() => {if(confirm('Are you sure you want to reset all data?')) resetGame()}} className="text-[10px] text-stone-400 font-bold uppercase tracking-wider underline">RESET</button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-stone-500 uppercase font-semibold w-12 shrink-0">Day {state.day}</span>
          <div className="flex-1 h-[2px] bg-stone-100 rounded-full overflow-hidden relative">
             <div className="absolute inset-y-0 left-0 w-full bg-orange-400" style={{ animation: `progress ${10000 / gameSpeed}ms linear infinite ${isPaused || state.daySummary ? 'paused' : 'running'}` }}></div>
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
            <button onClick={nextDay} className="p-1.5 bg-orange-600 text-white rounded-md hover:bg-orange-700" title="Skip to Next Day">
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

      {state.daySummary && (
        <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl flex flex-col max-h-[80vh]">
            <div className="bg-orange-600 text-white p-4 flex justify-between items-center relative overflow-hidden">
               <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
               <div className="relative z-10">
                 <h2 className="font-serif font-bold text-xl">Day {state.daySummary.day} Ends</h2>
                 <p className="text-[11px] text-orange-100 uppercase font-bold tracking-wider">Summary Report</p>
               </div>
               <button onClick={closeDaySummary} className="relative z-10 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                 <X size={18} />
               </button>
            </div>
            
            <div className="p-5 flex-1 overflow-y-auto hide-scrollbar space-y-4">
               {/* Financials */}
               <div className="bg-stone-50 rounded-xl border border-stone-100 p-4 space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500 font-semibold flex items-center gap-2"><Store size={14} className="text-stone-400"/> Biz Income</span>
                    <span className="font-mono text-green-600 font-bold">+₹{state.daySummary.income.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500 font-semibold flex items-center gap-2"><Briefcase size={14} className="text-stone-400"/> Biz Expense</span>
                    <span className="font-mono text-red-500 font-bold">-₹{state.daySummary.expense.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-stone-500 font-semibold flex items-center gap-2"><Landmark size={14} className="text-stone-400"/> Loan EMI</span>
                    <span className="font-mono text-red-500 font-bold">-₹{state.daySummary.emiPaid.toLocaleString()}</span>
                  </div>
                  
                  <div className="h-[1px] bg-stone-200 w-full my-1"></div>
                  
                  <div className="flex justify-between items-center text-base pt-1">
                    <span className="text-stone-800 font-bold">Net Profit</span>
                    <span className={`font-mono font-bold ${state.daySummary.netProfit >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {state.daySummary.netProfit >= 0 ? '+' : '-'}₹{Math.abs(state.daySummary.netProfit).toLocaleString()}
                    </span>
                  </div>
               </div>

               {/* Market & Events */}
               <div className="grid grid-cols-2 gap-3">
                 <div className="bg-stone-50 rounded-xl border border-stone-100 p-3 flex flex-col justify-center items-center text-center">
                    <Map size={16} className="text-stone-400 mb-1" />
                    <span className="text-[10px] text-stone-500 uppercase font-bold">Land Value</span>
                    <div className={`mt-1 font-mono font-bold text-sm flex items-center gap-1 ${state.daySummary.landValueChange >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                       {state.daySummary.landValueChange >= 0 ? <TrendingUp size={12}/> : <TrendingDown size={12}/>}
                       ₹{Math.abs(Math.floor(state.daySummary.landValueChange)).toLocaleString()}
                    </div>
                 </div>
                 
                 <div className="bg-stone-50 rounded-xl border border-stone-100 p-3 flex flex-col justify-center items-center text-center">
                    <BellRing size={16} className="text-stone-400 mb-1" />
                    <span className="text-[10px] text-stone-500 uppercase font-bold">Daily Event</span>
                    <div className="mt-1 font-sans font-bold text-xs text-stone-700 max-w-full truncate px-1">
                       {state.daySummary.eventMsg || "None today"}
                    </div>
                 </div>
               </div>
            </div>
            
            <div className="p-4 border-t border-stone-100 bg-stone-50">
              <button 
                onClick={closeDaySummary}
                className="w-full bg-stone-800 text-white font-bold py-3 rounded-xl hover:bg-stone-900 transition-colors"
              >
                Start Next Day
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white border-t border-stone-200 fixed bottom-0 w-full max-w-md z-20 pb-safe">
        <div className="flex justify-around items-center p-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all ${
                activeTab === tab.id ? 'text-orange-600 scale-110' : 'text-stone-400 hover:text-stone-600'
              }`}
            >
              <div className="mb-1">{tab.icon}</div>
              <span className="text-[9px] font-bold uppercase">{tab.label}</span>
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

