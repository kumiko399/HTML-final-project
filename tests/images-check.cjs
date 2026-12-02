const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const {
  chromium
} = require('playwright');
const w = {};
for (const f of ['bangdream', 'muse', 'aqours', 'characters', 'person-images', 'release-images']) {
  vm.runInNewContext(fs.readFileSync('data/' + f + '.js', 'utf8'), {
    window: w
  });
}
const parts = [w.BAND_DATA, w.MUSE_DATA, w.AQOURS_DATA];
const characters = w.CHARACTER_DATA;
for (const [key, map] of [
    ['songs', w.SONG_IMAGES],
    ['lives', w.LIVE_IMAGES],
    ['people', w.PERSON_IMAGES]
  ]) {
  const entries = parts.flatMap(d => d[key]);
  assert.equal(Object.keys(map).length, entries.length, key + ' image coverage');
  for (const entry of entries) assert(map[entry.id]?.src, entry.id + ' missing image');
}
assert.equal(characters.length, 28);
assert.equal(new Set(characters.map(c => c.id)).size, 28);
for (const c of characters) {
  const g = parts.flatMap(d => d.groups).find(g => g.id === c.groupId);
  assert(g && g.members.some(m => m.personId === c.personId));
  assert(c.bio && c.sources.length);
}
const pictures = [...characters.map(c => c.image), ...Object.values(w.PERSON_IMAGES), ...Object.values(w.SONG_IMAGES), ...Object.values(w.LIVE_IMAGES)
].filter(Boolean);
for (const p of pictures) {
  assert(p.src.startsWith('assets/'));
  assert(fs.statSync(p.src).size > 200, p.src);
  assert(p.sourceUrl && p.caption && p.alt, p.src + ' attribution');
}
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
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const root = 'file:///D:/HTML_finalTest/';
  // 每个独立图片都让浏览器解码，识别下载到 HTML、损坏文件等问题。
  await page.goto(root + 'index.html');
  for (const src of new Set(pictures.map(p => p.src))) {
    assert(await page.evaluate(src => new Promise(resolve => {
      const i = new Image();
      i.onload = () => resolve(i.naturalWidth > 0);
      i.onerror = () => resolve(false);
      i.src = src;
    }), src), src + ' image decode');
  }
  for (const c of characters) {
    await page.goto(root + 'character.html?id=' + c.id);
    assert((await page.locator('h1').textContent()).includes(c.name));
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), c.id +
      ' overflow');
    assert(await page.locator('a[href="person.html?id=' + c.personId + '"]').count());
  }
  for (const g of parts.flatMap(d => d.groups)) {
    await page.goto(root + 'group.html?id=' + g.id);
    await page.locator('.character-card').first().click();
    await page.locator('.button').first().click();
    assert(await page.locator('.membership a[href^="character.html"]').count());
    await page.locator('.membership a[href^="character.html"]').first().click();
    await page.goBack();
    assert(page.url().includes('person.html'));
  }
  await page.goto(root + 'character.html?id=invalid');
  assert((await page.locator('h1').textContent()).includes('没有找到'));
  await page.goto(root + 'character.html?id=' + characters[0].id);
  await page.screenshot({
    path: 'tests/character-mobile.png',
    fullPage: true
  });
  await page.setViewportSize({
    width: 1440,
    height: 1000
  });
  await page.screenshot({
    path: 'tests/character-desktop.png',
    fullPage: true
  });
  assert.deepEqual(errors, []);
  await browser.close();
  console.log(
    'PASS: 28 character pages, all unique image files decoded, source metadata, links, history, invalid IDs, mobile overflow'
    );
  console.log('Coverage', {
    characters: characters.filter(c => c.image).length,
    people: Object.keys(w.PERSON_IMAGES).length,
    songs: Object.keys(w.SONG_IMAGES).length,
    lives: Object.keys(w.LIVE_IMAGES).length,
    files: new Set(pictures.map(p => p.src)).size
  });
})();
