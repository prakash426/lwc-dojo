// WebdriverIO config for the UTAM lane (`npm run test:ui`).
// This lane is opt-in: install the runner once with
//   npm i -D @wdio/cli @wdio/local-runner @wdio/jasmine-framework @wdio/chromedriver-service
// then run with an authenticated target org:
//   TARGET_ORG_URL=https://<scratch>.salesforce.com npm run test:ui
// Without TARGET_ORG_URL the journey spec reports pending (skipped), never red.
exports.config = {
  runner: 'local',
  specs: ['./quoteToCash.test.js'],
  maxInstances: 1,
  capabilities: [
    {
      browserName: 'chrome',
      'goog:chromeOptions': { args: process.env.HEADED ? [] : ['--headless', '--disable-gpu'] },
    },
  ],
  framework: 'jasmine',
  jasmineOpts: { defaultTimeoutInterval: 60000 },
  logLevel: process.env.WDIO_LOG || 'error',
};
