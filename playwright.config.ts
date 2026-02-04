import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */




/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({




  testDir: './tests',
  /* Run tests in files in parallel */
  //fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  //forbidOnly: !!process.env.CI,


  //------------
  /* Retry on CI only */
 // retries: process.env.CI ? 0 : 2,
 retries :0 ,
  //in command line you can --retries=2 

  //---------------

  /* Opt out of parallel tests on CI. */
  //workers: process.env.CI ? 5 :1,
  workers : 1 ,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
reporter: [['list'], ['allure-playwright']],


  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {

  },

  /* Configure projects for major browsers */
  projects: [


    {
      name: 'chromium',
   
      use: { 
          headless :false,
          baseURL: 'https://www.ebay.com/',
          trace: 'retain-on-failure',
          viewport: null
       },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
