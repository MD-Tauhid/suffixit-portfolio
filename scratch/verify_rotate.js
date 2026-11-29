const { chromium } = require('C:/Users/ashik/AppData/Local/npm-cache/_npx/af752b90495482d7/node_modules/playwright-core');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  
  // Wait until Telecom ICX Billing is the active card or wait ~15.6s (6 intervals of 2.6s)
  // Let's poll for slot 0 having Telecom ICX
  console.log("Waiting for Telecom ICX Billing to rotate into slot 0...");
  for (let i = 0; i < 20; i++) {
    await page.waitForTimeout(1500);
    const heroCard = page.locator('div[style*="z-index: 40"]');
    const text = await heroCard.textContent();
    console.log(`Step ${i}: Front card is -> ${text ? text.slice(0, 30) : 'none'}`);
    if (text && text.includes('Telecom ICX')) {
      console.log("Found Telecom ICX in front!");
      await page.screenshot({ path: 'scratch/verified_telecom_front_center.png' });
      break;
    }
  }

  await browser.close();
})();
