/* 组员三：Live、人物与收藏。现场反向关联由同一份 setlist/cast 生成。 */
function renderLive() {
  const l = find('lives', currentId);
  if (!l) return missing();
  const g = find('groups', l.groupId);
  theme(g);
  setTitle(l.title);
  main.innerHTML = crumbs(g, '现场档案') +
    '<section class="detail-hero has-picture"><div><p class="muted">演出日期：' + esc(l.date) +
    '</p><h1>' + esc(l.title) + '</h1><p class="lead">' + esc(l.city) + ' · ' + esc(l.venue) +
    '</p>' + favoriteButton(l.id) + '</div>' + picture(l, 'live-picture') +
    '</section><section><h2>公演介绍</h2><p>' + esc(l.intro) + '</p>' +
    '</section><section><h2>参演阵容与现场担当</h2><div class="table-wrap"><table><thead><tr><th>参演女声优</th><th>该场现场工作</th></tr></thead><tbody>' +
    l.cast.map(function(c) {
      return '<tr><td>' + link('person', find('people', c.personId)) + '</td><td>' + esc(c.role) +
        '</td></tr>';
    }).join('') + '</tbody></table></div></section><section><h2>已公开歌单</h2><ol class="setlist">' + l.setlist.map(function(id) {
      return '<li>' + link('song', find('songs', id)) + '</li>';
    }).join('') + '</ol></section>' + sourceList(l.sources, l.coverage);
}

function renderPerson() {
  const p = find('people', currentId);
  if (!p) return missing();
  setTitle(p.name);
  const groups = DB.groups.filter(function(g) {
    return g.members.some(function(m) {
      return m.personId === p.id;
    });
  });
  theme(groups[0]);
  main.innerHTML = crumbs(null, '人物百科') + '<section class="detail-hero has-picture"><div><h1>' +
    esc(p.name) + '</h1><p class="lead">' + esc(p.reading) + '</p></div>' + picture(p,
      'person-picture') + '</section><div class="two-column"><section><h2>人物介绍</h2><p>' + esc(p.bio.split('本站先核实')[0]) + '</p>' + facts([
      ['所属事务所', p.agency]
    ]) + '</section><section><h2>代表作品与角色</h2><ul>' + p.works.map(function(w) {
      return '<li>' + esc(w) + '</li>';
    }).join('') + '</ul></section></div><section><h2>参与团体与饰演角色</h2>' + groups.map(function(g) {
      const m = g.members.find(function(m) {
        return m.personId === p.id;
      });
      return '<article class="membership"><h3>' + link('group', g) + '</h3><p>饰演角色：' + link(
          'character', characterFor(g.id, p.id), m.character) + ' · 角色担当：' + esc(m.role) +
        '</p></article>';
    }).join('') + '</section><section><h2>参与演出</h2>' + liveCards(DB.lives.filter(function(l) {
      return l.cast.some(function(c) {
        return c.personId === p.id;
      });
    })) + '</section>' + sourceList(p.sources);
}

function renderFavorites() {
  setTitle('收藏公演');
  const ids = favorites();
  main.innerHTML = crumbs(null, '收藏公演') +
    '<section class="detail-hero"><h1>收藏公演</h1><p class="lead">收藏保存在当前浏览器，刷新后继续查看。</p></section>' +
    (!storageAvailable ? note('当前浏览器不允许读取本地存储，请检查隐私设置。') : '') + (ids.length ? liveCards(DB.lives.filter(function(l) {
        return ids.includes(l.id);
      })) : empty('还没有收藏公演。打开任意 Live 页，点击「收藏公演」即可。')) + '<p><a href="index.html">返回首页探索团体</a></p>';
}
