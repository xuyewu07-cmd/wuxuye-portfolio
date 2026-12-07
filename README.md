# 吴栩烨 WU XUYE — AIGC 内容制作 / 影像剪辑

一个单页的 AIGC 内容制作 / 剪辑 / 视觉设计作品集。8 个分类、12 支影像、11 件视觉设计，全部来自 `作品集/` 文件夹，已按类别归档到网站中。

页面顺序：首屏 → **关于（简历）** → 作品归档 → 精选 → 数据 → 服务 → 联系。

深色电影感、胶片颗粒、超大号编辑排版；首屏拆字动效参考了 [Codrops TextCharacterAnimations](https://github.com/codrops/TextCharacterAnimations)，交互动效从 [ReactBits](https://www.reactbits.dev/get-started/index) 挑选并重写。

**零依赖、零构建，可离线打开。** 所有动画由原生 HTML / CSS / JavaScript 实现，不加载外部字体、CDN 或第三方脚本。

## 线上地址

- **网站**：https://xuyewu07-cmd.github.io/wuxuye-portfolio/
- **仓库**：https://github.com/xuyewu07-cmd/wuxuye-portfolio
- **部署方式**：GitHub Pages，`main` 分支根目录；仓库根有 `.nojekyll`，不需要构建
- **自动部署**：推送到 `main` 后，Pages 会自动重新构建（约 1 分钟）

```bash
git add .
git commit -m "更新作品集"
git push origin main
```

> GitHub Pages 为公开站点，手机号已从页面和仓库移除，只保留邮箱。`作品集/` 原始素材已在 `.gitignore` 中排除，不会上传。

![首屏](docs/preview-hero.jpg)
![作品归档](docs/preview-work.jpg)

---

## 快速预览

直接双击 `index.html` 即可；也可以在当前目录起一个本地服务器：

```bash
python -m http.server 8080
# 打开 http://127.0.0.1:8080
```

部署时把除 `作品集/` 之外的文件上传到 GitHub Pages、Netlify、Vercel 或任意静态空间即可，无需构建。

> `作品集/` 是原始素材文件夹（约 1.5 GB），网站不直接引用它，只引用 `assets/works/` 里转码后的网页版本。该文件夹已写进 `.gitignore`，避免误传。

---

## 关于 / 简历

「关于」现在是首屏之后的第一个内容区块，信息来自你的简历：

- **吴栩烨**，21 岁，现居深圳
- 求职意向：**AIGC 内容制作**
- 联系方式：**3045126587@qq.com**（手机号已从公开站点移除）
- 教育：**南宁理工学院** 数字媒体艺术 · 本科，2023.9 — 2027.6
- 校园：图管会组织部 干事 / 小组长，2023.9 — 2024.9
- 项目：校园综艺短片；赛博朋克 AI 视觉短片（20 组镜头、90 秒）；全国大学生广告艺术大赛（16 组镜头）
- 奖项：优秀干事、校级三等奖学金、学习进步奖
- 工具：Premiere Pro / After Effects / Photoshop / Illustrator / 即梦 / 可灵 / ChatGPT / 原型设计
- 完整作品集：[Bilibili](https://www.bilibili.com/video/BV1vAW76qEBC/)

简历内容在 `index.html` 的 `#about` 区块，教育 / 校园 / 项目 / 奖项对应 `.about__resume-row`；技能标签是 `.about__skills`。直接改文字即可，不需要动 JS。

> 「关于」左侧是 HTML/CSS 绘制的个人档案卡，不再使用照片：深色渐变、大号 WX 衬线字、斜向光带与姓名排版。文字在 `index.html` 的 `.profile-card` 中，样式在 `assets/css/style.css` 的 `.profile-card` 系列。

---

## 作品区怎么组织的

页面上的「作品归档」按 8 个分类自动生成：

| # | 分类 | 类型 | 数量 | 网页版文件 |
| --- | --- | --- | --- | --- |
| 01 | 校园综艺 CAMPUS SHOW | 长视频 | 1 | `assets/works/video/campus-01.mp4` |
| 02 | 情绪视频 MOOD CUT | 横屏视频 | 2 | `mood-timeline.mp4` / `mood-quickcut.mp4` |
| 03 | 信息流 PERFORMANCE | 竖屏视频 | 3 | `feed-*.mp4` |
| 04 | 口播 TALKING HEAD | 竖屏视频 | 1 | `talk-01.mp4` |
| 05 | AE 特效 MOTION GRAPHICS | 横屏视频 | 3 | `ae-*.mp4` |
| 06 | AIGC AI FILM | 横屏视频 | 2 | `aigc-*.mp4` |
| 07 | 海报设计 POSTER DESIGN | 图片 | 7 | `assets/works/design/poster-*.jpg` |
| 08 | 文创设计 CULTURAL PRODUCT | 图片 | 4 | `assets/works/design/board-anlan-*.jpg` |

- 顶部有一排**分类索引**，点击直接跳到对应分类；桌面端吸顶，移动端自动换成两行静态导航。
- 视频卡片显示真实封面与时长，点击后打开全屏灯箱，视频带原生控制条，可播放/暂停/拖动进度。
- 图片卡片（海报、文创展板）点击打开大图灯箱，背景使用同图模糊铺底。
- 灯箱内可用 `←` `→` 切换、`Esc` 关闭；关闭后焦点回到刚才的卡片。
- 首页「精选」播放的是《快切》（00:08），直接引用 `assets/works/video/mood-quickcut.mp4`，不是占位视频。

全部作品数据集中在 **[assets/js/works-data.js](assets/js/works-data.js)**，分类、标题、封面、时长、文件路径都在里面。页面结构、灯箱和分类渲染由 **[assets/js/gallery.js](assets/js/gallery.js)** 完成。

---

## 新增一件作品

### 1. 把原片放进对应分类

原始素材继续放在 `作品集/` 下即可，例如：

```
作品集/情绪视频/新片子.mp4
```

网站不会直接播放原始 HEVC / 10-bit 文件，需要先转成浏览器通用的 H.264 MP4。

### 2. 转码成网页版本

安装 ffmpeg（或使用你已有的 ffmpeg），然后执行：

```bash
ffmpeg -i "作品集/情绪视频/新片子.mp4" \
  -vf "scale='min(1920,iw)':'min(1080,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2,format=yuv420p" \
  -c:v libx264 -profile:v high -preset veryfast -crf 23 \
  -c:a aac -b:a 160k -ac 2 -ar 48000 \
  -movflags +faststart -map_metadata -1 \
  "assets/works/video/新片子.mp4"
```

竖屏视频把缩放改成：

```
-vf "scale='min(1080,iw)':'min(1920,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2,format=yuv420p"
```

长片（如 10 分钟以上）建议用 `-vf scale=-2:720`、`-crf 27 -maxrate 1100k -bufsize 2200k`，控制文件体积。

仓库里保留了两个参考脚本：

- `tools/transcode.py`：批量转码模板（修改开头的 `ITEMS` 列表）
- `tools/build_posters.py`：批量截封面、压缩设计图模板

脚本默认调用系统 PATH 里的 `ffmpeg`；也可以先设置环境变量 `FFMPEG` 指向具体 exe。

### 3. 截一张封面

```bash
ffmpeg -ss 00:00:05 -i "assets/works/video/新片子.mp4" \
  -frames:v 1 -vf "scale=1600:-2" -q:v 3 \
  "assets/works/poster/新片子.jpg"
```

竖屏用 `-vf scale=-2:1600`。建议选一个有信息量的画面，不要用纯黑首帧。

### 4. 在数据文件里加一条

打开 `assets/js/works-data.js`，在对应分类的 `items` 数组里追加：

```js
{
  id: 'mood-new',
  kind: 'video',
  title: '新片子',
  en: 'NEW CUT',
  meta: '情绪 / 剪辑',
  duration: '00:42',
  ratio: '16 / 9',
  width: 1600,
  height: 900,
  poster: 'assets/works/poster/新片子.jpg',
  src: 'assets/works/video/新片子.mp4'
}
```

图片作品把 `kind` 改成 `image`，去掉 `duration`/`poster`，把 `src` 指向 `assets/works/design/...jpg`，并按实际比例填写 `ratio`、`width`、`height`。

### 5. 新分类（可选）

在 `WORK_CATEGORIES` 数组里加一个对象：

```js
{
  id: 'newcat',
  name: '新分类',
  en: 'NEW CATEGORY',
  desc: '一句话介绍。',
  layout: 'three', // feature / two / three / vertical / poster / board
  items: [ /* ... */ ]
}
```

分类顺序、编号、顶部索引和计数都会自动更新。

---

## 替换其他内容

### 名字与联系方式

在 `index.html` 中搜索并替换：

- `吴栩烨` / `WU XUYE` / `WX`
- 邮箱 `3045126587@qq.com`（链接文字与 `mailto:` 各一处）
- Bilibili 已经指向简历里的作品链接；不再放小红书 / 抖音等其他社交链接
- 坐标 `22°32′N / 114°03′E`、城市「深圳」、页脚与导航

> 手机号已按部署要求从公开页面和仓库中移除，只保留邮箱。若之后要加回，请确认愿意公开。

### 数据与文案

- 首页数据区 `12 / 08 / 11 / 23` 在 `index.html` 的 `.numbers`，通过 `data-count`、`data-pad` 控制。
- 首屏介绍、关于、服务、联系文案都在 `index.html`，可直接改。
- 「关于」里的教育、校园、项目、奖项、联系方式在 `.about__resume`；技能标签在 `.about__skills`。
- 「精选」段落标题「八秒一次呼吸」、说明与引文在 `index.html` 的 `#reel` 段。

### 换掉精选视频

`#reel` 里的 `<video>` 默认指向《快切》。换成另一支时，同时改：

```html
<video src="assets/works/video/你的片子.mp4"
       poster="assets/works/poster/你的封面.jpg"
       playsinline preload="metadata" loop></video>
```

并把标题、时长、`reel__duration` 初始文案和 `reel__byline` 一起改掉。

### 换掉「关于」图片

### 修改「关于」档案卡

档案卡不是图片，而是 HTML/CSS 绘制的：

- 姓名、英文名、方向、顶部编号在 `index.html` 的 `.profile-card` 里
- 背景渐变、斜向光带、大号 WX 衬线字、蓝色光点在 `assets/css/style.css` 的 `.profile-card` 系列
- 想换回照片，可以把整个 `.profile-card` 换成 `<img>`，或把照片作为卡片背景

全局胶片颗粒是 `assets/img/grain.png`，可保留或删除。

### 品牌色与字体

`assets/css/style.css` 顶部：

```css
--ink: #0a0a0b;      /* 背景 */
--bone: #ece8df;     /* 主文字 */
--accent: #ff5a2b;   /* 信号橙 */
```

字体使用系统栈：`Bahnschrift / Helvetica Neue / Noto Sans SC / PingFang SC / Microsoft YaHei`，宋体行使用 `Noto Serif SC / Songti SC / SimSun`。无需下载字体，也不会因外链字体闪烁。

---

## 文件结构

```
.
├── index.html                  # 页面结构、文案、关于（简历）、首屏、精选、联系
├── assets/
│   ├── css/
│   │   ├── style.css           # 设计系统、关于、首屏、精选、服务、联系
│   │   └── gallery.css         # 作品分类、卡片、灯箱、响应式
│   ├── js/
│   │   ├── works-data.js       # ★ 所有作品数据
│   │   ├── gallery.js          # 分类渲染、灯箱、键盘操作
│   │   └── main.js             # 拆字、光标、火花、marquee、精选播放器等
│   ├── works/
│   │   ├── video/              # H.264 网页版视频（12 支）
│   │   ├── poster/             # 视频封面
│   │   ├── design/             # 海报与文创设计
│   │   └── hero.jpg            # 首屏背景（来自情绪视频）
│   ├── img/
│   │   └── grain.png           # 胶片颗粒
│   └── favicon.svg
├── docs/                       # README / 预览截图
├── tools/                      # 转码、封面、压缩参考脚本
├── 作品集/                     # 原始素材（约 1.5 GB，已 gitignore）
├── .gitignore
└── README.md
```

---

## 尺寸与 GitHub Pages 限制

- 可部署部分约 **219.6 MB / 45 个文件**，网页版视频约 213 MB；最大文件 `campus-01.mp4` **52.7 MB**。
- GitHub Pages 限制：仓库/发布站点各 **1 GB**、单文件 **100 MB**、每小时 **10 次构建**、每月约 **100 GB 流量**。当前体积在限制内；52.7 MB 会收到 GitHub 的“超过 50 MB 推荐值”提示，但可以正常推送。
- 视频使用 `video/mp4` 提供，并支持 Range 请求（拖动进度条）；图片与视频均为懒加载，视频只在打开灯箱时才请求。
- 全站无外部运行时请求，可离线运行。
- **流量提示**：GitHub Pages 不是视频 CDN。如果访问量变大，建议把 12 支视频迁到 Cloudflare R2 / 对象存储 / Bilibili 嵌入，只把封面和页面留在 Pages。
- 部署源为 `main` 分支根目录，根目录的 `.nojekyll` 已提交；`作品集/`、`.tools/`、`.tmp/` 均已在 `.gitignore` 中排除。

---

## 交互与可访问性

- 首屏标题逐字入场，鼠标靠近字符会轻微上浮、放大、变亮。
- 自定义光标仅在有精确指针的设备启用；触屏使用原生交互。
- 视频、图片卡片均为真实 `button`，可 Tab 聚焦、Enter 打开。
- 灯箱支持 `Esc` 关闭、`←` `→` 切换、焦点陷阱与关闭后焦点回归。
- 支持 `prefers-reduced-motion: reduce`，会关闭入场、颗粒、光标和磁吸动画。
- 首屏背景 `fetchpriority="high"`，其余媒体懒加载。

---

## 说明

- 视频原始文件保留在 `作品集/`，网站只引用转码后的 `assets/works/video/`，原片没有被修改。
- 海报与文创展板从原始 PNG / JPG 导出了适合网页的 JPEG（海报长边 1800，展板长边 1800），原始文件仍在 `作品集/`。
- 页面中的人物名、城市、邮箱均来自你提供的信息，社交只保留 Bilibili；手机号未公开，作品本身来自你的素材。
- 动效风格参考 Codrops 与 ReactBits，但代码全部为原生重写，未引入它们的依赖。
