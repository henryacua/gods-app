import { useCallback, useEffect, useMemo, useState } from 'react';

import { homeService } from '@/services/home/home.service';
import type {
  Greeting,
  NewsItem,
  QuickAction,
  StatusItem,
} from '@/services/home/home.types';
import { useAuthStore } from '@/stores/auth/useAuthStore';

export interface HomeDataState {
  greeting: Greeting;
  statusItems: StatusItem[];
  news: NewsItem[];
  quickActions: QuickAction[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useHomeData(): HomeDataState {
  const decoded = useAuthStore((s) => s.decodedToken);
  const greeting = useMemo(() => homeService.getGreeting(decoded), [decoded]);

  const [statusItems, setStatusItems] = useState<StatusItem[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const quickActions = useMemo(() => homeService.getQuickActions(), []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [s, n] = await Promise.all([
        homeService.getStatusItems(),
        homeService.getLatestNews(),
      ]);
      setStatusItems(s);
      setNews(n);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load home data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh().catch(() => {});
  }, [refresh]);

  return {
    greeting,
    statusItems,
    news,
    quickActions,
    loading,
    error,
    refresh,
  };
}
