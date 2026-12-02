# HTML期末作业

《从动画到舞台：跨次元音乐团体百科》是使用原生 HTML、CSS 和 JavaScript 制作的课程网站。

下载或克隆整个仓库后，双击 `index.html` 即可浏览，无需安装依赖或启动服务器。官方试听和参考资料需要联网。

## 网站内容

- BanG Dream!：Poppin'Party、Roselia。
- Love Live!：μ's（缪斯）、Aqours。
- 团体、歌曲、公演、声优和角色百科。
- 歌名搜索、公演收藏和课程知识图谱。

资料为阶段性收录，具体来源与收录范围保留在条目和数据文件中。

## 目录

- 根目录 HTML：各类页面模板。
- `css/style.css`：网站样式。
- `js/`：页面渲染、搜索与收藏功能。
- `data/`：网站数据及图片来源。
- `assets/`：本地图片。
- `tests/`：检查与打包脚本，仅开发时使用。
- `AGENTS.md`：项目维护约定。

## 开发检查

安装 Node.js 后，可运行 `node tests/check.js` 检查数据关联与本地文件。
浏览器检查脚本使用 Playwright 和 Windows 本机 Chrome，运行前需安装测试依赖；浏览网站本身无需这些依赖。

`node tests/package.cjs` 可生成 `release/` 交付目录。依赖、缓存、截图与重复交付包不纳入 Git。

网站资料图片的具体来源保存在数据文件中，图片权利归原权利人；本仓库不对第三方素材授予额外许可。
