import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

export type AccessStatus = 'active' | 'used' | 'expired';

export type AccessEntry = {
  id: string;
  name: string;
  status: AccessStatus;
  dateTime: string;
  detail: string;
  icon?: keyof typeof Ionicons.glyphMap;
};

const statusConfig: Record<AccessStatus, { label: string; color: string }> = {
  active: { label: 'ACTIVE', color: theme.colors.accent },
  used: { label: 'USED', color: theme.colors.purple },
  expired: { label: 'EXPIRED', color: theme.colors.textSecondary },
};

type Props = {
  entry: AccessEntry;
  onPress?: () => void;
};

export function RecentAccessItem({ entry, onPress }: Props) {
  const config = statusConfig[entry.status];

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="flex-row items-center rounded-2xl bg-card px-4 py-3.5"
    >
      <View
        className="mr-3 size-11 items-center justify-center rounded-full"
        style={{ backgroundColor: `${config.color}18` }}
      >
        <Ionicons
          name={entry.icon ?? 'person-outline'}
          size={22}
          color={config.color}
        />
      </View>
      <View className="flex-1">
        <View className="flex-row items-center justify-between">
          <Text className="text-sm font-semibold text-white">{entry.name}</Text>
          <Text
            className="text-[10px] font-bold uppercase"
            style={{ color: config.color }}
          >
            {config.label}
          </Text>
        </View>
        <Text className="mt-0.5 text-xs text-muted">
          {entry.dateTime} • {entry.detail}
        </Text>
      </View>
      <Ionicons
        name="chevron-forward"
        size={18}
        color={theme.colors.textSecondary}
        style={{ marginLeft: 8 }}
      />
    </Pressable>
  );
}
