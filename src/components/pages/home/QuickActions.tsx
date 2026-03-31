import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';
import type { QuickAction } from '@/services/home/home.types';

type Props = {
  actions: QuickAction[];
  onPressAction?: (id: string) => void;
};

const iconFor = (icon: QuickAction['icon']) => {
  switch (icon) {
    case 'user-plus':
      return 'person-add-outline' as const;
    case 'headset':
      return 'headset-outline' as const;
    default:
      return 'ellipse-outline' as const;
  }
};

const colorFor = (tone: QuickAction['tone']) =>
  tone === 'cyan' ? theme.colors.accent : theme.colors.purple;

export function QuickActions({ actions, onPressAction }: Props) {
  return (
    <View className="mb-6 flex-row gap-3">
      {actions.map((a) => (
        <Pressable
          key={a.id}
          onPress={() => onPressAction?.(a.id)}
          accessibilityRole="button"
          accessibilityLabel={a.title}
          className="flex-1 rounded-3xl bg-card p-4"
        >
          <View className="mb-3 size-10 items-center justify-center rounded-2xl bg-black/30">
            <Ionicons
              name={iconFor(a.icon)}
              size={22}
              color={colorFor(a.tone)}
            />
          </View>
          <Text className="mb-1 text-base font-semibold text-white">
            {a.title}
          </Text>
          <Text className="text-sm text-muted">{a.subtitle}</Text>
        </Pressable>
      ))}
    </View>
  );
}
