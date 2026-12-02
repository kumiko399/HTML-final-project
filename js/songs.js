/* 组员二：歌曲表格、搜索与歌曲详情。 */
function normalized(text) {
  return String(text).normalize('NFKC').toLowerCase().trim();
}

function setupSearch(songs) {
  const input = document.getElementById('song-search');

  function refresh() {
    const query = normalized(input.value);
    const results = songs.filter(function(song) {
      return normalized([song.title].concat(song.aliases || []).join(' ')).includes(query);
    });
    document.getElementById('search-status').textContent = '显示 ' + results.length + ' / ' + songs.length + ' 首歌曲';
    document.getElementById('song-results').innerHTML = results.length ? '<div class="song-list">' +
      results.map(function(s, index) {
        return '<article class="song-row"><span class="song-number">' + String(index + 1)
          .padStart(2, '0') + '</span><div><h3>' + link('song', s) + '</h3><p>' + esc((s.aliases || []).join(' / ') || (known(s.artist) ? s.artist : '')) +
          '</p></div><span class="song-date">' + esc(s.releases[0] && s.releases[0].date || '—') +
          '</span><span aria-hidden="true">↗</span></article>';
      }).join('') + '</div>' : empty('没有找到匹配歌曲。试试日文原名或更短的关键词。');
  }
  input.addEventListener('input', refresh);
  refresh();
}

function renderSong() {
  const s = find('songs', currentId);
  if (!s) return missing();
  const g = find('groups', s.groupId);
  theme(g);
  setTitle(s.title);
  const lives = DB.lives.filter(function(l) {
    return l.setlist.includes(s.id);
  });
  main.innerHTML = crumbs(g, '歌曲档案') + '<section class="detail-hero has-picture"><div><h1>' + esc(s.title) + '</h1><p class="lead">' + esc(known(s.artist) ? s.artist : '') + '</p><p>' + esc((s.aliases || []).join(' · ')) + '</p></div>' + picture(s, 'cover-picture') +
    '</section><div class="two-column"><section><h2>歌曲介绍</h2><p>' + esc(s.intro.includes(
      '本站暂未完成逐曲听评') ? '《' + s.title + '》收录于《' + s.releases[0].title + '》。' : s.intro) + '</p>' + (s.listen ? '<a class="button" href="' + esc(s.listen) +
      '" target="_blank" rel="noopener noreferrer">试听 / 发行页面</a>' : '') + '</section>' + ([s.credits.lyrics, s.credits.compose, s.credits.arrange
    ].some(known) ? '<section><h2>制作信息</h2>' + facts([
      ['作词', s.credits.lyrics],
      ['作曲', s.credits.compose],
      ['编曲', s.credits.arrange]
    ]) + '</section>' : '') + '</div><section><h2>发行与收录版本</h2>' +
    '<div class="table-wrap"><table><thead><tr><th>唱片 / 发表信息</th><th>发行日期</th><th>版本</th></tr></thead><tbody>' +
    s.releases.map(function(r) {
      return '<tr><td>' + esc(r.title) + '</td><td>' + esc(r.date || '—') + '</td><td>' + esc(r.version || '原版') + '</td></tr>';
    }).join('') + '</tbody></table></div></section><section><h2>现场演出记录</h2>' + liveCards(lives) +
    '</section>' + sourceList(s.sources);
}
