
import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Guideline sizes are based on standard ~5" screen mobile device
const guidelineBaseWidth = 350;
const guidelineBaseHeight = 680;

const scale = (size: number) => (width / guidelineBaseWidth) * size;
const verticalScale = (size: number) => (height / guidelineBaseHeight) * size;
const moderateScale = (size: number, factor = 0.5) => size + (scale(size) - size) * factor;

export const typography = {
  h1: {
    fontSize: moderateScale(32),
    fontWeight: 'bold',
  },
  h2: {
    fontSize: moderateScale(28),
    fontWeight: 'bold',
  },
  h3: {
    fontSize: moderateScale(24),
    fontWeight: 'bold',
  },
  h4: {
    fontSize: moderateScale(20),
    fontWeight: 'bold',
  },
  h5: {
    fontSize: moderateScale(18),
    fontWeight: 'bold',
  },
  h6: {
    fontSize: moderateScale(16),
    fontWeight: 'bold',
  },
  body1: {
    fontSize: moderateScale(16),
  },
  body2: {
    fontSize: moderateScale(14),
  },
  caption: {
    fontSize: moderateScale(12),
  },
  button: {
    fontSize: moderateScale(16),
    fontWeight: '600',
  },
};

export const colors = {
  primary: '#3498db',
  secondary: '#2ecc71',
  accent: '#e74c3c',
  background: '#f8f9fa',
  text: '#2c3e50',
  lightText: '#555',
  white: '#fff',
  black: '#000',
  grey: '#95a5a6',
  lightGrey: '#ecf0f1',
  darkGrey: '#bdc3c7',
};

export const spacing = {
  xs: moderateScale(4),
  sm: moderateScale(8),
  md: moderateScale(16),
  lg: moderateScale(24),
  xl: moderateScale(32),
  xxl: moderateScale(48),
};

export const components = {
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  divider: {
    height: 1,
    backgroundColor: colors.darkGrey,
    marginVertical: spacing.md,
  },
  content: {
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.lg,
    elevation: 5,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: spacing.lg,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
    ...typography.button,
  },
};

export { scale, verticalScale, moderateScale };
