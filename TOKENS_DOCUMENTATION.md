# Design Tokens Documentation

## Overview

This project uses a comprehensive design token system that maps directly to Figma variables. The tokens are organized into modular JavaScript files that can be easily imported into React components.

## 🎯 Design Token Philosophy

**Design tokens are the atomic visual design decisions that make up a design system.**

- Single source of truth for design values
- Platform-agnostic (can be used in web, mobile, etc.)
- Syncs with Figma variables
- Type-safe with TypeScript
- Easy to maintain and update

## 📦 Token Structure

### File Organization

```
src/tokens/
├── index.js              # Central export point
├── types.ts              # TypeScript definitions
├── theme.js              # Theme configuration
├── utils.js              # Helper utilities
├── figma-export.json     # Figma compatibility format
│
├── colors.js             # Color palette + semantic colors
├── typography.js         # Font families, sizes, weights, styles
├── spacing.js            # 8px-based spacing scale
├── effects.js            # Shadows, blur, opacity
├── borders.js            # Border radius, width, style
├── layout.js             # Breakpoints, containers, grid
├── motion.js             # Animations, transitions, easing
└── zIndex.js             # Layering system
```

## 🎨 Token Categories

### 1. Colors (`colors.js`)

#### Primary Colors
```javascript
colors.primary.teal        // #00BFA5 - Main brand color
colors.primary.tealDark    // #00A896 - Hover states
colors.primary.tealLight   // #33CDB8 - Lighter variant
colors.primary.white       // #FFFFFF
```

#### Neutral Colors (Gray Scale)
```javascript
colors.neutral.black       // #000000
colors.neutral.gray900     // #2D3748 - Darkest gray
colors.neutral.gray600     // #718096 - Body text
colors.neutral.gray400     // #A0AEC0 - Disabled
colors.neutral.gray200     // #E2E8F0 - Borders
colors.neutral.gray100     // #F7FAFC - Backgrounds
colors.neutral.white       // #FFFFFF
```

#### Semantic Colors
Instead of using raw colors, use semantic tokens for specific purposes:

```javascript
// Text colors
semanticColors.text.primary      // Main text
semanticColors.text.secondary    // Supporting text
semanticColors.text.disabled     // Disabled text
semanticColors.text.inverse      // Text on dark backgrounds
semanticColors.text.heading      // Heading text

// Background colors
semanticColors.background.primary
semanticColors.background.secondary
semanticColors.background.overlay

// Border colors
semanticColors.border.default
semanticColors.border.hover
semanticColors.border.focus

// Interactive colors
semanticColors.interactive.primary
semanticColors.interactive.primaryHover

// Status colors
semanticColors.status.success    // #48BB78
semanticColors.status.warning    // #ED8936
semanticColors.status.error      // #E74C3C
semanticColors.status.info       // #00BFA5
```

### 2. Typography (`typography.js`)

#### Font Families
```javascript
typography.fontFamily.primary    // Inter
typography.fontFamily.heading    // Poppins
typography.fontFamily.monospace  // SF Mono
```

#### Font Sizes (with line heights)
```javascript
typography.fontSize.xs      // 12px
typography.fontSize.sm      // 14px
typography.fontSize.base    // 16px (default)
typography.fontSize.lg      // 18px
typography.fontSize.xl      // 20px
typography.fontSize['2xl']  // 24px
typography.fontSize['3xl']  // 30px
typography.fontSize['4xl']  // 36px
typography.fontSize['5xl']  // 48px
typography.fontSize['6xl']  // 60px
typography.fontSize['7xl']  // 72px
```

#### Font Weights
```javascript
typography.fontWeight.light      // 300
typography.fontWeight.normal     // 400
typography.fontWeight.medium     // 500
typography.fontWeight.semibold   // 600
typography.fontWeight.bold       // 700
typography.fontWeight.extrabold  // 800
```

#### Text Styles (Pre-configured)
Complete text styles matching Figma:
```javascript
typography.textStyles['heading-5xl']  // Hero headings
typography.textStyles['heading-4xl']  // Section headings
typography.textStyles['heading-2xl']  // Card titles
typography.textStyles['body-base']    // Body text
typography.textStyles['body-sm']      // Small text
typography.textStyles['label-base']   // Form labels
```

### 3. Spacing (`spacing.js`)

8px-based spacing scale:
```javascript
spacing[0]   // 0px
spacing[1]   // 4px   - Tight spacing
spacing[2]   // 8px   - Small gaps
spacing[3]   // 12px  - Compact
spacing[4]   // 16px  - Default spacing ⭐
spacing[5]   // 20px  - Medium
spacing[6]   // 24px  - Section spacing ⭐
spacing[8]   // 32px  - Large
spacing[10]  // 40px  - Component separation
spacing[12]  // 48px  - Section margins
spacing[16]  // 64px  - Large sections
spacing[20]  // 80px  - Section padding ⭐
spacing[24]  // 96px  - Extra large
spacing[32]  // 128px - Maximum
```

