/**
 * Design Tokens - Main Export
 * Centralized export for all design tokens
 * Compatible with Figma Variables import/export
 */

import colors, { semanticColors } from './colors';
import typography from './typography';
import spacing, { componentSpacing, gap } from './spacing';
import effects from './effects';
import borders from './borders';
import layout from './layout';
import motion from './motion';
import zIndex from './zIndex';

// Main tokens object
export const tokens = {
  colors,
  semanticColors,
  typography,
  spacing,
  componentSpacing,
  gap,
  effects,
  borders,
  layout,
  motion,
  zIndex,
};

// Named exports for granular imports
export { colors, semanticColors };
export { typography };
export { spacing, componentSpacing, gap };
export { effects };
export { borders };
export { layout };
export { motion };
export { zIndex };

// Default export
export default tokens;
