# Design Token Structure - Relocate Travel Website

## Overview
This document outlines the design token structure extracted from the "Relocate - Travel website Landing page" Figma design. The design system follows a modern, clean aesthetic with a focus on vibrant colors and clear hierarchy.

---

## 1. Color Tokens

### Primary Colors
| Token Name | Value | Usage |
|------------|-------|-------|
| `color.primary.teal` | `#00BFA5` (approx) | Primary brand color, CTAs, headers, accent sections |
| `color.primary.teal-dark` | `#00A896` (approx) | Hover states, darker teal variations |
| `color.primary.white` | `#FFFFFF` | Text on dark backgrounds, cards, backgrounds |

### Secondary Colors
| Token Name | Value | Usage |
|------------|-------|-------|
| `color.secondary.dark-green` | `#1A4D4D` (approx) | Footer backgrounds, dark sections |
| `color.secondary.navy` | `#2C3E50` (approx) | Secondary dark elements |
| `color.secondary.red` | `#E74C3C` (approx) | Accent elements, visual highlights |

### Neutral Colors
| Token Name | Value | Usage |
|------------|-------|-------|
| `color.neutral.black` | `#000000` | Primary text, headings |
| `color.neutral.gray-900` | `#2D3748` | Body text, secondary headings |
| `color.neutral.gray-600` | `#718096` | Supporting text, captions |
| `color.neutral.gray-400` | `#A0AEC0` | Disabled states, borders |
| `color.neutral.gray-200` | `#E2E8F0` | Light borders, dividers |
| `color.neutral.gray-100` | `#F7FAFC` | Background, cards |
| `color.neutral.white` | `#FFFFFF` | Pure white backgrounds |

### Gradient Colors
| Token Name | Value | Usage |
|------------|-------|-------|
| `color.gradient.hero-bg` | `linear-gradient(180deg, #87CEEB 0%, #E0F7FA 100%)` | Hero section backgrounds |
| `color.gradient.overlay` | `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 100%)` | Image overlays |

---

## 2. Typography Tokens

### Font Families
| Token Name | Value | Usage |
|------------|-------|-------|
| `font.family.primary` | `'Inter', -apple-system, sans-serif` | Body text, UI elements |
| `font.family.heading` | `'Poppins', 'Inter', sans-serif` | Headings, display text |
| `font.family.monospace` | `'SF Mono', 'Courier New', monospace` | Code, data display |

### Font Sizes
| Token Name | Value | Line Height | Usage |
|------------|-------|-------------|-------|
| `font.size.xs` | `12px` | `16px` | Captions, small labels |
| `font.size.sm` | `14px` | `20px` | Small text, metadata |
| `font.size.base` | `16px` | `24px` | Body text, default |
| `font.size.lg` | `18px` | `28px` | Large body text |
| `font.size.xl` | `20px` | `30px` | Section subheadings |
| `font.size.2xl` | `24px` | `32px` | Card titles, small headings |
| `font.size.3xl` | `30px` | `38px` | Page subheadings |
| `font.size.4xl` | `36px` | `44px` | Section headings |
| `font.size.5xl` | `48px` | `56px` | Hero headings |
| `font.size.6xl` | `60px` | `68px` | Large hero text |
| `font.size.7xl` | `72px` | `80px` | Display headings |

### Font Weights
| Token Name | Value | Usage |
|------------|-------|-------|
| `font.weight.light` | `300` | Light text, subtle content |
| `font.weight.normal` | `400` | Body text, default |
| `font.weight.medium` | `500` | Emphasis, labels |
| `font.weight.semibold` | `600` | Subheadings, strong emphasis |
| `font.weight.bold` | `700` | Headings, CTAs |
| `font.weight.extrabold` | `800` | Hero text, major headings |

### Letter Spacing
| Token Name | Value | Usage |
|------------|-------|-------|
| `font.letterSpacing.tight` | `-0.02em` | Large headings |
| `font.letterSpacing.normal` | `0` | Body text |
| `font.letterSpacing.wide` | `0.02em` | Small caps, labels |
| `font.letterSpacing.wider` | `0.05em` | Buttons, uppercase text |

---

## 3. Spacing Tokens

### Base Spacing Scale (8px base)
| Token Name | Value | Usage |
|------------|-------|-------|
| `spacing.0` | `0px` | No spacing |
| `spacing.1` | `4px` | Minimal spacing, tight elements |
| `spacing.2` | `8px` | Small gaps, padding |
| `spacing.3` | `12px` | Compact spacing |
| `spacing.4` | `16px` | Default spacing, card padding |
| `spacing.5` | `20px` | Medium spacing |
| `spacing.6` | `24px` | Section spacing |
| `spacing.8` | `32px` | Large spacing |
| `spacing.10` | `40px` | Component separation |
| `spacing.12` | `48px` | Section margins |
| `spacing.16` | `64px` | Large section gaps |
| `spacing.20` | `80px` | Major section spacing |
| `spacing.24` | `96px` | Hero section spacing |
| `spacing.32` | `128px` | Extra large spacing |

