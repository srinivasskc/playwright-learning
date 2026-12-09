import {test, expect} from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import {createHtmlReport} from 'axe-html-reporter';

test("Accessibility Test for Sauce Labs HomePage", async({page}, testInfo) => {
    await page.goto("https://www.saucedemo.com/")

    const results = await new AxeBuilder({page})
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'section508'])
        .analyze();

    // save results to html file.
    createHtmlReport({
    results,
    options: {
      projectKey: 'Playwright Sauce Labs Accessibility Test',
      outputDir: 'axe-report',
      reportFileName: 'saucelabs-accessibility-report.html',
    },
  });

  // Attach to the Playwright HTML report (the reporter wipes playwright-report/ on each run)
  await testInfo.attach('axe-accessibility-report', {
    path: 'axe-report/saucelabs-accessibility-report.html',
    contentType: 'text/html',
  });

  // Assert that there are no accessibility violations
  expect(results.violations).toEqual([]);

})
