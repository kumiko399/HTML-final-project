const fs = require('fs'),
  vm = require('vm'),
  assert = require('assert'),
  path = require('path');
const w = {};
for (const f of ['bangdream', 'muse', 'aqours']) vm.runInNewContext(fs.readFileSync('data/' + f +
  '.js', 'utf8'), {
  window: w
});
const db = {};
for (const k of ['groups', 'songs', 'lives', 'people']) {
  db[k] = Object.values(w).flatMap(d => d[k]);
  assert.equal(new Set(db[k].map(x => x.id)).size, db[k].length, k + ' duplicate');
}
for (const g of db.groups) {
  for (const m of g.members) assert(db.people.some(p => p.id === m.personId));
}
for (const s of db.songs) {
  assert(db.groups.some(g => g.id === s.groupId));
  assert(s.sources.length);
}
for (const l of db.lives) {
  for (const id of l.setlist) assert(db.songs.some(s => s.id === id), 'song ' + id);
  for (const c of l.cast) assert(db.people.some(p => p.id === c.personId));
}
for (const file of fs.readdirSync('.').filter(f => f.endsWith('.html'))) {
  const t = fs.readFileSync(file, 'utf8');
  for (const m of t.matchAll(/(?:src|href)="([^"#?]+)(?:[?#][^"]*)?"/g))
    if (!/^https?:/.test(m[1])) assert(fs.existsSync(m[1]), file + ' ' + m[1]);
}
console.log('PASS: unique IDs, all relationships and local resource paths');
console.log(JSON.stringify(db.groups.map(g => ({
  group: g.name,
  songs: db.songs.filter(s => s.groupId === g.id).length,
  lives: db.lives.filter(l => l.groupId === g.id).length
})), null, 2));
console.log('People:', db.people.length);
