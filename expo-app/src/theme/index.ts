import { Platform } from 'react-native'

export const colors = {
  background: '#0C0A09',
  surface: '#15110F',
  surfaceMuted: '#1C1715',
  surfaceSoft: '#241E1B',
  card: '#171310',
  border: 'rgba(255,255,255,0.08)',
  borderStrong: 'rgba(255,255,255,0.14)',
  text: '#F5F1EB',
  textMuted: '#B7AEA6',
  textSoft: '#93887F',
  accent: '#D9A978',
  accentSoft: 'rgba(217,169,120,0.18)',
  accentStrong: '#F0C18B',
  success: '#7ED7A8',
  overlay: 'rgba(0,0,0,0.58)',
  glass: 'rgba(24,19,17,0.72)',
  shadow: '#000000',
  danger: '#8E6F60',
} as const

export const spacing = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
} as const

export const radius = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
  pill: 999,
} as const

export const typography = {
  title: 32,
  section: 20,
  body: 16,
  caption: 13,
  micro: 11,
} as const

export const shadows = {
  card: {
    shadowColor: colors.shadow,
    shadowOpacity: 0.28,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 12 },
    elevation: 12,
  },
  glow: {
    shadowColor: colors.accent,
    shadowOpacity: Platform.OS === 'ios' ? 0.22 : 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
} as const

export const theme = {
  colors,
  spacing,
  radius,
  typography,
  shadows,
} as const
