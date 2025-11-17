// Node.js script to generate PNG icons from SVG
// Run with: node create-icons.js

const fs = require('fs');
const path = require('path');

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

// Create icons directory if it doesn't exist
const iconsDir = path.join(__dirname, 'public', 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

console.log('Icon generation script created.');
console.log('\nTo generate icons, you have two options:');
console.log('\n1. Use the browser-based generator:');
console.log('   - Open generate-icons.html in your browser');
console.log('   - Open browser console');
console.log('   - Run: generateAllIcons()');
console.log('   - Save downloaded icons to public/icons/ folder');
console.log('\n2. Use an online tool:');
console.log('   - Go to https://realfavicongenerator.net/');
console.log('   - Upload public/icons/icon.svg');
console.log('   - Generate and download icons');
console.log('   - Extract to public/icons/ folder');
console.log('\nRequired icon sizes:', sizes.join(', '));
