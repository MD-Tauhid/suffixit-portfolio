const { chromium } = require('C:/Users/ashik/AppData/Local/npm-cache/_npx/af752b90495482d7/node_modules/playwright-core');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  console.log("Navigating to home page...");
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  // Find the card with alt="Telecom ICX Billing" and click it
  const icxImg = page.locator('img[alt="Telecom ICX Billing"]');
  if (await icxImg.count() > 0) {
    console.log("Clicking Telecom ICX card image...");
    await icxImg.first().click();
    await page.waitForTimeout(1000);
  }

  await page.screenshot({ path: 'scratch/verified_telecom_focal_center.png' });
  console.log("Saved verified_telecom_focal_center.png");

  await browser.close();
})();
