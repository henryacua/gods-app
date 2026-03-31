import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  onPressNotifications?: () => void;
  onPressSettings?: () => void;
};

export function HomeHeader({ onPressNotifications, onPressSettings }: Props) {
  return (
    <View className="mb-6 flex-row items-center justify-between px-1">
      <View className="size-11 items-center justify-center rounded-full bg-card">
        <Ionicons name="person" size={22} color={theme.colors.accent} />
      </View>
      <Text
        className="text-lg font-bold"
        style={{ color: theme.colors.accent }}
      >
        Welcome Home
      </Text>
      <View className="flex-row items-center gap-3">
        <Pressable
          onPress={onPressNotifications}
          accessibilityRole="button"
          accessibilityLabel="Notifications"
          className="relative"
        >
          <Ionicons
            name="notifications-outline"
            size={24}
            color={theme.colors.textPrimary}
          />
          <View
            className="absolute right-0 top-0 size-2 rounded-full"
            style={{ backgroundColor: theme.colors.accent }}
          />
        </Pressable>
        <Pressable
          onPress={onPressSettings}
          accessibilityRole="button"
          accessibilityLabel="Settings"
        >
          <Ionicons
            name="settings-outline"
            size={24}
            color={theme.colors.textPrimary}
          />
        </Pressable>
      </View>
    </View>
  );
}
