import { Text, View } from 'react-native';

import type { StatusItem } from '@/services/home/home.types';

import { StatusCard } from './StatusCard';

type Props = {
  items: StatusItem[];
  onPressItem?: (id: string) => void;
};

export function AtAGlance({ items, onPressItem }: Props) {
  return (
    <View className="mb-6">
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-lg font-semibold text-white">At a Glance</Text>
        <Text className="text-xs font-semibold uppercase tracking-wider text-muted">
          Live status
        </Text>
      </View>
      <View className="gap-3 rounded-3xl bg-card p-4">
        {items.map((item) => (
          <StatusCard
            key={item.id}
            item={item}
            onPress={() => onPressItem?.(item.id)}
          />
        ))}
      </View>
    </View>
  );
}
