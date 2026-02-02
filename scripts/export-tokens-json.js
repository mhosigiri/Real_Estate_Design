/**
 * Export Tokens to JSON
 * Generates a JSON file with all design tokens
 */

const fs = require('fs');
const path = require('path');
const tokens = require('../src/tokens/index');

console.log('📦 Generating JSON token export...\n');

// Create a clean export object
const exportData = {
  version: '1.0.0',
  generatedAt: new Date().toISOString(),
  tokens: {
    colors: tokens.colors,
    semanticColors: tokens.semanticColors,
    typography: {
      fontFamily: tokens.typography.fontFamily,
      fontSize: tokens.typography.fontSize,
      fontSizeNumeric: tokens.typography.fontSizeNumeric,
      fontWeight: tokens.typography.fontWeight,
      lineHeight: tokens.typography.lineHeight,
      letterSpacing: tokens.typography.letterSpacing,
    },
    spacing: tokens.spacing,
    spacingNumeric: tokens.spacing.spacingNumeric,
    componentSpacing: tokens.componentSpacing,
    effects: {
      boxShadow: tokens.effects.boxShadow,
      shadowDetails: tokens.effects.shadowDetails,
      blur: tokens.effects.blur,
      opacity: tokens.effects.opacity,
    },
    borders: {
      borderRadius: tokens.borders.borderRadius,
      borderRadiusNumeric: tokens.borders.borderRadiusNumeric,
      borderWidth: tokens.borders.borderWidth,
    },
    layout: {
      breakpoints: tokens.layout.breakpoints,
      breakpointsNumeric: tokens.layout.breakpointsNumeric,
      containerMaxWidth: tokens.layout.containerMaxWidth,
      grid: tokens.layout.grid,
      height: tokens.layout.height,
    },
    motion: {
      duration: tokens.motion.duration,
      durationNumeric: tokens.motion.durationNumeric,
      easing: tokens.motion.easing,
      transition: tokens.motion.transition,
    },
    zIndex: tokens.zIndex,
  },
};

// Write to file
const outputPath = path.join(__dirname, '../dist/tokens.json');
const outputDir = path.dirname(outputPath);

// Create dist directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const jsonString = JSON.stringify(exportData, null, 2);
fs.writeFileSync(outputPath, jsonString);

console.log(`✅ JSON tokens exported to: ${outputPath}`);
console.log(`📄 Total size: ${(jsonString.length / 1024).toFixed(2)} KB`);

// Calculate token statistics
const stats = {
  totalColors: Object.keys(tokens.colors.primary).length + 
               Object.keys(tokens.colors.secondary).length + 
               Object.keys(tokens.colors.neutral).length,
  spacingValues: Object.keys(tokens.spacing).length,
  fontSizes: Object.keys(tokens.typography.fontSize).length,
  shadows: Object.keys(tokens.effects.boxShadow).length,
  breakpoints: Object.keys(tokens.layout.breakpoints).length,
};

console.log('\n📊 Token Statistics:');
console.log(`   • Colors: ${stats.totalColors}`);
console.log(`   • Spacing values: ${stats.spacingValues}`);
console.log(`   • Font sizes: ${stats.fontSizes}`);
console.log(`   • Shadow styles: ${stats.shadows}`);
console.log(`   • Breakpoints: ${stats.breakpoints}\n`);
