import type { ActivityEntry } from '@/types/requests.types';

const MOCK_ACTIVITY: ActivityEntry[] = [
  {
    id: '1',
    title: 'Kitchen Faucet Leak',
    requestId: '#REQ-9921',
    category: 'Maintenance',
    status: 'processing',
    statusDetail: { label: 'Estimated', value: 'Tomorrow, 10:00 AM' },
    icon: 'build-outline',
  },
  {
    id: '2',
    title: 'Furniture Delivery Permit',
    requestId: '#PRM-4402',
    category: 'Move Permit',
    status: 'approved',
    statusDetail: { label: 'Validity', value: 'Oct 24, All Day' },
    icon: 'cube-outline',
  },
  {
    id: '3',
    title: 'AC Unit Inspection',
    requestId: '#REQ-8812',
    category: 'Maintenance',
    status: 'rejected',
    statusDetail: { label: 'Reason', value: 'Outside Warranty' },
    icon: 'snow-outline',
  },
];

export const requestsService = {
  async getActiveActivity(): Promise<ActivityEntry[]> {
    return MOCK_ACTIVITY;
  },
};
