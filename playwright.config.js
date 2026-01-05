// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  // Playwright Test enforces a timeout for each test, 30 seconds by default. Time spent by the test function, 
  // fixture setups, and beforeEach hooks is included in the test timeout.

timeout: 40 * 1000, // this timeous is for each test 
// expect timeouts is different from test timeouts

  expect: {
    timeout: 5000 // 5 seconds
  },
reporter: 'html',
  // Run tests in files in parallel

use :{
  browserName:"chromium",
  // trace: 'on',
  trace: 'retain-on-failure', // options are on, off, retain-on-failure
  screenshot: 'on',
 headless:false,

}

});

