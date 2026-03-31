import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

import { type AccessEntry, RecentAccessItem } from './RecentAccessItem';

type Props = {
  entries: AccessEntry[];
  onViewAll?: () => void;
  onPressEntry?: (entry: AccessEntry) => void;
};

export function RecentAccessList({ entries, onViewAll, onPressEntry }: Props) {
  return (
    <View className="mb-5">
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-lg font-bold text-white">Recent Access</Text>
        <Pressable onPress={onViewAll}>
          <Text
            className="text-sm font-medium"
            style={{ color: theme.colors.accent }}
          >
            View All
          </Text>
        </Pressable>
      </View>
      <View className="gap-3">
        {entries.map((entry) => (
          <RecentAccessItem
            key={entry.id}
            entry={entry}
            onPress={() => onPressEntry?.(entry)}
          />
        ))}
      </View>
    </View>
  );
}
