import DateTimePicker from '@react-native-community/datetimepicker';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import { AuthInput } from '@/components/pages/auth/AuthInput';
import { STRONG_PASSWORD_HINT } from '@/constants/auth-messages';
import { Role } from '@/constants/roles';
import { theme } from '@/constants/theme';
import { useAuth } from '@/hooks/data/useAuth';

const STRONG_PW = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [terms, setTerms] = useState(false);
  const [birthday, setBirthday] = useState(new Date(1990, 0, 15));
  const [showPicker, setShowPicker] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const { register, loading, error, setError } = useAuth();

  const goToLogin = useCallback(() => {
    router.replace('/(auth)/login');
  }, []);

  const toggleTerms = useCallback(() => {
    setTerms((t) => !t);
  }, []);

  const onSubmit = useCallback(async () => {
    setError(null);
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Required';
    if (!surname.trim()) next.surname = 'Required';
    if (!email.includes('@')) next.email = 'Invalid email';
    if (!phone.trim()) next.phone = 'Required';
    if (!STRONG_PW.test(password)) next.password = STRONG_PASSWORD_HINT;
    if (password !== confirm) next.confirm = 'Passwords do not match';
    if (!terms) next.terms = 'You must accept the terms';
    setFieldErrors(next);
    if (Object.keys(next).length > 0) return;
    try {
      await register({
        name: name.trim(),
        surname: surname.trim(),
        email: email.trim(),
        password,
        phone: phone.trim(),
        birthday: birthday.toISOString(),
        terms,
        roles: [Role.User],
      });
      Alert.alert('Account created', 'You can now sign in.', [
        { text: 'OK', onPress: goToLogin },
      ]);
    } catch {
      // hook sets error
    }
  }, [
    birthday,
    confirm,
    email,
    name,
    password,
    phone,
    register,
    setError,
    surname,
    terms,
    goToLogin,
  ]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-surface"
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingVertical: 24,
          paddingBottom: 48,
        }}
      >
        <Text className="mb-6 text-center text-2xl font-bold text-white">
          Create account
        </Text>

        <AuthInput
          label="First name"
          value={name}
          onChangeText={setName}
          error={fieldErrors.name}
        />
        <AuthInput
          label="Last name"
          value={surname}
          onChangeText={setSurname}
          error={fieldErrors.surname}
        />
        <AuthInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          error={fieldErrors.email}
        />
        <AuthInput
          label="Phone (E.164, e.g. +15551234567)"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          error={fieldErrors.phone}
        />

        <View className="mb-4">
          <Text className="mb-2 text-sm text-muted">Date of birth</Text>
          <Pressable
            onPress={() => setShowPicker(true)}
            className="rounded-xl border border-[#2A2A3E] bg-card px-4 py-3"
            accessibilityRole="button"
          >
            <Text className="text-base text-white">
              {birthday.toLocaleDateString()}
            </Text>
          </Pressable>
          {showPicker ? (
            <View>
              {Platform.OS === 'ios' ? (
                <Pressable
                  onPress={() => setShowPicker(false)}
                  className="items-end py-2"
                  accessibilityRole="button"
                  accessibilityLabel="Done choosing date"
                >
                  <Text
                    style={{ color: theme.colors.accent }}
                    className="font-semibold"
                  >
                    Done
                  </Text>
                </Pressable>
              ) : null}
              <DateTimePicker
                value={birthday}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={(_, d) => {
                  if (Platform.OS === 'android') {
                    setShowPicker(false);
                  }
                  if (d) setBirthday(d);
                }}
                maximumDate={new Date()}
              />
            </View>
          ) : null}
        </View>

        <AuthInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={fieldErrors.password}
        />
        <Text className="-mt-2 mb-4 text-xs text-muted">
          {STRONG_PASSWORD_HINT}
        </Text>

        <AuthInput
          label="Confirm password"
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry
          error={fieldErrors.confirm}
        />

        <Pressable
          onPress={toggleTerms}
          className="mb-4 flex-row items-center gap-3"
          accessibilityRole="checkbox"
          accessibilityState={{ checked: terms }}
        >
          <View
            className="size-5 rounded border"
            style={{
              borderColor: theme.colors.accent,
              backgroundColor: terms ? theme.colors.accent : 'transparent',
            }}
          />
          <Text className="flex-1 text-sm text-muted">
            I accept the terms and conditions
          </Text>
        </Pressable>
        {fieldErrors.terms ? (
          <Text className="mb-2 text-sm text-red-400">{fieldErrors.terms}</Text>
        ) : null}

        {error ? (
          <Text className="mb-4 text-center text-red-400">{error}</Text>
        ) : null}

        <Pressable
          onPress={onSubmit}
          disabled={loading}
          className="mb-6 rounded-2xl py-4"
          style={{ backgroundColor: theme.colors.accent }}
        >
          <Text className="text-center text-lg font-semibold text-black">
            {loading ? 'Creating…' : 'Register'}
          </Text>
        </Pressable>

        <Pressable onPress={goToLogin} accessibilityRole="button">
          <Text className="text-center text-muted">
            Already have an account?{' '}
            <Text
              style={{ color: theme.colors.accent }}
              className="font-semibold"
            >
              Sign in
            </Text>
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
