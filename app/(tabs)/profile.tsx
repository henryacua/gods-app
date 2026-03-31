import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, Text } from 'react-native';

import { AccountBalanceCard } from '@/components/pages/profile/AccountBalanceCard';
import { ProfileAvatar } from '@/components/pages/profile/ProfileAvatar';
import { ProfileHeader } from '@/components/pages/profile/ProfileHeader';
import { ProfileInfo } from '@/components/pages/profile/ProfileInfo';
import { ProfileMenuSection } from '@/components/pages/profile/ProfileMenuSection';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { TabScreen } from '@/components/ui/TabScreen';
import { theme } from '@/constants/theme';
import * as authService from '@/services/auth/auth.service';

export default function ProfileTab() {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const onConfirmLogout = useCallback(() => {
    setLoggingOut(true);
    authService.logout().then(() => {
      setShowLogoutModal(false);
      setLoggingOut(false);
      router.replace('/(auth)/login');
    });
  }, []);

  return (
    <TabScreen>
      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <ProfileHeader />
        <ProfileAvatar />
        <ProfileInfo
          name="Alexander Vaughn"
          unit="Penthouse 402, North Tower"
          residentSince="2021"
        />
        <AccountBalanceCard
          balance="$4,250.00"
          isUpToDate
          nextInstallmentDate="Oct 01, 2023"
        />
        <ProfileMenuSection
          title="Security & Identity"
          items={[
            {
              id: 'personal',
              icon: 'person-outline',
              title: 'Personal Information',
              subtitle: 'Contact details and identity docs',
            },
            {
              id: 'security',
              icon: 'shield-checkmark-outline',
              iconColor: theme.colors.purple,
              title: 'Security',
              subtitle: 'Biometrics, password, and 2FA',
            },
          ]}
        />
        <ProfileMenuSection
          title="Application"
          items={[
            {
              id: 'settings',
              icon: 'settings-outline',
              title: 'App Settings',
              trailing: 'v4.2.0',
            },
            {
              id: 'legal',
              icon: 'document-text-outline',
              title: 'Legal & Privacy',
            },
          ]}
        />

        <Pressable
          onPress={() => setShowLogoutModal(true)}
          accessibilityRole="button"
          accessibilityLabel="Log out"
          className="mb-4 flex-row items-center justify-center gap-2 rounded-2xl py-4"
          style={{ borderWidth: 1, borderColor: theme.colors.error }}
        >
          <Ionicons
            name="log-out-outline"
            size={20}
            color={theme.colors.error}
          />
          <Text
            className="text-sm font-bold uppercase tracking-wider"
            style={{ color: theme.colors.error }}
          >
            Logout of Obsidian
          </Text>
        </Pressable>
      </ScrollView>

      <ConfirmModal
        visible={showLogoutModal}
        icon="log-out-outline"
        title="Close session?"
        description="You will be redirected to the login screen. Any unsaved data may be lost."
        confirmLabel="Yes, log out"
        cancelLabel="Stay connected"
        destructive
        loading={loggingOut}
        onConfirm={onConfirmLogout}
        onCancel={() => setShowLogoutModal(false)}
      />
    </TabScreen>
  );
}
