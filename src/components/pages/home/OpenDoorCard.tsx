import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, Text, View } from 'react-native';

type Props = {
  onPress?: () => void;
};

export function OpenDoorCard({ onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Open main access door"
      className="mb-4 overflow-hidden rounded-3xl"
    >
      <LinearGradient
        colors={['#40E0D0', '#00CED1']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 20,
          paddingVertical: 20,
        }}
      >
        <View>
          <Text className="mb-1 text-xs font-semibold uppercase tracking-wider text-black/70">
            Main access
          </Text>
          <Text className="text-2xl font-bold text-white">Open Door</Text>
        </View>
        <View className="rounded-2xl bg-white/20 p-3">
          <Ionicons name="qr-code-outline" size={28} color="#fff" />
        </View>
      </LinearGradient>
    </Pressable>
  );
}
