import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  title: string;
  subtitle?: string;
  trailing?: React.ReactNode;
  trailingText?: string;
  showChevron?: boolean;
  onPress?: () => void;
};

export function ListItem({
  icon,
  iconColor = theme.colors.accent,
  title,
  subtitle,
  trailing,
  trailingText,
  showChevron = true,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="flex-row items-center rounded-2xl bg-card px-4 py-3.5"
    >
      <View
        className="mr-3 size-11 items-center justify-center rounded-full"
        style={{ backgroundColor: `${iconColor}15` }}
      >
        <Ionicons name={icon} size={22} color={iconColor} />
      </View>
      <View className="flex-1">
        <Text className="text-sm font-semibold text-white">{title}</Text>
        {subtitle ? (
          <Text className="mt-0.5 text-xs text-muted">{subtitle}</Text>
        ) : null}
      </View>
      {trailing}
      {trailingText ? (
        <Text className="mr-2 text-xs text-muted">{trailingText}</Text>
      ) : null}
      {showChevron && (
        <Ionicons
          name="chevron-forward"
          size={18}
          color={theme.colors.textSecondary}
        />
      )}
    </Pressable>
  );
}
