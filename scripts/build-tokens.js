/**
 * Build FLOW³ design tokens to tokens/build/flow3-variables.css
 * Requires: npm run build:tokens (Style Dictionary 4)
 */
import StyleDictionary from 'style-dictionary';

const config = (await import('../style-dictionary.config.js')).default;
const sd = new StyleDictionary(config);

await sd.buildAllPlatforms();
console.log('Build complete → tokens/build/flow3-variables.css');
