import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  onPressMenu?: () => void;
  onPressNotifications?: () => void;
};

export function ProfileHeader({ onPressMenu, onPressNotifications }: Props) {
  return (
    <View className="mb-6 flex-row items-center justify-between px-1">
      <Pressable
        onPress={onPressMenu}
        accessibilityRole="button"
        accessibilityLabel="Menu"
      >
        <Ionicons name="menu" size={24} color={theme.colors.textPrimary} />
      </Pressable>
      <Text
        className="text-base font-bold uppercase tracking-[4px]"
        style={{ color: theme.colors.accent }}
      >
        Obsidian
      </Text>
      <Pressable
        onPress={onPressNotifications}
        accessibilityRole="button"
        accessibilityLabel="Notifications"
      >
        <Ionicons
          name="notifications"
          size={22}
          style={{ color: theme.colors.accent }}
        />
      </Pressable>
    </View>
  );
}
