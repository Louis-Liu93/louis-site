# 刘奕舟 Yizhou Liu · 个人网站（v1）

公开的长期个人站：建筑设计、计算、叙事（建筑影片）和笔记，中英双语。英文在 `/`，中文在 `/zh/`，每个页面两种语言各有一个真实 URL。同一域名下的 `/architect/` 是面向建筑设计岗位招聘方的入口。

技术：Astro 7（静态输出）+ TypeScript + MDX 内容集合。不用前端框架运行时，不用 Tailwind，CSS 手写，沿用已认可的主页样张的设计系统。字体全部自托管（Fontsource），不请求 Google Fonts。

---

## 1. 本地运行

需要 Node **22.23.4 或更新**（Astro 7 的要求；`.node-version` 里写的是 22.23.5）和 npm。

```bash
npm install          # 安装依赖
npm run dev          # 本地开发，打开 http://localhost:4321/
npm run dev:drafts   # 同上，但显示 draft: true 的草稿（只用于本地预览）
```

## 2. 构建

```bash
npm run build        # 生成 dist/，可以直接部署到 Cloudflare Pages
npm run preview      # 用 Astro 预览 dist/
npm run serve        # 用仿 Cloudflare Pages 的小服务器预览 dist/（含 404 行为）
```

第一次构建要生成所有图片的多尺寸 AVIF/WebP，大约 2 分钟；之后有缓存（`node_modules/.astro`），几秒完成。

