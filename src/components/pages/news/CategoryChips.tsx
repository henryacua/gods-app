import { Pressable, ScrollView, Text } from 'react-native';

import { theme } from '@/constants/theme';

type Props = {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
};

export function CategoryChips({ categories, selected, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="mb-5"
      contentContainerStyle={{ gap: 8 }}
    >
      {categories.map((cat) => {
        const isActive = cat === selected;
        return (
          <Pressable
            key={cat}
            onPress={() => onSelect(cat)}
            className="rounded-full px-4 py-2"
            style={{
              backgroundColor: isActive
                ? theme.colors.accent
                : theme.colors.card,
            }}
          >
            <Text
              className="text-xs font-semibold uppercase"
              style={{ color: isActive ? '#000' : theme.colors.textSecondary }}
            >
              {cat}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
