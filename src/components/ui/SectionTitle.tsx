import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function SectionTitle({
  title,
  subtitle,
  actionLabel,
  onAction,
}: Props) {
  return (
    <View className="mb-3">
      <View className="flex-row items-center justify-between">
        <Text className="text-lg font-bold text-white">{title}</Text>
        {actionLabel ? (
          <Pressable onPress={onAction}>
            <Text
              className="text-sm font-medium"
              style={{ color: theme.colors.accent }}
            >
              {actionLabel}
            </Text>
          </Pressable>
        ) : null}
      </View>
      {subtitle ? (
        <Text className="mt-1 text-sm text-muted">{subtitle}</Text>
      ) : null}
    </View>
  );
}
