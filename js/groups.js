/* 组员一：首页、团体与成员表。 */
function renderHome() {
  main.innerHTML =
    '<section class="hero"><h1>从动画到舞台：跨次元音乐团体百科</h1><p>介绍 BanG Dream! 和 Love Live! 的团体、歌曲、角色与声优。</p></section>' +
    ['BanG Dream!', 'Love Live!'].map(function(project, index) {
      const groups = DB.groups.filter(function(g) {
        return g.project.includes(index === 0 ? 'BanG' : 'Love');
      });
      return '<section><h2>' + project + '</h2><div class="group-grid">' + groups.map(function(g) {
        return '<a class="group-card" style="--group-color:' + g.color +
          '" href="group.html?id=' + g.id + '"><h3>' + esc(g.name) + '</h3><p>' + esc(g.intro) + '</p><small>' + DB.songs.filter(function(s) {
            return s.groupId === g.id;
          }).length + ' 首歌曲 · ' + DB.lives.filter(function(l) {
            return l.groupId === g.id;
          }).length + ' 场公演</small></a>';
      }).join('') + '</div></section>';
    }).join('');
}

function renderGroup() {
  const g = find('groups', currentId);
  if (!g) return missing();
  theme(g);
  setTitle(g.name);
  const songs = DB.songs.filter(function(s) {
    return s.groupId === g.id;
  });
  main.innerHTML = crumbs(null, g.name) + '<section class="detail-hero"><h1>' + esc(g.name) +
    '</h1><p class="lead">' + esc(g.intro) +
    '</p><div class="anchor-nav"><a href="#members">成员档案</a><a href="#songs">歌曲目录 · ' + songs.length +
    '</a><a href="#lives">线下 Live</a></div></section><div class="two-column"><section><h2>音乐特色</h2><p>' +
    esc(g.style) + '</p></section><section><h2>活动历程</h2><ul class="timeline">' + g.history.map(
      function(t) {
        return '<li>' + esc(t) + '</li>';
      }).join('') +
    '</ul></section></div><section id="members"><h2>团体成员</h2><p class="muted">下表为角色在团体中的担当；声优在具体演出中的工作请见 Live 页。</p>' +
    characterCards(DB.characters.filter(function(c) {
      return c.groupId === g.id;
    })) +
    '<div class="table-wrap"><table><thead><tr><th>角色名</th><th>团内担当</th><th>对应女声优</th></tr></thead><tbody>' +
    g.members.map(function(m) {
      return '<tr><td>' + link('character', characterFor(g.id, m.personId), m.character) +
        '</td><td>' + esc(m.role) + '</td><td>' + link('person', find('people', m.personId)) +
        '</td></tr>';
    }).join('') +
    '</tbody></table></div></section><section id="songs"><div class="section-heading"><h2>歌曲目录 <small>' +
    songs.length +
    ' 首</small></h2><label class="search-label">搜索本团歌曲<input id="song-search" type="search" placeholder="输入原名或已收录中文别名" autocomplete="off"></label></div>' +
    '<p id="search-status" class="muted" role="status" aria-live="polite"></p><div id="song-results"></div></section><section id="lives"><h2>线下 Live 档案</h2>' +
    liveCards(DB.lives.filter(function(l) {
      return l.groupId === g.id;
    })) + '</section>' + sourceList(g.sources, g.coverage);
  setupSearch(songs);
}
