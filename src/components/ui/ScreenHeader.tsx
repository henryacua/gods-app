import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  brandLabel?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  sectionLabel?: string;
  title: string;
  description?: string;
  trailing?: React.ReactNode;
  onPressSettings?: () => void;
};

export function ScreenHeader({
  brandLabel = 'Welcome Home',
  icon = 'home',
  sectionLabel,
  title,
  description,
  trailing,
  onPressSettings,
}: Props) {
  return (
    <View className="mb-5">
      <View className="mb-5 flex-row items-center justify-between">
        <View className="flex-row items-center gap-3">
          <View className="size-10 items-center justify-center rounded-full bg-card">
            <Ionicons name={icon} size={20} color={theme.colors.accent} />
          </View>
          <Text className="text-lg font-bold text-white">{brandLabel}</Text>
        </View>
        {trailing ?? (
          <Pressable
            onPress={onPressSettings}
            accessibilityRole="button"
            accessibilityLabel="Settings"
          >
            <Ionicons
              name="settings-outline"
              size={22}
              color={theme.colors.textSecondary}
            />
          </Pressable>
        )}
      </View>

      {sectionLabel ? (
        <Text
          className="mb-1 text-xs font-bold uppercase tracking-widest"
          style={{ color: theme.colors.accent }}
        >
          {sectionLabel}
        </Text>
      ) : null}
      <Text className="mb-2 text-3xl font-bold text-white">{title}</Text>
      {description ? (
        <Text className="text-sm leading-5 text-muted">{description}</Text>
      ) : null}
    </View>
  );
}
