import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

type MenuItem = {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  title: string;
  subtitle?: string;
  trailing?: string;
  onPress?: () => void;
};

type Props = {
  title: string;
  items: MenuItem[];
};

export function ProfileMenuSection({ title, items }: Props) {
  return (
    <View className="mb-6">
      <Text className="mb-3 text-[10px] font-bold uppercase tracking-widest text-muted">
        {title}
      </Text>
      <View className="gap-2">
        {items.map((item) => (
          <Pressable
            key={item.id}
            onPress={item.onPress}
            accessibilityRole="button"
            className="flex-row items-center rounded-2xl bg-card px-4 py-3.5"
          >
            <View
              className="mr-3 size-10 items-center justify-center rounded-xl"
              style={{
                backgroundColor: `${item.iconColor ?? theme.colors.accent}15`,
              }}
            >
              <Ionicons
                name={item.icon}
                size={20}
                color={item.iconColor ?? theme.colors.accent}
              />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-semibold text-white">
                {item.title}
              </Text>
              {item.subtitle ? (
                <Text className="mt-0.5 text-xs text-muted">
                  {item.subtitle}
                </Text>
              ) : null}
            </View>
            {item.trailing ? (
              <Text className="mr-2 text-xs text-muted">{item.trailing}</Text>
            ) : null}
            <Ionicons
              name="chevron-forward"
              size={18}
              color={theme.colors.textSecondary}
            />
          </Pressable>
        ))}
      </View>
    </View>
  );
}
