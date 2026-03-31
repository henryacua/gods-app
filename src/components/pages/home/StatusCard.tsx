import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';
import type { StatusItem } from '@/services/home/home.types';

type Props = {
  item: StatusItem;
  onPress?: () => void;
};

const toneColor = (tone: StatusItem['tone']) => {
  switch (tone) {
    case 'teal':
      return theme.colors.accent;
    case 'purple':
      return theme.colors.purple;
    case 'red':
      return theme.colors.red;
    default:
      return theme.colors.textSecondary;
  }
};

const iconFor = (icon: StatusItem['icon']) => {
  switch (icon) {
    case 'package':
      return 'cube-outline' as const;
    case 'dumbbell':
      return 'barbell-outline' as const;
    case 'wrench':
      return 'construct-outline' as const;
    default:
      return 'ellipse-outline' as const;
  }
};

export function StatusCard({ item, onPress }: Props) {
  const color = toneColor(item.tone);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="flex-row items-center rounded-2xl bg-black/20 px-4 py-3"
    >
      <View
        className="mr-3 size-10 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${color}22` }}
      >
        <Ionicons name={iconFor(item.icon)} size={22} color={color} />
      </View>
      <View className="flex-1">
        <Text className="text-base font-medium text-white">{item.title}</Text>
        <Text className="text-sm text-muted">{item.subtitle}</Text>
      </View>
      <Ionicons
        name="chevron-forward"
        size={20}
        color={theme.colors.textSecondary}
      />
    </Pressable>
  );
}
