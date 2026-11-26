const { chromium } = require('C:/Users/ashik/AppData/Local/npm-cache/_npx/af752b90495482d7/node_modules/playwright-core');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  console.log("Navigating to service page...");
  await page.goto('http://localhost:3000/services/custom-software', { waitUntil: 'networkidle' });
  const serviceForm = page.locator('#lead-form');
  await serviceForm.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  await serviceForm.screenshot({ path: 'scratch/verified_service_lead_form_element.png' });
  console.log("Saved service lead form element screenshot.");

  await browser.close();
})();
