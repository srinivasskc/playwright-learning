import 'dotenv/config';

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000, // default: 30sec
  expect: {
     timeout: 5_000  //default: 5sec
    },
    reporter: "html",

  use: { 
    browserName:'chromium',
    headless: true //default true - runs in background, false - runs in UI
  },

});
