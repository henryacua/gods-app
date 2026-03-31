import { useCallback, useState } from 'react';
import { RefreshControl, ScrollView } from 'react-native';

import { CategoryChips } from '@/components/pages/news/CategoryChips';
import {
  FeaturedNewsCard,
  type NewsItem,
} from '@/components/pages/news/FeaturedNewsCard';
import { NewsCard } from '@/components/pages/news/NewsCard';
import { NewsHeader } from '@/components/pages/news/NewsHeader';
import { SubmitAnnouncementCard } from '@/components/pages/news/SubmitAnnouncementCard';
import { TabScreen } from '@/components/ui/TabScreen';
import { theme } from '@/constants/theme';

const CATEGORIES = [
  'All',
  'Events',
  'Updates',
  'Features',
  'Billing',
  'Community',
];

const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    category: 'premium_event',
    categoryLabel: 'Premium Event',
    date: 'Oct 24, 2023',
    title: 'Rooftop Jazz Night: A Private Resident Showcase',
    description:
      'Experience an evening of live music and curated cocktails at the Sky Lounge. RSVP is now open for all residents and their guests.',
    ctaLabel: 'Read Announcement',
    featured: true,
  },
  {
    id: '2',
    category: 'building_update',
    categoryLabel: 'Building Update',
    date: 'Oct 22, 2023',
    title: 'Lobby Refurbishment Schedule',
    description:
      'Phase two of our main lobby aesthetic upgrade begins this Monday. Temporary access routes will be marked clearly...',
    ctaLabel: 'Full Details',
  },
  {
    id: '3',
    category: 'new_feature',
    categoryLabel: 'New Feature',
    date: 'Oct 20, 2023',
    title: 'Smart Energy Monitoring Is Now Live',
    description:
      'Residents can now track real-time utility consumption directly from the Super App dashboard. Optimize your footprint...',
    ctaLabel: 'Update App',
  },
  {
    id: '4',
    category: 'management',
    categoryLabel: 'Management',
    date: 'Oct 18, 2023',
    title: 'New Recycling Policy for Q4',
    description:
      'To align with our sustainability goals, we are introducing new composting bins in all waste disposal areas. Please review the updated guidelines to ensure correct sorting.',
    ctaLabel: '',
    authorAvatars: ['JS', 'MT'],
    authorLabel: 'By Facility Management',
  },
  {
    id: '5',
    category: 'life_at_sanctuary',
    categoryLabel: 'Life at Sanctuary',
    date: 'Oct 15, 2023',
    title: 'Resident Spotlight: The Artisan Market',
    description:
      "Last weekend's internal market was a huge success. Meet the creators living right next door and see what they made...",
    ctaLabel: 'Read Story',
  },
  {
    id: '6',
    category: 'billing',
    categoryLabel: 'Billing',
    date: 'Oct 12, 2023',
    title: 'Simplified Rent Payments via Crypto',
    description:
      'We now support USDC and BTC for all rent and amenity fees. Seamlessly connect your wallet through the secure gateway...',
    ctaLabel: 'Learn More',
  },
];

export default function NewsTab() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  }, []);

  const featured = MOCK_NEWS.find((n) => n.featured);
  const articles = MOCK_NEWS.filter((n) => !n.featured);

  const filteredArticles =
    selectedCategory === 'All'
      ? articles
      : articles.filter((a) => {
          const map: Record<string, string[]> = {
            Events: ['premium_event'],
            Updates: ['building_update', 'management'],
            Features: ['new_feature'],
            Billing: ['billing'],
            Community: ['life_at_sanctuary'],
          };
          return map[selectedCategory]?.includes(a.category);
        });

  return (
    <TabScreen>
      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.accent}
          />
        }
      >
        <NewsHeader />
        <CategoryChips
          categories={CATEGORIES}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {featured && <FeaturedNewsCard item={featured} />}

        {filteredArticles.map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}

        <SubmitAnnouncementCard />
      </ScrollView>
    </TabScreen>
  );
}
