# GitHub Pages 部署教程（从零到公网可访问）

这份教程按 Windows 电脑写，步骤可以直接照着点。整套项目约 **40 MB、32 个文件**，其中最大的 `sector07/index.html` 约 **24.5 MB**。

> **先看这一条：账号安全**
>
> 你在对话里发过 GitHub 的邮箱和密码。我不会把它写进项目，也不会拿它去登录。请把那次发送当作**已经泄露**处理：
>
> 1. 立刻打开 <https://github.com/settings/security> 修改密码；
> 2. 在同一页开启 **Two-factor authentication（两步验证）**；
> 3. 以后不要在任何聊天、文档、截图里发密码。
>
> 另外，GitHub 从 2021 年起就**不接受账号密码**做 `git push`，必须用浏览器登录，或者用 Personal Access Token（令牌）。所以下面所有方案都不需要你的密码。

---

## 一、准备工作

需要的东西：

- 一个 GitHub 账号（没有就先去 <https://github.com/signup> 注册）；
- 项目文件夹：`D:\mumu\新建文件夹\wintem-site`（就是整理好的这一套）；
- 推荐安装 **GitHub Desktop**（图形界面，最省事）：<https://desktop.github.com/>

免费账号的 Pages 只能对**公开仓库**开启，所以仓库要选 **Public**。

---

## 二、方案 A：GitHub Desktop（推荐，最不容易出错）

### 第 1 步：安装并登录

1. 下载安装 GitHub Desktop；
2. 打开后点 **Sign in to GitHub.com**；
3. 浏览器会弹出授权页，点 **Authorize desktop**；
4. 回到 GitHub Desktop，确认右上角已经是你的账号。

> 这一步是浏览器授权，不需要在软件里输密码。

### 第 2 步：把本地文件夹变成仓库

1. 菜单 **File → Add local repository…**；
2. 路径选 `D:\mumu\新建文件夹\wintem-site`；
3. 如果提示 “This directory does not appear to be a Git repository”，点下面的 **create a repository**；
4. 在新建窗口里填：
   - **Name**：`wintem-site`
   - **Description**：`WINTEAM 创意域 · 静态作品集`
   - **Local path**：保持 `D:\mumu\新建文件夹`
   - **Initialize with a README**：**不要勾**（项目里已经有 README）
   - **Git ignore**：None
   - **License**：None
5. 点 **Create Repository**。

### 第 3 步：提交

1. 左侧会列出 32 个文件、约 40 MB；
2. 左下角 **Summary** 填：`整理 WINTEAM 创意域静态站点`；
3. 点 **Commit to main**。

### 第 4 步：发布到 GitHub

1. 点顶部 **Publish repository**；
2. **Name** 保持 `wintem-site`；
3. **Keep this code private** 的勾**去掉**（免费账号要公开仓库才能开 Pages）；
4. 点 **Publish repository**；
5. 等进度条走完，点 **View on GitHub** 能在浏览器里看到文件就成功了。

### 第 5 步：开启 Pages

1. 在仓库页面点 **Settings**（顶部齿轮）；
2. 左侧菜单找到 **Pages**；
3. **Build and deployment** 下面：
   - **Source** 选 **Deploy from a branch**
   - **Branch** 选 **main**，文件夹选 **/(root)**
4. 点 **Save**；
5. 等 1～3 分钟，刷新这个页面，顶部会出现：
   ```
   Your site is live at https://<你的用户名>.github.io/wintem-site/
   ```
6. 点 **Visit site**。

> 当前这个仓库的用户名是 `ryanhx20000-hub`，所以实际地址是：
> `https://ryanhx20000-hub.github.io/wintem-site/`

---

## 三、方案 B：网页上传（不装任何软件）

适合不想装 Git 的情况。**但 24.5 MB 的 Sector 07 可能触发网页上传限制**，如果失败就改用方案 A。

### 第 1 步：新建仓库

1. 打开 <https://github.com/new>；
2. **Repository name** 填 `wintem-site`；
3. 选 **Public**；
4. **不要**勾 “Add a README file”；
5. 点 **Create repository**。

### 第 2 步：上传文件

1. 在新仓库页面点 **uploading an existing file**（或 **Add file → Upload files**）；
2. 打开本地 `D:\mumu\新建文件夹\wintem-site`；
3. **选中文件夹里面的所有内容**（`index.html`、`assets`、`pages`、`sector07`、`docs`、`README.md`、`.nojekyll` 等），整体拖进浏览器上传区；
   - 注意：拖的是**文件夹里面的东西**，不是把 `wintem-site` 这个文件夹本身拖进去；否则线上会多一层 `/wintem-site/wintem-site/`。
   - `.nojekyll` 和 `.gitignore` 是隐藏文件。先在文件资源管理器里打开 **查看 → 显示 → 隐藏的项目**，确认它们也被选中；漏传 `.nojekyll` 有可能触发 Jekyll 处理，建议一定带上。
4. 等文件列表出现，确认能看到 `index.html`、`assets/`、`pages/`、`sector07/`；
5. 底部 **Commit changes** 填 `整理 WINTEAM 创意域静态站点`，点 **Commit changes**。

如果一次传 40 MB 卡住，分两次：

- 第一次：先传 `index.html`、`assets`、`pages`、`docs`、`README.md`、`404.html` 等（不含 `sector07`）；
- 第二次：**Add file → Upload files**，只把 `sector07` 文件夹拖进去。

