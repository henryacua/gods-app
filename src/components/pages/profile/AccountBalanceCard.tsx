import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  balance: string;
  isUpToDate: boolean;
  nextInstallmentDate: string;
  onPayNow?: () => void;
};

export function AccountBalanceCard({
  balance,
  isUpToDate,
  nextInstallmentDate,
  onPayNow,
}: Props) {
  return (
    <View className="mb-6 rounded-3xl bg-card p-5">
      <Text className="mb-1 text-[10px] font-bold uppercase tracking-widest text-muted">
        Account Balance
      </Text>
      <View className="mb-3 flex-row items-center gap-3">
        <Text className="text-3xl font-bold text-white">{balance}</Text>
        {isUpToDate && (
          <View
            className="flex-row items-center gap-1 rounded-full px-2.5 py-1"
            style={{ backgroundColor: `${theme.colors.accent}20` }}
          >
            <Ionicons
              name="checkmark-circle"
              size={14}
              color={theme.colors.accent}
            />
            <Text
              className="text-[10px] font-bold uppercase"
              style={{ color: theme.colors.accent }}
            >
              Up to date
            </Text>
          </View>
        )}
      </View>

      <Text className="mb-0.5 text-[10px] font-bold uppercase tracking-widest text-muted">
        Next Installment
      </Text>
      <Text className="mb-4 text-base font-semibold text-white">
        {nextInstallmentDate}
      </Text>

      <View className="flex-row items-center gap-3">
        <Pressable
          onPress={onPayNow}
          className="flex-row items-center gap-2 rounded-full px-6 py-3"
          style={{ backgroundColor: theme.colors.accent }}
        >
          <Text className="text-sm font-bold text-black">PAY NOW</Text>
          <Ionicons name="arrow-forward" size={16} color="#000" />
        </Pressable>
        <Pressable
          className="size-11 items-center justify-center rounded-full"
          style={{ backgroundColor: `${theme.colors.accent}15` }}
        >
          <Ionicons
            name="receipt-outline"
            size={20}
            color={theme.colors.accent}
          />
        </Pressable>
      </View>
    </View>
  );
}
