const { chromium } = require('C:/Users/ashik/AppData/Local/npm-cache/_npx/af752b90495482d7/node_modules/playwright-core');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  const products = await page.locator('#products');
  const box = await products.boundingBox();
  const scrollDistance = box.height - 900;
  
  // Step 1: Pinned Products beginning
  await page.evaluate(({ y }) => window.scrollTo(0, y + 100), { y: box.y });
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'scratch/verify_step1_products_start.png' });

  // Step 2: Middle of horizontal scroll (Card 5)
  await page.evaluate(({ y, d }) => window.scrollTo(0, y + d * 0.35), { y: box.y, d: scrollDistance });
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'scratch/verify_step2_products_mid.png' });

  // Step 3: End of horizontal scroll (Card 9)
  await page.evaluate(({ y, d }) => window.scrollTo(0, y + d * 0.70), { y: box.y, d: scrollDistance });
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'scratch/verify_step3_products_card9.png' });

  // Step 4: Early expansion of Industries
  await page.evaluate(({ y, d }) => window.scrollTo(0, y + d * 0.78), { y: box.y, d: scrollDistance });
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'scratch/verify_step4_industries_expand.png' });

  console.log('All 4 progression screenshots saved!');
  await browser.close();
})();
