/**
 * Spacing Tokens
 * Maps to Figma Spacing Variables
 * Based on 8px grid system
 */

export const spacing = {
  0: '0px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
  24: '96px',
  32: '128px',
};

// Numeric values for calculations
export const spacingNumeric = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
  32: 128,
};

// Component-specific spacing tokens
export const componentSpacing = {
  button: {
    paddingX: spacing[6],  // 24px
    paddingY: spacing[3],  // 12px
  },
  card: {
    padding: spacing[6],   // 24px
    gap: spacing[4],       // 16px
  },
  section: {
    paddingY: spacing[20], // 80px
  },
  container: {
    paddingX: {
      mobile: spacing[4],   // 16px
      tablet: spacing[6],   // 24px
      desktop: spacing[10], // 40px
    },
  },
  input: {
    paddingX: spacing[4],  // 16px
    paddingY: spacing[3],  // 12px
  },
  modal: {
    padding: spacing[6],   // 24px
    gap: spacing[6],       // 24px
  },
};

// Gap utilities (for flex/grid)
export const gap = {
  xs: spacing[1],   // 4px
  sm: spacing[2],   // 8px
  md: spacing[4],   // 16px
  lg: spacing[6],   // 24px
  xl: spacing[8],   // 32px
  '2xl': spacing[12], // 48px
};

export default spacing;
