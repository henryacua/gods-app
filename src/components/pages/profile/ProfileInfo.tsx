import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  name: string;
  unit: string;
  residentSince: string;
};

export function ProfileInfo({ name, unit, residentSince }: Props) {
  return (
    <View className="mb-6 items-center">
      <Text className="mb-2 text-2xl font-bold text-white">{name}</Text>
      <View className="mb-1 flex-row items-center gap-1.5">
        <Ionicons
          name="home-outline"
          size={14}
          color={theme.colors.textSecondary}
        />
        <Text className="text-sm text-muted">{unit}</Text>
      </View>
      <View className="flex-row items-center gap-1.5">
        <Ionicons
          name="calendar-outline"
          size={14}
          color={theme.colors.textSecondary}
        />
        <Text className="text-sm text-muted">
          Resident since {residentSince}
        </Text>
      </View>
    </View>
  );
}
