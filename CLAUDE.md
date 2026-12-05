# CLAUDE.md · 给接手这个项目的 AI 助手

读完再动手。这里写的是规则，不是建议。

## 1. 定位

- 站主：刘奕舟（Louis Yizhou Liu，页面上的署名是 Yizhou Liu），在迪拜执业的中国一级注册建筑师，有 NBBJ Shanghai 和 Killa Design 的工作经历；以 ToolCat／工具猫的身份长期创作建筑影片、参数化动画和设计内容。
- 这是**公开的长期个人站**，整合全部自媒体内容。四个栏目：01 设计、02 计算、03 叙事、04 笔记。
- `/architect/` 是面向建筑设计岗位招聘方的入口，同一域名。
- 读者有人，也有搜索引擎和 AI 爬虫：正文必须是静态 HTML，JS 只做增强。
- 中英双语：英文在 `/`，中文在 `/zh/`，每页两种语言各一个 URL，用 hreflang 互指。语言切换是链接，不是 JS 换字。

## 2. 内容边界（最重要）

**不能公开的：**

- 任何雇主项目（在 Killa Design、NBBJ 为雇主完成的项目）的名称、图片、影片、图纸、客户和运营方名称。旧站源码里有两个这样的项目（一个住宅项目页面及其 `saadiyat/` 图片文件夹，一个度假村影片条目），**全部不进 v1**。
- 旧站的 `public/images/work/maldives.png`、`work/rhino-model.png`、`work/grasshopper.png`、`showreel-poster.jpg`、整个 `saadiyat/` 文件夹：不用、不复制进仓库。
- `showreel-loop.mp4`（5.2 MB）：v1 没用。它是 Showreel 的剪辑，片段来源没有逐一核实过，体积也大。要用，先请业主确认每个片段都可公开。
- 受限词表在 `scripts/check-dist.mjs` 里（编码存放，避免仓库文本直接写出项目名）。`npm run check:dist` 会在 dist 全文（含 JSON-LD、注释、alt、llms.txt、RSS、文件名）里查它们，查到就失败。**不要在任何会进入构建的文件里写这些项目名。** 本文件为了标明旧站里哪些素材不能用，列出了旧站的文件路径；除此之外，仓库里的其他文档也不要写项目名。

**事实规则：**

- 事实只能来自业主提供的材料（旧站内容、业主确认过的文案）。**不编**年份、数字、奖项、客户、邮箱、职称、署名。
- 不知道日期就不写 `date`，JSON-LD 也不写 `datePublished`。
- 不确定的事实写进 `CONTENT-REVIEW.md` 的“事实待确认”，不要自己补。
- 用了 AI 生成的画面要说明（Case 02 写明是 AI-enabled film experiment / 用到了 AI 工具）。
- 职业作品不能暗示是一人独立完成；署名照业主给的写。描述在雇主处做过的工作，必须标明所属公司，不写项目名、地名、品牌名、客户名。业主已确认（2026-12）在 Killa Design 的职责用词，按三类动词写：负责／responsible for（建筑立面设计，含大型建筑；单体建筑的完整设计文件），主导／led（海岛项目的总图规划；建筑影片），建立／developed（AI 辅助和计算化的建筑设计工作流）。不要把六项统一写成主导或参与；表述以业主确认为准，没确认过的不要升级用词（NBBJ 的工作不写 led）。
- 未经业主确认的数字（受众、播放量）不上线：About 的受众数字由 `site.config.ts` 的 `audience.show` 控制（业主已确认，目前打开）。没有链接的平台不在正文里列名。

**后续（未做）：**

- `/architect` 下的受限项目页（雇主项目），需先配置访问控制（例如 Cloudflare Access）并经业主确认授权。上线前必须保证：不进公开构建的 sitemap、RSS、llms.txt、站内列表，页面 `noindex`，受限词检查仍然对公开部分生效。没有业主的明确授权和访问控制，不要建这些页面。

## 3. 设计系统要点

视觉基准是业主认可的主页样张（单文件，Sheet／Screening 两套主题）。**沿用，不要重新设计。**

