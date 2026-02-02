import React from 'react';
import { ThemeProvider } from 'styled-components';
import { theme } from './tokens/theme';
import GlobalStyles from './styles/GlobalStyles';
import Hero from './components/Hero';
import PropertyStats from './components/PropertyStats';
import PropertyOverview from './components/PropertyOverview';
import Features from './components/Features';
import Gallery from './components/Gallery';
import FloorPlans from './components/FloorPlans';
import Location from './components/Location';
import MortgageCalculator from './components/MortgageCalculator';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Hero />
      <PropertyStats />
      <PropertyOverview />
      <Features />
      <Gallery />
      <FloorPlans />
      <Location />
      <MortgageCalculator />
      <Contact />
      <Footer />
    </ThemeProvider>
  );
}

export default App;
