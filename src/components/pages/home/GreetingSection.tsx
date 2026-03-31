import { Text, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  salutation: string;
  headline: string;
};

export function GreetingSection({ salutation, headline }: Props) {
  return (
    <View className="mb-6">
      <Text className="mb-1 text-base text-muted">{salutation}</Text>
      <Text
        className="text-3xl font-bold"
        style={{ color: theme.colors.textPrimary }}
      >
        {headline}
      </Text>
    </View>
  );
}