### Component-Specific Spacing
| Token Name | Value | Usage |
|------------|-------|-------|
| `spacing.button.padding-x` | `24px` | Button horizontal padding |
| `spacing.button.padding-y` | `12px` | Button vertical padding |
| `spacing.card.padding` | `24px` | Card internal padding |
| `spacing.card.gap` | `16px` | Gap between cards |
| `spacing.section.padding-y` | `80px` | Section vertical padding |
| `spacing.container.padding-x` | `16px` (mobile), `24px` (tablet), `40px` (desktop) | Container horizontal padding |

---

## 4. Border Radius Tokens

| Token Name | Value | Usage |
|------------|-------|-------|
| `borderRadius.none` | `0px` | Sharp corners |
| `borderRadius.sm` | `4px` | Small elements, buttons |
| `borderRadius.md` | `8px` | Cards, inputs |
| `borderRadius.lg` | `12px` | Large cards, modals |
| `borderRadius.xl` | `16px` | Hero cards, feature sections |
| `borderRadius.2xl` | `24px` | Extra large cards |
| `borderRadius.full` | `9999px` | Pills, circular elements |

---

## 5. Shadow Tokens

| Token Name | Value | Usage |
|------------|-------|-------|
| `shadow.xs` | `0 1px 2px rgba(0, 0, 0, 0.05)` | Subtle elevation |
| `shadow.sm` | `0 2px 4px rgba(0, 0, 0, 0.08)` | Small cards, buttons |
| `shadow.md` | `0 4px 8px rgba(0, 0, 0, 0.10)` | Cards, dropdowns |
| `shadow.lg` | `0 8px 16px rgba(0, 0, 0, 0.12)` | Modals, popovers |
| `shadow.xl` | `0 12px 24px rgba(0, 0, 0, 0.15)` | Large modals, drawers |
| `shadow.2xl` | `0 24px 48px rgba(0, 0, 0, 0.20)` | Hero cards, emphasis |
| `shadow.inner` | `inset 0 2px 4px rgba(0, 0, 0, 0.06)` | Input fields, inset elements |

---

## 6. Layout Tokens

### Container Widths
| Token Name | Value | Usage |
|------------|-------|-------|
| `layout.container.sm` | `640px` | Small container |
| `layout.container.md` | `768px` | Medium container |
| `layout.container.lg` | `1024px` | Large container, default |
| `layout.container.xl` | `1280px` | Extra large container |
| `layout.container.2xl` | `1536px` | Maximum width container |

### Breakpoints
| Token Name | Value | Usage |
|------------|-------|-------|
| `breakpoint.xs` | `375px` | Mobile small |
| `breakpoint.sm` | `640px` | Mobile large |
| `breakpoint.md` | `768px` | Tablet |
| `breakpoint.lg` | `1024px` | Desktop small |
| `breakpoint.xl` | `1280px` | Desktop large |
| `breakpoint.2xl` | `1536px` | Desktop extra large |

### Grid Tokens
| Token Name | Value | Usage |
|------------|-------|-------|
| `grid.columns` | `12` | Default grid columns |
| `grid.gap` | `24px` | Default grid gap |
| `grid.gap-mobile` | `16px` | Mobile grid gap |

---

## 7. Component-Specific Tokens

### Buttons
| Token Name | Value | Usage |
|------------|-------|-------|
| `button.primary.bg` | `color.primary.teal` | Primary button background |
| `button.primary.text` | `color.neutral.white` | Primary button text |
| `button.primary.hover-bg` | `color.primary.teal-dark` | Primary button hover |
| `button.secondary.bg` | `color.neutral.white` | Secondary button background |
| `button.secondary.text` | `color.primary.teal` | Secondary button text |
| `button.secondary.border` | `color.primary.teal` | Secondary button border |
| `button.height` | `48px` | Default button height |
| `button.border-radius` | `borderRadius.md` | Button corner radius |

### Cards
| Token Name | Value | Usage |
|------------|-------|-------|
| `card.bg` | `color.neutral.white` | Card background |
| `card.border` | `color.neutral.gray-200` | Card border color |
| `card.shadow` | `shadow.md` | Card elevation |
| `card.border-radius` | `borderRadius.lg` | Card corner radius |
| `card.padding` | `spacing.6` | Card padding |

### Navigation
| Token Name | Value | Usage |
|------------|-------|-------|
| `nav.height` | `72px` | Navigation bar height |
| `nav.bg` | `color.neutral.white` | Navigation background |
| `nav.text` | `color.neutral.gray-900` | Navigation text |
| `nav.text-hover` | `color.primary.teal` | Navigation text hover |
| `nav.shadow` | `shadow.sm` | Navigation shadow |

### Footer
| Token Name | Value | Usage |
|------------|-------|-------|
| `footer.bg` | `color.secondary.dark-green` | Footer background |
| `footer.text` | `color.neutral.white` | Footer text |
| `footer.link-hover` | `color.primary.teal` | Footer link hover |
| `footer.padding-y` | `spacing.16` | Footer vertical padding |

