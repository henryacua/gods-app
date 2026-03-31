import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

export type NewsCategory =
  | 'premium_event'
  | 'building_update'
  | 'new_feature'
  | 'management'
  | 'life_at_sanctuary'
  | 'billing';

export type NewsItem = {
  id: string;
  category: NewsCategory;
  categoryLabel: string;
  date: string;
  title: string;
  description: string;
  ctaLabel: string;
  featured?: boolean;
  authorAvatars?: string[];
  authorLabel?: string;
};

type Props = {
  item: NewsItem;
  onPress?: () => void;
};

export function FeaturedNewsCard({ item, onPress }: Props) {
  return (
    <Pressable onPress={onPress} className="mb-5 overflow-hidden rounded-3xl">
      <LinearGradient
        colors={['#1A2A3A', '#0D1B2A', '#0A0A0F']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="p-5"
        style={{ minHeight: 340 }}
      >
        <View className="mb-auto flex-row items-center gap-3">
          <View className="rounded-full bg-white/10 px-3 py-1.5">
            <Text
              className="text-[10px] font-bold uppercase"
              style={{ color: theme.colors.accent }}
            >
              {item.categoryLabel}
            </Text>
          </View>
          <Text className="text-[10px] font-medium uppercase tracking-wider text-muted">
            {item.date}
          </Text>
        </View>

        <View className="mt-auto">
          <Text className="mb-3 text-2xl font-bold leading-8 text-white">
            {item.title}
          </Text>
          <Text className="mb-4 text-sm leading-5 text-muted">
            {item.description}
          </Text>
          <View className="flex-row items-center gap-1.5">
            <Text
              className="text-sm font-semibold"
              style={{ color: theme.colors.accent }}
            >
              {item.ctaLabel}
            </Text>
            <Ionicons
              name="arrow-forward"
              size={16}
              color={theme.colors.accent}
            />
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  );
}
