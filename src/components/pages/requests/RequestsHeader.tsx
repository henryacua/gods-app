import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  onPressSettings?: () => void;
};

export function RequestsHeader({ onPressSettings }: Props) {
  return (
    <View className="mb-6">
      <View className="mb-5 flex-row items-center justify-between">
        <View className="flex-row items-center gap-3">
          <View className="size-10 items-center justify-center rounded-full bg-card">
            <Ionicons name="construct" size={20} color={theme.colors.accent} />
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

      <Text className="mb-2 text-3xl font-bold text-white">Requests.</Text>
      <Text className="text-sm leading-5 text-muted">
        Curated management for your living space. Submit maintenance, permits,
        or inquiries with effortless precision.
      </Text>
    </View>
  );
}
