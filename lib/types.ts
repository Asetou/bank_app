// SRS 2.2: Product Functions - Data models for EasyBank application

export interface Account {
  id: string;
  accountNumber: string;
  type: 'checking' | 'savings' | 'credit';
  balance: number;
  availableBalance: number;
  nickname?: string;
  lastFourDigits: string;
}

export interface Transaction {
  id: string;
  accountId: string;
  date: string;
  description: string;
  amount: number;
  type: 'debit' | 'credit';
  category: string;
  status: 'completed' | 'pending' | 'failed';
  confirmationNumber?: string;
}

export interface Payee {
  id: string;
  name: string;
  accountNumber?: string;
  type: 'internal' | 'external';
  category?: string;
  nickname?: string;
}

export interface BillPayment {
  id: string;
  payeeId: string;
  amount: number;
  scheduledDate: string;
  recurring: boolean;
  frequency?: 'weekly' | 'biweekly' | 'monthly';
  status: 'scheduled' | 'completed' | 'cancelled';
}

export interface Transfer {
  id: string;
  fromAccountId: string;
  toAccountId: string;
  amount: number;
  date: string;
  scheduledDate?: string;
  memo?: string;
  status: 'pending' | 'completed' | 'failed';
  confirmationNumber?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  accountIds: string[];
}
