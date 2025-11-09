// SRS 3.1: Account Management - Mock account data for testing

import { Account } from '../types';

export const mockAccounts: Account[] = [
  {
    id: 'acc-1',
    accountNumber: '1000123456781234',
    type: 'checking',
    balance: 5423.67,
    availableBalance: 5423.67,
    nickname: 'Main Checking',
    lastFourDigits: '1234',
  },
  {
    id: 'acc-2',
    accountNumber: '1000123456785678',
    type: 'savings',
    balance: 12850.42,
    availableBalance: 12850.42,
    nickname: 'Emergency Fund',
    lastFourDigits: '5678',
  },
  {
    id: 'acc-3',
    accountNumber: '1000123456789012',
    type: 'credit',
    balance: 1247.89,
    availableBalance: 8752.11, // Credit limit 10000 - balance
    nickname: 'Rewards Card',
    lastFourDigits: '9012',
  },
];

export const DAILY_TRANSFER_LIMIT = 5000;
export const LOW_BALANCE_THRESHOLD = 500;
