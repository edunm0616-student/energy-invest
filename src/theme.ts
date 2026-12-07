import { Platform } from 'react-native';

export const colors = {
  bg: '#0B0F0E',
  card: '#121815',
  cardTop: '#2E453B',
  cardBottom: '#18241F',
  text: '#FFFFFF',
  textMuted: '#9BA09D',
  textDim: '#75797B',
  green: '#8BD9AC',
  pill: 'rgba(255,255,255,0.07)',
  tabInactive: '#9BA09D',
};

export const font = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
};

export const layout = {
  pad: 14,
  statusH: 34,
  tabH: 105,
};

// Same visual elevation, expressed in each platform's native mechanism.
export const shadow = {
  card: Platform.select({
    ios: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.35,
      shadowRadius: 12,
    },
    android: { elevation: 6 },
    default: {},
  }) as object,
};
