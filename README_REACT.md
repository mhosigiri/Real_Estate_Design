# Luxury Real Estate Website - React App

A modern, responsive real estate website built with React and styled-components, showcasing a $29.75M luxury property in Beverly Hills.

## 🎨 Built With Design Tokens

This project strictly uses the design token system from `src/tokens/`, ensuring consistency with the Figma design.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
# or
yarn install
```

### Run Development Server

```bash
npm start
# or
yarn start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
# or
yarn build
```

## 📁 Project Structure

```
src/
├── components/         # React components
│   ├── Hero.jsx       # Hero section with image gallery
│   ├── PropertyStats.jsx
│   ├── PropertyOverview.jsx
│   ├── Features.jsx   # Feature cards
│   ├── Gallery.jsx    # Photo gallery with modal
│   ├── FloorPlans.jsx # Tabbed floor plans
│   ├── Location.jsx   # Location & map
│   ├── MortgageCalculator.jsx
│   ├── Contact.jsx    # Contact form
│   └── Footer.jsx
│
├── tokens/            # Design tokens
│   ├── colors.js
│   ├── typography.js
│   ├── spacing.js
│   ├── effects.js
│   ├── borders.js
│   ├── layout.js
│   ├── motion.js
│   ├── zIndex.js
│   ├── theme.js       # Theme configuration
│   ├── utils.js       # Utility functions
│   └── types.ts       # TypeScript types
│
├── styles/
│   └── GlobalStyles.js
│
├── App.jsx            # Main app component
└── index.jsx          # Entry point

public/
├── images/            # Property images (R1-R20.webp)
└── index.html
```

## 🎯 Features

### ✅ Implemented Components

1. **Hero Section**
   - Full-screen hero with property images
   - Image gallery with thumbnails
   - Price badge and property title
   - Smooth image transitions

2. **Property Stats**
   - Sticky stats bar
   - 6 beds, 9 baths, 9,856 sqft
   - Price per sqft, lot size, year built

3. **Property Overview**
   - Detailed description
   - Property details sidebar
   - Two-column responsive layout

4. **Features Section**
   - 8 feature cards
   - Animated hover effects
   - Icons and descriptions

5. **Photo Gallery**
   - Grid layout with 12+ images
   - Modal for full-size viewing
   - 3D tour button placeholder

6. **Floor Plans**
   - Tabbed interface (Main/Upper/Lower levels)
   - Detailed amenity lists

7. **Location**
   - Nearby landmarks
   - Map placeholder (add Google Maps API key)
   - Prime Beverly Hills location info

8. **Mortgage Calculator**
   - Real-time calculation
   - Adjustable inputs (price, down payment, rate, term)
   - Breakdown showing P&I, taxes, insurance
   - Total monthly payment

9. **Contact Section**
   - Contact form
   - Agent cards (Ginger & Alexandra Glass)
   - Office contact information

10. **Footer**
    - 4-column layout
    - Links and contact info
    - Legal information

## 🎨 Using Design Tokens

All components use the design token system:

```jsx
import styled from 'styled-components';
import { tokenUtils } from '../tokens/utils';

const Button = styled.button`
  background: ${p => p.theme.colors.primary.teal};
  padding: 0 ${p => p.theme.space[6]};
  border-radius: ${p => p.theme.radii.md};
  transition: ${p => p.theme.transitions.base};

  &:hover {
    background: ${p => p.theme.colors.primary.tealDark};
    transform: translateY(-2px);
    box-shadow: ${p => p.theme.shadows.md};
  }
`;
```

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: 375px, 640px, 768px, 1024px, 1280px, 1536px
- All components are fully responsive

## 🎯 Token Usage Examples

### Colors
```jsx
theme.colors.primary.teal
theme.colors.neutral.gray600
theme.text.primary
theme.background.secondary
```

### Spacing
```jsx
theme.space[4]   // 16px
theme.space[6]   // 24px
theme.space[20]  // 80px
```

### Typography
```jsx
theme.fonts.primary
theme.fontSizes.base
theme.fontWeights.semibold
```

### Effects
```jsx
theme.shadows.md
theme.radii.lg
theme.transitions.base
```

## 🔧 Customization

### Changing Colors
Update `src/tokens/colors.js`:
```javascript
export const colors = {
  primary: {
    teal: '#YOUR_COLOR',  // Change this
  },
  // ...
};
```

### Adding New Components
1. Create component in `src/components/`
2. Import design tokens
3. Use styled-components with theme
4. Add to `App.jsx`

## 📊 Property Data

Property information is displayed from `real_state_info.md`:
- Price: $29,750,000
- Location: 1210 Laurel Way, Beverly Hills, CA 90210
- 6 beds, 9 baths, 9,856 sqft
- Built in 2025
- 0.38 acres

## 🌐 Google Maps Integration

To enable the interactive map:

1. Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Add the API key to your environment variables
3. Update `src/components/Location.jsx` to initialize the map

## 🎬 3D Virtual Tour

To add a 3D virtual tour:

1. Get a Matterport or similar 3D tour link
2. Update the Gallery component's "View 3D Tour" button
3. Add an iframe modal with the tour URL

## 📝 Form Submission

The contact form currently shows an alert. To enable real submissions:

1. Set up a backend API endpoint
2. Update `src/components/Contact.jsx` handleSubmit function
3. Add form validation and error handling

## 🚀 Deployment

### Deploy to Vercel
```bash
npm run build
vercel --prod
```

### Deploy to Netlify
```bash
npm run build
netlify deploy --prod
```

## 📚 Documentation

- Design Tokens: See `TOKENS_DOCUMENTATION.md`
- Quick Start: See `TOKENS_QUICK_START.md`
- Design System: See `design-tokens.md`

## 🤝 Contributing

1. Update design tokens if needed
2. Follow the token-based styling approach
3. Test responsive design on all breakpoints
4. Ensure accessibility standards

## 📄 License

This is a demonstration project.

---

**Built with ❤️ using React, styled-components, and design tokens**

Last updated: February 1, 2026
