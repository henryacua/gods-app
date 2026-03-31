/**
 * Design tokens — single source of truth for values used in `style` props.
 * Tailwind classes (bg-surface, text-muted, etc.) use tailwind.config.js;
 * this file covers dynamic/JS-only usages (e.g. Ionicons color, ActivityIndicator).
 *
 * Keep hex values in sync with tailwind.config.js `theme.extend.colors`.
 */
export const theme = {
  colors: {
    primary: '#00F0FF',
    background: '#0A0A0F',
    surface: '#0A0A0F',
    card: '#1A1A2E',
    accent: '#00E5CC',
    accentMuted: '#40E0D0',
    tertiary: '#5071D5',
    textPrimary: '#FFFFFF',
    textSecondary: '#8B8B9E',
    border: '#2A2A3E',
    error: '#F87171',
    purple: '#A78BFA',
    red: '#F87171',
  },
  radii: {
    card: 24,
    button: 16,
    input: 12,
  },
  spacing: {
    screen: 20,
    section: 16,
  },
} as const;
