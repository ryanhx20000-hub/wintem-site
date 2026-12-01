# 迁移到 Qoder Sites 部署

先说结论：**这套项目本身已经是标准静态站点，迁到 Qoder Sites 不需要改页面代码**。需要动的是「发布方式」和「大文件策略」，下面分两部分讲。

> 说明：Qoder 分国内版（qoder.cn）和国际版（qoder.com），Sites 的入口和命令略有差异。国内版 CLI 命令是 `qoderclicn`，国际版是 `qoder`；以你安装后的提示为准。Sites 的具体按钮文案也可能随版本变化，遇到不一致时以面板实际提示为准。

---

## 一、先确认：哪些东西不用改

| 项目 | 现状 | 迁到 Qoder Sites 要不要改 |
| --- | --- | --- |
| 入口文件 | 根目录 `index.html` | **不用改**，静态站点默认入口 |
| 资源路径 | 全部相对路径（`assets/...`、`pages/...`） | **不用改**，放子路径也不会 404 |
| 构建步骤 | 没有，纯 HTML/CSS/JS | **不用加**，不要让它跑 npm build |
| 后端 / 数据库 | 没有 | **不用配**，Free 版只支持静态也够用 |
| iframe 汇总壳 | 同源加载 `pages/*` | **不用改**，Qoder 托管同源 |
| 音频 / 图片 | 全部 base64 内嵌 | **不用改**，不依赖外部图床 |
| Three.js / 字体 | 已本地化 | **不用改**，不依赖 CDN |
| `.nojekyll`、`.gitignore`、`preview.bat` | GitHub / 本地用的 | 可留可删，不影响 Qoder 发布 |

---

## 二、真正要处理的三件事

### 1. 发布根目录必须是项目根

Qoder Sites 打包时会找入口 `index.html`。上传 / 指定的目录应该是：

```text
D:\mumu\新建文件夹\wintem-site
```

而不是它的上一层 `D:\mumu\新建文件夹`。否则线上入口会变成 `/wintem-site/index.html`，首页打不开。

### 2. 24.5 MB 的 Sector 07 可能触发限制

`sector07/index.html` 是 **24.5 MB** 的单文件。Qoder Sites 对单文件 / 单次打包体积可能有自己的限制（官方文档没有给出明确数值，以实际上传结果为准）。如果发布时卡住、失败，或者预览一直转圈，用下面的 **Plan B**：

1. 先把除 `sector07/` 以外的内容发布到 Qoder Sites；
2. 把 `sector07/` 单独部署到 GitHub Pages（或任意静态托管 / 对象存储），拿到公网地址；
3. 改三个地方，把入口指向外部地址：
   - `pages/games.html` 里 Sector 07 卡片的 `href="../sector07/index.html"`；
   - `pages/portal.html` 顶部 chips 里的 `<a ... href="../sector07/index.html" ...>Sector 07 战术射击</a>`；
   - `pages/portal.html` 的 `CONFIG.games.items` 里 `href: '../sector07/index.html'`。
   
   改成完整 URL，例如：
   ```html
   href="https://你的用户名.github.io/wintem-site/sector07/index.html"
   ```
   ```js
   { name: 'Sector 07 战术射击', en: 'SECTOR 07', href: 'https://你的用户名.github.io/wintem-site/sector07/index.html' },
   ```
   注意把 `你的用户名` 换成实际 GitHub 用户名；如果仓库不叫 `wintem-site`，路径也要一起换。
4. 重新发布 Qoder 站点。

这样汇总页在 Qoder，枪战游戏在 GitHub Pages，用户点卡片会新标签打开，体验不受影响。

### 3. 访问范围默认是私有的

发布后默认只有自己能看到。要公网访问，必须在 **分享 → 更改访问范围 → 任何人都可访问**，并点 **允许公开访问** 确认。

> 个人 Free 版支持静态站点 + 公开访问；企业版需要管理员先开放“互联网可见”权限。

---

## 三、方案 A：Qoder 桌面端（对话式，最推荐）

### 第 1 步：安装与登录

1. 打开 <https://qoder.cn>（国内版）或 <https://qoder.com>（国际版），下载安装；
2. 登录账号；
3. 左侧栏能看到 **站点 / Sites** 就说明这个账号有权限。

### 第 2 步：把项目作为工作区打开

1. 在 Qoder 里 **打开文件夹**，选 `D:\mumu\新建文件夹\wintem-site`；
2. 确认左侧文件树根目录直接能看到 `index.html`、`pages`、`assets`、`sector07`。

### 第 3 步：新建站点

