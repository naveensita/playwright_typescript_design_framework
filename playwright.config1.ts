import { defineConfig, devices } from '@playwright/test';

const config = ({
  testDir: './tests',
  retries: 1,
  workers: 6,
  timeout: 30 * 1000,
  expect: {
    timeout: 5 * 1000
  },
  fullyParallel: false,
  /*npx playwright test --grep '@web' --reporter=line,allure-playwright*/
  /*allure generate ./allure-results --clean*/
  /*allure open ./allure-report*/
  /*npx playwright test --grep '@web' --reporter=line,allure-playwright; allure generate ./allure-results --clean; allure open ./allure-report*/
  /*Remove-Item -Recurse -Force ./allure-results -ErrorAction SilentlyContinue; npx playwright test --grep '@web' --reporter=line,allure-playwright; allure generate ./allure-results --clean; allure open ./allure-report*/
  reporter: [
    ['html'],
    ['line'],
    ['allure-playwright']
  ],
  projects: [{
    name: 'chrome',
    use: {
      actionTimeout: 10 * 1000,
      navigationTimeout: 30 * 1000,
      browserName: 'chromium',
      headless: true,
      trace: 'on',
      screenshot: 'on',
      ignoreHttpsErrors: true,
      permissions: ['geolocation'],
      video: 'retain-on-failure',
      /*viewport:{width:1080, height:1080},*/
      /*...devices['Galaxy Note 3']*/
    }
  }, {
    name: 'firefox',
    use: {
      actionTimeout: 10 * 1000,
      navigationTimeout: 30 * 1000,
      browserName: 'firefox',
      headless: true,
      trace: 'on',
      screenshot: 'on',
      ignoreHttpsErrors: true,
      permissions: ['geolocation'],
      video: 'retain-on-failure',
      /*viewport:{width:1080, height:1080},*/
      /*...devices['Galaxy Note 3']*/
    }
  },
  {
    name: 'safari',
    use: {
      actionTimeout: 10 * 1000,
      navigationTimeout: 30 * 1000,
      browserName: 'webkit',
      headless: true,
      trace: 'on',
      screenshot: 'on', 
      ignoreHttpsErrors: true,
      permissions: ['geolocation'],
      video: 'retain-on-failure',
      /*viewport:{width:1080, height:1080},*/
      /*...devices['iPhone 17 Pro Max']*/
    },

  }]
});
export default config;
