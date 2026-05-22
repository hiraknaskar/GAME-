import { Land } from '../types';

export const LANDS: Land[] = [
  {
    id: 'l_farm',
    name: 'Village Farmland',
    locationType: 'Village',
    basePrice: 20000,
    growthRate: 0.02,
    riskLevel: 0.05,
    description: 'Fertile mud soil suited for rice crops and dairy barns.',
    suitableUpgrades: ['lu_borewell', 'lu_tractor', 'lu_greenhouse', 'lu_farming']
  },
  {
    id: 'l_pond',
    name: 'Pond Land',
    locationType: 'Village',
    basePrice: 35000,
    growthRate: 0.03,
    riskLevel: 0.08,
    description: 'Natural muddy wetland hollow ideal for commercial sweetwater fisheries.',
    suitableUpgrades: ['lu_cleaning', 'lu_feed_system', 'lu_fish_farming']
  },
  {
    id: 'l_road',
    name: 'Roadside Plot',
    locationType: 'Village',
    basePrice: 65000,
    growthRate: 0.06,
    riskLevel: 0.12,
    description: 'Valuable frontage along the State Highway. Excellent for fuel dealerships or stores.',
    suitableUpgrades: ['lu_small_shop', 'lu_petrol_pump_site']
  },
  {
    id: 'l_town',
    name: 'Town Shop Plot',
    locationType: 'Town',
    basePrice: 150000,
    growthRate: 0.07,
    riskLevel: 0.15,
    description: 'High retail footfall land located right opposite the Town Bus stand.',
    suitableUpgrades: ['lu_small_shop', 'lu_market_complex']
  },
  {
    id: 'l_comm',
    name: 'City Commercial Land',
    locationType: 'City',
    basePrice: 1200000,
    growthRate: 0.09,
    riskLevel: 0.20,
    description: 'Premium zoning in the city commercial block, perfect for complexes and hubs.',
    suitableUpgrades: ['lu_market_complex', 'lu_warehouse_site', 'lu_hotel_site']
  },
  {
    id: 'l_apt',
    name: 'Industrial/Factory Plot',
    locationType: 'City',
    basePrice: 3200000,
    growthRate: 0.08,
    riskLevel: 0.22,
    description: 'Large land layout suited for setting up steel sheds and manufacturing factories.',
    suitableUpgrades: ['lu_factory_shed']
  }
];
