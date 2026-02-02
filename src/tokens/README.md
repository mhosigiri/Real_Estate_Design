# Design Tokens for React

This directory contains all design tokens organized for React component development and Figma integration.

## 📁 Structure

```
tokens/
├── index.js              # Main export file
├── types.ts              # TypeScript type definitions
├── theme.js              # Theme configuration for ThemeProvider
├── utils.js              # Utility functions for token access
├── figma-export.json     # Figma variables export format
├── colors.js             # Color palette tokens
├── typography.js         # Typography tokens
├── spacing.js            # Spacing scale tokens
├── effects.js            # Shadow, blur, opacity tokens
├── borders.js            # Border radius and width tokens
├── layout.js             # Breakpoints, containers, grid tokens
├── motion.js             # Animation and transition tokens
└── zIndex.js             # Z-index layer tokens
```

## 🚀 Usage

### Basic Import

```javascript
// Import all tokens
import tokens from './tokens';

// Import specific token categories
import { colors, spacing, typography } from './tokens';

// Import individual categories
import colors from './tokens/colors';
import spacing from './tokens/spacing';
```

### Using Tokens in Components

```javascript
import { colors, spacing, typography } from './tokens';

const MyComponent = () => (
  <div
    style={{
      color: colors.primary.teal,
      padding: spacing[4],
      fontSize: typography.fontSize.base,
      fontFamily: typography.fontFamily.primary,
    }}
  >
    Content
  </div>
);
```

### With styled-components

```javascript
import styled from 'styled-components';
import { theme } from './tokens/theme';
import { ThemeProvider } from 'styled-components';

// Wrap your app
const App = () => (
  <ThemeProvider theme={theme}>
    <YourComponents />
  </ThemeProvider>
);

// Use in components
const Button = styled.button`
  background: ${props => props.theme.colors.primary.teal};
  color: ${props => props.theme.text.inverse};
  padding: 0 ${props => props.theme.space[6]};
  height: ${props => props.theme.heights.button};
  border-radius: ${props => props.theme.radii.md};
  transition: ${props => props.theme.transitions.base};
  
  &:hover {
    background: ${props => props.theme.colors.primary.tealDark};
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.md};
  }
`;
```

### With Emotion

```javascript
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { theme } from './tokens/theme';
import { ThemeProvider } from '@emotion/react';

const buttonStyles = css`
  background: ${theme.colors.primary.teal};
  padding: ${theme.space[4]};
  border-radius: ${theme.radii.md};
`;

const Button = () => <button css={buttonStyles}>Click me</button>;
```

### With Utility Functions

```javascript
import { tokenUtils } from './tokens/utils';

const MyComponent = () => (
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
import { mediaQuery } from './tokens/utils';
import styled from 'styled-components';

const Container = styled.div`
  padding: ${props => props.theme.space[4]};
  
  ${mediaQuery('md')} {
    padding: ${props => props.theme.space[6]};
  }
  
  ${mediaQuery('lg')} {
    padding: ${props => props.theme.space[10]};
  }
`;
```

### Using Text Styles

```javascript
import { getTextStyle } from './tokens/utils';

const Heading = styled.h1`
  ${getTextStyle('heading-4xl')};
  color: ${props => props.theme.text.heading};
`;
```

## 🎨 Token Categories

### Colors
- `colors.primary.*` - Primary brand colors
- `colors.secondary.*` - Secondary colors
- `colors.neutral.*` - Gray scale
- `semanticColors.text.*` - Text colors
- `semanticColors.background.*` - Background colors
- `semanticColors.border.*` - Border colors
- `semanticColors.interactive.*` - Interactive element colors
- `semanticColors.status.*` - Status colors

### Typography
- `typography.fontFamily.*` - Font families
- `typography.fontSize.*` - Font sizes
- `typography.fontWeight.*` - Font weights
- `typography.lineHeight.*` - Line heights
- `typography.letterSpacing.*` - Letter spacing
- `typography.textStyles.*` - Pre-defined text styles

### Spacing
- `spacing[0-32]` - Spacing scale (8px base)
- `componentSpacing.*` - Component-specific spacing
- `gap.*` - Gap utilities for flex/grid

### Effects
- `effects.boxShadow.*` - Box shadow values
- `effects.blur.*` - Blur values
- `effects.opacity.*` - Opacity values

### Borders
- `borders.borderRadius.*` - Border radius values
- `borders.borderWidth.*` - Border width values

### Layout
- `layout.breakpoints.*` - Responsive breakpoints
- `layout.containerMaxWidth.*` - Container max widths
- `layout.grid.*` - Grid configuration
- `layout.height.*` - Common heights

### Motion
- `motion.duration.*` - Animation durations
- `motion.easing.*` - Easing functions
- `motion.transition.*` - Pre-configured transitions

### Z-Index
- `zIndex.*` - Z-index layer values

## 🔧 Utility Functions

### `getColor(path)`
Get a color from the palette using dot notation.
```javascript
getColor('primary.teal') // #00BFA5
```

### `getSemanticColor(path)`
Get a semantic color.
```javascript
getSemanticColor('text.primary') // #2D3748
```

### `getSpacing(key)`
Get a spacing value.
```javascript
getSpacing(4) // '16px'
```

### `getSpacings(...keys)`
Get multiple spacing values.
```javascript
getSpacings(4, 6, 8) // '16px 24px 32px'
```

### `mediaQuery(breakpoint, type)`
Create a media query string.
```javascript
mediaQuery('md') // '@media (min-width: 768px)'
mediaQuery('lg', 'max') // '@media (max-width: 1024px)'
```

### `getTextStyle(name)`
Get a complete text style object.
```javascript
getTextStyle('heading-4xl')
// Returns: { fontFamily, fontSize, lineHeight, fontWeight, letterSpacing }
```

## 📦 Figma Integration

### Exporting from Figma
1. Use Figma's Variables feature to create your design tokens
2. Export variables as JSON
3. Map the exported JSON to our token structure

### Importing to Figma
1. Use the `figma-export.json` file as a reference
2. Import variables into Figma using a plugin like "Figma Tokens"
3. Map our token structure to Figma variables

### Variable Collections in Figma
- **Colors Collection**: All color tokens
- **Spacing Collection**: Spacing scale
- **Typography Collection**: Font sizes, weights, etc.
- **Effects Collection**: Border radius, shadows

## 🎯 Best Practices

1. **Always use tokens**: Never hard-code values
2. **Use semantic colors**: Prefer `semanticColors` over direct color values
3. **Consistent spacing**: Use the spacing scale, don't create arbitrary values
4. **Type safety**: Use TypeScript types from `types.ts`
5. **Utility functions**: Use helpers for cleaner code
6. **Theme provider**: Wrap your app with ThemeProvider for easy access

## 🔄 Updating Tokens

1. Update the token file(s) in this directory
2. Update `types.ts` if adding new token categories
3. Update `figma-export.json` for Figma sync
4. Run tests to ensure no breaking changes
5. Document changes in project changelog

## 📚 Examples

See the `examples/` directory (create one) for complete component examples using tokens.

## 🤝 Contributing

When adding new tokens:
1. Follow the existing naming convention
2. Add TypeScript types
3. Update utility functions if needed
4. Update this README
5. Update Figma export file

---

**Note**: These tokens are designed to match the Figma design system. Any changes should be synced with the design team.
