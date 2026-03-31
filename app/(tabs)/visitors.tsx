import { ScrollView } from 'react-native';

import { AuthorizeVisitorForm } from '@/components/pages/visitors/AuthorizeVisitorForm';
import { MonthlyLimitCard } from '@/components/pages/visitors/MonthlyLimitCard';
import { type AccessEntry } from '@/components/pages/visitors/RecentAccessItem';
import { RecentAccessList } from '@/components/pages/visitors/RecentAccessList';
import { VisitorHeader } from '@/components/pages/visitors/VisitorHeader';
import { TabScreen } from '@/components/ui/TabScreen';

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

export default function VisitorsTab() {
  return (
    <TabScreen>
      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <VisitorHeader />
        <AuthorizeVisitorForm />
        <RecentAccessList entries={MOCK_ENTRIES} />
        <MonthlyLimitCard used={12} total={20} />
      </ScrollView>
    </TabScreen>
  );
}