草稿（frontmatter `draft: true`）默认不构建、不进任何列表、sitemap、RSS 和 llms.txt。`SHOW_DRAFTS=1 npm run build` 可以带草稿构建，**只用于本地查看，不要部署这样构建出来的 dist/**。

## 3. 检查

```bash
npm run check:types    # TypeScript / Astro 类型检查
npm run check:dist     # 检查 dist：内部链接和图片、title/description/canonical/hreflang、
                       # 中英成对、JSON-LD、sitemap/robots/RSS/llms.txt、受限内容、草稿泄漏
npm run check:browser  # 无头 Chrome：5 种宽度 × 2 个主题 × 全部页面，查横向溢出、小于 12px 的文字、
                       # JS 报错；禁用 JS 时内容完整；放大弹窗键盘可关；只请求本地字体
npm run shots          # 截图到 shots/（不进 git）
npm run verify         # build + check:dist + check:browser
```

- 浏览器检查需要本机有 Chrome / Chromium。默认路径 `/usr/bin/google-chrome`，其他路径用环境变量指定：`CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm run check:browser`。
- `check:dist` 可以再对照一组受限原图（例如旧站的雇主项目图片），确认 dist 里没有它们的副本或缩放版：
  `npm run check:dist -- --excluded 路径1,路径2,文件夹3`

## 4. 目录

```
src/
  site.config.ts        站点级配置：域名、姓名、平台链接、CV、邮箱（只改这里）
  content.config.ts     内容集合与 frontmatter 字段（Zod schema）
  content/works/<slug>/ 作品：en.mdx + zh.mdx + images/（同一个文件夹 = 同一个 slug）
  content/notes/<slug>/ 笔记：en.md(x) + zh.md(x)
  lib/columns.ts        四个栏目的名称、编号、说明文字、空栏目提示
  i18n/ui.ts            界面文字（中英）
  views/                各页面的版式和页面文案（About、/architect 的文字在这里）
  components/           设计系统组件：Plate（双源图）、TitleBlock（图签）、Section、PlaceholderPlate ……
  components/mdx/       MDX 正文可用的组件
  styles/               tokens.css（设计 token）、layout.css、components.css、content.css、字体
  pages/                路由（英文在根目录，中文在 zh/）；sitemap.xml、robots.txt、llms.txt、rss.xml 也在这里生成
public/                 原样复制的文件：favicon.svg、_headers（Cloudflare 缓存头）
templates/              新作品、新笔记的模板
tools/make-light.py     把深底分析图做成白底版的小工具（作者工具，构建不运行）
scripts/                检查、截图、本地服务器脚本
```

## 5. 加一个作品

1. 复制模板：`cp -r templates/work src/content/works/<slug>`。`<slug>` 用小写英文和连字符，它就是网址的一段，例如 `src/content/works/harbour-study/` 对应 `/storytelling/harbour-study/` 和 `/zh/storytelling/harbour-study/`。
2. 先确认能构建：`npm run build`。模板原样就能通过：它是草稿（`draft: true`），封面位置用占位画框（`placeholder`），正式构建里不会出现。`npm run dev:drafts` 可以看到它。
3. 改两份文件的 frontmatter：`title`、`summary`、`column` 等。`en.mdx` 和 `zh.mdx` 的 `column`、`draft`、`date` 必须一致，构建会检查。不知道的字段就删掉，**不要猜日期、数字和署名**。
4. 放图：图片放进 `src/content/works/<slug>/images/`（命名见第 7 节）。有了封面图，就删掉 `placeholder` 那一行，把注释里的 `cover:` 那几行取消注释、改好路径和 alt。正文里要用的图，在 `import { Section … } from '@/components/mdx';` 下面逐行加 `import still01 from './images/still-01.jpg';`，**最后一行 import 后面留一个空行**，然后在正文里写 `<Plate light={still01} … />`。
5. 写正文：用 `<Section>` 分节，`<Plate>` 放图，`<Frames>` 两列图组，`<Pair>` 对照，`<Feature>` 图文并排，`<VideoEmbed>` 嵌视频。模板末尾的注释里有写法示例；完整的例子见 `src/content/works/case-02/`。
6. 每改一步都可以 `npm run dev:drafts` 本地看。满意后把两份文件的 `draft` 都改成 `false`。
7. 想放到首页“精选作品”，给两份文件同样的 `featured: 数字`（1 是大图位）。不写就不上首页，但仍然出现在栏目页、最近更新、RSS、sitemap 和 llms.txt 里。
8. `npm run verify`，再看一眼 `npm run shots` 的截图，然后提交。
9. 新写的文案按惯例记进 `CONTENT-REVIEW.md`。

## 6. B 站发了新视频后怎么加一页

1. 决定栏目：建筑影片 → `storytelling`；参数化 / 分析动画 → `computation`；设计讲解 → `design`；过程短记 → 用笔记（第 8 节）。
2. 复制模板：`cp -r templates/work src/content/works/<slug>`。
3. 封面：从成片导出一帧，1920px 宽以上的 JPG，存为 `images/cover.jpg`。在两份 frontmatter 里删掉 `placeholder` 那一行，取消注释 `cover:` 那几行；只有一张图时把 `dark:` 那行删掉。深色画面想在浅色主题里换白底版，见第 7 节。
4. frontmatter 里填：
   ```yaml
   date: 2026-12-01            # B 站上的发布日期（有日期和封面时，JSON-LD 会输出 VideoObject）
   status: released
   video:
     platform: bilibili
     url: "https://www.bilibili.com/video/BV1xxxxxxx"
     embedUrl: "https://player.bilibili.com/player.html?bvid=BV1xxxxxxx&autoplay=0"
     title: "B 站上的视频标题"
     isWork: true
   ```
5. 正文里嵌入播放器（可选；B 站播放器在海外加载较慢，文字链接一定要保留）：
   ```mdx
   <VideoEmbed platform="Bilibili" embedUrl="https://player.bilibili.com/player.html?bvid=BV1xxxxxxx&autoplay=0" url="https://www.bilibili.com/video/BV1xxxxxxx" title="视频标题" />
   ```
6. 写“视频文字版”：摘要（这部片讲什么）、关键帧（每帧一句图说）、制作过程。英文为主稿，中文写成自然的中文。
7. `draft: false`，`npm run verify`，提交，推送后 Cloudflare 自动部署。首页“最近更新”和 RSS 会自动带上这条。

## 7. 图片命名约定

- 每个作品的图片放在它自己的 `images/` 文件夹里，文件名用小写英文和连字符，说清楚画面：`front-elevation-light.jpg`、`frame-03.jpg`、`rhino-entry.jpg`。
- **一个图位只有一张图**：`<名称>.jpg`，两个主题共用。
- **一个图位按主题各一张**：`<名称>-light.jpg`（图纸 / Sheet 主题）和 `<名称>-dark.jpg`（放映 / Screening 主题）。两张**必须同一比例**，否则构建直接报错（防止切换主题时版面跳动）。
- `-light` / `-dark` 后缀只用于这种成对的源文件，别的文件名里不要出现。
- 交原图：JPG 或 PNG，长边 1920–2400px 足够。构建会自动生成 480–2400px 的 AVIF 和 WebP，并写好 width/height。
- 深底的分析图、动画帧需要白底版时：`python3 -I tools/make-light.py 原图 images/<名称>-light.jpg --dark-out images/<名称>-dark.jpg [--crop 左,上,右,下]`。效果不好就只用原图，并在 `<Plate>` 上加 `matte`（两主题共用、垫深色底）。
- 受限素材（雇主项目）不要放进仓库，见 `CLAUDE.md`。

## 8. 加一篇笔记

1. `mkdir -p src/content/notes/<slug> && cp templates/note/*.md src/content/notes/<slug>/`
2. `npm run build` 确认能过（模板原样是草稿）。
3. 填两份文件的 frontmatter，取消注释 `date` 并写上真实发布日期（两份一致），写正文（普通 Markdown 即可；要用图片组件就把文件改成 `.mdx`，写法同作品）。
4. 两份都改成 `draft: false` → `npm run verify` → 提交。笔记会出现在 04 笔记、首页最近更新和 RSS。

## 9. 站点配置

全部在 `src/site.config.ts`：

| 字段 | 说明 |
| --- | --- |
| `url` | 正式域名。现在是 `https://yizhou-liu.com`。换域名时只改这一处。 canonical、hreflang、og:image、sitemap、RSS、robots.txt、llms.txt 都用它。 |
| `email` | 公开邮箱。`null` 时全站显示 “Contact via LinkedIn / 通过 LinkedIn 联系”。 |
| `cvPath` | CV 文件。把 PDF 放到 `public/`（例如 `public/louis-yizhou-liu-cv.pdf`），这里写 `'/louis-yizhou-liu-cv.pdf'`；`null` 时不显示下载按钮。 |
| `platforms` | 平台链接。`url: null` 的平台显示“即将添加 / Link to come”，不生成链接（目前小红书、YouTube）。`profile: true` 的会进 JSON-LD `sameAs`。 |
| `showreel` | Vimeo Showreel 的地址和嵌入地址。`bilibiliUrl` / `bilibiliEmbedUrl`（默认空）：填上后，中文页改为嵌入和链接 B 站版本，并去掉“视频托管在 Vimeo，中国大陆网络可能无法播放”的提示。 |
| `audience` | About 页 ToolCat 区块的受众数字。`show: false`（默认）时不显示；业主确认数字后改成 `true`，并按需更新 `figures`。 |
| `portrait` | About 页简介旁的肖像。把图片放进 `src/assets/portrait/`，这里写 `{ file: 'portrait.jpg', alt: { en: '…', zh: '…' } }`；`null` 时不渲染，也不留空框。 |

## 10. 部署到 Cloudflare（Workers 静态资源）

**当前线上项目是 Cloudflare Workers 项目**（不是 Pages），连着 GitHub 仓库，推送后自动构建部署。配置在仓库根目录的 `wrangler.jsonc`：一个只有静态资源的 Worker，没有入口脚本，也没有任何绑定。

`wrangler.jsonc` 里各项的作用：

| 字段 | 值 | 作用 |
| --- | --- | --- |
| `name` | `louis-site` | Worker 名，和控制台里的项目名一致 |
| `assets.directory` | `./dist` | 上传 Astro 的构建产物 |
| `assets.html_handling` | `auto-trailing-slash` | `/about/` 直接返回 `about/index.html`；`/about` 用 307 跳到 `/about/`，和 canonical 一致 |
| `assets.not_found_handling` | `404-page` | 找不到的路径返回最近的 `404.html`、状态 404：`/zh/…` 用 `zh/404.html`，其余用 `404.html` |

`public/_headers` 会被复制进 `dist/`，Workers 静态资源同样读取它（`/_astro/*` 缓存一年，全站加 `nosniff` 和 `Referrer-Policy`）。

**控制台设置（已建好，供核对或重建时参考）**

1. Cloudflare 控制台 → Workers & Pages → Create → Workers → Import a repository，选这个 GitHub 仓库。
2. 构建设置：
   - Build command：`npm run build`
   - Deploy command：`npx wrangler deploy`
   - Root directory：`/`
   - 环境变量（构建）：`NODE_VERSION` = `22.23.5`（和 `.node-version` 一致）。**不要**设置 `SHOW_DRAFTS`。
3. 保存。之后每次推送到生产分支都会自动构建并部署。
4. 绑定域名：Worker → Settings → Domains & Routes → Add → Custom domain，填 `yizhou-liu.com`（以及 `www.yizhou-liu.com`，再加一条重定向规则把 `www` 跳到裸域名）。

**本地验证（不需要登录）**

```bash
npm run build
npx wrangler deploy --dry-run   # 只解析配置、读取 dist，不上传
npx wrangler dev                # 本地模拟线上的路由、404 和 _headers，默认 http://localhost:8787
```

**手动部署**（一般用不到）：`npm run build && npx wrangler deploy`，需要先 `npx wrangler login`。

**也可以用 Pages**：在 Pages 新建项目，Build command `npm run build`，输出目录 `dist`。Pages 不读 `wrangler.jsonc` 里的 `assets` 设置，但它默认的尾斜杠和 404 行为与上表一致，`_headers` 也同样生效。

## 11. 上线前检查清单

- [x] `src/site.config.ts` 的 `url` 已改成正式域名 `https://yizhou-liu.com`。
- [ ] `npm run verify` 全部通过；`dist/robots.txt`、`dist/sitemap.xml` 里是正式域名。
- [ ] `CONTENT-REVIEW.md` 里的文案和“事实待确认”逐条确认过。
- [ ] Cloudflare 没有拦截 AI 爬虫：在域名的安全 / Bots 设置里检查 “Block AI bots”、AI Crawl Control（AI 爬虫控制）、托管 robots.txt（Managed robots.txt，会在 robots.txt 前面追加禁止规则）和 Bot Fight Mode，确认都没有拦截或改写。上线后实际验证：
  ```bash
  curl -sI -A "GPTBot" https://你的域名/ | head -1        # 应该是 200
  curl -sI -A "ClaudeBot" https://你的域名/ | head -1     # 应该是 200
  curl -s https://你的域名/robots.txt                      # 应该和 dist/robots.txt 一致
  ```
- [ ] Vimeo Showreel 的隐私设置允许在新域名上嵌入（Vimeo → 视频设置 → Embed → 允许的域名）。
- [ ] 有 CV 就放进 `public/` 并设置 `cvPath`；有公开邮箱就设置 `email`；Showreel 有 B 站版本后，填 `showreel.bilibiliUrl` 和 `bilibiliEmbedUrl`。
- [ ] 在 Google Search Console 和 Bing Webmaster Tools 提交 `https://你的域名/sitemap.xml`。
- [ ] 手机上打开首页、Case 02、/architect，切一次中英文和深浅主题。
