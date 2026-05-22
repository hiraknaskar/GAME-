import React, { useState } from 'react';
import { useGame } from '../GameContext';
import { LANDS, formatCurrency, LAND_UPGRADES, BUSINESSES } from '../data';
import { Map, MapPin, TrendingUp, DollarSign, Hammer, CheckCircle, Clock, Percent, ShieldAlert, Sparkles, Key, Building2 } from 'lucide-react';
import { OwnedLand, LandUpgrade } from '../types';

export const LandMarket = () => {
  const { state, buyLand, sellLand, startLandUpgrade, leaseLand } = useGame();
  
  // Tab within Land Market
  const [subTab, setSubTab] = useState<'market' | 'properties'>('properties');
  
  // Expand upgrades drawer state
  const [openUpgradesLandId, setOpenUpgradesLandId] = useState<string | null>(null);

  // Custom modal states for selling confirmation vs block reason
  const [sellingLand, setSellingLand] = useState<OwnedLand | null>(null);
  const [blockedSellReason, setBlockedSellReason] = useState<string | null>(null);

  const ownedCount = state.ownedLands.length;

  // Helper to determine active uses and if land is blocked from selling
  const getLandUsageDetails = (owned: OwnedLand) => {
    const activeBuilds = state.activeLandUpgrades.filter(act => act.ownedLandId === owned.id);
    const activeBusinessesRequiringType = BUSINESSES.filter(
      b => b.requiredLandType === owned.landId && state.ownedBusinessesV2[b.id] !== undefined
    );
    const sameTypeLandsOwned = state.ownedLands.filter(l => l.landId === owned.landId);
    const isUsedByBusiness = sameTypeLandsOwned.length <= activeBusinessesRequiringType.length;

    let useStatus = "Vacant plot";
    let isBlocked = false;
    let reason = "";

    if (activeBuilds.length > 0) {
      useStatus = "Under construction";
      isBlocked = true;
      reason = "Cannot sell: this land has an active construction project in progress.";
    } else if (owned.isLeasedOut) {
      useStatus = `Leased out (+${formatCurrency(owned.leaseIncomePerDay || 0)}/day)`;
      isBlocked = true;
      reason = "Cannot sell: this land is currently active on business lease. Evict the tenant first.";
    } else if (activeBusinessesRequiringType.length > 0 && isUsedByBusiness) {
      const parentBiz = activeBusinessesRequiringType[0];
      useStatus = `Used by ${parentBiz.name}`;
      isBlocked = true;
      reason = `Cannot sell: this land is being used by your active ${parentBiz.name}.`;
    }

    return { useStatus, isBlocked, reason, activeBuilds, activeBusinessesRequiringType };
  };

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

              // Usage statistics
              const { useStatus, isBlocked, reason, activeBuilds } = getLandUsageDetails(owned);

              return (
                <div key={owned.id} className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200 space-y-4">
                  {/* Title and Top Header metrics */}
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] text-stone-400 font-bold uppercase tracking-wider">{landDef.locationType} Plot</span>
                      <h4 className="font-serif font-bold text-stone-800 text-base leading-tight">{landDef.name}</h4>
                      <div className="flex items-center gap-1.5 flex-wrap mt-1">
                        <span className="text-[9px] uppercase font-bold text-stone-400">Buy Price: <span className="font-mono text-stone-600 font-semibold">{formatCurrency(owned.purchasePrice)}</span></span>
                        <span className="text-stone-300">•</span>
                        <span className="text-[9px] uppercase font-bold text-stone-400">Growth: <span className="text-orange-600 font-mono font-semibold">+{(landDef.growthRate * 100).toFixed(0)}%/day</span></span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] text-stone-400 font-bold uppercase">Net Gain</p>
                      <span className={`font-bold font-mono text-xs ${isProfit ? 'text-green-600' : 'text-red-500'}`}>
                        {isProfit ? '+' : ''}{formatCurrency(profit)}
                      </span>
                    </div>
                  </div>

                  {/* Usage Banner Indicators */}
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="bg-stone-50 border border-stone-100 p-2 rounded-xl flex flex-col justify-center">
                      <span className="text-[8px] font-bold text-stone-400 uppercase leading-none mb-1">Current Use</span>
                      <span className={`font-bold capitalize ${
                        owned.isLeasedOut 
                          ? 'text-emerald-700' 
                          : useStatus.includes('Used') 
                            ? 'text-blue-600' 
                            : useStatus.includes('construction') 
                              ? 'text-amber-600' 
                              : 'text-stone-500'
                      }`}>
                        {useStatus}
                      </span>
                    </div>
                    <div className="bg-stone-50 border border-stone-100 p-2 rounded-xl flex flex-col justify-center">
                      <span className="text-[8px] font-bold text-stone-400 uppercase leading-none mb-1">Market Value</span>
                      <span className="font-bold text-stone-800 font-mono">{formatCurrency(owned.currentValue)}</span>
                    </div>
                  </div>

                  {/* Completed Upgrades list */}
                  {completedUpgrades.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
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
                  {activeBuilds.length > 0 && (
                    <div className="bg-amber-50/50 border border-amber-100 p-2.5 rounded-xl space-y-1">
                      {activeBuilds.map(build => {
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
                  <div className="h-[1px] bg-stone-100 w-full"></div>

                  <div className="flex flex-wrap gap-2 items-center justify-between">
                    <button
                      onClick={() => setOpenUpgradesLandId(openUpgradesLandId === owned.id ? null : owned.id)}
                      className="bg-stone-100 hover:bg-stone-200 text-stone-800 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <Hammer size={12} fill="currentColor" /> Upgrades
                    </button>

                    <div className="flex items-center gap-1.5">
                      {/* Lease out toggle */}
                      {owned.isLeasedOut ? (
                        <button
                          onClick={() => leaseLand(owned.id, false)}
                          className="bg-amber-50 hover:bg-amber-150 text-amber-700 border border-amber-200 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer"
                        >
                          Evict Tenant
                        </button>
                      ) : (
                        <button
                          onClick={() => leaseLand(owned.id, true)}
                          disabled={useStatus !== 'Vacant plot'}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                            useStatus === 'Vacant plot' 
                              ? 'bg-emerald-600 hover:bg-emerald-750 text-white shadow-2xs' 
                              : 'bg-stone-50 border border-stone-200 text-stone-400 cursor-not-allowed'
                          }`}
                        >
                          Lease Out
                        </button>
                      )}

                      {/* Sell plot button */}
                      <button
                        onClick={() => {
                          if (isBlocked) {
                            setBlockedSellReason(reason);
                          } else {
                            setSellingLand(owned);
                          }
                        }}
                        className="bg-[#C2410C]/10 border border-[#C2410C]/30 hover:bg-[#C2410C]/20 text-[#C2410C] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer"
                      >
                        Sell Plot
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
                            const isCurrentlyBuilding = activeBuilds.some(b => b.upgradeId === upgrade.id);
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
                      ? 'bg-stone-850 text-white hover:bg-stone-900 active:scale-97' 
                      : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'}`}
                >
                  Buy Land Plot
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* CUSTOM CONFIRMATION MODAL - SALES BLOCK REASON */}
      {blockedSellReason && (
        <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-5 max-w-sm w-full border border-stone-250 shadow-xl space-y-4 animate-scale-up">
            <div className="flex items-center gap-2 text-red-600">
              <ShieldAlert size={20} className="shrink-0" />
              <h3 className="font-serif font-bold text-stone-900 text-base">Liquidation Blocked</h3>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed font-semibold">
              {blockedSellReason}
            </p>
            <button
              onClick={() => setBlockedSellReason(null)}
              className="w-full bg-stone-850 hover:bg-stone-900 text-white font-bold py-2.5 rounded-xl text-xs transition"
            >
              Understand
            </button>
          </div>
        </div>
      )}

      {/* CUSTOM CONFIRMATION MODAL - SELL PLOT OVERLAY */}
      {sellingLand && (() => {
        const landDef = LANDS.find(l => l.id === sellingLand.landId);
        const profit = sellingLand.currentValue - sellingLand.purchasePrice;
        const isProfit = profit >= 0;

        return (
          <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-40">
            <div className="bg-white rounded-3xl p-5 max-w-sm w-full border border-stone-250 shadow-xl space-y-4 animate-scale-up">
              <div>
                <h3 className="font-serif font-bold text-stone-900 text-base">Real Estate Disposal</h3>
                <p className="text-[10px] text-stone-400 mt-0.5">Liquidate your plot to boost commercial cash bank.</p>
              </div>

              <div className="bg-stone-50 border border-stone-150 p-3 rounded-2xl space-y-2">
                <div className="flex justify-between items-center text-[11px] leading-none">
                  <span className="text-stone-400 font-bold uppercase">Property</span>
                  <span className="font-extrabold text-[#C2410C] font-serif">{landDef?.name}</span>
                </div>
                <div className="h-[1px] bg-stone-200"></div>
                <div className="flex justify-between items-center text-xs font-semibold leading-none">
                  <span className="text-stone-500">Sell Price Value:</span>
                  <span className="font-mono font-bold text-stone-900">{formatCurrency(sellingLand.currentValue)}</span>
                </div>
                <div className="flex justify-between items-center text-xs font-semibold leading-none">
                  <span className="text-stone-500">Invested Principle:</span>
                  <span className="font-mono font-bold text-stone-500">{formatCurrency(sellingLand.purchasePrice)}</span>
                </div>
                <div className="flex justify-between items-center text-xs font-bold leading-none">
                  <span className="text-stone-500">Disposal Profit/Loss:</span>
                  <span className={`font-mono ${isProfit ? 'text-green-600' : 'text-red-500'}`}>
                    {isProfit ? '+' : ''}{formatCurrency(profit)}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-red-50/50 border border-red-100/50 rounded-xl">
                <p className="text-[10px] text-red-900 font-medium leading-normal">
                  ⚠️ <strong>Yield Warning:</strong> Liquidating this property will permanently lose its passive appreciation rates and all completed zoning upgrades.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setSellingLand(null)}
                  className="bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold py-2.5 rounded-xl text-xs transition border border-stone-250"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    sellLand(sellingLand.id);
                    setSellingLand(null);
                  }}
                  className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 rounded-xl text-xs transition shadow-md"
                >
                  Confirm Sale
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
