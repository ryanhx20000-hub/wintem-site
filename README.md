# WINTEAM 创意域

一套纯静态的个人网页作品集：一个汇总入口，装着音乐播放器、五个小游戏和一套本地工具箱；另有一个独立的第一人称战术射击游戏 **Sector 07**。

没有构建步骤，没有后端，没有数据库。把整个文件夹丢到任意静态服务器（GitHub Pages、Qoder Sites、Nginx、对象存储）就能跑。

---

## 1. 内容一览

| 板块 | 入口 | 说明 |
| --- | --- | --- |
| 汇总入口 | `index.html` | 封面 → 领域选择 → 各作品，带换页动效和返回按钮 |
| 音乐 | `pages/music.html` | 唱片室，收录《四月的谎》《温水》两首歌 |
| 音乐 · 演唱会版 | `pages/song-1.html` | 《四月的谎》全屏歌词 / 演唱会视觉 |
| 音乐 · 播放器 | `pages/song-2.html` | 《温水》黑胶播放器 |
| 游戏 | `pages/games.html` | 五个游戏的合集入口 |
| 四季微缩世界 | `pages/game.html` | Three.js 玻璃罩庭院，可旋转缩放 |
| 暮色巡航 | `pages/dusk.html` | 像素风飞行，鼠标转向 |
| 绵绵牧场 | `pages/ranch.html` | 手绘小羊牧场，可领养 / 改名 |
| 山道赛车 | `pages/race.html` | Three.js 山道竞速，键盘 / 触屏都能玩 |
| 枪战游戏 | `sector07/index.html` | 第一人称战术射击，独立全屏页 |
| 工具 | `pages/tools.html` | 20 个本地工具的总览 |
| 工具箱 | `pages/toolbox-pro/index.html` | 文本 / 开发 / 图片 / 文件工具，全部在浏览器本地处理 |

---

## 2. 目录结构

```text
wintem-site/
├─ index.html                     # 汇总入口（iframe 壳 + 加载遮罩 + 返回键）
├─ 404.html                       # GitHub Pages 404 页
├─ .nojekyll                      # 告诉 GitHub Pages 不要走 Jekyll
├─ .gitignore
├─ preview.bat                    # Windows 一键本地预览
├─ README.md
├─ docs/
│  ├─ DEPLOY-GitHub-Pages.md      # GitHub 上传 + 开 Pages 的分步教程
│  └─ DEPLOY-Qoder-Sites.md       # 迁移到 Qoder Sites 的改动与流程
├─ assets/
│  ├─ css/
│  │  └─ hub.css                  # 汇总入口的样式
│  ├─ js/
│  │  ├─ hub.js                   # 汇总入口：路由表、iframe 换页、返回键
│  │  ├─ page-bridge.js           # 子页面 ↔ 外壳通信；单开时走原生跳转
│  │  └─ standalone-nav.js        # 单开作品页时补一个返回按钮
│  ├─ fonts/                      # 自托管字体（Silkscreen / IBM Plex Mono）
│  ├─ img/
│  │  └─ favicon.svg
│  └─ vendor/
│     └─ three-0.156.0.min.js     # 牧场页用的 Three.js（原先是 jsDelivr CDN）
├─ pages/                         # 汇总入口里的 12 个页面
│  ├─ cover.html                  # 封面：可拖拽的 WINTEAM 字形
│  ├─ portal.html                 # 选择领域：音乐 / 游戏 / 工具
│  ├─ music.html
│  ├─ song-1.html
│  ├─ song-2.html
│  ├─ games.html
│  ├─ game.html
│  ├─ dusk.html
│  ├─ ranch.html
│  ├─ race.html
│  ├─ tools.html
│  └─ toolbox-pro/
│     └─ index.html               # 工具箱 SPA（内部用 #/tool/xxx 路由）
└─ sector07/
   └─ index.html                  # 枪战游戏，24.5 MB 单文件，独立打开
```

所有页面之间的引用都是**相对路径**，所以放在 `https://用户名.github.io/仓库名/` 这种子路径下也不会 404。

---

## 3. 本地预览

