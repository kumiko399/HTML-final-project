const {
  chromium
} = require('playwright');
const fs = require('fs'),
  vm = require('vm'),
  assert = require('assert');
(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true
  });
  const page = await browser.newPage({
    viewport: {
      width: 1440,
      height: 1000
    }
  });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const root = 'file:///D:/HTML_finalTest/';
  await page.goto(root + 'index.html');
  await page.screenshot({
    path: 'tests/home-desktop.png',
    fullPage: true
  });
  assert.equal(await page.locator('.group-card').count(), 4);
  const links = await page.locator('.group-card').evaluateAll(as => as.map(a => a.href));
  for (const url of links) {
    await page.goto(url);
    const live = await page.locator('.live-card h3 a').first().getAttribute('href');
    await page.goto(root + live);
    const song = await page.locator('.setlist a').first().getAttribute('href');
    await page.goto(url);
    await page.locator('#song-results a[href="' + song + '"]').click();
    assert(await page.locator('.live-card').count());
    await page.locator('.live-card h3 a').first().click();
    await page.locator('tbody a').first().click();
    assert(await page.locator('h1').textContent());
    await page.goBack();
    assert(await page.locator('.setlist').count());
    console.log('route passed', url);
  }
  await page.goto(root + 'group.html?id=poppin-party');
  await page.locator('#song-search').fill('羁绊');
  assert.equal(await page.locator('.song-row').count(), 1);
  await page.locator('#song-search').fill('xxxxxxxx-no-song');
  assert(await page.locator('#song-results').textContent().then(t => t.includes('没有找到')));
  await page.locator('#song-search').fill('Time Lapse');
  assert.equal(await page.locator('.song-row').count(), 1);
  await page.goto(root + 'live.html?id=pop-breakthrough-day1');
  await page.locator('[data-favorite]').first().click();
  await page.reload();
  assert.equal(await page.locator('[data-favorite]').first().getAttribute('aria-pressed'),
    'true');
  await page.goto(root + 'favorites.html');
  assert.equal(await page.locator('.live-card').count(), 1);
  await page.locator('[data-favorite]').click();
  assert.equal(await page.locator('.live-card').count(), 0);
  for (const type of ['group', 'song', 'live', 'person']) {
    await page.goto(root + type + '.html?id=invalid');
    assert((await page.locator('h1').textContent()).includes('没有找到'));
  }
  await page.setViewportSize({
    width: 390,
    height: 844
  });
  for (const file of ['index.html', 'group.html?id=poppin-party',
      'live.html?id=pop-breakthrough-day1', 'knowledge.html'
    ]) {
    await page.goto(root + file);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), file +
      ' overflow');
  }
  await page.goto(root + 'index.html');
  await page.screenshot({
    path: 'tests/home-mobile.png',
    fullPage: true
  });
  assert.deepEqual(errors, []);
  console.log(
    'PASS: file protocol, four routes, history back, Chinese/Japanese text, alias/original search, empty results, favorites refresh/remove, invalid IDs, 390px layout, no JS errors'
    );
  await browser.close();
})();
