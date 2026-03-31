import { Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { theme } from '@/constants/theme';

type Props = {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
};

export function ProgressRing({
  percentage,
  size = 64,
  strokeWidth = 5,
  color = theme.colors.accent,
}: Props) {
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
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={`${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </Svg>
      <Text className="absolute text-sm font-bold" style={{ color }}>
        {percentage}%
      </Text>
    </View>
  );
}
