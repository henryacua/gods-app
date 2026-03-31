import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

import { theme } from '@/constants/theme';

export function AuthorizeVisitorForm() {
  const [fullName, setFullName] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleGenerateQR = () => {
    // TODO: implement QR code generation
  };

  return (
    <View
      className="mb-5 rounded-3xl p-5"
      style={{ backgroundColor: theme.colors.card }}
    >
      <View className="mb-5 flex-row items-center gap-2">
        <Ionicons
          name="shield-checkmark"
          size={20}
          color={theme.colors.accent}
        />
        <Text className="text-base font-semibold text-white">
          Authorize Visitor
        </Text>
      </View>

      <Text className="mb-1.5 text-xs font-medium text-muted">Full Name</Text>
      <TextInput
        className="mb-4 rounded-xl bg-surface px-4 py-3 text-sm text-white"
        placeholder="e.g. Julian Casablancas"
        placeholderTextColor={theme.colors.textSecondary}
        value={fullName}
        onChangeText={setFullName}
      />

      <Text className="mb-1.5 text-xs font-medium text-muted">
        ID Number (Optional)
      </Text>
      <TextInput
        className="mb-4 rounded-xl bg-surface px-4 py-3 text-sm text-white"
        placeholder="Passport or Driver License"
        placeholderTextColor={theme.colors.textSecondary}
        value={idNumber}
        onChangeText={setIdNumber}
      />

      <View className="mb-5 flex-row gap-3">
        <View className="flex-1">
          <Text className="mb-1.5 text-xs font-medium text-muted">Date</Text>
          <Pressable className="flex-row items-center rounded-xl bg-surface px-4 py-3">
            <TextInput
              className="flex-1 text-sm text-muted"
              placeholder="mm/dd/yy"
              placeholderTextColor={theme.colors.textSecondary}
              value={date}
              onChangeText={setDate}
            />
            <Ionicons
              name="calendar-outline"
              size={18}
              color={theme.colors.textSecondary}
            />
          </Pressable>
        </View>
        <View className="flex-1">
          <Text className="mb-1.5 text-xs font-medium text-muted">Time</Text>
          <Pressable className="flex-row items-center rounded-xl bg-surface px-4 py-3">
            <TextInput
              className="flex-1 text-sm text-muted"
              placeholder="--:-- --"
              placeholderTextColor={theme.colors.textSecondary}
              value={time}
              onChangeText={setTime}
            />
            <Ionicons
              name="time-outline"
              size={18}
              color={theme.colors.textSecondary}
            />
          </Pressable>
        </View>
      </View>

      <Pressable
        onPress={handleGenerateQR}
        className="flex-row items-center justify-center gap-2 rounded-2xl py-4"
        style={{ backgroundColor: theme.colors.accent }}
      >
        <Text className="text-base font-bold text-black">Generate QR Code</Text>
        <Ionicons name="qr-code-outline" size={20} color="#000" />
      </Pressable>
    </View>
  );
}