- **Token**（`src/styles/tokens.css`）：`--paper --wash --ink --graphite --rule --celadon`，浅色是“图纸”，深色是“放映厅”。只有一个强调色 celadon。新颜色一律从这些 token 派生。
- **主题**：`data-theme="light|dark"` 写在 `<html>` 上，存 `localStorage['yl-theme']`；没存过就跟系统 `prefers-color-scheme`。三种情况（系统浅、系统深、手动指定）都要成立，所以主题相关的 CSS 要同时写 `@media (prefers-color-scheme: dark) :root:not([data-theme="light"])` 和 `:root[data-theme="dark"]` 两份（参照 tokens.css 和 layout.css 的写法）。
- **注释语汇**：图纸主题说 Fig. / 图、尺寸线（`1.80 : 1.00`）、图号；放映主题说 Shot / 镜头、画幅标签（`1.80:1 render`）、取景框角标、时码。用 `.v-sheet / .v-screen`（行内）和 `.v-sheet-b / .v-screen-b`（块）切换。
- **网格**：最大宽 1280px，12 列，读作 A–E 四个跨间的轴线；节标题在 A 跨（1/4），内容在 B–E（4/13）。轴线在文字后面断开：文字块要有 `background-color: var(--paper)`。
- **图签栏**（`TitleBlock.astro`）：每页右上角，行 + 图号 + 图名。首页 00，栏目 01–04，About 05，/architect 06，作品 `栏目号.序号`。
- **双源图**（`Plate.astro`）：每个图位可以有浅色源和深色源，两张必须同比例（构建时校验）。普通图位：两个 `<picture>`，CSS 显示一个、隐藏另一个，都懒加载所以隐藏的不下载。首屏主图（`priority`）：一个 eager + `fetchpriority="high"` 的 `<picture>`，深色 `<source>` 带 `media="(prefers-color-scheme: dark)"`，由 `Head.astro` 里定义的 `window.ylPic` 按当前主题改写 media 并切换 alt；每页最多一张 eager 图（`check:dist` 会查）。图放在纸色衬底上，换主题不重排。
- **两种主题页面高度必须一致**（`check:browser` 会查）：长度不同的成对文字（深浅两版图说、页脚读数）放进 `.stack`，用 `.vis-sheet / .vis-screen` 叠在同一格里只切换可见性，不要用 `display: none` 切换。
- **占位画框**（`PlaceholderPlate.astro`）：没有图时用它，写清“待替换为什么”，绝不拿别的图冒充。
- **断点**：1239 / 1099 / 719px。最小字号 12px（mono 注释就是 12px，不能再小）。
- **字体**：IBM Plex Sans / Mono、Source Serif 4（可变）、Noto Serif SC、Noto Sans SC，全部 Fontsource 自托管；中文字体按 unicode-range 分片、单独的非阻塞样式表加载（`styles/fonts-cjk.css`）。**不要引入 Google Fonts 或任何国内访问不了的 CDN。**
- **不引入**前端框架运行时、Tailwind、UI 库。CSS 手写，放在 `src/styles/` 对应文件里。

## 4. 目录结构

```
src/site.config.ts        域名、姓名、平台链接、CV、邮箱、About 受众数字开关、肖像（站点级配置只放这里）
src/assets/portrait/      About 肖像图（在 site.config.ts 的 portrait 里写文件名才会显示）
src/content.config.ts     内容集合 schema（works、notes）
src/content/works/<slug>/en.mdx, zh.mdx, images/   作品，中英成对，同一文件夹 = 同一 slug
src/content/notes/<slug>/en.md(x), zh.md(x)        笔记
src/lib/                  columns（栏目）、content（读取/校验/排序）、images（图片管线）、seo（JSON-LD）、routes（sitemap/llms 的页面表）
src/i18n/ui.ts            界面文字
src/views/                页面版式和页面文案（Home、About、Architect、Column、Work、404）
src/components/           设计系统组件；components/mdx/ 是 MDX 可用的组件
src/pages/                路由（en 在根，zh 在 zh/）和 sitemap.xml / robots.txt / llms.txt / rss.xml
src/styles/               tokens / base / layout / components / content / 字体
public/                   favicon.svg、_headers（Workers 静态资源同样读取）
wrangler.jsonc            Cloudflare Workers 配置：纯静态资源，无脚本、无绑定（线上项目用它部署）
templates/                新作品、新笔记模板
tools/make-light.py       深底图做白底版（作者工具，不在构建里跑）
scripts/                  check-dist、check-browser、shoot、serve
```

## 5. 文案规则

- 英文是主稿，中文是对应的自然中文，不是逐字翻译。
- 短句、主动语态、具体。不用破折号插入语，不用“不是 X 而是 Y”，不用套话和空泛的大词（打造、赋能、匠心、沉浸式……）。
- 中文平实、开门见山，用第一人称；工具名直接用英文（Rhino、Grasshopper、LibTV）。
- 样张里已有的标题、三条主线说明、Case 02 描述沿用，不改。
- 每张图都要有有意义的 alt（中英文页面各用自己的语言），用 `<figure>` + `<figcaption>`。
- **新写的文案**（不是来自旧站或业主的）逐条记进 `CONTENT-REVIEW.md`：页面、位置、英文、中文。

## 6. 每次改动后的验证

```bash
npm run check:types        # 0 errors
npm run build              # 无报错、无警告
npm run check:dist         # 全部通过（有受限原图时加 -- --excluded <路径,...>）
npm run check:browser      # 全部通过（需要本地 Chrome，CHROME=路径）
npm run shots              # 自己看截图：和样张的视觉一致性、深浅主题、中文排版、手机版
```

另外：

- 改了文案 → 更新 `CONTENT-REVIEW.md`。
- 加了内容 → 确认中英两份都在、`draft` 一致、图片命名符合 README 第 7 节。
- 改了主题相关 CSS → 三种主题情况都看一遍（`check:browser` 的 theme sources 部分会测）。
- Showreel 只托管在 Vimeo 时，中文页凡是嵌入或链接 Showreel 的地方都要带“视频托管在 Vimeo，中国大陆网络可能无法播放。”：用 `<VideoEmbed showreel>`、`<ShowreelLink />`、`<ShowreelNotice />` 或卡片里的 `[文字](showreel:)`，不要手写 vimeo 链接（`src/lib/showreel.ts` 统一处理 B 站版本切换）。
- 不要部署、不要推送，除非业主明确要求。
