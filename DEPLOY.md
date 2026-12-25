# 萤州市 Yingzhou City&琢光绮梦 Carve Dream

GitHub Pages 从 main 分支的 /docs 目录自动发布。网站位于 https://thegravity2006-ctrl.github.io/CARVE-DREAM/ 。

- 首页只展示轮播和板块预览。子页链接由 docs/shared.js 生成。城市分区、首页轮播及规划构想在 docs/city.js 维护。图集地址为 gallery.html#区域编号，末尾加 /图片编号 可直接查看大图。首页轮播的第一张对应 index.html 的首屏预加载图片。服运会独立放在 docs/sports.html，项目和排名由 docs/sports.js 管理。摄影比赛作品不加滤镜。
- 萤州日报的新闻列表在 `docs/news-data.js` 的 `dailyNews` 数组中。每条新闻填写 `date`（YYYY-MM-DD）、`title` 和 `body`，可选填 `summary`。只放可公开的内容。图文新闻可参照会议中心的稿件填写 album 和 sections，图片编号对应 docs/city.js 的场景及 assets 下的同名 JPG。页面按日期倒序显示，首条图文新闻默认展开，首页自动显示最近一条新闻的标题。新闻搜索包含图注。修改数据时，同步更新首页和日报页引用的 `news-data.js` 版本号。
- 在 docs/sports.js 的 events 里维护当届比赛项目，schedule 在比赛前后加入开幕式和闭幕式。projects 同时收录往届项目。podiums 按届次和项目编号保存前三名，缺少记录时网页显示“暂无数据”。修改届次时同步更新 docs/index.html 的赛事预览和 docs/sports.html 的届次选项、历届卡片及影像标题。
- 五份历史公示仅发布重新排版的网页文字。docs/reader.js 在访客浏览器中按页生成阅读图片，没有上传公示源 PDF 或原页扫描图。公开页面内容仍可被复制或截图。
- 留言使用公开仓库的 Issue #1。网页仅以纯文本显示最近三条评论，不存储登录凭据。访客需要在 GitHub 登录后发布。
- 学习资料在 docs/materials.js 中管理。英语作文 PDF 和宣传片是独立的公开资源。个人收藏和游戏成绩仅保存在本地浏览器。
- 运行 `node --test tests/*.test.cjs` 可检查两个小游戏和站点链接。无需构建步骤或自行维护服务器。
