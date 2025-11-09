// SRS 3.3: Bill Payments - Mock payee data for testing

import { Payee } from '../types';

export const mockPayees: Payee[] = [
  {
    id: 'payee-1',
    name: 'City Electric & Power',
    accountNumber: '987654321',
    type: 'external',
    category: 'Utilities',
    nickname: 'Electric Bill',
  },
  {
    id: 'payee-2',
    name: 'Metro Water Authority',
    accountNumber: '456789123',
    type: 'external',
    category: 'Utilities',
    nickname: 'Water Bill',
  },
  {
    id: 'payee-3',
    name: 'Internet Services Co',
    accountNumber: '321654987',
    type: 'external',
    category: 'Utilities',
    nickname: 'Internet',
  },
  {
    id: 'payee-4',
    name: 'Property Management LLC',
    accountNumber: '789123456',
    type: 'external',
    category: 'Housing',
    nickname: 'Rent',
  },
  {
    id: 'payee-5',
    name: 'Jane Smith',
    accountNumber: '1000987654321234',
    type: 'internal',
    category: 'Personal',
    nickname: 'Sister',
  },
];
