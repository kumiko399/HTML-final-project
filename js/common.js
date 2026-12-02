/* 公共工具：普通脚本可在 file:// 下运行，不依赖服务器。 */
const DB = {
  groups: [],
  songs: [],
  lives: [],
  people: []
};
[window.BAND_DATA, window.MUSE_DATA, window.AQOURS_DATA].forEach(function(part) {
  if (!part) return;
  Object.keys(DB).forEach(function(key) {
    part[key].forEach(function(item) {
      if (!DB[key].some(function(old) {
          return old.id === item.id;
        })) DB[key].push(item);
    });
  });
});
// 角色档案与图片单独维护，不改变原有歌曲和现场关联。
DB.characters = window.CHARACTER_DATA || [];
const pictureMaps = {
  songs: window.SONG_IMAGES || {},
  lives: window.LIVE_IMAGES || {},
  people: window.PERSON_IMAGES || {}
};
Object.keys(pictureMaps).forEach(function(type) {
  DB[type].forEach(function(item) {
    item.image = pictureMaps[type][item.id];
  });
});

function characterFor(groupId, personId) {
  return DB.characters.find(function(c) {
    return c.groupId === groupId && c.personId === personId;
  });
}
// 图片只显示简短标题，来源集中放在页底的参考资料中。
const pagePictures = [];

function picture(item, kind) {
  const photo = item && item.image;
  if (!photo) return '';
  pagePictures.push(photo);
  let caption = photo.releaseTitle || '';
  if (photo.selection === 'unverified-first') caption = '相关公演影像';
  if (kind === 'live-picture' && photo.caption.includes('影像')) caption = '公演影像封面';
  return '<figure class="entry-picture ' + esc(kind || '') + '"><a href="' + esc(photo.src) +
    '" target="_blank" rel="noopener" aria-label="查看大图"><img src="' + esc(photo.src) + '" alt="' +
    esc(photo.alt || item.name || item.title) + '"></a>' + (caption ? '<figcaption>' + esc(
      caption) + '</figcaption>' : '') + '</figure>';
}
// 没有资料的字段不显示，避免在正文中反复出现占位文字。
function known(value) {
  return value && !/待|未列出|未公开/.test(value);
}

function facts(rows) {
  return '<dl>' + rows.filter(function(row) {
    return known(row[1]);
  }).map(function(row) {
    return '<dt>' + esc(row[0]) + '</dt><dd>' + esc(row[1]) + '</dd>';
  }).join('') + '</dl>';
}
const main = document.getElementById('main');
const page = document.body.dataset.page;
const currentId = new URLSearchParams(location.search).get('id');

function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, function(char) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    } [char];
  });
}

function find(type, id) {
  return DB[type].find(function(item) {
    return item.id === id;
  });
}

function link(type, item, label) {
  return item ? '<a href="' + type + '.html?id=' + encodeURIComponent(item.id) + '">' + esc(label ||
    item.title || item.name) + '</a>' : '<span>条目待补充</span>';
}

function sourceList(sources, coverage) {
  const links = (sources || []).slice();
  pagePictures.forEach(function(photo) {
    if (!links.some(function(s) {
        return s.url === photo.sourceUrl;
      })) links.push({
      label: photo.releaseTitle || photo.alt,
      url: photo.sourceUrl
    });
  });
  return '<details class="sources"><summary>参考资料</summary>' + (coverage ? '<p>' + esc(coverage) +
    '</p>' : '') + '<ul>' + links.map(function(s) {
    return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + '</a></li>';
  }).join('') + '</ul><p>仅列出已收录内容。资料整理于 2026 年 12 月，缺项不代表没有相关信息。</p></details>';
}

function crumbs(group, text) {
  return '<div class="crumb"><a href="index.html">百科首页</a> / ' + (group ? link('group', group) +
    ' / ' : '') + esc(text) + '</div>';
}

function note(text) {
  return '<aside class="note">' + esc(text) + '</aside>';
}

function empty(text) {
  return '<div class="empty">' + esc(text) + '</div>';
}

function missing() {
  main.innerHTML =
    '<section class="error"><h1>没有找到这个条目</h1><p>地址中的 ID 无效，或该条目尚未收录。</p><a class="button" href="index.html">返回百科首页</a></section>';
}

function setTitle(title) {
  document.title = title + ' · 从动画到舞台';
}

function theme(group) {
  if (group) document.documentElement.style.setProperty('--accent', group.color);
}

function liveCards(lives) {
  return lives.length ? '<div class="live-grid">' + lives.map(function(l) {
    return '<article class="live-card">' + (l.image ?
        '<a class="live-card-image" href="live.html?id=' + encodeURIComponent(l.id) +
        '"><img src="' + esc(l.image.src) + '" alt="' + esc(l.image.alt) +
        '" loading="lazy"></a>' : '') + '<span class="tag">线下 LIVE</span><h3>' + link('live',
      l) + '</h3><p>' + esc(l.date) + '</p><p>' + esc(l.city) + ' · ' + esc(l.venue) + '</p>' +
      favoriteButton(l.id) + '</article>';
  }).join('') + '</div>' : empty('暂无相关演出记录。');
}
let storageAvailable = true;

function favorites() {
  try {
    const ids = JSON.parse(localStorage.getItem('stage-favorites') || '[]');
    return Array.isArray(ids) ? ids.filter(function(id) {
      return !!find('lives', id);
    }) : [];
  } catch (error) {
    storageAvailable = false;
    return [];
  }
}

function favoriteButton(id) {
  return '<button class="favorite" data-favorite="' + esc(id) + '" aria-pressed="' + favorites()
    .includes(id) + '">' + (favorites().includes(id) ? '♥ 已收藏公演' : '♡ 收藏公演') + '</button>';
}

function updateFavoriteCount() {
  document.getElementById('favorite-count').textContent = favorites().length;
}
document.addEventListener('click', function(event) {
  const button = event.target.closest('[data-favorite]');
  if (!button) return;
  const id = button.dataset.favorite;
  let ids = favorites();
  ids = ids.includes(id) ? ids.filter(function(value) {
    return value !== id;
  }) : ids.concat(id);
  try {
    localStorage.setItem('stage-favorites', JSON.stringify(ids));
  } catch (error) {
    button.textContent = '浏览器禁止本地存储，无法保存';
    return;
  }
  if (page === 'favorites') renderFavorites();
  else {
    button.outerHTML = favoriteButton(id);
  }
  updateFavoriteCount();
});
