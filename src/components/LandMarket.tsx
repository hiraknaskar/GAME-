import React from 'react';
import { useGame } from '../GameContext';
import { LANDS, formatCurrency } from '../data';
import { Map, MapPin, TrendingUp, DollarSign } from 'lucide-react';

export const LandMarket = () => {
  const { state, buyLand, sellLand } = useGame();

  const ownedCount = state.ownedLands.length;

  return (
    <div className="flex flex-col gap-4 pb-24">
      <div className="bg-white border border-stone-200 text-stone-800 p-4 rounded-xl shadow-sm">
        <h2 className="text-xl font-serif font-bold text-[#C2410C]">Land Market</h2>
        <p className="text-stone-500 text-xs mt-1">Buy land, wait for its value to rise, and sell for profit.</p>
        <div className="mt-3 text-[10px] font-bold uppercase text-stone-500 flex items-center gap-1.5 bg-stone-50 p-2 rounded-lg border border-stone-100">
          <Map size={14} /> Owned Properties: <span className="text-orange-600">{ownedCount}</span>
        </div>
      </div>

      {ownedCount > 0 && (
        <div className="mb-2">
          <h3 className="text-[10px] font-bold uppercase text-stone-500 mb-2 ml-1">Your Properties</h3>
          <div className="flex flex-col gap-3">
            {state.ownedLands.map(owned => {
              const landDef = LANDS.find(l => l.id === owned.landId);
              if (!landDef) return null;
              const profit = owned.currentValue - owned.purchasePrice;
              const isProfit = profit >= 0;

              return (
                <div key={owned.id} className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-bold text-stone-800 text-base">{landDef.name}</h4>
                      <p className="text-[10px] uppercase font-bold text-stone-400 mt-1">Bought: <span className="font-mono text-stone-600">{formatCurrency(owned.purchasePrice)}</span></p>
                    </div>
                    <div className={`px-2 py-1 rounded-lg text-xs font-bold font-mono ${isProfit ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                      {isProfit ? '+' : ''}{formatCurrency(profit)}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold font-mono text-xl text-stone-800">{formatCurrency(owned.currentValue)}</span>
                    <button
                      onClick={() => sellLand(owned.id)}
                      className="bg-stone-100 text-stone-600 hover:bg-stone-200 px-4 py-2 rounded-xl text-sm font-bold shadow-sm transition-all active:scale-95"
                    >
                      Sell
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-[10px] font-bold uppercase text-stone-500 mb-2 ml-1">Market Listings</h3>
        <div className="flex flex-col gap-3">
          {LANDS.map(land => {
            const canAfford = state.cash >= land.basePrice;
            
            return (
              <div key={land.id} className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-stone-800 text-base flex items-center gap-1.5">
                      <MapPin size={16} className="text-orange-500"/> {land.name}
                    </h3>
                    <span className="text-[9px] font-bold uppercase text-stone-500 mt-1 inline-block">{land.locationType}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-stone-800 font-bold font-mono text-lg">{formatCurrency(land.basePrice)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[10px] font-bold uppercase text-stone-500 mb-4 bg-stone-50 border border-stone-100 p-2.5 rounded-xl">
                  <span className="flex items-center gap-1"><TrendingUp size={12} className="text-green-500"/> Growth: {(land.growthRate * 100).toFixed(0)}%/day</span>
                  <span className="flex items-center gap-1"><DollarSign size={12} className="text-orange-400"/> Vol: {(land.riskLevel * 100).toFixed(0)}%</span>
                </div>

                <button
                  onClick={() => buyLand(land)}
                  disabled={!canAfford}
                  className={`w-full font-bold py-3 rounded-xl transition-all flex justify-center items-center gap-2 text-sm shadow-sm
                    ${canAfford 
                      ? 'bg-stone-800 text-white hover:bg-stone-900 active:scale-95' 
                      : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'}`}
                >
                  Buy Land
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
