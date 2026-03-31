import type { DecodedToken } from '@/types/auth.types';

export type StatusTone = 'teal' | 'purple' | 'red';

export interface StatusItem {
  id: string;
  title: string;
  subtitle: string;
  tone: StatusTone;
  icon: 'package' | 'dumbbell' | 'wrench';
}

export interface NewsItem {
  id: string;
  tag: string;
  title: string;
  imageUri: string;
}

export interface QuickAction {
  id: string;
  title: string;
  subtitle: string;
  icon: 'user-plus' | 'headset';
  tone: 'cyan' | 'purple';
}

export interface Greeting {
  salutation: string;
  headline: string;
}

/** Contract for swapping mock implementation with GraphQL later. */
export interface HomeDataPort {
  getStatusItems(): Promise<StatusItem[]>;
  getLatestNews(): Promise<NewsItem[]>;
  getQuickActions(): QuickAction[];
  getGreeting(decoded: DecodedToken | null): Greeting;
}
