const fs = require('fs'),
  vm = require('vm'),
  {
    chromium
  } = require('playwright'),
  assert = require('assert');
(async () => {
  const w = {};
  for (const file of ['bangdream', 'muse', 'aqours']) vm.runInNewContext(fs.readFileSync(
    'data/' + file + '.js', 'utf8'), {
    window: w
  });
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true
  });
  const page = await browser.newPage({
    viewport: {
      width: 390,
      height: 844
    }
  });
  let count = 0;
  for (const [type, key] of [
      ['song', 'songs'],
      ['live', 'lives'],
      ['person', 'people']
    ])
    for (const d of Object.values(w))
      for (const item of d[key]) {
        await page.goto('file:///D:/HTML_finalTest/' + type + '.html?id=' + item.id);
        assert(!(await page.locator('main').textContent()).includes('资料加载失败'), item.id);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          item.id + ' overflow');
        count++;
      }
  await page.goto('file:///D:/HTML_finalTest/live.html?id=pop-breakthrough-day1');
  await page.screenshot({
    path: 'tests/live-mobile.png',
    fullPage: true
  });
  await browser.close();
  console.log('PASS all ' + count + ' details at 390px');
})();
