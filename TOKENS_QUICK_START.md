# Design Tokens Quick Start Guide

Get up and running with design tokens in your React components.

## 📦 Installation

No installation needed! The tokens are already set up in `src/tokens/`.

## 🚀 Quick Start (3 Steps)

### Step 1: Import Tokens

```javascript
// Import all tokens
import tokens from './tokens';

// Or import specific categories
import { colors, spacing, typography } from './tokens';

// Or import theme for ThemeProvider
import { theme } from './tokens/theme';
```

### Step 2: Use in Components

```javascript
// Direct usage
const Card = () => (
  <div
    style={{
      backgroundColor: colors.neutral.white,
      padding: spacing[6],
      borderRadius: '12px',
      fontSize: typography.fontSize.base,
    }}
  >
    Content
  </div>
);
```

### Step 3: That's it! 🎉

## 🎨 Common Patterns

### Button Component

```javascript
import { colors, spacing, typography, borders, motion } from './tokens';

const Button = ({ children, onClick }) => (
  <button
    style={{
      backgroundColor: colors.primary.teal,
      color: colors.neutral.white,
      padding: `0 ${spacing[6]}`,
      height: '48px',
      borderRadius: borders.borderRadius.md,
      fontFamily: typography.fontFamily.primary,
      fontWeight: typography.fontWeight.semibold,
      fontSize: typography.fontSize.base,
      border: 'none',
      cursor: 'pointer',
      transition: motion.transition.base,
    }}
    onClick={onClick}
  >
    {children}
  </button>
);
```

### Card Component

```javascript
import { colors, spacing, borders, effects } from './tokens';

const Card = ({ children }) => (
  <div
    style={{
      backgroundColor: colors.neutral.white,
      padding: spacing[6],
      borderRadius: borders.borderRadius.lg,
      boxShadow: effects.boxShadow.md,
      border: `1px solid ${colors.neutral.gray200}`,
    }}
  >
    {children}
  </div>
);
```

### Text Components

```javascript
import { typography, colors } from './tokens';

const Heading = ({ children }) => (
  <h1
    style={{
      fontFamily: typography.fontFamily.heading,
      fontSize: typography.fontSize['4xl'],
      fontWeight: typography.fontWeight.bold,
      color: colors.neutral.gray900,
      marginBottom: spacing[6],
    }}
  >
    {children}
  </h1>
);

const Body = ({ children }) => (
  <p
    style={{
      fontFamily: typography.fontFamily.primary,
      fontSize: typography.fontSize.base,
      lineHeight: typography.lineHeight.base,
      color: colors.neutral.gray600,
    }}
  >
    {children}
  </p>
);
```

## 🎯 With styled-components

### 1. Install styled-components

```bash
npm install styled-components
# or
yarn add styled-components
```

### 2. Wrap App with ThemeProvider

```javascript
import { ThemeProvider } from 'styled-components';
import { theme } from './tokens/theme';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <YourComponents />
    </ThemeProvider>
  );
}

export default App;
```

### 3. Create Styled Components

```javascript
import styled from 'styled-components';

const Button = styled.button`
  background: ${p => p.theme.colors.primary.teal};
  color: ${p => p.theme.text.inverse};
  padding: 0 ${p => p.theme.space[6]};
  height: ${p => p.theme.heights.button};
  border-radius: ${p => p.theme.radii.md};
  font-family: ${p => p.theme.fonts.primary};
  font-weight: ${p => p.theme.fontWeights.semibold};
  border: none;
  cursor: pointer;
  transition: ${p => p.theme.transitions.base};

  &:hover {
    background: ${p => p.theme.colors.primary.tealDark};
    transform: translateY(-2px);
    box-shadow: ${p => p.theme.shadows.md};
  }
`;

const Card = styled.div`
  background: ${p => p.theme.colors.neutral.white};
  padding: ${p => p.theme.space[6]};
  border-radius: ${p => p.theme.radii.lg};
  box-shadow: ${p => p.theme.shadows.md};
  border: 1px solid ${p => p.theme.colors.neutral.gray200};
`;
```

## 🎭 With Emotion

### 1. Install Emotion

```bash
npm install @emotion/react @emotion/styled
# or
yarn add @emotion/react @emotion/styled
```

### 2. Use with Theme

```javascript
/** @jsxImportSource @emotion/react */
import { ThemeProvider } from '@emotion/react';
import { css } from '@emotion/react';
import { theme } from './tokens/theme';

const buttonStyles = css`
  background: ${theme.colors.primary.teal};
  color: ${theme.text.inverse};
  padding: 0 ${theme.space[6]};
  height: ${theme.heights.button};
  border-radius: ${theme.radii.md};
  transition: ${theme.transitions.base};

  &:hover {
    background: ${theme.colors.primary.tealDark};
  }
