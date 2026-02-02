/**
 * Color Tokens
 * Maps to Figma Color Variables
 */

export const colors = {
  primary: {
    teal: '#00BFA5',
    tealDark: '#00A896',
    tealLight: '#33CDB8',
    white: '#FFFFFF',
  },
  
  secondary: {
    darkGreen: '#1A4D4D',
    navy: '#2C3E50',
    red: '#E74C3C',
  },
  
  neutral: {
    black: '#000000',
    gray900: '#2D3748',
    gray800: '#3D4852',
    gray600: '#718096',
    gray500: '#8896AB',
    gray400: '#A0AEC0',
    gray300: '#CBD5E0',
    gray200: '#E2E8F0',
    gray100: '#F7FAFC',
    white: '#FFFFFF',
  },
  
  gradient: {
    heroBg: 'linear-gradient(180deg, #87CEEB 0%, #E0F7FA 100%)',
    overlay: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 100%)',
    overlayLight: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.3) 100%)',
  },
};

// Semantic color tokens (for component usage)
export const semanticColors = {
  text: {
    primary: colors.neutral.gray900,
    secondary: colors.neutral.gray600,
    disabled: colors.neutral.gray400,
    inverse: colors.neutral.white,
    heading: colors.neutral.black,
  },
  
  background: {
    primary: colors.neutral.white,
    secondary: colors.neutral.gray100,
    tertiary: colors.neutral.gray200,
    inverse: colors.neutral.black,
    overlay: 'rgba(0, 0, 0, 0.5)',
  },
  
  border: {
    default: colors.neutral.gray200,
    hover: colors.neutral.gray300,
    focus: colors.primary.teal,
    error: colors.secondary.red,
  },
  
  interactive: {
    primary: colors.primary.teal,
    primaryHover: colors.primary.tealDark,
    primaryActive: colors.primary.tealDark,
    secondary: colors.neutral.white,
    secondaryHover: colors.neutral.gray100,
  },
  
  status: {
    success: '#48BB78',
    warning: '#ED8936',
    error: colors.secondary.red,
    info: colors.primary.teal,
  },
};

export default colors;
