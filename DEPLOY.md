# 萤州市 Yingzhou City&琢光绮梦 Carve Dream

GitHub Pages 从 main 分支的 /docs 目录自动发布。网站位于 https://thegravity2006-ctrl.github.io/CARVE-DREAM/ 。

- 首页只展示轮播和板块预览。子页链接由 docs/shared.js 生成。城市图集及规划构想在 docs/city.js 维护。服运会独立放在 docs/sports.html，项目和排名由 docs/sports.js 管理。摄影比赛作品不加滤镜。
- 五份历史公示仅发布重新排版的网页文字。docs/reader.js 在访客浏览器中按页生成阅读图片，没有上传公示源 PDF 或原页扫描图。公开页面内容仍可被复制或截图。
- 留言使用公开仓库的 Issue #1。网页仅以纯文本显示最近三条评论，不存储登录凭据。访客需要在 GitHub 登录后发布。
- 学习资料在 docs/materials.js 中管理。英语作文 PDF 和宣传片是独立的公开资源。个人收藏和游戏成绩仅保存在本地浏览器。
- 运行 `node --test tests/*.test.cjs` 可检查两个小游戏和站点链接。无需构建步骤或自行维护服务器。
