import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, Text } from 'react-native';

type Props = {
  onPress?: () => void;
};

export function SubmitAnnouncementCard({ onPress }: Props) {
  return (
    <LinearGradient
      colors={['#00E5CC', '#5071D5']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="mb-4 items-center rounded-3xl px-6 py-8"
    >
      <Text className="mb-2 text-center text-xl font-bold text-black">
        Have something to share?
      </Text>
      <Text className="mb-5 text-center text-sm leading-5 text-black/70">
        Contribute to our community feed or report local news to the management
        team.
      </Text>
      <Pressable
        onPress={onPress}
        className="rounded-full bg-black/20 px-6 py-3"
      >
        <Text className="text-sm font-semibold text-white">
          Submit Announcement
        </Text>
      </Pressable>
    </LinearGradient>
  );
}
