/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GameProvider, useGame } from './GameContext';
import { Dashboard } from './components/Dashboard';
import { WorkShop } from './components/WorkShop';
import { BusinessArea } from './components/BusinessArea';
import { LandMarket } from './components/LandMarket';
import { Bank } from './components/Bank';
import { AssetsShowroom } from './components/AssetsShowroom';
import { LayoutDashboard, Briefcase, Store, Map, Landmark, CarFront, BellRing } from 'lucide-react';

const GameMain = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [hideEvent, setHideEvent] = useState(false);
  const { state, resetGame } = useGame();

  React.useEffect(() => {
    setHideEvent(false);
  }, [state.day]);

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
      <header className="bg-white border-b border-orange-100 px-6 py-3 z-10 sticky top-0">
        <div className="flex justify-between items-baseline">
          <h1 className="text-[#C2410C] font-serif font-bold text-xl tracking-tight">Gaon Se Crorepati</h1>
          <button onClick={() => {if(confirm('Are you sure you want to reset all data?')) resetGame()}} className="text-[10px] text-stone-400 font-bold uppercase tracking-wider underline">RESET</button>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[11px] text-stone-500 uppercase font-semibold">Day {state.day}</span>
          <div className="flex-1 h-[1px] bg-stone-200"></div>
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
          className="absolute top-20 left-4 right-4 bg-gradient-to-r from-orange-500 to-amber-500 p-3 rounded-xl shadow-md font-bold text-sm text-white flex items-center gap-3 z-50 cursor-pointer animate-in slide-in-from-top fade-in duration-300"
        >
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-lg"><BellRing size={18} /></div>
          <div>
            <p className="text-[10px] text-white/80 uppercase font-bold leading-tight">Current Event</p>
            <p className="text-white font-bold leading-tight">{state.activeEventMsg}</p>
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

