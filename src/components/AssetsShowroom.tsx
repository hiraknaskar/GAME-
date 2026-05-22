import React, { useState } from 'react';
import { useGame } from '../GameContext';
import { ASSETS, formatCurrency } from '../data';
import { Car, Home, TrendingUp, Star, Award } from 'lucide-react';

export const AssetsShowroom = () => {
  const { state, buyAsset } = useGame();
  const [filter, setFilter] = useState<'vehicle' | 'house'>('vehicle');

  const filteredAssets = ASSETS.filter(a => a.category === filter);

  return (
    <div className="flex flex-col gap-4 pb-24">
      <div className="bg-white border border-stone-200 text-stone-800 p-4 rounded-xl shadow-sm">
        <h2 className="text-xl font-serif font-bold text-[#C2410C]">Asset Showroom</h2>
        <p className="text-stone-500 text-xs mt-1">Buy vehicles and houses to boost your stats.</p>
      </div>

      <div className="flex gap-4 border-b border-stone-200 pb-2">
        <button 
          onClick={() => setFilter('vehicle')}
          className={`pb-2 text-xs font-bold whitespace-nowrap border-b-2 transition-all flex items-center gap-1.5 flex-1 justify-center
            ${filter === 'vehicle' 
              ? 'border-orange-600 text-orange-600' 
              : 'border-transparent text-stone-400 hover:text-stone-600'}`}
        >
          <Car size={14} /> VEHICLES
        </button>
        <button 
          onClick={() => setFilter('house')}
          className={`pb-2 text-xs font-bold whitespace-nowrap border-b-2 transition-all flex items-center gap-1.5 flex-1 justify-center
            ${filter === 'house' 
              ? 'border-orange-600 text-orange-600' 
              : 'border-transparent text-stone-400 hover:text-stone-600'}`}
        >
          <Home size={14} /> HOUSES
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {filteredAssets.map(asset => {
          const isOwnedVehicle = state.ownedVehicles.includes(asset.id);
          const isOwnedHouse = state.ownedHouses.includes(asset.id);
          const isOwned = isOwnedVehicle || isOwnedHouse;
          const canAfford = state.cash >= asset.cost;

          return (
            <div key={asset.id} className={`bg-white p-4 rounded-2xl shadow-sm border ${isOwned ? 'border-orange-200 bg-orange-50/20' : 'border-stone-200'}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-stone-800 text-base flex items-center gap-2">
                    {filter === 'vehicle' ? <Car size={16} className="text-orange-500" /> : <Home size={16} className="text-orange-500" />} 
                    {asset.name}
                  </h3>
                </div>
                {isOwned && (
                   <div className="bg-orange-100 text-orange-800 px-2 py-0.5 rounded text-[10px] uppercase font-bold flex items-center gap-1 border border-orange-200">
                    <Award size={12}/> Owned
                  </div>
                )}
              </div>

              <div className="bg-stone-50 border border-stone-100 p-3 rounded-xl mb-4">
                <span className="text-[9px] font-bold text-stone-400 uppercase block mb-1">Bonus Effect</span>
                <span className="text-sm font-bold text-stone-800 flex items-center gap-1.5">
                  {asset.bonusType === 'reputation' ? <Star size={14} className="text-amber-500"/> : <TrendingUp size={14} className="text-green-500"/>} {asset.bonusDesc}
                </span>
              </div>

              {!isOwned && (
                <button
                  onClick={() => buyAsset(asset)}
                  disabled={!canAfford}
                  className={`w-full font-bold py-3 rounded-xl transition-all flex justify-center items-center gap-2 text-sm shadow-sm
                    ${canAfford 
                      ? 'bg-stone-800 text-white hover:bg-stone-900 active:scale-95' 
                      : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'}`}
                >
                  Buy for {formatCurrency(asset.cost)}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
