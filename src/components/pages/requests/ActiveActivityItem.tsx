import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

export type ActivityStatus = 'processing' | 'approved' | 'rejected';

export type ActivityEntry = {
  id: string;
  title: string;
  requestId: string;
  category: string;
  status: ActivityStatus;
  statusDetail: { label: string; value: string };
  icon: keyof typeof Ionicons.glyphMap;
};

const statusColors: Record<ActivityStatus, string> = {
  processing: theme.colors.accent,
  approved: theme.colors.accent,
  rejected: theme.colors.red,
};

type Props = {
  entry: ActivityEntry;
  onPress?: () => void;
};

export function ActiveActivityItem({ entry, onPress }: Props) {
  const color = statusColors[entry.status];

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="mb-3 flex-row items-center rounded-2xl bg-card p-4"
    >
      <View
        className="mr-3 size-11 items-center justify-center rounded-full"
        style={{ backgroundColor: `${color}15` }}
      >
        <Ionicons name={entry.icon} size={22} color={color} />
      </View>

      <View className="flex-1">
        <Text className="text-sm font-semibold text-white">{entry.title}</Text>
        <Text className="mt-0.5 text-xs text-muted">
          ID: {entry.requestId} • {entry.category}
        </Text>

        <View className="mt-2 flex-row gap-6">
          <View>
            <Text className="text-[9px] font-bold uppercase tracking-wider text-muted">
              Status
            </Text>
            <View className="mt-0.5 flex-row items-center gap-1">
              <View
                className="size-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              <Text
                className="text-xs font-medium capitalize"
                style={{ color }}
              >
                {entry.status}
              </Text>
            </View>
          </View>
          <View>
            <Text className="text-[9px] font-bold uppercase tracking-wider text-muted">
              {entry.statusDetail.label}
            </Text>
            <Text className="mt-0.5 text-xs text-white">
              {entry.statusDetail.value}
            </Text>
          </View>
        </View>
      </View>

      <Ionicons
        name="chevron-forward"
        size={18}
        color={theme.colors.textSecondary}
      />
    </Pressable>
  );
}
