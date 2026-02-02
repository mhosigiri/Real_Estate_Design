/**
 * Layout Tokens
 * Maps to Figma Layout Grid and Container Variables
 */

export const breakpoints = {
  xs: '375px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

// Numeric values for JavaScript
export const breakpointsNumeric = {
  xs: 375,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

export const containerMaxWidth = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

export const containerMaxWidthNumeric = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

export const grid = {
  columns: 12,
  gap: '24px',
  gapMobile: '16px',
};

export const gridNumeric = {
  columns: 12,
  gap: 24,
  gapMobile: 16,
};

// Common heights
export const height = {
  nav: '72px',
  button: '48px',
  input: '48px',
  buttonLarge: '56px',
  buttonSmall: '40px',
};

export const heightNumeric = {
  nav: 72,
  button: 48,
  input: 48,
  buttonLarge: 56,
  buttonSmall: 40,
};

export const layout = {
  breakpoints,
  breakpointsNumeric,
  containerMaxWidth,
  containerMaxWidthNumeric,
  grid,
  gridNumeric,
  height,
  heightNumeric,
};

export default layout;
