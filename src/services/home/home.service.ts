import type {
  Greeting,
  HomeDataPort,
  NewsItem,
  QuickAction,
  StatusItem,
} from '@/services/home/home.types';
import type { DecodedToken } from '@/types/auth.types';

const MOCK_STATUS: StatusItem[] = [
  {
    id: '1',
    title: 'Package Delivered',
    subtitle: 'Lock Box A-12 • 2h ago',
    tone: 'teal',
    icon: 'package',
  },
  {
    id: '2',
    title: 'Gym Reservation',
    subtitle: 'Today • 19:00 - 20:30',
    tone: 'purple',
    icon: 'dumbbell',
  },
  {
    id: '3',
    title: 'AC Maintenance',
    subtitle: 'Request #482 • In Progress',
    tone: 'red',
    icon: 'wrench',
  },
];

const MOCK_NEWS: NewsItem[] = [
  {
    id: 'n1',
    tag: 'COMMUNITY UPDATE',
    title: 'Rooftop Lounge Reopening This Friday',
    imageUri:
      'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
  },
];

const MOCK_QUICK: QuickAction[] = [
  {
    id: 'q1',
    title: 'Authorize Visitor',
    subtitle: 'Instant gate access',
    icon: 'user-plus',
    tone: 'cyan',
  },
  {
    id: 'q2',
    title: 'Contact Lobby',
    subtitle: 'Concierge 24/7',
    icon: 'headset',
    tone: 'purple',
  },
];

function salutationForHour(h: number): string {
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

export const homeService: HomeDataPort = {
  async getStatusItems(): Promise<StatusItem[]> {
    return MOCK_STATUS;
  },

  async getLatestNews(): Promise<NewsItem[]> {
    return MOCK_NEWS;
  },

  getQuickActions(): QuickAction[] {
    return MOCK_QUICK;
  },

  getGreeting(decoded: DecodedToken | null): Greeting {
    const hour = new Date().getHours();
    const local = decoded?.email?.split('@')[0] ?? 'resident';
    const displayName = local.charAt(0).toUpperCase() + local.slice(1);
    return {
      salutation: `${salutationForHour(hour)}, ${displayName}`,
      headline: 'Your Sanctuary',
    };
  },
};
