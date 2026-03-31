import { useCallback, useEffect, useMemo, useState } from 'react';

import { newsService } from '@/services/news/news.service';
import type { NewsArticle } from '@/types/news.types';

const CATEGORIES = [
  'All',
  'Events',
  'Updates',
  'Features',
  'Billing',
  'Community',
] as const;

const CATEGORY_MAP: Record<string, string[]> = {
  Events: ['premium_event'],
  Updates: ['building_update', 'management'],
  Features: ['new_feature'],
  Billing: ['billing'],
  Community: ['life_at_sanctuary'],
};

export function useNewsData() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await newsService.getArticles();
      setArticles(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh().catch(() => {});
  }, [refresh]);

  const featured = useMemo(() => articles.find((a) => a.featured), [articles]);

  const filteredArticles = useMemo(() => {
    const nonFeatured = articles.filter((a) => !a.featured);
    if (selectedCategory === 'All') return nonFeatured;
    return nonFeatured.filter((a) =>
      CATEGORY_MAP[selectedCategory]?.includes(a.category),
    );
  }, [articles, selectedCategory]);

  return {
    categories: CATEGORIES as unknown as string[],
    selectedCategory,
    setSelectedCategory,
    featured,
    filteredArticles,
    loading,
    refresh,
  };
}
