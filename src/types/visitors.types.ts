import type { Ionicons } from '@expo/vector-icons';

export type AccessStatus = 'active' | 'used' | 'expired';

export interface AccessEntry {
  id: string;
  name: string;
  status: AccessStatus;
  dateTime: string;
  detail: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

export interface MonthlyLimit {
  used: number;
  total: number;
}
