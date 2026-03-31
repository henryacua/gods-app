import { ActivityIndicator, ScrollView, Text, View } from 'react-native';

import { AtAGlance } from '@/components/pages/home/AtAGlance';
import { GreetingSection } from '@/components/pages/home/GreetingSection';
import { HomeHeader } from '@/components/pages/home/HomeHeader';
import { LatestNews } from '@/components/pages/home/LatestNews';
import { OpenDoorCard } from '@/components/pages/home/OpenDoorCard';
import { QuickActions } from '@/components/pages/home/QuickActions';
import { TabScreen } from '@/components/ui/TabScreen';
import { theme } from '@/constants/theme';
import { useHomeData } from '@/hooks/data/useHomeData';

export default function HomeTab() {
  const { greeting, statusItems, news, quickActions, loading, error } =
    useHomeData();

  return (
    <TabScreen>
      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader />
        <GreetingSection
          salutation={greeting.salutation}
          headline={greeting.headline}
        />
        <OpenDoorCard />
        <QuickActions actions={quickActions} />

        {loading ? (
          <View className="mb-6 items-center py-6">
            <ActivityIndicator color={theme.colors.accent} />
          </View>
        ) : null}
        {error ? (
          <Text className="mb-4 text-center text-red-400">{error}</Text>
        ) : null}

        <AtAGlance items={statusItems} />
        <LatestNews items={news} />
      </ScrollView>
    </TabScreen>
  );
}
