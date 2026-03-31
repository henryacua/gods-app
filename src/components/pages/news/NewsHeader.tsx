import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  onPressSettings?: () => void;
};

export function NewsHeader({ onPressSettings }: Props) {
  return (
    <View className="mb-5">
      <View className="mb-5 flex-row items-center justify-between">
        <View className="flex-row items-center gap-3">
          <View className="size-10 items-center justify-center rounded-full bg-card">
            <Ionicons name="earth" size={20} color={theme.colors.accent} />
          </View>
          <Text className="text-lg font-bold text-white">Welcome Home</Text>
        </View>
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
      </View>

      <Text
        className="mb-1 text-xs font-bold uppercase tracking-widest"
        style={{ color: theme.colors.accent }}
      >
        Community Hub
      </Text>
      <Text className="mb-2 text-3xl font-bold text-white">
        News &{'\n'}Announcements
      </Text>
      <Text className="text-sm leading-5 text-muted">
        Stay connected with the latest updates, event highlights, and building
        notices curated for your lifestyle.
      </Text>
    </View>
  );
}
