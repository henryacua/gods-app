import { Ionicons } from '@expo/vector-icons';
import { Redirect, Tabs } from 'expo-router';

import { theme } from '@/constants/theme';
import { useAuthStore } from '@/stores/auth/useAuthStore';

type TabIconProps = { color: string; size: number };

function HomeIcon({ color, size }: TabIconProps) {
  return <Ionicons name="home" size={size} color={color} />;
}

function VisitorsIcon({ color, size }: TabIconProps) {
  return <Ionicons name="people-outline" size={size} color={color} />;
}

function RequestsIcon({ color, size }: TabIconProps) {
  return <Ionicons name="clipboard-outline" size={size} color={color} />;
}

function NewsIcon({ color, size }: TabIconProps) {
  return <Ionicons name="newspaper-outline" size={size} color={color} />;
}

function ProfileIcon({ color, size }: TabIconProps) {
  return <Ionicons name="person-outline" size={size} color={color} />;
}

export default function TabsLayout() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        sceneStyle: { backgroundColor: theme.colors.background },
        tabBarStyle: {
          backgroundColor: theme.colors.card,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
        },
        tabBarActiveTintColor: theme.colors.accent,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'HOME',
          tabBarIcon: HomeIcon,
        }}
      />
      <Tabs.Screen
        name="visitors"
        options={{
          title: 'VISITORS',
          tabBarIcon: VisitorsIcon,
        }}
      />
      <Tabs.Screen
        name="requests"
        options={{
          title: 'REQUESTS',
          tabBarIcon: RequestsIcon,
        }}
      />
      <Tabs.Screen
        name="news"
        options={{
          title: 'NEWS',
          tabBarIcon: NewsIcon,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'PROFILE',
          tabBarIcon: ProfileIcon,
        }}
      />
    </Tabs>
  );
}
