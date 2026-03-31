import { ImageBackground, Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';
import type { NewsItem } from '@/services/home/home.types';

type Props = {
  items: NewsItem[];
  onPressViewAll?: () => void;
  onPressNews?: (id: string) => void;
};

export function LatestNews({ items, onPressViewAll, onPressNews }: Props) {
  const first = items[0];
  if (!first) return null;

  return (
    <View className="mb-8">
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-lg font-semibold text-white">Latest News</Text>
        <Pressable onPress={onPressViewAll} accessibilityRole="button">
          <Text
            style={{ color: theme.colors.accent }}
            className="text-sm font-semibold"
          >
            VIEW ALL
          </Text>
        </Pressable>
      </View>
      <Pressable
        onPress={() => onPressNews?.(first.id)}
        accessibilityRole="button"
        className="overflow-hidden rounded-3xl"
      >
        <ImageBackground
          source={{ uri: first.imageUri }}
          resizeMode="cover"
          className="min-h-[160px] justify-end p-4"
          imageStyle={{ borderRadius: 24 }}
        >
          <View className="rounded-2xl bg-black/50 p-4">
            <Text
              className="mb-1 text-xs font-bold uppercase tracking-wider"
              style={{ color: theme.colors.accent }}
            >
              {first.tag}
            </Text>
            <Text className="text-lg font-bold text-white">{first.title}</Text>
          </View>
        </ImageBackground>
      </Pressable>
    </View>
  );
}
