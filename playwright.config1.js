// @ts-check
const { defineConfig } = require('@playwright/test');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = defineConfig({
  testDir: './tests',
  timeout: 50 * 1000,
  expect: {
    timeout: 5000,
  },
  reporter: 'html',
  projects:[
    {
        name:'chrome',
  use: {
    browserName: 'chromium',
      channel:'chrome',
    headless: true,
    screenshot: 'on',
    trace: 'on',
  }
},
   {
    name:'edge',
        use: {
     browserName: 'chromium',
        channel: 'msedge',
    headless: false,
    screenshot: 'on',
    trace: 'on',
  }
    }
  ]
});

module.exports = config;

