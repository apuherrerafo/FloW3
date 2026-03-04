/** @type {import('style-dictionary').Config} */
export default {
  source: [
    'tokens/src/primitives.json',
    'tokens/src/semantic.json',
    'tokens/src/brand.json',
  ],
  platforms: {
    css: {
      prefix: 'flow',
      transformGroup: 'css',
      buildPath: 'tokens/build/',
      files: [
        {
          destination: 'flow3-variables.css',
          format: 'css/variables',
          options: {
            outputReferences: true,
            usesDtcg: true,
          },
        },
      ],
    },
  },
};
