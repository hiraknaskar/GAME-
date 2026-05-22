import { JOBS as ALL_JOBS } from './data/jobs';
import { EDUCATION_COURSES as ALL_EDU } from './data/education';
import { BUSINESSES as ALL_BIZ } from './data/businesses';
import { ASSETS as ALL_ASSETS, HOME_LEVELS as ALL_HOME_LEVELS, HOME_INTERIORS as ALL_HOME_INTERIORS } from './data/assets';
import { LANDS as ALL_LANDS } from './data/lands';
import { LAND_UPGRADES as ALL_LU } from './data/landUpgrades';
import { LOANS as ALL_LOANS } from './data/loans';
import { OPPORTUNITIES as ALL_OPPS } from './data/opportunities';
import { RANKS as ALL_RANKS } from './data/ranks';
import { LEASE_PROPERTIES as ALL_LEASES } from './data/leasedProperties';

export const JOBS = ALL_JOBS;
export const EDUCATION_COURSES = ALL_EDU;
export const BUSINESSES = ALL_BIZ;
export const ASSETS = ALL_ASSETS;
export const HOME_LEVELS = ALL_HOME_LEVELS;
export const HOME_INTERIORS = ALL_HOME_INTERIORS;
export const LANDS = ALL_LANDS;
export const LAND_UPGRADES = ALL_LU;
export const LOANS = ALL_LOANS;
export const OPPORTUNITIES = ALL_OPPS;
export const RANKS = ALL_RANKS;
export const LEASE_PROPERTIES = ALL_LEASES;

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};
