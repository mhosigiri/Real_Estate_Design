/**
 * TypeScript Type Definitions for Design Tokens
 * Use these types when building React components
 */

// Color Types
export type ColorPalette = {
  teal: string;
  tealDark: string;
  tealLight: string;
  white: string;
};

export type SecondaryColorPalette = {
  darkGreen: string;
  navy: string;
  red: string;
};

export type NeutralColorPalette = {
  black: string;
  gray900: string;
  gray800: string;
  gray600: string;
  gray500: string;
  gray400: string;
  gray300: string;
  gray200: string;
  gray100: string;
  white: string;
};

export type GradientPalette = {
  heroBg: string;
  overlay: string;
  overlayLight: string;
};

export type Colors = {
  primary: ColorPalette;
  secondary: SecondaryColorPalette;
  neutral: NeutralColorPalette;
  gradient: GradientPalette;
};

export type SemanticColors = {
  text: {
    primary: string;
    secondary: string;
    disabled: string;
    inverse: string;
    heading: string;
  };
  background: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
    overlay: string;
  };
  border: {
    default: string;
    hover: string;
    focus: string;
    error: string;
  };
  interactive: {
    primary: string;
    primaryHover: string;
    primaryActive: string;
    secondary: string;
    secondaryHover: string;
  };
  status: {
    success: string;
    warning: string;
    error: string;
    info: string;
  };
};

// Typography Types
export type FontFamily = {
  primary: string;
  heading: string;
  monospace: string;
};

export type FontSize = {
  xs: string;
  sm: string;
  base: string;
  lg: string;
  xl: string;
  '2xl': string;
  '3xl': string;
  '4xl': string;
  '5xl': string;
  '6xl': string;
  '7xl': string;
};

export type FontWeight = {
  light: number;
  normal: number;
  medium: number;
  semibold: number;
  bold: number;
  extrabold: number;
};

export type LetterSpacing = {
  tight: string;
  normal: string;
  wide: string;
  wider: string;
};

export type TextStyle = {
  fontFamily: string;
  fontSize: string;
  lineHeight: string;
  fontWeight: number;
  letterSpacing: string;
};

export type Typography = {
  fontFamily: FontFamily;
  fontSize: FontSize;
  fontSizeNumeric: Record<keyof FontSize, number>;
  lineHeight: FontSize;
  lineHeightMultiplier: {
    tight: number;
    normal: number;
    relaxed: number;
    loose: number;
  };
  fontWeight: FontWeight;
  letterSpacing: LetterSpacing;
  textStyles: Record<string, TextStyle>;
};

// Spacing Types
export type Spacing = {
  0: string;
  1: string;
  2: string;
  3: string;
  4: string;
  5: string;
  6: string;
  8: string;
  10: string;
  12: string;
  16: string;
  20: string;
  24: string;
  32: string;
};

export type SpacingScale = keyof Spacing;

export type ComponentSpacing = {
  button: {
    paddingX: string;
    paddingY: string;
  };
  card: {
    padding: string;
    gap: string;
  };
  section: {
    paddingY: string;
  };
  container: {
    paddingX: {
      mobile: string;
      tablet: string;
      desktop: string;
    };
  };
  input: {
    paddingX: string;
    paddingY: string;
  };
  modal: {
    padding: string;
    gap: string;
  };
};

// Effects Types
export type BoxShadow = {
  none: string;
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
  inner: string;
};

export type ShadowDetail = {
  x: number;
  y: number;
  blur: number;
  spread: number;
  color: string;
};

export type Opacity = {
  0: number;
  10: number;
  20: number;
  30: number;
  40: number;
  50: number;
  60: number;
  70: number;
  80: number;
  90: number;
  100: number;
};

// Border Types
export type BorderRadius = {
  none: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
  '3xl': string;
  full: string;
};

export type BorderWidth = {
  none: string;
  thin: string;
  default: string;
  thick: string;
  heavy: string;
};

// Layout Types
export type Breakpoints = {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
};

export type BreakpointKey = keyof Breakpoints;

export type ContainerMaxWidth = {
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
};

export type Height = {
  nav: string;
  button: string;
  input: string;
  buttonLarge: string;
  buttonSmall: string;
};

// Motion Types
export type Duration = {
  instant: string;
  fast: string;
  base: string;
  slow: string;
  slower: string;
};

export type Easing = {
  linear: string;
  ease: string;
  easeIn: string;
  easeOut: string;
  easeInOut: string;
  sharp: string;
  bounce: string;
};

export type Transition = {
  fast: string;
  base: string;
  slow: string;
  fadeIn: string;
  fadeOut: string;
  slideIn: string;
  slideOut: string;
  scale: string;
  color: string;
  background: string;
  border: string;
};

// Z-Index Types
export type ZIndex = {
  base: number;
  dropdown: number;
  sticky: number;
  fixed: number;
  modalBackdrop: number;
  modal: number;
  popover: number;
  tooltip: number;
  notification: number;
};

// Main Tokens Type
export type DesignTokens = {
  colors: Colors;
  semanticColors: SemanticColors;
  typography: Typography;
  spacing: Spacing;
  componentSpacing: ComponentSpacing;
  effects: {
    boxShadow: BoxShadow;
    shadowDetails: Record<string, ShadowDetail>;
    blur: Record<string, string>;
    opacity: Opacity;
  };
  borders: {
    borderRadius: BorderRadius;
    borderRadiusNumeric: Record<string, number>;
    borderWidth: BorderWidth;
    borderStyle: Record<string, string>;
  };
  layout: {
    breakpoints: Breakpoints;
    breakpointsNumeric: Record<BreakpointKey, number>;
    containerMaxWidth: ContainerMaxWidth;
    containerMaxWidthNumeric: Record<keyof ContainerMaxWidth, number>;
    grid: {
      columns: string;
      gap: string;
      gapMobile: string;
    };
    gridNumeric: {
      columns: number;
      gap: number;
      gapMobile: number;
    };
    height: Height;
    heightNumeric: Record<keyof Height, number>;
  };
  motion: {
    duration: Duration;
    durationNumeric: Record<keyof Duration, number>;
    easing: Easing;
    transition: Transition;
  };
  zIndex: ZIndex;
};
