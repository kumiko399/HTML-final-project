const {
  chromium
} = require('playwright');
const assert = require('assert');
(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true
  });
  const context = await browser.newContext({
    offline: true,
    viewport: {
      width: 390,
      height: 844
    }
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const root = 'file:///D:/HTML_finalTest/release/';
  await page.goto(root + 'index.html');
  assert.equal(await page.locator('.group-card').count(), 4);
  await page.locator('.group-card').first().click();
  await page.locator('.character-card').first().click();
  assert((await page.locator('h1').textContent()).includes('戸山香澄'));
  assert(await page.locator('.character-picture img').evaluate(i => i.complete && i.naturalWidth > 0));
  await page.locator('.button').first().click();
  assert(await page.locator('.person-picture img').evaluate(i => i.complete && i.naturalWidth >
    0));
  await page.goto(root + 'knowledge.html');
  assert.equal(await page.locator('.map-branches article').count(), 4);
  assert.deepEqual(errors, []);
  await browser.close();
  console.log(
    'PASS: delivery folder opens offline, character and person images, linked pages, knowledge map.'
    );
})();
