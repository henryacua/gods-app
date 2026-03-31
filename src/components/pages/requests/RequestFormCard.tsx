import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, TextInput, View } from 'react-native';

import { theme } from '@/constants/theme';

type RequestFormType = 'maintenance' | 'move_permit' | 'inquiry';

type Props = {
  type: RequestFormType;
  onSubmit?: () => void;
};

const config: Record<
  RequestFormType,
  {
    icon: keyof typeof Ionicons.glyphMap;
    iconColor: string;
    title: string;
    description: string;
    placeholder: string;
    buttonLabel: string;
    isDateInput?: boolean;
    isDropdown?: boolean;
    dropdownValue?: string;
  }
> = {
  maintenance: {
    icon: 'build-outline',
    iconColor: theme.colors.accent,
    title: 'Maintenance',
    description:
      'Fix leaks, electrical issues, or general wear in your residence.',
    placeholder: 'Issue description...',
    buttonLabel: 'Submit Request',
  },
  move_permit: {
    icon: 'cube-outline',
    iconColor: theme.colors.accent,
    title: 'Move Permits',
    description:
      'Schedule elevator access and security clearance for your move.',
    placeholder: 'mm/dd/yyyy',
    buttonLabel: 'Request Access',
    isDateInput: true,
  },
  inquiry: {
    icon: 'flag',
    iconColor: theme.colors.red,
    title: 'Inquiries',
    description:
      'Submit complaints or general feedback to building management.',
    placeholder: 'General Complaint',
    buttonLabel: 'Start Case',
    isDropdown: true,
    dropdownValue: 'General Complaint',
  },
};

export function RequestFormCard({ type, onSubmit }: Props) {
  const c = config[type];

  return (
    <View className="mb-8">
      <View
        className="mb-3 size-10 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${c.iconColor}18` }}
      >
        <Ionicons name={c.icon} size={22} color={c.iconColor} />
      </View>

      <Text className="mb-1 text-xl font-bold text-white">{c.title}</Text>
      <Text className="mb-4 text-sm leading-5 text-muted">{c.description}</Text>

      {c.isDropdown ? (
        <View className="mb-3 flex-row items-center justify-between rounded-2xl bg-card px-4 py-3.5">
          <Text className="text-sm text-muted">{c.dropdownValue}</Text>
          <Ionicons
            name="chevron-down"
            size={18}
            color={theme.colors.textSecondary}
          />
        </View>
      ) : (
        <TextInput
          className="mb-3 rounded-2xl bg-card px-4 py-3.5 text-sm text-white"
          placeholder={c.placeholder}
          placeholderTextColor={theme.colors.textSecondary}
          multiline={!c.isDateInput}
        />
      )}

      <Pressable
        onPress={onSubmit}
        accessibilityRole="button"
        className="items-center rounded-2xl py-3.5"
        style={{
          backgroundColor:
            type === 'maintenance' ? theme.colors.accent : 'transparent',
          borderWidth: type === 'maintenance' ? 0 : 1,
          borderColor: theme.colors.border,
        }}
      >
        <Text
          className="text-xs font-bold uppercase tracking-wider"
          style={{
            color: type === 'maintenance' ? '#000' : theme.colors.textPrimary,
          }}
        >
          {c.buttonLabel}
        </Text>
      </Pressable>
    </View>
  );
}
