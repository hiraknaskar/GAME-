import React, { useState } from 'react';
import { useGame } from '../GameContext';
import { ASSETS, HOME_LEVELS, HOME_INTERIORS, formatCurrency } from '../data';
import { 
  Car, Home, TrendingUp, Star, Award, Truck, Settings, 
  Plane, Ship, Compass, Shield, Smartphone, Briefcase, Lock, Sparkles, CheckCircle2
} from 'lucide-react';

type AssetCategory = 
  | 'vehicle' 
  | 'home' 
  | 'lifestyle' 
  | 'business_tool' 
  | 'investment' 
  | 'truck' 
  | 'farming' 
  | 'aircraft' 
  | 'boat' 
  | 'island' 
  | 'security';

export const AssetsShowroom = () => {
  const { state, buyAsset, buyHomeLevel, buyHomeInteriorUpgrade, getNetWorth, sellAsset } = useGame();
  const [activeTab, setActiveTab] = useState<AssetCategory>('vehicle');

  const netWorth = getNetWorth();
  const ownedBizCount = Object.keys(state.ownedBusinessesV2 || {}).length;
  
  // Transport business: petrol pump, factory group, supermarket, construction, rice mill
  const hasTransportBiz = Object.keys(state.ownedBusinessesV2 || {}).some(bId => 
    ['b_petrol_pump', 'b_factory_group', 'b_supermarket', 'b_construction', 'b_rice_mill'].includes(bId)
  );

  // Farmland check
  const hasFarmland = state.ownedLands.some(l => l.landId === 'l_farm') || 
    state.ownedLands.some(l => l.upgrades && l.upgrades.includes('lu_farming'));

  // Unlock requirements
  const unlockStatus = {
    vehicle: { isUnlocked: true, reason: '' },
    home: { isUnlocked: true, reason: '' },
    lifestyle: { isUnlocked: true, reason: '' },
    business_tool: { isUnlocked: true, reason: '' },
    investment: { isUnlocked: true, reason: '' },
    truck: { 
      isUnlocked: hasTransportBiz, 
      reason: '🔒 Unlocked after buying transport/logistics footprint (Petrol Pump, Rice Mill, Supermarket, Construction or Factory).' 
    },
    farming: { 
      isUnlocked: hasFarmland, 
      reason: '🔒 Unlocked after purchasing a Village Farmland plot.' 
    },
    aircraft: { 
      isUnlocked: netWorth >= 50000000, 
      reason: '🔒 Unlocked when Net Worth reaches ₹5.00 Crore (₹500 Lakh).' 
    },
    boat: { 
      isUnlocked: netWorth >= 100000000, 
      reason: '🔒 Unlocked when Net Worth reaches ₹10.00 Crore (₹1,000 Lakh).' 
    },
    island: { 
      isUnlocked: netWorth >= 250000000, 
      reason: '🔒 Unlocked when Net Worth reaches ₹25.00 Crore (₹2,500 Lakh).' 
    },
    security: { 
      isUnlocked: ownedBizCount >= 3 || netWorth >= 1000000, 
      reason: '🔒 Unlocked when owning at least 3 businesses or Net Worth reaches ₹10 Lakh.' 
    }
  };

  const getTabIcon = (tab: AssetCategory) => {
    switch (tab) {
      case 'vehicle': return <Car size={16} />;
      case 'home': return <Home size={16} />;
      case 'lifestyle': return <Smartphone size={16} />;
      case 'business_tool': return <Briefcase size={16} />;
      case 'investment': return <TrendingUp size={16} />;
      case 'truck': return <Truck size={16} />;
      case 'farming': return <Settings size={16} />;
      case 'aircraft': return <Plane size={16} />;
      case 'boat': return <Ship size={16} />;
      case 'island': return <Compass size={16} />;
      case 'security': return <Shield size={16} />;
    }
  };

  const getTabLabel = (tab: AssetCategory) => {
    switch (tab) {
      case 'vehicle': return 'Vehicles';
      case 'home': return 'Homes';
      case 'lifestyle': return 'Lifestyle';
      case 'business_tool': return 'Business Tools';
      case 'investment': return 'Investments';
      case 'truck': return 'Cargo Fleet / Trucks';
      case 'farming': return 'Farming Machinery';
      case 'aircraft': return 'Aviation / Private Jets';
      case 'boat': return 'Yachts & Marine';
      case 'island': return 'Private Islands';
      case 'security': return 'Security Assets';
      default: return (tab as string).replace('_', ' ').toUpperCase();
    }
  };

  const currentTabUnlock = unlockStatus[activeTab];

  // For asset displays
  const filteredAssets = ASSETS.filter(a => a.category === activeTab);

  // Home progressions helper
  const currentHomeIndex = HOME_LEVELS.findIndex(h => h.id === state.currentHomeId);
  const activeHomeLevel = HOME_LEVELS[currentHomeIndex === -1 ? 0 : currentHomeIndex];
  const nextHomeLevel = currentHomeIndex < HOME_LEVELS.length - 1 ? HOME_LEVELS[currentHomeIndex + 1] : null;

  return (
    <div className="flex flex-col gap-4 pb-24 text-stone-800">
      {/* Title */}
      <div className="bg-white border border-stone-200 p-4 rounded-xl shadow-sm flex justify-between items-center">
        <div>
          <h2 className="text-xl font-serif font-bold text-[#C2410C]">Asset Showroom</h2>
          <p className="text-stone-500 text-xs mt-1">Upgrade your village quarters, secure vehicle keys, and acquire multi-crore assets.</p>
        </div>
        <div className="bg-orange-50 border border-orange-100 text-orange-700 font-bold px-3 py-1 rounded-full text-xs">
          Cash: {formatCurrency(state.cash)}
        </div>
      </div>

      {/* Categories Bar */}
      <div className="bg-white border border-stone-200 rounded-xl p-2 shadow-sm">
        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider px-2 block mb-2">Core Showcase tabs</span>
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
          {(['vehicle', 'home', 'lifestyle', 'business_tool', 'investment'] as AssetCategory[]).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all whitespace-nowrap border
                ${activeTab === tab
                  ? 'bg-orange-600 text-white border-orange-700 shadow-sm'
                  : 'bg-stone-50 text-stone-500 border-stone-200 hover:bg-stone-100'}`}
            >
              {getTabIcon(tab)}
              {getTabLabel(tab)}
            </button>
          ))}
        </div>

        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider px-2 block mt-3 mb-2">Tycoon Expansion tabs</span>
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
          {(['truck', 'farming', 'aircraft', 'boat', 'island', 'security'] as AssetCategory[]).map(tab => {
            const isTabUnlocked = unlockStatus[tab].isUnlocked;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all whitespace-nowrap border
                  ${activeTab === tab
                    ? 'bg-stone-800 text-white border-stone-900 shadow-sm'
                    : 'bg-stone-50 text-stone-500 border-stone-200 hover:bg-stone-100'} 
                  ${!isTabUnlocked ? 'opacity-65' : ''}`}
              >
                {!isTabUnlocked ? <Lock size={12} className="text-stone-400" /> : getTabIcon(tab)}
                {getTabLabel(tab)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Render */}
      {!currentTabUnlock.isUnlocked ? (
        /* LOCKED PREVIEW PAGE */
        <div className="bg-white border border-stone-200 p-8 rounded-2xl shadow-sm text-center flex flex-col items-center justify-center gap-4">
          <div className="bg-stone-100 p-4 rounded-full border border-stone-200 text-stone-400">
            <Lock size={32} />
          </div>
          <h3 className="font-serif font-bold text-lg text-stone-700 capitalize">{activeTab} Group Locked</h3>
          <p className="text-stone-500 text-sm max-w-sm leading-relaxed">{currentTabUnlock.reason}</p>
          <div className="bg-stone-50 border border-stone-100 text-[11px] font-medium text-stone-400 p-3 rounded-lg w-full max-w-sm">
            Current Net Worth: {formatCurrency(netWorth)} <br/>
            Businesses Owned: {ownedBizCount}
          </div>
        </div>
      ) : activeTab === 'home' ? (
        /* HOMES & INTERIORS UPGRADE PAGE */
        <div className="flex flex-col gap-5">
          {/* Current House Stats Block */}
          <div className="bg-gradient-to-br from-stone-800 to-stone-950 text-white rounded-2xl p-5 shadow-sm border border-stone-900 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10 translate-x-12 translate-y-6">
              <Home size={180} />
            </div>
            
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] font-bold text-orange-400 uppercase tracking-wider">Current Home Level</span>
                <h3 className="text-xl font-serif font-bold tracking-wide mt-1">{activeHomeLevel.name}</h3>
                <span className="text-[11px] font-bold bg-orange-600/30 text-orange-300 border border-orange-500/20 px-2 py-0.5 rounded-full mt-2 inline-block">
                  Level {activeHomeLevel.level} / 12
                </span>
              </div>
              <Sparkles className="text-orange-400 animate-pulse" size={20} />
            </div>

            <p className="text-stone-300 text-xs italic mb-4">"{activeHomeLevel.description}"</p>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10 text-xs">
              <div>
                <span className="text-stone-400 block text-[10px] uppercase">Daily Energy Reset</span>
                <span className="font-bold text-stone-200">+{activeHomeLevel.bonuses.energy_recovery} Energy</span>
              </div>
              <div>
                <span className="text-stone-400 block text-[10px] uppercase">Passive Rent yield</span>
                <span className="font-bold text-green-400">+{formatCurrency(activeHomeLevel.bonuses.rent_income || 0)} /day</span>
              </div>
              {activeHomeLevel.bonuses.business_income && (
                <div className="col-span-2">
                  <span className="text-stone-400 block text-[10px] uppercase">Elite business Multiplier</span>
                  <span className="font-bold text-orange-400">+{Math.round(activeHomeLevel.bonuses.business_income * 100)}% Passive Income</span>
                </div>
              )}
            </div>
          </div>

          {/* Next Level Upgrade Available */}
          {nextHomeLevel ? (
            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
              <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-2">Available Home Upgrade</span>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-bold text-stone-800 text-base">{nextHomeLevel.name}</h4>
                  <p className="text-stone-500 text-xs mt-1">{nextHomeLevel.description}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-stone-400 block">Upgrade cost</span>
                  <span className="text-base font-serif font-black text-orange-600">{formatCurrency(nextHomeLevel.cost)}</span>
                </div>
              </div>

              {/* Requirement checks */}
              <div className="grid grid-cols-2 gap-2 mb-4 text-xs bg-stone-50 border border-stone-100 p-3 rounded-xl">
                <div>
                  <span className="text-stone-400 block text-[9px] uppercase">Min reputation</span>
                  <span className={`font-bold ${state.reputation >= nextHomeLevel.requiredReputation ? 'text-green-600' : 'text-stone-400'}`}>
                    {state.reputation} / {nextHomeLevel.requiredReputation} {state.reputation >= nextHomeLevel.requiredReputation ? '✓' : ''}
                  </span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[9px] uppercase">Min Net Worth</span>
                  <span className={`font-bold ${netWorth >= nextHomeLevel.requiredNetWorth ? 'text-green-600' : 'text-stone-400'}`}>
                    {formatCurrency(netWorth)} / {formatCurrency(nextHomeLevel.requiredNetWorth)} {netWorth >= nextHomeLevel.requiredNetWorth ? '✓' : ''}
                  </span>
                </div>
              </div>

              <button
                onClick={() => buyHomeLevel(nextHomeLevel.id)}
                disabled={state.cash < nextHomeLevel.cost || state.reputation < nextHomeLevel.requiredReputation || netWorth < nextHomeLevel.requiredNetWorth}
                className={`w-full font-bold py-3 rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-sm
                  ${state.cash >= nextHomeLevel.cost && state.reputation >= nextHomeLevel.requiredReputation && netWorth >= nextHomeLevel.requiredNetWorth
                    ? 'bg-orange-600 text-white hover:bg-orange-700 active:scale-95'
                    : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'}`}
              >
                Move into {nextHomeLevel.name}
              </button>
            </div>
          ) : (
            <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 text-center">
              <span className="font-serif font-bold text-orange-800 text-sm">👑 Generational Palace Estate acquired!</span>
              <p className="text-stone-500 text-xs mt-1">You own the absolute pinnacle of luxury quarters in India. Generational king status achieved.</p>
            </div>
          )}

          {/* Interiors Section List */}
          <div>
            <h4 className="font-serif font-bold text-stone-800 text-base mb-3 px-1">Home Interior & Comfort Upgrades</h4>
            <div className="flex flex-col gap-3">
              {HOME_INTERIORS.map(up => {
                const isOwned = state.ownedHomeUpgrades.includes(up.id);
                const canAfford = state.cash >= up.cost;

                // Derive bonus descriptions
                const bonusesList: string[] = [];
                if (up.bonuses.energy_recovery) bonusesList.push(`+${up.bonuses.energy_recovery} Energy recovery`);
                if (up.bonuses.reputation) bonusesList.push(`+${up.bonuses.reputation} Reputation boost`);
                if (up.bonuses.education_speed) bonusesList.push(`+${Math.round(up.bonuses.education_speed * 100)}% Education training speed`);
                if (up.bonuses.business_income) bonusesList.push(`+${Math.round(up.bonuses.business_income * 100)}% Passive business income`);
                if (up.bonuses.theft_risk_reduction) bonusesList.push(`-${Math.round(up.bonuses.theft_risk_reduction * 100)}% Theft risk`);
                if (up.bonuses.electricity_cost_reduction) bonusesList.push(`-${Math.round(up.bonuses.electricity_cost_reduction * 100)}% Power costs`);
                if (up.bonuses.vehicle_income) bonusesList.push(`+${Math.round(up.bonuses.vehicle_income * 100)}% Vehicle fleet business bonus`);
                if (up.bonuses.farming_income) bonusesList.push(`+${Math.round(up.bonuses.farming_income * 100)}% Agricultural yield bonus`);

                return (
                  <div key={up.id} className={`bg-white border p-4 rounded-xl flex justify-between items-center transition-all ${isOwned ? 'border-orange-200 bg-orange-50/10' : 'border-stone-200 hover:border-stone-300'}`}>
                    <div className="flex gap-3 items-start max-w-[70%]">
                      <div className={`p-2 rounded-lg ${isOwned ? 'bg-orange-100 text-orange-600' : 'bg-stone-100 text-stone-500'}`}>
                        {getTabIcon('home')}
                      </div>
                      <div>
                        <h5 className="font-bold text-stone-800 text-sm">{up.name}</h5>
                        <p className="text-[11px] text-stone-400 mt-0.5 leading-relaxed">{up.description}</p>
                        
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {bonusesList.map((bonus, i) => (
                            <span key={i} className="text-[9px] bg-sky-50 text-sky-700 border border-sky-100 font-bold px-1.5 py-0.5 rounded">
                              {bonus}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      {isOwned ? (
                        <div className="text-orange-600 font-bold text-xs flex items-center gap-1 bg-orange-50 border border-orange-100 px-2.5 py-1 rounded-full">
                          <CheckCircle2 size={12} /> Installed
                        </div>
                      ) : (
                        <button
                          onClick={() => buyHomeInteriorUpgrade(up.id)}
                          disabled={!canAfford}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border shadow-sm
                            ${canAfford
                              ? 'bg-stone-800 text-white border-stone-900 hover:bg-stone-950 active:scale-95'
                              : 'bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed'}`}
                        >
                          {formatCurrency(up.cost)}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* STANDARD OR TYCOON ASSET ITEMS LIST */
        <div className="flex flex-col gap-3">
          {filteredAssets.length === 0 ? (
            <div className="bg-white border p-12 rounded-2xl text-center text-stone-400 text-xs font-serif">
              No assets found in this folder.
            </div>
          ) : (
            filteredAssets.map(asset => {
              // Ownership mapping
              const ownsList = 
                activeTab === 'vehicle' ? state.ownedVehicles :
                activeTab === 'lifestyle' ? state.ownedLifestyle :
                activeTab === 'business_tool' ? state.ownedBusinessTools :
                activeTab === 'investment' ? state.ownedInvestments :
                activeTab === 'truck' ? state.ownedTrucks :
                activeTab === 'farming' ? state.ownedFarming :
                activeTab === 'aircraft' ? state.ownedAircraft :
                activeTab === 'boat' ? state.ownedBoats :
                activeTab === 'island' ? state.ownedIslands :
                activeTab === 'security' ? state.ownedSecurity : [];

              const isOwned = ownsList.includes(asset.id);
              const canAfford = state.cash >= asset.cost;

              // Check progressive requirement triggers
              const meetsNetWorth = !asset.requiredNetWorth || netWorth >= asset.requiredNetWorth;
              const meetsReputation = !asset.requiredReputation || state.reputation >= asset.requiredReputation;
              const isPurchasable = meetsNetWorth && meetsReputation;

              return (
                <div key={asset.id} className={`bg-white p-4 rounded-2xl shadow-sm border ${isOwned ? 'border-orange-200 bg-orange-50/20' : 'border-stone-200'}`}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-stone-800 text-base flex items-center gap-2">
                        {getTabIcon(activeTab)} {asset.name}
                      </h3>
                      <p className="text-stone-400 text-xs mt-0.5 italic">{asset.description}</p>
                    </div>
                    {isOwned && (
                      <div className="bg-orange-100 text-orange-800 px-2 py-0.5 rounded text-[10px] uppercase font-bold flex items-center gap-1 border border-orange-200 shadow-sm">
                        <Award size={12}/> Owned
                      </div>
                    )}
                  </div>

                  {/* Requirements Alerts */}
                  {!isOwned && (!meetsNetWorth || !meetsReputation) && (
                    <div className="bg-stone-50 border border-stone-200 p-2 text-[11px] font-medium text-stone-500 rounded-lg mb-3">
                      <span className="text-orange-600 font-bold block mb-0.5">⚠️ Requirements Locked:</span>
                      {!meetsNetWorth && `- Needs Net Worth: ${formatCurrency(asset.requiredNetWorth!)}\n`}
                      {!meetsReputation && `- Needs Reputation: ${asset.requiredReputation!}`}
                    </div>
                  )}

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-3 bg-stone-50 border border-stone-100 p-3 rounded-xl mb-4 text-xs">
                    <div>
                      <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Benefit yielded</span>
                      <span className="font-bold text-stone-800 flex items-center gap-1">
                        <TrendingUp size={12} className="text-green-600" /> {asset.bonusDesc}
                      </span>
                    </div>

                    {asset.maintenanceCost && asset.maintenanceCost > 0 ? (
                      <div>
                        <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Maintenance Cost</span>
                        <span className="font-bold text-red-600 block">
                          -{formatCurrency(asset.maintenanceCost)} /day
                        </span>
                      </div>
                    ) : (
                      <div>
                        <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Maintenance</span>
                        <span className="text-stone-400 font-bold">Free</span>
                      </div>
                    )}
                  </div>

                  {isOwned ? (
                    <div className="flex justify-between items-center bg-stone-50 border border-stone-200 p-3 rounded-xl">
                      <div>
                        <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-0.5">Liquid Resale Value</span>
                        <span className="font-bold text-[#C2410C] font-mono text-sm">
                          {formatCurrency(Math.floor(asset.cost * (asset.resaleValuePercent || 0.6)))}
                        </span>
                        <span className="text-[8px] text-stone-400 block font-medium">({Math.round((asset.resaleValuePercent || 0.6) * 100)}% valuation)</span>
                      </div>
                      <button
                        onClick={() => {
                          if (confirm(`Do you wish to liquidate and sell your "${asset.name}" for ${formatCurrency(Math.floor(asset.cost * (asset.resaleValuePercent || 0.6)))}?`)) {
                            sellAsset(asset.id);
                          }
                        }}
                        className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        Liquidate (Sell)
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => buyAsset(asset)}
                      disabled={!canAfford || !isPurchasable}
                      className={`w-full font-bold py-3 rounded-xl transition-all flex justify-center items-center gap-2 text-sm shadow-sm cursor-pointer
                        ${canAfford && isPurchasable
                          ? 'bg-stone-800 text-white hover:bg-stone-900 active:scale-95' 
                          : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'}`}
                    >
                      Acquire for {formatCurrency(asset.cost)}
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