#### Component-Specific Spacing
```javascript
componentSpacing.button.paddingX    // 24px
componentSpacing.button.paddingY    // 12px
componentSpacing.card.padding       // 24px
componentSpacing.section.paddingY   // 80px
componentSpacing.container.paddingX // Responsive: 16px/24px/40px
```

### 4. Effects (`effects.js`)

#### Box Shadows
```javascript
effects.boxShadow.xs      // Subtle elevation
effects.boxShadow.sm      // Buttons, small cards
effects.boxShadow.md      // Default cards ⭐
effects.boxShadow.lg      // Hover states
effects.boxShadow.xl      // Modals
effects.boxShadow['2xl']  // Hero elements
effects.boxShadow.inner   // Input fields
```

#### Opacity
```javascript
effects.opacity[0]    // 0 - Invisible
effects.opacity[10]   // 0.1
effects.opacity[40]   // 0.4
effects.opacity[60]   // 0.6
effects.opacity[80]   // 0.8
effects.opacity[100]  // 1 - Opaque
```

### 5. Borders (`borders.js`)

#### Border Radius
```javascript
borders.borderRadius.none   // 0px - Sharp corners
borders.borderRadius.sm     // 4px - Small elements
borders.borderRadius.md     // 8px - Buttons, inputs ⭐
borders.borderRadius.lg     // 12px - Cards ⭐
borders.borderRadius.xl     // 16px - Large cards
borders.borderRadius['2xl'] // 24px - Extra large
borders.borderRadius.full   // 9999px - Pills, circles
```

#### Border Width
```javascript
borders.borderWidth.none     // 0px
borders.borderWidth.thin     // 1px
borders.borderWidth.default  // 2px ⭐
borders.borderWidth.thick    // 3px
borders.borderWidth.heavy    // 4px
```

### 6. Layout (`layout.js`)

#### Breakpoints
```javascript
layout.breakpoints.xs    // 375px - Mobile small
layout.breakpoints.sm    // 640px - Mobile large
layout.breakpoints.md    // 768px - Tablet ⭐
layout.breakpoints.lg    // 1024px - Desktop small ⭐
layout.breakpoints.xl    // 1280px - Desktop large
layout.breakpoints['2xl'] // 1536px - Desktop XL
```

#### Container Max Widths
```javascript
layout.containerMaxWidth.sm    // 640px
layout.containerMaxWidth.md    // 768px
layout.containerMaxWidth.lg    // 1024px
layout.containerMaxWidth.xl    // 1280px ⭐
layout.containerMaxWidth['2xl'] // 1536px
```

#### Common Heights
```javascript
layout.height.nav          // 72px
layout.height.button       // 48px
layout.height.input        // 48px
layout.height.buttonLarge  // 56px
layout.height.buttonSmall  // 40px
```

### 7. Motion (`motion.js`)

#### Durations
```javascript
motion.duration.instant  // 0ms
motion.duration.fast     // 150ms - Quick interactions
motion.duration.base     // 250ms - Default ⭐
motion.duration.slow     // 400ms - Emphasized
motion.duration.slower   // 600ms - Page transitions
```

#### Easing Functions
```javascript
motion.easing.linear     // linear
motion.easing.ease       // ease
motion.easing.easeIn     // Accelerate
motion.easing.easeOut    // Decelerate
motion.easing.easeInOut  // Smooth ⭐
motion.easing.sharp      // Snappy
motion.easing.bounce     // Playful
```

#### Pre-configured Transitions
```javascript
motion.transition.base       // all 250ms ease-in-out ⭐
motion.transition.fast       // all 150ms ease-in-out
motion.transition.fadeIn     // opacity 250ms ease-out
motion.transition.scale      // transform 150ms sharp
motion.transition.background // background-color 250ms
```

### 8. Z-Index (`zIndex.js`)

Layering system:
```javascript
zIndex.base           // 0 - Default
zIndex.dropdown       // 1000
zIndex.sticky         // 1020 - Sticky nav
zIndex.fixed          // 1030
zIndex.modalBackdrop  // 1040
zIndex.modal          // 1050
zIndex.popover        // 1060
zIndex.tooltip        // 1070
zIndex.notification   // 1080
```

## 🚀 Usage Examples

### Example 1: Simple Component

```javascript
import { colors, spacing, typography } from './tokens';

const Card = ({ children }) => (
  <div
    style={{
      backgroundColor: colors.neutral.white,
      padding: spacing[6],
      borderRadius: '12px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.10)',
      fontFamily: typography.fontFamily.primary,
    }}
  >
    {children}
  </div>
);
```

### Example 2: Using Theme with styled-components

