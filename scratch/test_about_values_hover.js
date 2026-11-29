const { chromium } = require('C:/Users/ashik/AppData/Local/npm-cache/_npx/af752b90495482d7/node_modules/playwright-core');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  await page.goto('http://localhost:3000/about', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  // Scroll to values section
  const valuesSection = page.locator('#values');
  await valuesSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);

  // Initial state screenshot (value-0 open by default)
  await page.screenshot({ path: 'scratch/about_hover_initial.png' });
  console.log('Saved about_hover_initial.png');

  // Hover over Item 2 ("Build with care")
  console.log('Hovering over Build with care...');
  const buildItem = page.locator('button:has-text("Build with care")');
  await buildItem.hover();
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'scratch/about_hover_build_with_care.png' });
  console.log('Saved about_hover_build_with_care.png');

  // Hover over Item 3 ("Keep learning")
  console.log('Hovering over Keep learning...');
  const learningItem = page.locator('button:has-text("Keep learning")');
  await learningItem.hover();
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'scratch/about_hover_keep_learning.png' });
  console.log('Saved about_hover_keep_learning.png');

  await browser.close();
  console.log('About values hover test passed!');
})();
