function renderKnowledge() {
  const nodes = [
    ['HTML', '内容的骨架',
      '语义标签 header、nav、main、section、footer；table 整理成员；figure、figcaption 说明资料图片；a 与 URL 参数连接各类条目。',
      'group.html?id=poppin-party', '查看团体模板', 'groups.js'
    ],
    ['CSS', '页面的外观', 'Grid 双栏卡片，Flex 导航；CSS 变量区分团体代表色；媒体查询适配窄屏；focus-visible 提供键盘焦点。',
      'index.html', '查看首页布局', 'css/style.css'
    ],
    ['JavaScript', '数据与交互', '数组 filter 搜索歌曲，find 按 ID 查找条目；模板函数复用详情结构；addEventListener 监听输入和收藏。',
      'group.html?id=poppin-party#songs', '体验歌名搜索', 'songs.js'
    ],
    ['HTML5 API', '浏览器里的能力', 'localStorage 保存收藏；URLSearchParams 读取查询参数；原生 history 与超链接支持浏览器返回。',
      'favorites.html', '查看收藏页', 'live-people.js'
    ]
  ];
  main.innerHTML = crumbs(null, '课程知识图谱') +
    '<section class="detail-hero"><h1>知识点，从代码走进页面</h1><p class="lead">以百科网站为中心，连接结构、样式、行为与浏览器能力。</p></section><section class="mindmap"><div class="map-root">跨次元音乐团体百科<span>原生前端 · 本地运行</span></div><div class="map-branches">' +
    nodes.map(function(n) {
      return '<article><span class="tag">' + n[0] + '</span><h2>' + n[1] + '</h2><p>' + n[2] +
        '</p><a href="' + n[3] + '">' + n[4] + '</a></article>';
    }).join('') +
    '</div></section><section><h2>三人分工与讲解路线</h2><div class="table-wrap"><table><thead><tr><th>成员</th><th>模块</th><th>讲解重点</th></tr></thead><tbody><tr><td>成员一（待填写）</td><td>首页与团体 · js/groups.js</td><td>语义结构、卡片 Grid、循环渲染成员表</td></tr><tr><td>成员二（待填写）</td><td>歌曲与搜索 · js/songs.js</td><td>输入框、字符串规范化、filter 筛选、无结果反馈</td></tr><tr><td>成员三（待填写）</td><td>Live、人物与角色 · js/live-people.js、js/characters.js</td><td>有序歌单、角色与声优关联、图片说明、反向查询、收藏持久化</td></tr></tbody></table></div></section><section><h2>数据如何连接？</h2><div class="data-flow">团体 groupId <span>→</span> 歌曲 song.id <span>←</span> 公演 setlist <span>→</span> 人物 cast.personId</div><p>歌曲页不单独存一份演出列表，而是从所有公演的 setlist 查找歌曲 ID。同样，人物页从 cast 查找参演记录。维护一份数据即可同步多个页面。</p></section>';
}
const renderers = {
  index: renderHome,
  group: renderGroup,
  song: renderSong,
  live: renderLive,
  person: renderPerson,
  character: renderCharacter,
  knowledge: renderKnowledge,
  favorites: renderFavorites
};
try {
  (renderers[page] || missing)();
  updateFavoriteCount();
} catch (error) {
  main.innerHTML = '<h1>资料加载失败</h1><p>请确认完整解压网站，且 data 与 js 文件夹与首页在同一目录。</p>';
  console.error(error);
}