1. 左侧栏点 **站点** → **添加站点**；
2. 输入框会自动引用 `@sites`；
3. 把下面这段直接粘进去（按需改）：

```text
这是一个已经整理好的纯静态站点，入口是根目录的 index.html，没有构建步骤，没有后端。

请直接以当前目录作为静态站点的根目录，原样打包发布：
- 不要重写页面结构、样式和脚本；
- 不要引入 npm、Vite、React 等构建工具；
- 不要把我内嵌的 base64 音频、图片改成外链；
- 保留 pages/、assets/、sector07/ 的目录层级和相对路径；
- 先给我预览，确认首页、音乐播放、五个游戏、工具箱都能打开，再发布。

如果 sector07/index.html（约 24.5 MB）超过打包限制，先跳过它发布其余部分，并告诉我失败原因。
```

4. 发送，等 Agent 打包并给出预览。

### 第 4 步：预览检查

在右侧 **站点** 面板里逐项点：

- 封面 → 开始探索 → 领域；
- 音乐 → 两首歌 → 播放；
- 游戏 → 五个卡片 → 至少进两个；
- 工具 → 任意工具；
- 手机模式 / 缩小窗口看有没有横向滚动。

预览和已发布版本是分开的，预览通过不代表线上已经更新。

### 第 5 步：发布并公开

1. 点站点面板右上角 **发布**；
2. 等状态变成 **已发布**；
3. 打开发布详情，点 **访问** 检查线上地址；
4. 点 **分享 → 更改访问范围 → 任何人都可访问** → **允许公开访问**；
5. **复制链接**，发给别人或手机打开验证。

### 第 6 步：以后更新

1. 左侧栏 **站点** → 找到站点 → **更多 → 定位到会话**；
2. 在对话里说“我改了 `pages/xxx.html`，重新打包发布，其他不要动”；
3. 检查新预览 → 再点 **发布**。

---

## 四、方案 B：Qoder CLI（适合批量 / 脚本）

### 第 1 步：安装

Windows PowerShell：

```powershell
irm https://qoder.com.cn/install.ps1 | iex
```

安装完成后：

```powershell
qoderclicn --version
```

> 国际版把 `qoderclicn` 换成 `qoder`，安装地址也换成 qoder.com 的对应脚本。

### 第 2 步：登录

```powershell
qoderclicn
```

在交互提示符里输入：

```text
/login
```

选择 **Login with Qoder Platform (Browser)**，浏览器完成授权。

### 第 3 步：进入项目并发布

```powershell
cd D:\mumu\新建文件夹\wintem-site
qoderclicn
```

在会话里直接说：

```text
把当前目录作为静态站点打包，入口是根目录 index.html，不要改代码，不要构建，先预览再发布。
```

或者输入 `/sites` 打开面板，按提示创建 / 发布。

### 第 4 步：设置公开访问

CLI 里可以继续说：

```text
把这个站点改成任何人都可访问，然后给我链接。
```

发布、改共享策略这类写操作，Agent 会先复述影响并让你确认。

---

## 五、Qoder Sites 与 GitHub Pages 的差异

| 维度 | GitHub Pages | Qoder Sites |
| --- | --- | --- |
| 上传方式 | Git 推送 / 网页拖拽 | 对话式打包发布 / CLI |
| 构建 | 不需要，静态直出 | 不需要，但不要让 Agent 加构建 |
| 访问地址 | `用户名.github.io/仓库名/` | Qoder 分配的站点子域 |
| 公开访问 | 公开仓库直接开 | 要手动选“任何人都可访问” |
| 额度 | 1 GB 站点 / 100 GB 月流量（软限制） | 限免期有使用额度，超高用量可能暂停公开访问 |
| AI 标识 | 无 | 按平台要求会带 AI 生成内容标识，**不能去掉** |
| 适合 | 长期稳定、可版本管理 | 快速发布、对话式改版 |

如果这套作品要长期给别人看，建议 **GitHub Pages 做主站，Qoder Sites 做镜像 / 演示站**；两边都是静态文件，同一套代码不用改。

---

## 六、迁移检查清单

- [ ] 发布根目录是 `wintem-site`，根下有 `index.html`
- [ ] `pages/`、`assets/`、`sector07/` 目录层级没被压平
- [ ] 没有执行 npm / Vite 构建
- [ ] `sector07/index.html` 没超过平台单文件限制（超了就走 Plan B）
- [ ] 预览里音乐能播、五个游戏能进、工具箱能开
- [ ] 发布后访问范围改成「任何人都可访问」
- [ ] 手机打开无横向滚动
- [ ] 记下线上地址，回填到 README 或作品集主页
