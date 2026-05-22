import { LeaseProperty } from '../types';

export const LEASE_PROPERTIES: LeaseProperty[] = [
  {
    id: 'lease_village_shop',
    name: 'Small Village Bazaar Stall',
    locationType: 'Village',
    deposit: 1200,
    dailyRent: 20,
    suitableBusinessTypes: ['b_tea', 'b_puchka', 'b_cycle', 'b_kirana', 'b_tailor'],
    icon: 'Store',
    description: 'A modest open wooden stall space in the village central bazaar.'
  },
  {
    id: 'lease_town_shop',
    name: 'Town Commercial Shutter',
    locationType: 'Town',
    deposit: 15000,
    dailyRent: 150,
    suitableBusinessTypes: ['b_mobile', 'b_sweet', 'b_coaching', 'b_restaurant', 'b_pharmacy', 'b_kirana'],
    icon: 'Grid',
    description: 'A robust brick storefront shutter with power hookups in the town high street.'
  },
  {
    id: 'lease_city_space',
    name: 'City Mall Premium Spot',
    locationType: 'City',
    deposit: 100000,
    dailyRent: 1000,
    suitableBusinessTypes: ['b_supermarket', 'b_hotel', 'b_mobile', 'b_restaurant'],
    icon: 'Building',
    description: 'A modern air-conditioned retail showroom block with floor-to-ceiling glass windows.'
  },
  {
    id: 'lease_commercial_land',
    name: 'Highways Commercial Lease',
    locationType: 'Town',
    deposit: 250000,
    dailyRent: 2500,
    suitableBusinessTypes: ['b_petrol_pump', 'b_construction'],
    icon: 'Fuel',
    description: 'Fenced commercial roadside land along the highway with commercial zoning.'
  }
];
