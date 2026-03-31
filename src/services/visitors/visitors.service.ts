import type { AccessEntry, MonthlyLimit } from '@/types/visitors.types';

const MOCK_ENTRIES: AccessEntry[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    status: 'active',
    dateTime: 'Today, 18:30',
    detail: 'Entry Gate 2',
    icon: 'person-circle-outline',
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    status: 'used',
    dateTime: 'Yesterday, 14:15',
    detail: 'Checked Out',
    icon: 'time-outline',
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    status: 'expired',
    dateTime: 'Oct 12, 09:00',
    detail: 'No Entry',
    icon: 'person-outline',
  },
];

const MOCK_LIMIT: MonthlyLimit = { used: 12, total: 20 };

export const visitorsService = {
  async getRecentAccess(): Promise<AccessEntry[]> {
    return MOCK_ENTRIES;
  },
  async getMonthlyLimit(): Promise<MonthlyLimit> {
    return MOCK_LIMIT;
  },
};
