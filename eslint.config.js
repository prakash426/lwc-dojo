// Flat ESLint config for LWC Dojo. Run `npm run lint` after `npm install`.
// Includes Lightning Web Security minded rules via @salesforce/eslint-config-lwc.
const lwcConfig = require('@salesforce/eslint-config-lwc/recommended');

module.exports = [
  {
    ignores: ['node_modules/**', 'coverage/**', '.sfdx/**', '.localdevserver/**'],
  },
  ...lwcConfig,
  {
    // UTAM lane runs under WebdriverIO + Jasmine, not Jest: declare its
    // runtime globals and allow Jasmine's pending() skip (the journey skips
    // cleanly without TARGET_ORG_URL by design).
    files: ['utam/**/*.js'],
    languageOptions: {
      sourceType: 'script',
      globals: {
        require: 'readonly',
        module: 'readonly',
        exports: 'writable',
        process: 'readonly',
        __dirname: 'readonly',
        browser: 'readonly',
        $: 'readonly',
        $$: 'readonly',
        pending: 'readonly',
      },
    },
    rules: {
      'jest/no-jasmine-globals': 'off',
      'jest/no-disabled-tests': 'off',
    },
  },
  {
    // Jest tests legitimately reference wire adapters and use require() inside
    // jest.mock factories (imports would hoist above the mock registration).
    files: ['force-app/**/__tests__/**/*.js', 'force-app/test/**/*.js'],
    languageOptions: {
      globals: {
        require: 'readonly',
      },
    },
    rules: {
      '@lwc/lwc/no-unexpected-wire-adapter-usages': 'off',
    },
  },
];