### 第 3 步：开启 Pages

和方案 A 的「第 5 步」完全一样：**Settings → Pages → Deploy from a branch → main / (root) → Save**。

---

## 四、方案 C：命令行（会用 Git 的话）

```powershell
cd D:\mumu\新建文件夹\wintem-site

git init
git add .
git commit -m "整理 WINTEAM 创意域静态站点"
git branch -M main
git remote add origin https://github.com/<你的用户名>/wintem-site.git
git push -u origin main
```

推送时会要求登录。**密码那一栏不能填账号密码**，要填 Personal Access Token：

1. 打开 <https://github.com/settings/tokens>；
2. **Generate new token → Generate new token (classic)**；
3. Note 填 `wintem-site deploy`，Expiration 选 30 days；
4. 勾选 **repo**（整个大类）；
5. 点 **Generate token**，复制 `ghp_` 开头的那串；
6. 回到终端：
   - Username：你的 GitHub 用户名
   - Password：粘贴刚才的 token（输入时不显示，正常）

> Token 只显示一次，别发到聊天里。用完可以在同一页面删除。

---

## 五、部署后逐项验收

打开 `https://<你的用户名>.github.io/wintem-site/`，按下面顺序点一遍：

| 检查项 | 操作 | 正常表现 |
| --- | --- | --- |
| 封面 | 打开首页 | 出现「我们的创意 / WINTEAM」，有「开始探索」 |
| 进入领域 | 按住「开始探索」约 0.6 秒（手机 0.3 秒） | 进入「选择你的领域」 |
| 音乐 | 点「进入音乐」→《四月的谎》 | 打开演唱会版，点播放能出声、进度条会走 |
| 音乐返回 | 右上角「返回音乐」 | 回到唱片室 |
| 游戏 | 领域 → 游戏 | 看到 5 张卡片：四季、暮色、牧场、赛车、Sector 07 |
| 小游戏 | 逐个点「开始游戏」 | 能进入，左上/左下「返回领域」能回游戏页 |
| 枪战 | 游戏页 → Sector 07「开始游戏」 | 新标签打开，加载完出现「战术行动准备」，点「开始行动」能进游戏 |
| 工具 | 领域 → 工具 → 任意工具 | 能打开，刷新后还在同一个工具 |
| 手机 | 手机浏览器打开同一地址 | 没有横向滚动条，按钮能点 |

再按 `F12` 打开开发者工具 → **Console**，刷新一遍，确认没有红色报错。

### 单页地址（可以直接发给别人）

```text
https://<用户名>.github.io/wintem-site/pages/music.html
https://<用户名>.github.io/wintem-site/pages/games.html
https://<用户名>.github.io/wintem-site/pages/tools.html
https://<用户名>.github.io/wintem-site/sector07/index.html
```

---

## 六、以后怎么更新

### GitHub Desktop

1. 改完本地文件；
2. 打开 GitHub Desktop，左侧会显示改动；
3. 填 Summary → **Commit to main**；
4. 点 **Push origin**；
5. 等 1～3 分钟，线上自动更新（CDN 可能有 5～10 分钟缓存，强制刷新 `Ctrl + F5`）。

### 网页上传

仓库页 → **Add file → Upload files** → 拖改动过的文件 → Commit。同名文件会覆盖。

---

## 七、常见问题

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| 打开是 404 / “There isn't a GitHub Pages site here” | Pages 没开，或分支/目录选错 | Settings → Pages 确认是 `main` + `/(root)`，保存后等 3 分钟 |
| 首页能开，CSS/JS 全丢、页面裸奔 | 上传时多套了一层文件夹，线上路径变成 `/wintem-site/wintem-site/` | 把仓库里的 `wintem-site` 子文件夹内容移到根目录 |
| 子页面 404，但首页正常 | 文件名被改过，或上传时漏了 `pages/` | 确认仓库根目录有 `pages/`，文件名全小写 |
| 页面能开，但一进游戏就黑屏 | 浏览器没开硬件加速 / WebGL 被禁用 | 用 Chrome 或 Edge，设置里开启“使用图形加速”，更新显卡驱动 |
| 音频不出声 | 浏览器禁止自动播放 | 必须点一下唱片或播放按钮；这是浏览器策略，不是 bug |
| Sector 07 网页上传失败 | 单文件 24.5 MB，接近网页上传上限 | 改用 GitHub Desktop 或命令行推送 |
| 更新后线上还是旧版 | Pages 的 CDN 缓存 | 等 5～10 分钟，`Ctrl + F5` 强制刷新 |
| 页面中文乱码 | 编辑器把文件存成了 ANSI/GBK | 用 VS Code 重新以 **UTF-8** 保存 |
| Pages 构建失败，提示 Jekyll | 仓库缺少 `.nojekyll` | 确认根目录有 `.nojekyll`（空文件即可） |

---

## 八、可选：绑定自己的域名

1. 在域名服务商添加一条 `CNAME` 记录，指向 `<你的用户名>.github.io`；
2. 仓库 **Settings → Pages → Custom domain** 填域名，Save；
3. 勾选 **Enforce HTTPS**，等证书签发（几分钟到几小时）。

不绑定也不影响使用，`github.io` 的地址已经可以公网访问。
