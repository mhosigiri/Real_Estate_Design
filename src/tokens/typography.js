/**
 * Typography Tokens
 * Maps to Figma Text Styles
 */

export const fontFamily = {
  primary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  heading: "'Poppins', 'Inter', sans-serif",
  monospace: "'SF Mono', 'Courier New', monospace",
};

export const fontSize = {
  xs: '12px',
  sm: '14px',
  base: '16px',
  lg: '18px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '30px',
  '4xl': '36px',
  '5xl': '48px',
  '6xl': '60px',
  '7xl': '72px',
};

// Numeric values for calculations
export const fontSizeNumeric = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
  '6xl': 60,
  '7xl': 72,
};

export const lineHeight = {
  xs: '16px',
  sm: '20px',
  base: '24px',
  lg: '28px',
  xl: '30px',
  '2xl': '32px',
  '3xl': '38px',
  '4xl': '44px',
  '5xl': '56px',
  '6xl': '68px',
  '7xl': '80px',
};

// Line height as multipliers (for Figma compatibility)
export const lineHeightMultiplier = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.625,
  loose: 2,
};

export const fontWeight = {
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
};

export const letterSpacing = {
  tight: '-0.02em',
  normal: '0',
  wide: '0.02em',
  wider: '0.05em',
};

// Text styles matching Figma naming convention
export const textStyles = {
  // Headings
  'heading-7xl': {
    fontFamily: fontFamily.heading,
    fontSize: fontSize['7xl'],
    lineHeight: lineHeight['7xl'],
    fontWeight: fontWeight.extrabold,
    letterSpacing: letterSpacing.tight,
  },
  'heading-6xl': {
    fontFamily: fontFamily.heading,
    fontSize: fontSize['6xl'],
    lineHeight: lineHeight['6xl'],
    fontWeight: fontWeight.extrabold,
    letterSpacing: letterSpacing.tight,
  },
  'heading-5xl': {
    fontFamily: fontFamily.heading,
    fontSize: fontSize['5xl'],
    lineHeight: lineHeight['5xl'],
    fontWeight: fontWeight.bold,
    letterSpacing: letterSpacing.tight,
  },
  'heading-4xl': {
    fontFamily: fontFamily.heading,
    fontSize: fontSize['4xl'],
    lineHeight: lineHeight['4xl'],
    fontWeight: fontWeight.bold,
    letterSpacing: letterSpacing.normal,
  },
  'heading-3xl': {
    fontFamily: fontFamily.heading,
    fontSize: fontSize['3xl'],
    lineHeight: lineHeight['3xl'],
    fontWeight: fontWeight.bold,
    letterSpacing: letterSpacing.normal,
  },
  'heading-2xl': {
    fontFamily: fontFamily.heading,
    fontSize: fontSize['2xl'],
    lineHeight: lineHeight['2xl'],
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.normal,
  },
  'heading-xl': {
    fontFamily: fontFamily.heading,
    fontSize: fontSize.xl,
    lineHeight: lineHeight.xl,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.normal,
  },
  
  // Body text
  'body-lg': {
    fontFamily: fontFamily.primary,
    fontSize: fontSize.lg,
    lineHeight: lineHeight.lg,
    fontWeight: fontWeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  'body-base': {
    fontFamily: fontFamily.primary,
    fontSize: fontSize.base,
    lineHeight: lineHeight.base,
    fontWeight: fontWeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  'body-sm': {
    fontFamily: fontFamily.primary,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
    fontWeight: fontWeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  'body-xs': {
    fontFamily: fontFamily.primary,
    fontSize: fontSize.xs,
    lineHeight: lineHeight.xs,
    fontWeight: fontWeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  
  // Labels
  'label-lg': {
    fontFamily: fontFamily.primary,
    fontSize: fontSize.lg,
    lineHeight: lineHeight.lg,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.normal,
  },
  'label-base': {
    fontFamily: fontFamily.primary,
    fontSize: fontSize.base,
    lineHeight: lineHeight.base,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.normal,
  },
  'label-sm': {
    fontFamily: fontFamily.primary,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.wide,
  },
  'label-xs': {
    fontFamily: fontFamily.primary,
    fontSize: fontSize.xs,
    lineHeight: lineHeight.xs,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.wider,
  },
};

export const typography = {
  fontFamily,
  fontSize,
  fontSizeNumeric,
  lineHeight,
  lineHeightMultiplier,
  fontWeight,
  letterSpacing,
  textStyles,
};

export default typography;
