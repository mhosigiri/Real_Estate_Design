/**
 * Motion/Animation Tokens
 * Maps to Figma Animation Variables
 */

export const duration = {
  instant: '0ms',
  fast: '150ms',
  base: '250ms',
  slow: '400ms',
  slower: '600ms',
};

export const durationNumeric = {
  instant: 0,
  fast: 150,
  base: 250,
  slow: 400,
  slower: 600,
};

export const easing = {
  linear: 'linear',
  ease: 'ease',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  easeInOut: 'ease-in-out',
  sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
  bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
};

// Common transition presets
export const transition = {
  fast: `all ${duration.fast} ${easing.easeInOut}`,
  base: `all ${duration.base} ${easing.easeInOut}`,
  slow: `all ${duration.slow} ${easing.easeInOut}`,
  fadeIn: `opacity ${duration.base} ${easing.easeOut}`,
  fadeOut: `opacity ${duration.base} ${easing.easeIn}`,
  slideIn: `transform ${duration.base} ${easing.easeOut}`,
  slideOut: `transform ${duration.base} ${easing.easeIn}`,
  scale: `transform ${duration.fast} ${easing.sharp}`,
  color: `color ${duration.base} ${easing.easeInOut}`,
  background: `background-color ${duration.base} ${easing.easeInOut}`,
  border: `border-color ${duration.base} ${easing.easeInOut}`,
};

export const motion = {
  duration,
  durationNumeric,
  easing,
  transition,
};

export default motion;
