const {
  chromium
} = require('playwright');
const assert = require('assert');
(async function() {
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
  const pages = ['group.html?id=muse', 'song.html?id=muse-4f3f313eb6',
    'person.html?id=poppin-party-person-0', 'character.html?id=poppin-party-character-0',
    'live.html?id=pop-breakthrough-day1'
  ];
  for (const address of pages) {
    await page.goto('file:///D:/HTML_finalTest/' + address);
    const text = await page.locator('main').innerText();
    assert(!/待核实|待审核|图片来源|版权归|当前来源未列出/.test(text), address);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.equal(await page.locator('details.sources[open]').count(), 0);
    await page.locator('details.sources summary').click();
    assert(await page.locator('details.sources a').count());
  }
  await page.goto('file:///D:/HTML_finalTest/person.html?id=poppin-party-person-0');
  await page.screenshot({
    path: 'tests/simple-person-mobile.png',
    fullPage: true
  });
  await browser.close();
  console.log('PASS: simplified visible text, collapsed references, mobile layout.');
})();
