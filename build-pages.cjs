const fs = require('fs');
const pages = {
  index: '首页',
  group: '团体百科',
  song: '歌曲档案',
  live: '现场档案',
  person: '人物百科',
  character: '角色百科',
  knowledge: '课程知识图谱',
  favorites: '我的收藏'
};
for (const [page, title] of Object.entries(pages)) fs.writeFileSync(page + '.html',
  `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · 从动画到舞台</title><link rel="stylesheet" href="css/style.css"></head>
<body data-page="${page}"><a class="skip" href="#main">跳到正文</a><header><a class="brand" href="index.html"><span>从动画到舞台</span></a><nav aria-label="主导航"><a href="index.html">百科首页</a><a href="favorites.html">收藏公演 <span id="favorite-count">0</span></a><a href="knowledge.html">课程知识图谱</a></nav></header><main id="main"></main><footer><div><strong>从动画到舞台</strong><p>网页前端开发课程作业</p></div><div><strong>版权所有：班别、学号、姓名</strong><p>成员一：[班别待填写] · [学号待填写] · [姓名待填写]<br>成员二：[班别待填写] · [学号待填写] · [姓名待填写]<br>成员三：[班别待填写] · [学号待填写] · [姓名待填写]</p><a href="knowledge.html">查看知识点与模块分工</a></div></footer><script src="data/bangdream.js"></script><script src="data/muse.js"></script><script src="data/aqours.js"></script><script src="data/characters.js"></script><script src="data/person-images.js"></script><script src="data/release-images.js"></script><script src="js/common.js"></script><script src="js/groups.js"></script><script src="js/songs.js"></script><script src="js/live-people.js"></script><script src="js/characters.js"></script><script src="js/app.js"></script></body></html>`
  );
