import { Text, View } from 'react-native';

type Props = {
  label: string;
  color: string;
  variant?: 'filled' | 'soft' | 'outline';
};

export function Badge({ label, color, variant = 'soft' }: Props) {
  const bgMap: Record<string, string> = {
    filled: color,
    soft: `${color}20`,
    outline: 'transparent',
  };
  const bgColor = bgMap[variant] ?? 'transparent';
  const borderStyle =
    variant === 'outline' ? { borderWidth: 1, borderColor: color } : {};

  return (
    <View
      className="rounded-full px-2.5 py-1"
      style={{ backgroundColor: bgColor, ...borderStyle }}
    >
      <Text className="text-[10px] font-bold uppercase" style={{ color }}>
        {label}
      </Text>
    </View>
  );
}
