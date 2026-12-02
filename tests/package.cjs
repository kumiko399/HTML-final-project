// 只复制网站运行必需的文件，避免把采集缓存和测试依赖交给读者。
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const dataFiles = ['bangdream', 'muse', 'aqours', 'characters', 'person-images', 'release-images'];
const files = ['index', 'group', 'song', 'live', 'person', 'character', 'knowledge', 'favorites']
  .map(name => name + '.html');
files.push('css/style.css');
for (const name of ['common', 'groups', 'songs', 'live-people', 'characters', 'app']) files.push(
  'js/' + name + '.js');
const w = {};
for (const name of dataFiles) {
  files.push('data/' + name + '.js');
  vm.runInNewContext(fs.readFileSync('data/' + name + '.js', 'utf8'), {
    window: w
  });
}
const images = [...w.CHARACTER_DATA.map(c => c.image), ...Object.values(w.PERSON_IMAGES), ...Object.values(w.SONG_IMAGES), ...Object.values(w.LIVE_IMAGES)
];
files.push(...new Set(images.map(p => p.src)));
for (const file of files) {
  const destination = path.join('release', file);
  fs.mkdirSync(path.dirname(destination), {
    recursive: true
  });
  fs.copyFileSync(file, destination);
}
// 同步后比较字节，防止交付包仍留着旧版本页面。
for (const file of files) {
  if (!fs.readFileSync(file).equals(fs.readFileSync(path.join('release', file)))) throw Error(file +
    ' differs');
}
console.log('Packaged ' + files.length + ' website files, including ' + new Set(images.map(p => p.src)).size + ' local images.');
