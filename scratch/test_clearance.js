const { chromium } = require('C:/Users/ashik/AppData/Local/npm-cache/_npx/af752b90495482d7/node_modules/playwright-core');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  const products = await page.locator('#products');
  const box = await products.boundingBox();
  
  // Scroll to where products is pinned
  await page.evaluate((y) => window.scrollTo(0, y), box.y + 100);
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'scratch/products_clearance_fixed.png' });
  console.log('Saved products_clearance_fixed.png');
  
  // Check position of header inside products
  const badge = page.locator('#products text=OUR PRODUCTS').first();
  const badgeBox = await badge.boundingBox();
  console.log('Badge box:', badgeBox);

  // Check card box
  const card = page.locator('#products [style*="min-height"]').first();
  const cardBox = await card.boundingBox();
  console.log('Card box:', cardBox);

  await browser.close();
})();