### Forms
| Token Name | Value | Usage |
|------------|-------|-------|
| `input.height` | `48px` | Input field height |
| `input.bg` | `color.neutral.white` | Input background |
| `input.border` | `color.neutral.gray-300` | Input border |
| `input.border-focus` | `color.primary.teal` | Input focus border |
| `input.border-radius` | `borderRadius.md` | Input corner radius |
| `input.padding-x` | `spacing.4` | Input horizontal padding |

---

## 8. Animation/Transition Tokens

| Token Name | Value | Usage |
|------------|-------|-------|
| `transition.fast` | `150ms` | Quick transitions |
| `transition.base` | `250ms` | Default transitions |
| `transition.slow` | `400ms` | Slow, emphasized transitions |
| `transition.ease` | `ease-in-out` | Default easing |
| `transition.ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | Exit transitions |
| `transition.ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Enter transitions |

---

## 9. Z-Index Tokens

| Token Name | Value | Usage |
|------------|-------|-------|
| `zIndex.base` | `0` | Default layer |
| `zIndex.dropdown` | `1000` | Dropdown menus |
| `zIndex.sticky` | `1020` | Sticky elements |
| `zIndex.fixed` | `1030` | Fixed positioning |
| `zIndex.modal-backdrop` | `1040` | Modal backgrounds |
| `zIndex.modal` | `1050` | Modal dialogs |
| `zIndex.popover` | `1060` | Popovers, tooltips |
| `zIndex.tooltip` | `1070` | Tooltips |

---

## 10. Opacity Tokens

| Token Name | Value | Usage |
|------------|-------|-------|
| `opacity.0` | `0` | Invisible |
| `opacity.10` | `0.1` | Very subtle |
| `opacity.20` | `0.2` | Subtle overlay |
| `opacity.40` | `0.4` | Light overlay |
| `opacity.60` | `0.6` | Medium overlay |
| `opacity.80` | `0.8` | Strong overlay |
| `opacity.100` | `1` | Fully opaque |

---

## Design Principles Observed

### 1. **Color Strategy**
- Primary color (teal) used sparingly for CTAs and key interactive elements
- Strong contrast with white text on teal backgrounds for accessibility
- Neutral grays for hierarchy and readability
- Dark green footer provides grounding

### 2. **Typography Hierarchy**
- Clear scale from 12px to 72px
- Bold weights for headings (600-800)
- Normal weight (400) for body text
- Consistent line height ratios (1.33-1.5x)

### 3. **Spacing System**
- Based on 8px grid system for consistency
- Progressive spacing scale (4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128)
- Component-specific spacing tokens for common patterns

### 4. **Responsive Approach**
- Mobile-first spacing adjustments
- Container widths defined for each breakpoint
- Fluid typography scaling between breakpoints

### 5. **Component Consistency**
- Reusable button patterns (primary, secondary)
- Standardized card treatments
- Consistent form field heights and styling

---

## Implementation Notes

### CSS Custom Properties Example
```css
:root {
  /* Colors */
  --color-primary-teal: #00BFA5;
  --color-primary-white: #FFFFFF;
  --color-secondary-dark-green: #1A4D4D;
  
  /* Typography */
  --font-family-primary: 'Inter', -apple-system, sans-serif;
  --font-size-base: 16px;
  --font-weight-normal: 400;
  --font-weight-bold: 700;
  
  /* Spacing */
  --spacing-4: 16px;
  --spacing-6: 24px;
  --spacing-8: 32px;
  
  /* Border Radius */
  --border-radius-md: 8px;
  --border-radius-lg: 12px;
  
  /* Shadows */
  --shadow-md: 0 4px 8px rgba(0, 0, 0, 0.10);
  
  /* Transitions */
  --transition-base: 250ms ease-in-out;
}
```

### Figma Variables Structure
If implementing in Figma, organize variables in the following collections:
1. **Colors** - Primitives and semantic tokens
2. **Typography** - Font families, sizes, weights
3. **Spacing** - Base scale and component-specific
4. **Effects** - Shadows, blurs
5. **Layout** - Grid, breakpoints, containers
6. **Components** - Component-specific tokens

---

## Maintenance Guidelines

1. **Adding New Tokens**: Follow the established naming convention `category.subcategory.variant`
2. **Semantic Naming**: Use purpose-based names (e.g., `button.primary.bg`) rather than descriptive names (e.g., `color.teal`)
3. **Documentation**: Update this file when adding or modifying tokens
4. **Version Control**: Tag design token updates with semantic versioning
5. **Accessibility**: Ensure all color combinations meet WCAG AA contrast standards (4.5:1 for normal text, 3:1 for large text)

---

## Related Resources

- [Figma Design File](https://www.figma.com/design/cGDz29COl0oQoaA1QPDsnW/Relocate---Travel-website-Landing-page--Community-)
- Design System Implementation Guide (coming soon)
- Component Library Documentation (coming soon)

---

**Last Updated**: February 1, 2026  
**Version**: 1.0  
**Maintained By**: Design System Team
