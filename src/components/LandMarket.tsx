import React, { useState } from 'react';
import { useGame } from '../GameContext';
import { LANDS, formatCurrency, LAND_UPGRADES } from '../data';
import { Map, MapPin, TrendingUp, DollarSign, Hammer, CheckCircle, Clock } from 'lucide-react';
import { OwnedLand, LandUpgrade } from '../types';

export const LandMarket = () => {
  const { state, buyLand, sellLand, startLandUpgrade } = useGame();
  
  // Tab within Land Market: 'market' (buy plots) or 'properties' (owned land & upgrades)
  const [subTab, setSubTab] = useState<'market' | 'properties'>('properties');
  
  // Expand upgrades drawer state for a specific owned land id
  const [openUpgradesLandId, setOpenUpgradesLandId] = useState<string | null>(null);

  const ownedCount = state.ownedLands.length;

  return (
    <div className="flex flex-col gap-4 pb-24">
      {/* Banner / Tab selector */}
      <div className="bg-white border border-stone-200 text-stone-800 p-4 rounded-2xl shadow-sm flex flex-col gap-3">
        <div>
          <h2 className="text-lg font-serif font-bold text-[#C2410C]">Land & Infrastructure</h2>
          <p className="text-stone-500 text-xs mt-0.5">Purchase plots, irrigate farm lands, build roadside shops, and capitalize on high retail yields.</p>
        </div>
        
        <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200">
          <button
            onClick={() => setSubTab('properties')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
              subTab === 'properties'
                ? 'bg-white text-stone-800 shadow-xs'
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            My Sheds & Plots ({ownedCount})
          </button>
          <button
            onClick={() => setSubTab('market')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
              subTab === 'market'
                ? 'bg-white text-stone-800 shadow-xs'
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            Real Estate Market
          </button>
        </div>
      </div>

      {subTab === 'properties' && (
        <div className="flex flex-col gap-3">
          {ownedCount === 0 ? (
            <div className="bg-white rounded-2xl p-6 border border-stone-200 text-center py-10">
              <Map size={36} className="mx-auto text-orange-200 mb-2" />
              <p className="text-xs font-semibold text-stone-500">No properties in locker</p>
              <p className="text-[10px] text-stone-400 mt-1 max-w-[200px] mx-auto">Visit the "Real Estate Market" tab to lock down high-growth roadside and village plots.</p>
            </div>
          ) : (
            state.ownedLands.map((owned: OwnedLand) => {
              const landDef = LANDS.find(l => l.id === owned.landId);
              if (!landDef) return null;

              const completedUpgrades = owned.upgrades || [];
              const profit = owned.currentValue - owned.purchasePrice;
              const isProfit = profit >= 0;

              // Filter upgrades suited for this specific land
              const suitableUpgrades = LAND_UPGRADES.filter(up => up.landId === owned.landId);

              // Find if this land has any active builds in progress
              const activeBuildsForThisLand = state.activeLandUpgrades.filter(act => act.ownedLandId === owned.id);

              return (
                <div key={owned.id} className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] text-stone-400 font-bold uppercase tracking-wider">{landDef.locationType} Plot</span>
                      <h4 className="font-serif font-bold text-stone-800 text-base leading-tight">{landDef.name}</h4>
                      <p className="text-[9px] uppercase font-bold text-stone-400 mt-1">Bought: <span className="font-mono text-stone-600">{formatCurrency(owned.purchasePrice)}</span></p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] text-stone-400 font-bold uppercase">Net Gain</p>
                      <span className={`font-bold font-mono text-xs ${isProfit ? 'text-green-600' : 'text-red-500'}`}>
                        {isProfit ? '+' : ''}{formatCurrency(profit)}
                      </span>
                    </div>
                  </div>

                  {/* Completed Upgrades list */}
                  {completedUpgrades.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {completedUpgrades.map(upId => {
                        const upDef = LAND_UPGRADES.find(u => u.id === upId);
                        return (
                          <span key={upId} className="px-2 py-0.5 rounded-lg text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center gap-1">
                            <CheckCircle size={10} fill="currentColor" className="text-emerald-700" />
                            {upDef?.name || upId}
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {/* Active Builds countdown list */}
                  {activeBuildsForThisLand.length > 0 && (
                    <div className="bg-amber-50/50 border border-amber-100 p-2.5 rounded-xl space-y-1">
                      {activeBuildsForThisLand.map(build => {
                        const upDef = LAND_UPGRADES.find(u => u.id === build.upgradeId);
                        return (
                          <div key={build.id} className="flex justify-between items-center text-[10px] text-amber-800 font-bold">
                            <span className="flex items-center gap-1"><Clock size={11} /> Building: {upDef?.name}</span>
                            <span className="font-mono bg-white p-0.5 px-1.5 rounded">{build.daysRemaining} days left</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Pricing and Action drawer toggle */}
                  <div className="h-[1px] bg-stone-100 w-full my-1"></div>

                  <div className="flex justify-between items-center gap-4">
                    <div>
                      <span className="text-[9px] text-stone-400 font-bold uppercase block leading-none">Liquidation Valuation</span>
                      <span className="font-bold font-mono text-lg text-stone-850">{formatCurrency(owned.currentValue)}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setOpenUpgradesLandId(openUpgradesLandId === owned.id ? null : owned.id)}
                        className="bg-white border border-stone-250 hover:bg-stone-50 text-stone-700 px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shrink-0"
                      >
                        <Hammer size={12} fill="currentColor" /> Upgrades
                      </button>

                      <button
                        onClick={() => {if(confirm(`Do you wish to sell this ${landDef.name} plot for ${formatCurrency(owned.currentValue)}?`)) sellLand(owned.id)}}
                        className="bg-stone-850 hover:bg-stone-900 text-white px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs shrink-0"
                      >
                        Sell
                      </button>
                    </div>
                  </div>

                  {/* Upgrades drawer detail */}
                  {openUpgradesLandId === owned.id && (
                    <div className="bg-stone-50 border border-stone-150 rounded-xl p-3 mt-3 space-y-3 animate-fade-in text-[11px]">
                      <h5 className="font-serif font-bold text-stone-800 text-xs">Suited Infrastructure Upgrades:</h5>
                      {suitableUpgrades.length === 0 ? (
                        <p className="text-stone-400 italic">No blueprints mapped to this type of zoning.</p>
                      ) : (
                        <div className="flex flex-col gap-2">
                          {suitableUpgrades.map(upgrade => {
                            const isBuilt = completedUpgrades.includes(upgrade.id);
                            const isCurrentlyBuilding = activeBuildsForThisLand.some(b => b.upgradeId === upgrade.id);
                            const canAfford = state.cash >= upgrade.cost;

                            return (
                              <div key={upgrade.id} className="bg-white border border-stone-100 p-2.5 rounded-xl flex flex-col gap-1 shadow-2xs">
                                <div className="flex justify-between items-start gap-1">
                                  <div>
                                    <h6 className="font-bold text-stone-800 text-xs">{upgrade.name}</h6>
                                    <p className="text-[10px] text-stone-500 leading-tight">{upgrade.description}</p>
                                  </div>
                                  <div className="text-right shrink-0">
                                    <p className="font-mono font-bold text-stone-700 leading-none">{formatCurrency(upgrade.cost)}</p>
                                    <p className="text-[9px] text-stone-400 mt-0.5">{upgrade.durationDays} Days build</p>
                                  </div>
                                </div>

                                <div className="text-[9px] text-emerald-700 font-bold bg-emerald-50/50 py-0.5 px-2 rounded-md inline-block w-fit mt-1">
                                  Yield boost: +{formatCurrency(upgrade.incomeBonus)}/day • Prop valuation: +{upgrade.landValueIncrease}%
                                </div>

                                <div className="pt-2 border-t border-dashed border-stone-100 mt-1 flex justify-end">
                                  {isBuilt ? (
                                    <span className="text-[9.5px] font-bold uppercase text-emerald-600 flex items-center gap-1 py-1"><CheckCircle size={10} fill="currentColor" /> Already Developed</span>
                                  ) : isCurrentlyBuilding ? (
                                    <span className="text-[9.5px] font-bold uppercase text-amber-600 flex items-center gap-1 py-1"><Clock size={10} /> Active Team Building</span>
                                  ) : (
                                    <button
                                      onClick={() => startLandUpgrade(owned.id, upgrade)}
                                      disabled={!canAfford}
                                      className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-1 px-3.5 rounded-lg border border-orange-700 disabled:opacity-40 transition-all text-[10px]"
                                    >
                                      Develop Blueprint
                                    </button>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {subTab === 'market' && (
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
                    <span className="text-[9px] font-bold uppercase text-stone-500 mt-1 inline-block">{land.locationType} Type</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-stone-800 font-bold font-mono text-sm leading-none">Starting Cost</span>
                    <span className="text-stone-850 font-extrabold font-mono text-base mt-1">{formatCurrency(land.basePrice)}</span>
                  </div>
                </div>

                <p className="text-xs text-stone-500 mb-3 leading-relaxed">{land.description}</p>

                <div className="flex justify-between items-center text-[10px] font-bold uppercase text-stone-500 mb-4 bg-stone-50 border border-stone-100 p-2.5 rounded-xl">
                  <span className="flex items-center gap-1"><TrendingUp size={12} className="text-green-500"/> Demand Appreciation: {(land.growthRate * 100).toFixed(0)}%/day</span>
                  <span className="flex items-center gap-1"><DollarSign size={12} className="text-orange-400"/> Speculation Vol: {(land.riskLevel * 100).toFixed(0)}%</span>
                </div>

                <button
                  onClick={() => buyLand(land)}
                  disabled={!canAfford}
                  className={`w-full font-bold py-2.5 rounded-xl transition-all flex justify-center items-center gap-2 text-xs shadow-xs cursor-pointer
                    ${canAfford 
                      ? 'bg-stone-800 text-white hover:bg-stone-900 active:scale-97' 
                      : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'}`}
                >
                  Buy Land Plot
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
