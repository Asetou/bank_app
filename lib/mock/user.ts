// SRS 2.3: User Characteristics - Mock authenticated user session

import { User } from '../types';

export const mockUser: User = {
  id: 'user-1',
  name: 'Panya Ou',
  email: 'panya.ou@example.com',
  phone: '+1 (555) 123-4567',
  accountIds: ['acc-1', 'acc-2', 'acc-3'],
};
