/**
 * Theme Configuration
 * Combines all tokens into a single theme object
 * Compatible with styled-components, emotion, or any CSS-in-JS library
 */

import tokens from './index';

/**
 * Main theme object
 * Use this with ThemeProvider or as a reference in your components
 */
export const theme = {
  // Colors
  colors: tokens.colors,
  
  // Semantic colors for easier component usage
  text: tokens.semanticColors.text,
  background: tokens.semanticColors.background,
  border: tokens.semanticColors.border,
  interactive: tokens.semanticColors.interactive,
  status: tokens.semanticColors.status,
  
  // Typography
  fonts: tokens.typography.fontFamily,
  fontSizes: tokens.typography.fontSize,
  fontWeights: tokens.typography.fontWeight,
  lineHeights: tokens.typography.lineHeight,
  letterSpacings: tokens.typography.letterSpacing,
  textStyles: tokens.typography.textStyles,
  
  // Spacing
  space: tokens.spacing,
  
  // Layout
  breakpoints: tokens.layout.breakpoints,
  containerSizes: tokens.layout.containerMaxWidth,
  heights: tokens.layout.height,
  
  // Visual effects
  shadows: tokens.effects.boxShadow,
  radii: tokens.borders.borderRadius,
  borderWidths: tokens.borders.borderWidth,
  
  // Motion
  transitions: tokens.motion.transition,
  durations: tokens.motion.duration,
  easings: tokens.motion.easing,
  
  // Z-Index
  zIndices: tokens.zIndex,
  
  // Component-specific tokens
  components: {
    button: {
      height: tokens.layout.height.button,
      paddingX: tokens.componentSpacing.button.paddingX,
      paddingY: tokens.componentSpacing.button.paddingY,
      borderRadius: tokens.borders.borderRadius.md,
      transition: tokens.motion.transition.base,
    },
    card: {
      padding: tokens.componentSpacing.card.padding,
      borderRadius: tokens.borders.borderRadius.lg,
      shadow: tokens.effects.boxShadow.md,
      border: `1px solid ${tokens.colors.neutral.gray200}`,
    },
    input: {
      height: tokens.layout.height.input,
      paddingX: tokens.componentSpacing.input.paddingX,
      paddingY: tokens.componentSpacing.input.paddingY,
      borderRadius: tokens.borders.borderRadius.md,
      border: `2px solid ${tokens.colors.neutral.gray300}`,
      focusBorder: `2px solid ${tokens.colors.primary.teal}`,
    },
    nav: {
      height: tokens.layout.height.nav,
      shadow: tokens.effects.boxShadow.sm,
      background: tokens.colors.neutral.white,
    },
  },
};

/**
 * Light theme (default)
 */
export const lightTheme = theme;

/**
 * Dark theme variant (optional - can be customized)
 */
export const darkTheme = {
  ...theme,
  colors: {
    ...theme.colors,
    // Override specific colors for dark mode
  },
  text: {
    primary: tokens.colors.neutral.gray100,
    secondary: tokens.colors.neutral.gray400,
    disabled: tokens.colors.neutral.gray600,
    inverse: tokens.colors.neutral.gray900,
    heading: tokens.colors.neutral.white,
  },
  background: {
    primary: tokens.colors.neutral.gray900,
    secondary: tokens.colors.neutral.gray800,
    tertiary: tokens.colors.neutral.gray600,
    inverse: tokens.colors.neutral.white,
    overlay: 'rgba(0, 0, 0, 0.8)',
  },
};

export default theme;
