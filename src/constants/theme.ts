import { Platform } from 'react-native';

export const colors = {
  bg: '#0f0f0f',
  surface: '#1a1a1a',
  surfaceRaised: '#252525',
  primary: '#3b82f6',
  primaryDark: '#2563eb',
  text: '#f1f5f9',
  textSecondary: '#94a3b8',
  border: '#2d2d2d',
  danger: '#ef4444',
  success: '#22c55e',
  inputBg: '#252525',
  placeholder: '#4b5563',
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

/** Max content width on wide screens (web/tablet) */
export const MAX_CONTENT_WIDTH = 640;

export const containerStyle = {
  maxWidth: MAX_CONTENT_WIDTH,
  width: '100%' as const,
  alignSelf: 'center' as const,
  ...(Platform.OS === 'web' ? { paddingHorizontal: 16 } : {}),
};
