import { Text, TextInput, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words';
  error?: string | null;
  testID?: string;
};

export function AuthInput({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType = 'default',
  autoCapitalize = 'none',
  error,
  testID,
}: Props) {
  return (
    <View className="mb-4 w-full">
      <Text className="mb-2 text-sm text-muted">{label}</Text>
      <TextInput
        testID={testID}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textSecondary}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        className="rounded-xl border border-[#2A2A3E] bg-card px-4 py-3 text-base text-white"
      />
      {error ? (
        <Text className="mt-1 text-sm text-red-400">{error}</Text>
      ) : null}
    </View>
  );
}
