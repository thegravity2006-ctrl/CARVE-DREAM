# CARVE DREAM

琢光绮梦团队出品。静态网站可直接打开 `docs/index.html`，无需安装依赖。站内路径均为相对路径。

- 从 `main` 分支的 `/docs` 目录发布 GitHub Pages。发布地址为 https://thegravity2006-ctrl.github.io/CARVE-DREAM/ 。
- 如改用 Cloudflare Pages，选择同一仓库和分支，构建命令留空，输出目录填写 `docs`。
- `docs/city.js` 中前三张是中央商务区截图的 AI 渲染版，随后六张是实景图，最后六张为摄影比赛作品。图注为描述性标题。网页宣传片保留完整内容和原声音轨，转码为 720p。
- 在 `docs/materials.js` 中管理学习资料。电子资料放在 `docs/files`。请勿添加密钥或私人资料。收藏和游戏纪录仅存储在访问者自己的浏览器。
- 在安装 Node.js 20 或更新版本的环境运行 `node --test tests/games.test.cjs` 检查游戏核心逻辑。