`;

const Button = ({ children }) => (
  <button css={buttonStyles}>{children}</button>
);
```

## 🛠️ Using Utility Functions

```javascript
import { tokenUtils } from './tokens/utils';

const Component = () => (
  <div
    style={{
      color: tokenUtils.getColor('primary.teal'),
      padding: tokenUtils.getSpacing(4),
      fontSize: tokenUtils.getFontSize('lg'),
      boxShadow: tokenUtils.getShadow('md'),
      borderRadius: tokenUtils.getBorderRadius('lg'),
    }}
  >
    Content
  </div>
);
```

### Responsive Styling

```javascript
import { tokenUtils } from './tokens/utils';
import styled from 'styled-components';

const Container = styled.div`
  padding: ${tokenUtils.getSpacing(4)};
  
  ${tokenUtils.mediaQuery('md')} {
    padding: ${tokenUtils.getSpacing(6)};
  }
  
  ${tokenUtils.mediaQuery('lg')} {
    padding: ${tokenUtils.getSpacing(10)};
    max-width: ${p => p.theme.containerSizes.xl};
    margin: 0 auto;
  }
`;
```

## 📋 Cheat Sheet

### Most Used Tokens

```javascript
// Colors
colors.primary.teal          // Brand color
colors.neutral.white         // White
colors.neutral.gray900       // Dark text
colors.neutral.gray600       // Body text
colors.neutral.gray200       // Borders

// Spacing
spacing[4]   // 16px - Default
spacing[6]   // 24px - Card padding
spacing[8]   // 32px - Large gaps

// Typography
typography.fontSize.base     // 16px
typography.fontSize['2xl']   // 24px
typography.fontWeight.semibold // 600
typography.fontWeight.bold   // 700

// Borders
borders.borderRadius.md      // 8px - Buttons
borders.borderRadius.lg      // 12px - Cards

// Effects
effects.boxShadow.md         // Default shadow
effects.boxShadow.lg         // Hover shadow

// Motion
motion.transition.base       // Default transition
```

## 🔧 TypeScript Support

```typescript
import type { DesignTokens } from './tokens/types';
import tokens from './tokens';

// Tokens are fully typed!
const colors: DesignTokens['colors'] = tokens.colors;
```

## 📱 Responsive Example

```javascript
import styled from 'styled-components';
import { tokenUtils } from './tokens/utils';

const ResponsiveGrid = styled.div`
  display: grid;
  gap: ${p => p.theme.space[4]};
  grid-template-columns: 1fr;
  
  ${tokenUtils.mediaQuery('md')} {
    grid-template-columns: repeat(2, 1fr);
    gap: ${p => p.theme.space[6]};
  }
  
  ${tokenUtils.mediaQuery('lg')} {
    grid-template-columns: repeat(3, 1fr);
    gap: ${p => p.theme.space[8]};
  }
`;
```

## ✨ Text Styles

```javascript
import { typography } from './tokens';

// Use pre-configured text styles
const styles = typography.textStyles['heading-4xl'];
// Returns: { fontFamily, fontSize, lineHeight, fontWeight, letterSpacing }

const Heading = styled.h1`
  font-family: ${styles.fontFamily};
  font-size: ${styles.fontSize};
  line-height: ${styles.lineHeight};
  font-weight: ${styles.fontWeight};
  letter-spacing: ${styles.letterSpacing};
`;

// Or with utility function
import { getTextStyle } from './tokens/utils';

const Heading = styled.h1`
  ${getTextStyle('heading-4xl')};
`;
```

## 🎓 Learning Path

1. ✅ **Start here** - Use basic tokens (colors, spacing)
2. 📦 **Next** - Add ThemeProvider for easier access
3. 🎨 **Then** - Use semantic colors and text styles
4. 🚀 **Finally** - Leverage utility functions and responsive helpers

## 📚 Next Steps

- Read full documentation: `TOKENS_DOCUMENTATION.md`
- Check token structure: `src/tokens/README.md`
- View all tokens: `design-tokens.md`
- Ready to build components? Import from Figma and use these tokens!

## 💡 Pro Tips

1. **Use semantic colors** - They provide context and meaning
2. **Stick to spacing scale** - Keeps design consistent
3. **Leverage theme** - Use ThemeProvider for clean code
4. **Media queries** - Use utility functions for responsive design
5. **Text styles** - Pre-configured styles save time
6. **Type safety** - Import TypeScript types

## 🆘 Need Help?

- Check `TOKENS_DOCUMENTATION.md` for detailed explanations
- See `src/tokens/README.md` for file structure
- Contact design system team

---

**Ready to build? Start importing your Figma components!** 🚀
