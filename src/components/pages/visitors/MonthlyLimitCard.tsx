import { Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { theme } from '@/constants/theme';

type Props = {
  used: number;
  total: number;
};

function ProgressRing({ percentage }: { percentage: number }) {
  const size = 64;
  const strokeWidth = 5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - percentage / 100);

  return (
    <View className="items-center justify-center">
      <Svg
        width={size}
        height={size}
        style={{ transform: [{ rotate: '-90deg' }] }}
      >
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={theme.colors.border}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={theme.colors.accent}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={`${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </Svg>
      <Text
        className="absolute text-sm font-bold"
        style={{ color: theme.colors.accent }}
      >
        {percentage}%
      </Text>
    </View>
  );
}

export function MonthlyLimitCard({ used, total }: Props) {
  const percentage = Math.round((used / total) * 100);

  return (
    <View className="mb-6 flex-row items-center justify-between rounded-3xl bg-card p-5">
      <View>
        <Text className="text-base font-bold text-white">Monthly Limit</Text>
        <Text className="mt-1 text-sm text-muted">
          {used} of {total} invites used
        </Text>
        <View className="mt-3 flex-row gap-1.5">
          <View
            className="size-2 rounded-full"
            style={{ backgroundColor: theme.colors.accent }}
          />
          <View
            className="size-2 rounded-full"
            style={{ backgroundColor: theme.colors.accent }}
          />
          <View className="size-2 rounded-full bg-muted" />
        </View>
      </View>
      <ProgressRing percentage={percentage} />
    </View>
  );
}
