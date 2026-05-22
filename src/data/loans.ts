import { BankLoan } from '../types';

export const LOANS: BankLoan[] = [
  {
    id: 'loan_small',
    name: 'Small Business Loan',
    maxAmount: 50000,
    interestRate: 0.10,
    durationDays: 30,
    reqReputation: 50
  },
  {
    id: 'loan_vehicle',
    name: 'Vehicle Purchase Finance',
    maxAmount: 250000,
    interestRate: 0.14,
    durationDays: 60,
    reqReputation: 300
  },
  {
    id: 'loan_prop',
    name: 'Commercial Land Mortgage',
    maxAmount: 3500000,
    interestRate: 0.18,
    durationDays: 90,
    reqReputation: 1200
  }
];
