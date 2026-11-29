const { chromium } = require('C:/Users/ashik/AppData/Local/npm-cache/_npx/af752b90495482d7/node_modules/playwright-core');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  console.log("Navigating to home page hero...");
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Take screenshot of hero carousel area
  await page.screenshot({ path: 'scratch/verified_hero_portrait_carousel.png' });
  console.log("Saved verified_hero_portrait_carousel.png");

  // Let's also take a close-up screenshot of the carousel
  const carousel = page.locator('.perspective-\\[1400px\\]').first();
  if (await carousel.count() > 0) {
    await carousel.screenshot({ path: 'scratch/verified_hero_carousel_closeup.png' });
    console.log("Saved verified_hero_carousel_closeup.png");
  }

  await browser.close();
})();
