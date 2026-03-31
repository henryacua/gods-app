import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

import type { NewsItem } from './FeaturedNewsCard';

type Props = {
  item: NewsItem;
  onPress?: () => void;
};

const categoryColors: Record<string, string> = {
  building_update: theme.colors.accent,
  new_feature: theme.colors.accent,
  management: theme.colors.accent,
  life_at_sanctuary: theme.colors.accent,
  billing: theme.colors.textSecondary,
};

const categoryIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
  building_update: 'business-outline',
  new_feature: 'flash-outline',
  management: 'leaf-outline',
  life_at_sanctuary: 'heart-outline',
  billing: 'trending-up-outline',
};

const GRADIENT_MAP: Record<string, [string, string, string]> = {
  new_feature: ['#0D1B2A', '#1A2A3A', '#0A1520'],
  billing: ['#0A1520', '#1A2A3A', '#0D1B2A'],
};
const DEFAULT_GRADIENT: [string, string, string] = [
  '#1A1A2E',
  '#2A2A3E',
  '#1A1A2E',
];

function gradientForCategory(category: string): [string, string, string] {
  return GRADIENT_MAP[category] ?? DEFAULT_GRADIENT;
}

export function NewsCard({ item, onPress }: Props) {
  const accentColor = categoryColors[item.category] ?? theme.colors.accent;
  const icon = categoryIcons[item.category];
  const hasImagePlaceholder = [
    'building_update',
    'life_at_sanctuary',
    'billing',
    'new_feature',
  ].includes(item.category);

  if (item.category === 'management') {
    return (
      <Pressable onPress={onPress} className="mb-5 rounded-3xl bg-card p-5">
        <View className="mb-3 flex-row items-center gap-3">
          <View className="rounded-full bg-white/10 px-3 py-1.5">
            <Text
              className="text-[10px] font-bold uppercase"
              style={{ color: accentColor }}
            >
              {item.categoryLabel}
            </Text>
          </View>
          <Text className="text-[10px] font-medium uppercase tracking-wider text-muted">
            {item.date}
          </Text>
        </View>

        <View className="mb-3 size-12 items-center justify-center rounded-full bg-white/5">
          <Ionicons name="leaf" size={24} color={theme.colors.accent} />
        </View>

        <Text className="mb-2 text-xl font-bold text-white">{item.title}</Text>
        <Text className="mb-4 text-sm leading-5 text-muted">
          {item.description}
        </Text>

        {item.authorAvatars && (
          <View className="flex-row items-center gap-2">
            <View className="flex-row">
              {item.authorAvatars.map((initials, i) => (
                <View
                  key={initials}
                  className="size-7 items-center justify-center rounded-full bg-surface"
                  style={{
                    marginLeft: i > 0 ? -6 : 0,
                    borderWidth: 2,
                    borderColor: theme.colors.card,
                  }}
                >
                  <Text className="text-[9px] font-bold text-white">
                    {initials}
                  </Text>
                </View>
              ))}
            </View>
            {item.authorLabel && (
              <Text className="text-xs italic text-muted">
                {item.authorLabel}
              </Text>
            )}
          </View>
        )}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      className="mb-5 overflow-hidden rounded-3xl bg-card"
    >
      {hasImagePlaceholder && (
        <LinearGradient
          colors={gradientForCategory(item.category)}
          className="h-44 items-center justify-center"
        >
          <Ionicons
            name={icon ?? 'image-outline'}
            size={48}
            color={`${accentColor}40`}
          />
        </LinearGradient>
      )}

      <View className="p-5">
        <View className="mb-2 flex-row items-center gap-3">
          <Text
            className="text-[10px] font-bold uppercase tracking-wider"
            style={{ color: accentColor }}
          >
            {item.categoryLabel}
          </Text>
          <Text className="text-[10px] font-medium uppercase tracking-wider text-muted">
            {item.date}
          </Text>
        </View>

        <Text className="mb-2 text-xl font-bold text-white">{item.title}</Text>
        <Text className="mb-3 text-sm leading-5 text-muted">
          {item.description}
        </Text>

        <View className="flex-row items-center gap-1.5">
          <Text
            className="text-xs font-bold uppercase"
            style={{ color: accentColor }}
          >
            {item.ctaLabel}
          </Text>
          <Ionicons name="open-outline" size={14} color={accentColor} />
        </View>
      </View>
    </Pressable>
  );
}
