/**
 * Token Validation Script
 * Validates design tokens for correctness and consistency
 */

const tokens = require('../src/tokens/index');

const errors = [];
const warnings = [];

console.log('🔍 Validating design tokens...\n');

// Validate colors
console.log('✓ Checking colors...');
const validateColor = (color, path) => {
  const hexPattern = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
  const rgbaPattern = /^rgba?\(/;
  const gradientPattern = /^linear-gradient\(/;
  
  if (!hexPattern.test(color) && !rgbaPattern.test(color) && !gradientPattern.test(color)) {
    errors.push(`Invalid color format at ${path}: ${color}`);
  }
};

Object.entries(tokens.colors).forEach(([category, palette]) => {
  if (typeof palette === 'object') {
    Object.entries(palette).forEach(([name, value]) => {
      validateColor(value, `colors.${category}.${name}`);
    });
  }
});

// Validate spacing scale (should follow 8px grid)
console.log('✓ Checking spacing scale...');
Object.entries(tokens.spacing).forEach(([key, value]) => {
  if (key !== '0' && key !== '1') { // Skip 0 and 4px (spacing-1)
    const numValue = parseInt(value);
    if (numValue % 8 !== 0 && numValue % 4 !== 0) {
      warnings.push(`Spacing value ${key} (${value}) doesn't follow 4px/8px grid system`);
    }
  }
});

// Validate typography
console.log('✓ Checking typography...');
const validateFontSize = (size, key) => {
  const pxPattern = /^\d+px$/;
  if (!pxPattern.test(size)) {
    errors.push(`Invalid font size format at ${key}: ${size}`);
  }
};

Object.entries(tokens.typography.fontSize).forEach(([key, value]) => {
  validateFontSize(value, `typography.fontSize.${key}`);
});

// Validate font weights (should be between 100-900)
Object.entries(tokens.typography.fontWeight).forEach(([key, value]) => {
  if (value < 100 || value > 900 || value % 100 !== 0) {
    errors.push(`Invalid font weight at ${key}: ${value} (should be 100-900 in increments of 100)`);
  }
});

// Validate shadows
console.log('✓ Checking shadow effects...');
Object.entries(tokens.effects.boxShadow).forEach(([key, value]) => {
  if (key !== 'none' && !value.includes('px') && !value.includes('inset')) {
    warnings.push(`Shadow ${key} might have incorrect format: ${value}`);
  }
});

// Validate breakpoints (should be in ascending order)
console.log('✓ Checking breakpoints...');
const breakpointValues = Object.values(tokens.layout.breakpointsNumeric);
for (let i = 1; i < breakpointValues.length; i++) {
  if (breakpointValues[i] <= breakpointValues[i - 1]) {
    errors.push(`Breakpoints are not in ascending order at index ${i}`);
  }
}

// Validate z-index values (should be in ascending order)
console.log('✓ Checking z-index values...');
const zIndexValues = Object.values(tokens.zIndex);
for (let i = 1; i < zIndexValues.length; i++) {
  if (zIndexValues[i] <= zIndexValues[i - 1]) {
    errors.push(`Z-index values are not in ascending order at index ${i}`);
  }
}

// Check for missing tokens
console.log('✓ Checking token completeness...');
const requiredTokens = [
  'colors',
  'semanticColors',
  'typography',
  'spacing',
  'effects',
  'borders',
  'layout',
  'motion',
  'zIndex'
];

requiredTokens.forEach(token => {
  if (!tokens[token]) {
    errors.push(`Missing required token category: ${token}`);
  }
});

// Report results
console.log('\n' + '='.repeat(50));
if (errors.length === 0 && warnings.length === 0) {
  console.log('✅ All tokens are valid!');
  console.log('='.repeat(50) + '\n');
  process.exit(0);
} else {
  if (errors.length > 0) {
    console.log(`\n❌ Found ${errors.length} error(s):\n`);
    errors.forEach(error => console.log(`  • ${error}`));
  }
  
  if (warnings.length > 0) {
    console.log(`\n⚠️  Found ${warnings.length} warning(s):\n`);
    warnings.forEach(warning => console.log(`  • ${warning}`));
  }
  
  console.log('\n' + '='.repeat(50) + '\n');
  
  if (errors.length > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}
