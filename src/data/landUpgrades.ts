import { LandUpgrade } from '../types';

export const LAND_UPGRADES: LandUpgrade[] = [
  // Farmland Upgrades
  {
    id: 'lu_borewell',
    landId: 'l_farm',
    name: 'Borewell Irrigation',
    cost: 8000,
    durationDays: 3,
    incomeBonus: 80,
    landValueIncrease: 15,
    icon: 'Droplet',
    description: 'Bore deep into water tables to feed crops and supply water to neighbors.'
  },
  {
    id: 'lu_tractor',
    landId: 'l_farm',
    name: 'Sonalika Tractor',
    cost: 35000,
    durationDays: 1,
    incomeBonus: 320,
    landValueIncrease: 5,
    icon: 'Truck',
    description: 'Rent your manual heavy tractor to neighbor farms for daily tilling.'
  },
  {
    id: 'lu_greenhouse',
    landId: 'l_farm',
    name: 'Hi-Tech Greenhouse',
    cost: 20000,
    durationDays: 7,
    incomeBonus: 220,
    landValueIncrease: 25,
    icon: 'Sun',
    description: 'Grow valuable cash crops year-round in temperature-controlled spaces.'
  },
  {
    id: 'lu_farming',
    landId: 'l_farm',
    name: 'Start Organic Farming',
    cost: 6000,
    durationDays: 2,
    incomeBonus: 70,
    landValueIncrease: 10,
    icon: 'Sprout',
    description: 'Sow premium organic paddy and veggies. Grants restaurant/hotel material discounts (-30%).'
  },

  // Pond Upgrades
  {
    id: 'lu_cleaning',
    landId: 'l_pond',
    name: 'De-silting & Cleaning',
    cost: 5000,
    durationDays: 2,
    incomeBonus: 30,
    landValueIncrease: 20,
    icon: 'Waves',
    description: 'Clear plastic, weeds, and extract deep mud silt to make the sweetwater healthy.'
  },
  {
    id: 'lu_feed_system',
    landId: 'l_pond',
    name: 'Auto Feeding Rings',
    cost: 12000,
    durationDays: 4,
    incomeBonus: 160,
    landValueIncrease: 15,
    icon: 'CircleDot',
    description: 'Timer rings that feed pellets properly, accelerating fish weight gain.'
  },
  {
    id: 'lu_fish_farming',
    landId: 'l_pond',
    name: 'Start Fish Breeding',
    cost: 9000,
    durationDays: 3,
    incomeBonus: 110,
    landValueIncrease: 15,
    icon: 'TrendingUp',
    description: 'Release high-quality Katla/Rohu fingerling seeds. Grants restaurant food discounts (-20%).'
  },

  // Highway / Commercial Upgrades
  {
    id: 'lu_small_shop',
    landId: 'l_road',
    name: 'Build Small Brick Shop',
    cost: 35000,
    durationDays: 8,
    incomeBonus: 250,
    landValueIncrease: 30,
    icon: 'Store',
    description: 'Develop brick masonry storefront locks. Saves rent (becomes 0) if run on this roadside/town land!'
  },
  {
    id: 'lu_market_complex',
    landId: 'l_town',
    name: 'Construct Mini Arcade',
    cost: 150000,
    durationDays: 20,
    incomeBonus: 1500,
    landValueIncrease: 40,
    icon: 'Grid',
    description: 'Four shop shutter arcade. Lease them to town retail brands for high daily rent.'
  },
  {
    id: 'lu_petrol_pump_site',
    landId: 'l_road',
    name: 'Retail Fuel Infrastructure',
    cost: 400000,
    durationDays: 15,
    incomeBonus: 4000,
    landValueIncrease: 50,
    icon: 'Fuel',
    description: 'Slab structural concrete tanks required for Bharat Fuel business eligibility.'
  },
  {
    id: 'lu_warehouse_site',
    landId: 'l_comm',
    name: 'Cargo Storage Shed',
    cost: 220000,
    durationDays: 12,
    incomeBonus: 2400,
    landValueIncrease: 35,
    icon: 'Package',
    description: 'Sturdy steel shed leased to cargo lines. Generates high daily passive rents.'
  },
  {
    id: 'lu_factory_shed',
    landId: 'l_apt',
    name: 'Heavy Industrial Shed',
    cost: 650000,
    durationDays: 25,
    incomeBonus: 6800,
    landValueIncrease: 40,
    icon: 'Factory',
    description: 'High-roof factory building with transformer, ready for cement and software sites.'
  }
];
