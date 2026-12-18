import 'dotenv/config';

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 40_000, // default: 30sec
  expect: {
     timeout: 10_000  //default: 5sec
    },
    reporter: "html",

  use: { 
    browserName:'firefox',
    headless: true //default true - runs in background, false - runs in UI
  },

});
