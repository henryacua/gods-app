import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView } from 'react-native';

import { type ActivityEntry } from '@/components/pages/requests/ActiveActivityItem';
import { ActiveActivityList } from '@/components/pages/requests/ActiveActivityList';
import { RequestFormCard } from '@/components/pages/requests/RequestFormCard';
import { RequestsHeader } from '@/components/pages/requests/RequestsHeader';
import { TabScreen } from '@/components/ui/TabScreen';
import { theme } from '@/constants/theme';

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

export default function RequestsTab() {
  return (
    <TabScreen>
      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <RequestsHeader />
        <RequestFormCard type="maintenance" />
        <RequestFormCard type="move_permit" />
        <RequestFormCard type="inquiry" />
        <ActiveActivityList entries={MOCK_ACTIVITY} />
      </ScrollView>

      <Pressable
        className="absolute bottom-6 right-6 size-14 items-center justify-center rounded-full"
        style={{ backgroundColor: theme.colors.accent }}
        accessibilityRole="button"
        accessibilityLabel="New request"
      >
        <Ionicons name="add" size={28} color="#000" />
      </Pressable>
    </TabScreen>
  );
}
