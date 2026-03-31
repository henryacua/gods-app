import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
} from 'react-native';

import { AuthInput } from '@/components/pages/auth/AuthInput';
import { theme } from '@/constants/theme';
import { useAuth } from '@/hooks/data/useAuth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error, setError } = useAuth();

  const goToRegister = useCallback(() => {
    router.push('/(auth)/register');
  }, []);

  const onSubmit = useCallback(async () => {
    setError(null);
    try {
      await login({ email: email.trim(), password });
      router.replace('/(tabs)');
    } catch {
      // surfaced via `error` from hook on next render if needed
    }
  }, [email, password, login, setError]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-surface"
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          paddingHorizontal: 24,
          paddingVertical: 32,
        }}
      >
        <Text
          className="mb-2 text-center text-3xl font-bold"
          style={{ color: theme.colors.accent }}
        >
          Welcome Home
        </Text>
        <Text className="mb-10 text-center text-muted">
          Sign in to continue
        </Text>

        <AuthInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <AuthInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="••••••••"
          secureTextEntry
        />

        {error ? (
          <Text className="mb-4 text-center text-red-400">{error}</Text>
        ) : null}

        <Pressable
          onPress={onSubmit}
          disabled={loading}
          className="mb-6 rounded-2xl py-4"
          style={{ backgroundColor: theme.colors.accent }}
          accessibilityRole="button"
          accessibilityLabel="Sign in"
        >
          <Text className="text-center text-lg font-semibold text-black">
            {loading ? 'Signing in…' : 'Sign In'}
          </Text>
        </Pressable>

        <Pressable onPress={goToRegister} accessibilityRole="button">
          <Text className="text-center text-muted">
            Don&apos;t have an account?{' '}
            <Text
              style={{ color: theme.colors.accent }}
              className="font-semibold"
            >
              Register
            </Text>
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