> 不要直接双击 `index.html`。汇总入口是用 iframe 装子页面的，浏览器在 `file://` 下会限制同源访问；个别浏览器还会拦掉内嵌音频。用下面任意一种方式起一个本地服务器。

### 方式 A：Windows 一键（推荐）

双击根目录的 `preview.bat`。它会用 Python 起一个 `http://127.0.0.1:8080` 的服务器并打开浏览器。关掉黑窗口即停止。

需要电脑里有 Python（Windows 应用商店或 [python.org](https://www.python.org/downloads/) 安装，安装时勾选 “Add python.exe to PATH”）。

### 方式 B：命令行

在项目根目录打开 PowerShell：

```powershell
# Python 3
python -m http.server 8080

# 或者 Node.js
npx serve -l 8080
```

然后访问 `http://127.0.0.1:8080/`。

### 方式 C：VS Code

安装 Live Server 插件 → 右键 `index.html` → **Open with Live Server**。

---

## 4. 它是怎么拼起来的

### 4.1 汇总入口

`index.html` 只做三件事：

1. 用一个全屏 `iframe` 装当前作品页；
2. 换页时**整个 iframe 换新**，让上一页的 WebGL 上下文、定时器和音频一起释放；
3. 在需要的位置显示「返回」按钮（歌曲页回音乐、游戏页回游戏领域、工具箱回工具）。

路由表在 `assets/js/hub.js` 的 `ROUTES` 里：

```js
cover   → pages/cover.html
portal  → pages/portal.html
music   → pages/music.html
song-1  → pages/song-1.html
...
toolbox → pages/toolbox-pro/index.html
```

### 4.2 子页面怎么和外壳说话

`assets/js/page-bridge.js` 统一处理：

- 在汇总壳里（父窗口带 `window.__WINTEAM_HOST__ === true`）：
  点击站内链接不真的跳转，而是 `postMessage({ __wt: 1, go: 'music', hash: '' })`，由外壳换 iframe；
  站外链接 / `target="_blank"` 的链接（例如 Sector 07）交给新标签页打开。
- 单独打开某个作品页：不拦截任何链接，浏览器原生跳转，页面之间照样能走。

### 4.3 单独打开也不迷路

歌曲、游戏、工具箱这些“叶子页”在单独访问时会由 `standalone-nav.js` 注入一个返回按钮（在汇总壳里不显示，避免和外壳的返回键重复）。

---

## 5. 这次整理做了什么

| 项目 | 整理前 | 整理后 |
| --- | --- | --- |
| 页面组织 | 一个 20 MB 的 `index (2).html`，12 个页面以 base64 塞在 `<script type="application/octet-stream">` 里，运行时 `atob` + `document.write` | 12 个真实 HTML 文件 + 共享外壳，浏览器可缓存、可直接分享单页链接 |
| 路由 | 每个页面尾部复制一份“one-file router bridge” | 统一为 `assets/js/page-bridge.js` |
| 单开体验 | 单独打开子页时链接被桥接脚本拦掉，点了没反应 | 单开走原生跳转，并补返回按钮 |
| 第三方依赖 | 牧场页从 jsDelivr 拉 Three.js；暮色页从 Google Fonts 拉字体 | Three.js、字体全部本地化，断网 / 国内网络也能显示 |
| 入口 | `index (2).html`，文件名带空格和括号，URL 不友好 | `index.html` |
| 枪战游戏 | 独立的 `Sector07.html`，汇总页没有入口 | 收进 `sector07/index.html`，并在「领域 → 游戏」和「游戏页」都加了入口 |
| 测试钩子 | 赛车页会在 `?shot` 时把 canvas 传到 `127.0.0.1:8124`，`dbgPost` 会发本地调试上报 | 已删除截图上传和本地上报；不影响正常游玩 |
| 杂项 | 无 404、无图标、无说明 | 补了 `404.html`、favicon、`.nojekyll`、`.gitignore`、README 和两份部署文档 |

原有视觉、音频、游戏逻辑没有改动；改动集中在“装载方式”和“页面之间怎么走”。

---

## 6. 日常维护

### 改某一件作品

直接编辑 `pages/` 下对应的 HTML。所有 CSS / JS / 图片 / 音频都在这一个文件里，改完刷新即可，没有编译步骤。

### 加一件新作品

1. 把新页面放进 `pages/`（例如 `pages/new-work.html`）；
2. 在 `assets/js/hub.js` 的 `ROUTES`、`NAME`、`BACK` 里各加一行；
3. 在 `pages/portal.html` 或 `pages/games.html` 里加一个链接；
4. 如果它是叶子页（没有自己的返回入口），在 `pages/new-work.html` 的 `</body>` 前加：
   ```html
   <script src="../assets/js/standalone-nav.js" defer></script>
   ```
   并在 `standalone-nav.js` 的 `CONF` 里补一条返回目标。

### 换 Three.js 版本

`pages/ranch.html` 用的是本地 `assets/vendor/three-0.156.0.min.js`。换版本时同时改文件名和 `ranch.html` 里的 `<script src>` 即可。`game.html` 和 `race.html` 各自内嵌了 Three.js，升级要动页面内部，风险较高，非必要不建议。

### 本地自检清单

- 首页封面能进「领域」；
- 音乐两首能播放、进度条能走；
- 五个游戏都能进入，返回键能回到游戏领域；
- 工具箱能打开任意一个工具，刷新后 `#/tool/xxx` 还在；
- 手机竖屏没有横向滚动条；
- 浏览器控制台没有红色报错。

---

## 7. 兼容性与已知限制

- 目标浏览器：Chrome / Edge / Safari / Firefox 的近两年版本；游戏页需要 WebGL 2。
- `sector07/index.html` 单文件 **24.5 MB**，第一次打开需要下载完整文件，手机流量下请留意；进入后是离线的。
- `pages/race.html` 约 **7.3 MB**，首次进入同样需要一点加载时间。
- 音频受浏览器自动播放策略限制：必须由用户点击（唱片 / 播放键）后才能出声。
- iOS Safari 对 iframe 内的 WebGL 内存较敏感；如果在汇总壳里玩游戏卡顿，直接打开对应的 `pages/xxx.html` 或 `sector07/index.html` 会更稳。
- 全部工具都在浏览器本地运行，不上传文件；清除浏览器数据会丢工具箱里的收藏 / 最近记录。

---

## 8. 素材与版权

- 页面设计、文案、音乐（《四月的谎》《温水》）来自原作者；音乐页标注为 “作者 dlx · AI 制作”，商用前请自行确认授权。
- Three.js：MIT。
- 字体 Silkscreen、IBM Plex Mono：SIL Open Font License。
- Sector 07 内嵌模型与贴图（页面头部注释里保留了原始出处）：
  - Microsoft Rocketbox Military Male 01 — MIT
  - High Poly AK-47 by Lamoot — CC0
  - Rigged Hand by J-Toastie — CC BY 3.0
  - AK-74M / FPS rig by cktang88 等 — CC BY 4.0
  - Mossy Stone Wall by Amal Kumar, Poly Haven — CC0
- 如果要把这套作品公开商用，请逐项核对上述素材的许可证，尤其是 CC BY 类素材需要保留署名。

---

## 9. 部署

短链接（直接进作品领域页）：**<https://ryanhx20000-hub.github.io/>**

线上地址：**<https://ryanhx20000-hub.github.io/wintem-site/>**

仓库地址：**<https://github.com/ryanhx20000-hub/wintem-site>**

短链接由独立仓库 `ryanhx20000-hub.github.io` 提供，只做一件事：打开后自动跳到 `wintem-site/?p=portal`。以后更新作品只需要改 `wintem-site`，短链接不用动。

- GitHub Pages：见 [`docs/DEPLOY-GitHub-Pages.md`](docs/DEPLOY-GitHub-Pages.md)
- Qoder Sites：见 [`docs/DEPLOY-Qoder-Sites.md`](docs/DEPLOY-Qoder-Sites.md)

单页可以直接分享：

```text
https://ryanhx20000-hub.github.io/wintem-site/pages/music.html
https://ryanhx20000-hub.github.io/wintem-site/pages/games.html
https://ryanhx20000-hub.github.io/wintem-site/sector07/index.html
```
