/**
 * Effect Tokens (Shadows, Blur, etc.)
 * Maps to Figma Effect Styles
 */

export const boxShadow = {
  none: 'none',
  xs: '0 1px 2px rgba(0, 0, 0, 0.05)',
  sm: '0 2px 4px rgba(0, 0, 0, 0.08)',
  md: '0 4px 8px rgba(0, 0, 0, 0.10)',
  lg: '0 8px 16px rgba(0, 0, 0, 0.12)',
  xl: '0 12px 24px rgba(0, 0, 0, 0.15)',
  '2xl': '0 24px 48px rgba(0, 0, 0, 0.20)',
  inner: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
};

// Shadow objects for detailed control
export const shadowDetails = {
  xs: {
    x: 0,
    y: 1,
    blur: 2,
    spread: 0,
    color: 'rgba(0, 0, 0, 0.05)',
  },
  sm: {
    x: 0,
    y: 2,
    blur: 4,
    spread: 0,
    color: 'rgba(0, 0, 0, 0.08)',
  },
  md: {
    x: 0,
    y: 4,
    blur: 8,
    spread: 0,
    color: 'rgba(0, 0, 0, 0.10)',
  },
  lg: {
    x: 0,
    y: 8,
    blur: 16,
    spread: 0,
    color: 'rgba(0, 0, 0, 0.12)',
  },
  xl: {
    x: 0,
    y: 12,
    blur: 24,
    spread: 0,
    color: 'rgba(0, 0, 0, 0.15)',
  },
  '2xl': {
    x: 0,
    y: 24,
    blur: 48,
    spread: 0,
    color: 'rgba(0, 0, 0, 0.20)',
  },
};

export const blur = {
  none: '0',
  sm: '4px',
  md: '8px',
  lg: '16px',
  xl: '24px',
  '2xl': '40px',
};

export const opacity = {
  0: 0,
  10: 0.1,
  20: 0.2,
  30: 0.3,
  40: 0.4,
  50: 0.5,
  60: 0.6,
  70: 0.7,
  80: 0.8,
  90: 0.9,
  100: 1,
};

export const effects = {
  boxShadow,
  shadowDetails,
  blur,
  opacity,
};

export default effects;