```javascript
import styled from 'styled-components';
import { ThemeProvider } from 'styled-components';
import { theme } from './tokens/theme';

const Button = styled.button`
  background: ${p => p.theme.colors.primary.teal};
  color: ${p => p.theme.text.inverse};
  padding: 0 ${p => p.theme.space[6]};
  height: ${p => p.theme.heights.button};
  border-radius: ${p => p.theme.radii.md};
  font-family: ${p => p.theme.fonts.primary};
  font-weight: ${p => p.theme.fontWeights.semibold};
  transition: ${p => p.theme.transitions.base};
  border: none;
  cursor: pointer;

  &:hover {
    background: ${p => p.theme.colors.primary.tealDark};
    transform: translateY(-2px);
    box-shadow: ${p => p.theme.shadows.md};
  }
`;

const App = () => (
  <ThemeProvider theme={theme}>
    <Button>Click me</Button>
  </ThemeProvider>
);
```

### Example 3: Using Utility Functions

```javascript
import { tokenUtils } from './tokens/utils';

const Card = styled.div`
  background: ${tokenUtils.getColor('neutral.white')};
  padding: ${tokenUtils.getSpacing(6)};
  border-radius: ${tokenUtils.getBorderRadius('lg')};
  box-shadow: ${tokenUtils.getShadow('md')};
  
  ${tokenUtils.mediaQuery('md')} {
    padding: ${tokenUtils.getSpacing(8)};
  }
`;
```

### Example 4: Text Styles

```javascript
import { getTextStyle } from './tokens/utils';
import styled from 'styled-components';

const Heading = styled.h1`
  ${getTextStyle('heading-4xl')};
  color: ${p => p.theme.text.heading};
  margin-bottom: ${p => p.theme.space[6]};
`;

const Body = styled.p`
  ${getTextStyle('body-base')};
  color: ${p => p.theme.text.secondary};
`;
```

### Example 5: Responsive Component

```javascript
const Container = styled.div`
  padding: ${p => p.theme.space[4]};
  
  ${p => tokenUtils.mediaQuery('md')} {
    padding: ${p => p.theme.space[6]};
  }
  
  ${p => tokenUtils.mediaQuery('lg')} {
    padding: ${p => p.theme.space[10]};
    max-width: ${p => p.theme.containerSizes.xl};
    margin: 0 auto;
  }
`;
```

## 🔗 Figma Integration

### Syncing with Figma Variables

1. **Export from Figma:**
   - Open Figma file
   - Go to Variables panel
   - Export as JSON
   - Use `figma-export.json` as reference

2. **Import to Code:**
   - Map Figma variable names to our token structure
   - Update token files with new values
   - Test in components

3. **Export to Figma:**
   - Use `figma-export.json` format
   - Import using Figma Variables plugin
   - Apply to components

### Variable Naming Convention

**Figma**: `color/primary/teal`
**Code**: `colors.primary.teal`

**Figma**: `spacing/4`
**Code**: `spacing[4]`

**Figma**: `typography/heading-4xl`
**Code**: `typography.textStyles['heading-4xl']`

## ✅ Best Practices

### DO ✅

- **Always use tokens** - Never hard-code values
- **Use semantic colors** - `semanticColors.text.primary` instead of `colors.neutral.gray900`
- **Follow spacing scale** - Use defined spacing values
- **Use text styles** - Leverage pre-configured text styles
- **Type safety** - Import TypeScript types
- **Theme provider** - Wrap app in ThemeProvider

### DON'T ❌

- **Don't hard-code** - `color: '#00BFA5'` ❌ Use `colors.primary.teal` ✅
- **Don't use arbitrary spacing** - `padding: '17px'` ❌ Use `spacing[4]` ✅
- **Don't create custom shadows** - Use defined shadow tokens
- **Don't skip semantic colors** - They provide meaning and consistency
- **Don't modify token files directly** - Update through proper process

## 🔄 Updating Tokens

### Process

1. **Design Decision** - Design team approves change in Figma
2. **Update Figma** - Update Figma variables
3. **Update Code** - Update corresponding token file(s)
4. **Update Types** - Update TypeScript definitions if needed
5. **Test** - Test in components
6. **Document** - Update this documentation
7. **Deploy** - Push changes

### Example Update

```javascript
// Before
colors.primary.teal: '#00BFA5'

// After (new brand color)
colors.primary.teal: '#00D4B3'
```

All components using `colors.primary.teal` automatically update! 🎉

## 📚 Additional Resources

- **Figma File**: [Link to Figma design]
- **Component Library**: Coming soon
- **Storybook**: Coming soon
- **Design Guidelines**: `design-tokens.md`

## 🤝 Contributing

When adding new tokens:

1. Follow naming convention (camelCase for JS, kebab-case for CSS)
2. Add to appropriate file
3. Update TypeScript types
4. Add to theme configuration
5. Update this documentation
6. Create utility function if needed
7. Update Figma export file

---

**Questions?** Contact the design system team.

**Last Updated**: February 1, 2026
