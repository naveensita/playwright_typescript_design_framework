import { defineConfig, devices } from '@playwright/test';

const config = ({
  testDir: './tests',
  retries:1,
  workers: 6,
  timeout: 30 * 1000,
  expect:{
    timeout: 5 * 1000
  },
  fullyParallel: false,
  reporter: [
    ['html']
  ],
  
  use: {
    actionTimeout: 10*1000,
    navigationTimeout: 30*1000,
    browserName: 'chromium',
    headless:true,
    trace: 'on',
    screenshot: 'on'
  },

});
export default config;
