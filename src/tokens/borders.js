/**
 * Border Tokens
 * Maps to Figma Border Radius and Border Width Variables
 */

export const borderRadius = {
  none: '0px',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '24px',
  '3xl': '32px',
  full: '9999px',
};

// Numeric values for calculations
export const borderRadiusNumeric = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  '3xl': 32,
  full: 9999,
};

export const borderWidth = {
  none: '0px',
  thin: '1px',
  default: '2px',
  thick: '3px',
  heavy: '4px',
};

export const borderStyle = {
  solid: 'solid',
  dashed: 'dashed',
  dotted: 'dotted',
  none: 'none',
};

export const borders = {
  borderRadius,
  borderRadiusNumeric,
  borderWidth,
  borderStyle,
};

export default borders;
