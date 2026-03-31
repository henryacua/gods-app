import { Text, View } from 'react-native';

import { ActiveActivityItem, type ActivityEntry } from './ActiveActivityItem';

type Props = {
  entries: ActivityEntry[];
  onPressEntry?: (entry: ActivityEntry) => void;
};

export function ActiveActivityList({ entries, onPressEntry }: Props) {
  return (
    <View className="mb-6">
      <Text className="mb-1 text-2xl font-bold text-white">
        Active Activity
      </Text>
      <Text className="mb-4 text-sm text-muted">
        Real-time tracking of your pending requirements.
      </Text>

      {entries.map((entry) => (
        <ActiveActivityItem
          key={entry.id}
          entry={entry}
          onPress={() => onPressEntry?.(entry)}
        />
      ))}
    </View>
  );
}
