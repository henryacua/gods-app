import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  visible: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmModal({
  visible,
  icon,
  iconColor,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  loading = false,
  onConfirm,
  onCancel,
}: Props) {
  const accentColor = destructive ? theme.colors.error : theme.colors.accent;
  const resolvedIconColor = iconColor ?? accentColor;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <View
        className="flex-1 items-center justify-center px-6"
        style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
      >
        <View className="w-full max-w-sm rounded-3xl bg-card p-6">
          {icon ? (
            <View
              className="mb-4 size-14 items-center justify-center self-center rounded-full"
              style={{ backgroundColor: `${resolvedIconColor}15` }}
            >
              <Ionicons name={icon} size={28} color={resolvedIconColor} />
            </View>
          ) : null}

          <Text className="mb-2 text-center text-xl font-bold text-white">
            {title}
          </Text>

          {description ? (
            <Text className="mb-6 text-center text-sm leading-5 text-muted">
              {description}
            </Text>
          ) : null}

          <View className="gap-3">
            <Pressable
              onPress={onConfirm}
              disabled={loading}
              accessibilityRole="button"
              className="items-center rounded-2xl py-3.5"
              style={{
                backgroundColor: accentColor,
                opacity: loading ? 0.6 : 1,
              }}
            >
              <Text className="text-sm font-bold uppercase tracking-wider text-black">
                {loading ? 'Loading…' : confirmLabel}
              </Text>
            </Pressable>

            <Pressable
              onPress={onCancel}
              disabled={loading}
              accessibilityRole="button"
              className="items-center rounded-2xl py-3.5"
              style={{ borderWidth: 1, borderColor: theme.colors.border }}
            >
              <Text className="text-sm font-semibold text-muted">
                {cancelLabel}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
