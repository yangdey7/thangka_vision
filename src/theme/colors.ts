export const palette = {
  saffron: '#D89A22',
  maroon: '#7E2D34',
  deepInk: '#15120F',
  stone: '#F4F0E8',
  moss: '#4D6B54',
  sky: '#407A8B',
  gold: '#E6B450',
  smoke: '#77716A',
  white: '#FFFFFF',
  black: '#000000',
  danger: '#B64242',
};

export const lightColors = {
  background: '#FBF7EF',
  surface: '#FFFFFF',
  surfaceMuted: '#F1E8D9',
  text: '#201B16',
  textMuted: '#6B6259',
  border: '#E1D6C6',
  primary: palette.maroon,
  secondary: palette.saffron,
  accent: palette.moss,
  info: palette.sky,
};

export const darkColors = {
  background: '#12100E',
  surface: '#1E1A16',
  surfaceMuted: '#2A241F',
  text: '#F8F1E7',
  textMuted: '#BEB2A5',
  border: '#3B332C',
  primary: '#E0A33F',
  secondary: '#A94A52',
  accent: '#7CA482',
  info: '#69A6B6',
};

export type AppColors = typeof lightColors;
