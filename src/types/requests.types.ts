import type { Ionicons } from '@expo/vector-icons';

export type ActivityStatus = 'processing' | 'approved' | 'rejected';

export interface ActivityEntry {
  id: string;
  title: string;
  requestId: string;
  category: string;
  status: ActivityStatus;
  statusDetail: { label: string; value: string };
  icon: keyof typeof Ionicons.glyphMap;
}
