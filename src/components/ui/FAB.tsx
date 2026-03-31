import { Ionicons } from '@expo/vector-icons';
import { Pressable } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  icon?: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
};

export function FAB({ icon = 'add', onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      className="absolute bottom-6 right-6 size-14 items-center justify-center rounded-full"
      style={{ backgroundColor: theme.colors.accent }}
      accessibilityRole="button"
      accessibilityLabel="Action button"
    >
      <Ionicons name={icon} size={28} color="#000" />
    </Pressable>
  );
}
