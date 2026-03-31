import '../global.css';

import { ApolloProvider } from '@apollo/client/react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { theme } from '@/constants/theme';
import { apolloClient } from '@/services/apollo-client';
import { useAuthStore } from '@/stores/auth/useAuthStore';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const hydrated = useAuthStore((s) => s.hydrated);

  useEffect(() => {
    useAuthStore
      .getState()
      .hydrate()
      .finally(() => {
        SplashScreen.hideAsync().catch(() => {});
      });
  }, []);

  if (!hydrated) {
    return null;
  }

  return (
    <ApolloProvider client={apolloClient}>
      <SafeAreaProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        />
      </SafeAreaProvider>
    </ApolloProvider>
  );
}
