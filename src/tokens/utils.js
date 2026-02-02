/**
 * Token Utility Functions
 * Helper functions for working with design tokens
 */

import tokens from './index';

/**
 * Get a spacing value by key
 * @param {string|number} key - Spacing scale key (0-32)
 * @returns {string} Spacing value in pixels
 */
export const getSpacing = (key) => {
  return tokens.spacing[key] || tokens.spacing[0];
};

/**
 * Get multiple spacing values
 * @param {...(string|number)} keys - Multiple spacing keys
 * @returns {string} Space-separated spacing values
 */
export const getSpacings = (...keys) => {
  return keys.map(key => getSpacing(key)).join(' ');
};

/**
 * Get a color from the palette
 * @param {string} path - Dot-notation path (e.g., 'primary.teal', 'neutral.gray600')
 * @returns {string} Color value
 */
export const getColor = (path) => {
  const parts = path.split('.');
  let value = tokens.colors;
  
  for (const part of parts) {
    value = value?.[part];
    if (!value) return tokens.colors.neutral.black;
  }
  
  return value;
};

/**
 * Get a semantic color
 * @param {string} path - Dot-notation path (e.g., 'text.primary', 'background.secondary')
 * @returns {string} Color value
 */
export const getSemanticColor = (path) => {
  const parts = path.split('.');
  let value = tokens.semanticColors;
  
  for (const part of parts) {
    value = value?.[part];
    if (!value) return tokens.colors.neutral.black;
  }
  
  return value;
};

/**
 * Get a font size
 * @param {string} size - Size key (xs, sm, base, lg, xl, 2xl, etc.)
 * @returns {string} Font size value
 */
export const getFontSize = (size) => {
  return tokens.typography.fontSize[size] || tokens.typography.fontSize.base;
};

/**
 * Get a box shadow
 * @param {string} size - Shadow size (xs, sm, md, lg, xl, 2xl)
 * @returns {string} Box shadow value
 */
export const getShadow = (size) => {
  return tokens.effects.boxShadow[size] || tokens.effects.boxShadow.none;
};

/**
 * Get a border radius
 * @param {string} size - Radius size (sm, md, lg, xl, 2xl, full)
 * @returns {string} Border radius value
 */
export const getBorderRadius = (size) => {
  return tokens.borders.borderRadius[size] || tokens.borders.borderRadius.none;
};

/**
 * Get a transition
 * @param {string} type - Transition type (fast, base, slow, fadeIn, etc.)
 * @returns {string} Transition value
 */
export const getTransition = (type) => {
  return tokens.motion.transition[type] || tokens.motion.transition.base;
};

/**
 * Get a breakpoint value
 * @param {string} breakpoint - Breakpoint key (xs, sm, md, lg, xl, 2xl)
 * @returns {string} Breakpoint value
 */
export const getBreakpoint = (breakpoint) => {
  return tokens.layout.breakpoints[breakpoint] || tokens.layout.breakpoints.md;
};

/**
 * Get numeric breakpoint value (useful for JavaScript calculations)
 * @param {string} breakpoint - Breakpoint key
 * @returns {number} Breakpoint value in pixels
 */
export const getBreakpointNumeric = (breakpoint) => {
  return tokens.layout.breakpointsNumeric[breakpoint] || tokens.layout.breakpointsNumeric.md;
};

/**
 * Create a media query string
 * @param {string} breakpoint - Breakpoint key
 * @param {string} type - Query type ('min' or 'max'), defaults to 'min'
 * @returns {string} Media query string
 */
export const mediaQuery = (breakpoint, type = 'min') => {
  const value = getBreakpoint(breakpoint);
  return `@media (${type}-width: ${value})`;
};

/**
 * Get a text style object
 * @param {string} styleName - Text style name (e.g., 'heading-4xl', 'body-base')
 * @returns {object} Text style object
 */
export const getTextStyle = (styleName) => {
  return tokens.typography.textStyles[styleName] || tokens.typography.textStyles['body-base'];
};

/**
 * Convert spacing key to numeric value
 * @param {string|number} key - Spacing scale key
 * @returns {number} Numeric spacing value
 */
export const getSpacingNumeric = (key) => {
  return tokens.spacing.spacingNumeric?.[key] || 0;
};

/**
 * Create a custom shadow with specific values
 * @param {object} config - Shadow configuration
 * @returns {string} Box shadow CSS value
 */
export const createShadow = ({ x = 0, y = 0, blur = 0, spread = 0, color = 'rgba(0,0,0,0.1)' }) => {
  return `${x}px ${y}px ${blur}px ${spread}px ${color}`;
};

/**
 * Mix two colors (simple implementation)
 * @param {string} color1 - First color
 * @param {string} color2 - Second color
 * @param {number} weight - Weight of first color (0-100)
 * @returns {string} Mixed color
 */
export const mixColors = (color1, color2, weight = 50) => {
  // This is a simple implementation - consider using a library like polished for production
  // For now, return color1 or color2 based on weight
  return weight >= 50 ? color1 : color2;
};

/**
 * Get responsive spacing based on breakpoint
 * @param {object} values - Object with breakpoint keys and spacing values
 * @returns {object} Responsive spacing object for CSS-in-JS
 */
export const responsiveSpacing = (values) => {
  const result = {};
  Object.entries(values).forEach(([breakpoint, value]) => {
    if (breakpoint === 'base') {
      result[breakpoint] = getSpacing(value);
    } else {
      result[mediaQuery(breakpoint)] = getSpacing(value);
    }
  });
  return result;
};

/**
 * Utilities object for convenient imports
 */
export const tokenUtils = {
  getSpacing,
  getSpacings,
  getColor,
  getSemanticColor,
  getFontSize,
  getShadow,
  getBorderRadius,
  getTransition,
  getBreakpoint,
  getBreakpointNumeric,
  mediaQuery,
  getTextStyle,
  getSpacingNumeric,
  createShadow,
  mixColors,
  responsiveSpacing,
};

export default tokenUtils;
