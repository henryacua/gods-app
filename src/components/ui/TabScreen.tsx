import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  children: React.ReactNode;
  padHorizontal?: boolean;
};

/**
 * Unified tab screen wrapper: applies safe area top inset synchronously
 * (prevents the top-to-bottom jump) and fades content in smoothly.
 */
export function TabScreen({ children, padHorizontal = false }: Props) {
  const { top } = useSafeAreaInsets();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(8);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 280 });
    translateY.value = withTiming(0, { duration: 280 });
  }, [opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: top }}>
      <Animated.View
        className="flex-1"
        style={[
          animatedStyle,
          padHorizontal ? { paddingHorizontal: 20 } : undefined,
        ]}
      >
        {children}
      </Animated.View>
    </View>
  );
}
