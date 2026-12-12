const { jestConfig } = require('@salesforce/sfdx-lwc-jest/config');

module.exports = {
  ...jestConfig,
  moduleNameMapper: {
    '^lightning/illustration$': '<rootDir>/force-app/test/jest-mocks/lightning/illustration.js',
    '^lightning/emptyState$': '<rootDir>/force-app/test/jest-mocks/lightning/emptyState.js',
    '^lightning/empApi$': '<rootDir>/force-app/test/jest-mocks/lightning/empApi.js',
  },
  testPathIgnorePatterns: ['<rootDir>/node_modules/', '<rootDir>/utam/'],
  // Extend the sfdx-lwc-jest coverage paths (absolute module paths with bare
  // `*` globs) instead of replacing them: a plain `**/*.js` override matches
  // nothing under the LWC resolver and silently reports 0% coverage.
  collectCoverageFrom: [...jestConfig.collectCoverageFrom, '!**/__tests__/**'],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
};
