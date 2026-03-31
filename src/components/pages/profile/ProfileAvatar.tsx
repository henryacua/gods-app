import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  onPressEdit?: () => void;
};

export function ProfileAvatar({ onPressEdit }: Props) {
  return (
    <View className="mb-5 items-center">
      <View className="relative">
        <View
          className="size-28 items-center justify-center rounded-full"
          style={{ borderWidth: 2, borderColor: theme.colors.border }}
        >
          <View className="size-24 items-center justify-center rounded-full bg-card">
            <Ionicons
              name="person"
              size={48}
              color={theme.colors.textSecondary}
            />
          </View>
        </View>
        <Pressable
          onPress={onPressEdit}
          accessibilityRole="button"
          accessibilityLabel="Edit profile picture"
          className="absolute bottom-0 right-0 size-8 items-center justify-center rounded-full"
          style={{ backgroundColor: theme.colors.accent }}
        >
          <Ionicons name="pencil" size={14} color="#000" />
        </Pressable>
      </View>
    </View>
  );
}
