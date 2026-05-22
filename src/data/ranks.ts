import { Rank } from '../types';

export const RANKS: Rank[] = [
  { name: 'Poor Village Boy', minNetWorth: -Infinity, icon: 'Smile' },
  { name: 'Student / Worker', minNetWorth: 10000, icon: 'Users' },
  { name: 'Skilled Tradesman', minNetWorth: 50000, icon: 'ShieldCheck' },
  { name: 'Small Shop Owner', minNetWorth: 150000, icon: 'Store' },
  { name: 'Village Land Owner', minNetWorth: 500000, icon: 'Trees' },
  { name: 'Town Businessman', minNetWorth: 1500000, icon: 'Briefcase' },
  { name: 'Smart Property Investor', minNetWorth: 5000000, icon: 'Coins' },
  { name: 'Town Crorepati', minNetWorth: 10000000, icon: 'Award' },
  { name: 'Crorepati Tycoon', minNetWorth: 100000000, icon: 'Award' },
  { name: 'Business Emperor', minNetWorth: 1000000000, icon: 'Zap' }
];
