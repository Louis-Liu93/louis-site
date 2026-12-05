# 文案审阅（v1）

这里逐条列出 v1 里**新写的文案**：不是来自已认可的主页样张、旧站源码或任务书的文字，包括所有中文译文。请逐条确认或修改，改完告诉开发者（或直接改对应文件）。

来源标记：

- **新写**：英文和中文都是新写的。
- **英旧中新**：英文来自旧站（或任务书），中文是新写的对应中文；请审中文，英文只需确认仍然成立。
- 样张里已有的标题、三条主线说明、Case 02 描述、主页 meta description、Person 说明、封面 alt 等沿用原文，不在此列。

文案所在的文件写在每一节的标题下面。

**第二轮修改（审核后）**：标了“改”的行是这一轮改过的；删掉的内容在各节末尾说明。

**第三轮修改（业主回复后，2026-12）**：标了“改3”的行按业主回复改过。

**第五轮修改**：标了“改5”的行按业主定稿的 Killa 用词改过；中文页新增 Vimeo 播放提示。

**第四轮修改（业主第二轮回复）**：标了“改4”的行按第二轮回复改过。中文品牌名全站改为“工具猫”。

---

## 1. 全站界面文字

文件：`src/i18n/ui.ts`、`src/components/Head.astro`、`src/views/*.astro`

| 位置 | English | 中文 | 来源 |
| --- | --- | --- | --- |
| 页面标题格式 | `{页面} · Yizhou Liu` | `{页面} · 刘奕舟` | 新写 |
| 页脚“订阅”格 | Feed | 订阅 | 新写 |
| 平台未知时 | Link to come | 即将添加 | 英文样张，中文任务书 |
| 图片放大（读屏补充） | (opens a larger image) | （打开大图） | 新写 |
| 图片放大（悬停提示） | Enlarge | 放大 | 新写 |
| 放大弹窗 | Close / Open image file | 关闭 / 打开图片文件 | 新写 |
| 状态 | Excerpts in the Showreel | 节选见 Showreel | 新写 |
| 状态（备用） | Released | 已发布 | 新写 |
| 草稿标记 | Draft | 草稿 | 新写 |
| 图签行名 | Section / Status / Year / Entries / Type / Author / Role | 栏目 / 状态 / 年份 / 内容 / 类型 / 作者 / 工作内容 | 新写 |
| 图签（无障碍名） | Title block | 图签 | 新写 |
| 翻页 | Previous / Next / Home / Index | 上一篇 / 下一篇 / 首页 / 首页 | 新写 |
| 翻页（无障碍名） | More in this section / Sections | 同栏目翻页 / 栏目 | 新写 |
| 最近更新说明 | New works and notes appear here, newest first. | 新的作品和笔记会出现在这里，最新的在前。 | 新写 |
| 最近更新“平台”列，只有节选的条目 | Excerpts on Vimeo | 节选见 Vimeo | 新写（改：站内条目这一列现在留空） |
| 最近更新为空时 | Nothing published yet. | 暂时还没有内容。 | 新写 |
| 条目计数 | 1 entry / n entries | n 条 | 新写 |
| 栏目列表标题 | Works / All notes | 作品 / 全部笔记 | 新写 |
| 栏目页链接 | All of {栏目} | {栏目}栏目全部内容 | 新写 |
| 栏目页小标题 | Section 01 | 栏目 01 | 新写 |
| 栏目页图签，空栏目 | In preparation | 整理中 | 新写 |
| About 肖像图（有图时才出现）：画幅标签 / 图说 | portrait / Yizhou Liu | 肖像 / 刘奕舟 | 新写 |
| About 简介末行 | My work runs along three lines: 01 Design, 02 Computation, 03 Storytelling. | 我的工作分三条主线：01 设计、02 计算、03 叙事。 | 新写（改：代替原来重复的“三条实践主线”整节） |

## 2. 首页

文件：`src/views/HomePage.astro`

| 位置 | English | 中文 | 来源 |
| --- | --- | --- | --- |
| `<title>` | Yizhou Liu (刘奕舟) · Architect in Dubai | 刘奕舟 Yizhou Liu · 迪拜建筑师 | 新写 |
| meta description | （沿用样张） | 刘奕舟（Yizhou Liu），在迪拜工作的建筑师，用设计判断、计算方法和影片把建筑讲清楚。设计、计算、叙事、笔记四个栏目，中英双语。 | 英旧中新 |

其余（大标题、图签、精选作品卡片、三条主线、平台）沿用样张。“最近更新”不再是示例条目，改为从内容自动生成。

## 3. 栏目页（01 设计、02 计算、03 叙事、04 笔记）

文件：`src/lib/columns.ts`、`src/views/ColumnPage.astro`

| 位置 | English | 中文 | 来源 |
| --- | --- | --- | --- |
| 04 笔记 栏目说明 | Short notes on process, tools and design decisions. | 关于制作过程、工具和设计决定的短笔记。 | 新写 |
| 01 设计 空栏目提示 | Public design work for this section is being prepared. | 这个栏目的公开设计作品正在整理。 | 新写 |
| 01 设计 空栏目第二行（链接到 /architect） | Selected professional work is available on request. | 职业项目资料可应要求提供。 | 任务书 |
| 01 设计 栏目说明（空栏目时显示） | This section is for design work that can be shown in public: independent concepts and short write-ups on single design decisions, from site and massing to detail. Each entry will show the drawings or images and the reasons behind them. | 这个栏目放可以公开的设计作品：独立的概念方案，以及就某一个设计决定写的短文，从场地、体块一直到细部。每一条都会给出图，也写清背后的理由。 | 新写（改：新增） |
| 04 笔记 栏目说明（空栏目时显示） | Notes are short entries written alongside the work: how a film or an analysis was made, which tools were used, and what changed along the way. Where a note belongs to a work, it links to it. | 笔记是做作品时写下的短记录：一部影片或一段分析是怎么做出来的，用了哪些工具，中途改了什么。和某件作品有关的笔记，会链接到那件作品。 | 新写（改：新增） |
| 02、03 空栏目提示（目前不显示） | Work for this section is being prepared. | 本栏目内容整理中。 | 新写 |
| 04 笔记 空栏目提示 | Notes are being prepared. | 笔记整理中。 | 新写 |
| `<title>` | 01 Design · Yizhou Liu | 01 设计 · 刘奕舟 | 新写 |
| meta description | 栏目说明 + 空栏目提示 | 同左 | 由上面拼成 |

01–03 的栏目说明沿用样张“三条实践主线”。

## 4. About（/about/）

文件：`src/views/AboutPage.astro`

| 位置 | English | 中文 | 来源 |
| --- | --- | --- | --- |
| `<title>` | About · Yizhou Liu | 关于 · 刘奕舟 | 新写 |
| meta description | Yizhou Liu (刘奕舟) is a PRC Class 1 Registered Architect in Dubai, with experience at NBBJ Shanghai and Killa Design. As ToolCat (工具猫) he makes architectural films and parametric animation. | 刘奕舟（Yizhou Liu），常驻迪拜的中国一级注册建筑师，有 NBBJ 上海和 Killa Design 的工作经历；以 ToolCat（工具猫）的身份创作建筑影片和参数化动画。 | 新写 |
| 大标题 | Architecture is where I begin. | 建筑是我的起点。 | 英旧中新 |
| 导语 | PRC Class 1 Registered Architect based in Dubai, working across design, computation and architectural storytelling. | 常驻迪拜的中国一级注册建筑师，工作横跨设计、计算和建筑叙事。 | 英旧中新（英文把旧站的 “registered architect (China)” 换成了任务书的 “PRC Class 1 Registered Architect”） |
| 简介 第 1 段 | Over eight years at NBBJ Shanghai and Killa Design in Dubai, I have worked on architectural design and the ways it is communicated, from façades, masterplans and complete building designs to animation and film. | 在 NBBJ 上海和迪拜 Killa Design 的八年多里，我一直在做建筑设计及其表达：从建筑立面、总图规划、单体建筑的完整设计，到动画和影片。 | 改4：去掉 contributed，改为 worked on；加单体建筑完整设计 |
| 简介 第 2 段 | I use computational methods to structure and test ideas, and filmmaking to explain design logic and spatial experience. Through ToolCat, my independent practice, I direct and produce architectural stories for a wider audience. | 我用计算方法组织和检验想法，用影片讲清楚设计逻辑和空间体验。ToolCat（工具猫）是我的独立创作，我在这里为更多观众导演和制作建筑故事。 | 英旧中新 |
| 经历 · Killa Design | Architect · Dubai — At Killa Design, responsible for façade design, including for large buildings, and for complete design packages for individual buildings, from concept through plan, elevation and section. Led masterplanning for island projects and architectural films, and developed AI-assisted and computational design workflows. | 建筑师 · 迪拜 — 在 Killa Design 负责建筑立面设计（包括大型建筑）和单体建筑从概念到平面、立面、剖面的完整设计文件；主导海岛项目的总图规划和建筑影片；建立 AI 辅助和计算化的建筑设计工作流。 | 改5：按业主定稿分三类动词（负责／主导／建立） |
| 经历 · NBBJ | Former Associate · Shanghai — About six years of architectural design and collaborative project delivery. | 曾任 Associate · 上海 — 大约六年，做建筑设计，和团队一起推进项目交付。 | 英旧中新 |
| 经历 · ToolCat | Independent practice · Since 2020 — Architectural education, visual analysis and storytelling for a public audience. | 独立创作 · 2020 年起 — 面向公众的建筑科普、可视化分析和叙事。 | 英旧中新 |
| 经历 · 资格 | Credentials — PRC Class 1 Registered Architect · BREEAM AP / Bachelor of Architecture · Master of Urban Design | 资格与学历 — 中国一级注册建筑师 · BREEAM AP / 建筑学学士 · 城市设计硕士 | 改3：学位写全称（业主回复 #6） |
| ToolCat 导语 | Making architectural thinking accessible through Chinese-language films and visual explanation. | 用中文影片和可视化讲解，让更多人看懂建筑里的思考。 | 英旧中新 |
| ToolCat 节注 | Where the work is published | 作品发布的地方 | 样张（改：ToolCat 和“平台”两节合并成一节，平台列表放在 ToolCat 导语下面） |
| ToolCat 数字 | 28,000+ Combined audience across platforms / 1 million+ Views on a single film | 28,000+ 各平台合计受众 / 100 万+ 单部影片播放量 | 英旧中新。改3：业主已确认，`audience.show` 打开，显示在平台列表上方 |
| 平台链接（改4） | Xiaohongshu → rednote.com/user/profile/62e901c8…；YouTube → youtube.com/@ToolCat-Louis；Douyin: “Douyin ID 32821116403” (no link); WeChat Channels: 工具猫设计 (no link) | 小红书、YouTube 有链接；抖音显示“抖音号 32821116403”，视频号显示“工具猫设计”，均无链接 | 改4：“即将添加”已全部消失；小红书、YouTube 进 sameAs，抖音、视频号不进 |
| Bilibili 账号名 | 工具猫_ | 工具猫_ | 改3：显示在 Bilibili 一行，并加入 JSON-LD alternateName |
| 联系 | For architectural design opportunities, film projects and creative collaborations. | 建筑设计工作机会、影片项目和创作合作，欢迎联系。 | 英旧中新 |
| 按钮 | Download CV（有 CV 时才显示） | 下载简历 | 新写 |

本轮从 About 删掉：
- “三条实践主线”整节（和首页重复），改为简介末尾一行链接。
- 句子 “Architectural storytelling across Bilibili, Xiaohongshu, Douyin and WeChat Channels.” / “建筑叙事内容发布在哔哩哔哩、小红书、抖音和视频号。” 抖音、视频号没有链接。要加回来，先把账号地址写进 `src/site.config.ts` 的 `platforms`，它们就会出现在 ToolCat 节的平台列表里。
- 新增肖像图位：`src/site.config.ts` 的 `portrait`。默认 `null`，不渲染，也不留空框。

## 5. 招聘方入口（/architect/）

文件：`src/views/ArchitectPage.astro`

| 位置 | English | 中文 | 来源 |
| --- | --- | --- | --- |
| `<title>` | For recruiters · Yizhou Liu | 招聘方入口 · 刘奕舟 | 新写 |
| meta description | For recruiters in architectural design: Yizhou Liu, PRC Class 1 Registered Architect in Dubai. Design, computation and storytelling, with links to public work. Professional work on request. | 面向建筑设计岗位招聘方：刘奕舟，常驻迪拜的中国一级注册建筑师。设计、计算和叙事三个方向，附公开作品链接；职业项目资料可应要求提供。 | 新写 |
| 大标题 | I design buildings, test them with computation and explain them on film. | 我设计建筑，用计算检验它，再用影片把它讲清楚。 | 新写 |
| 定位段 | I am a PRC Class 1 Registered Architect based in Dubai, with experience at NBBJ Shanghai and Killa Design. At Killa Design I am responsible for façade design, including for large buildings, and for complete design packages for individual buildings. I have led masterplanning for island projects and architectural films, and developed AI-assisted and computational design workflows. | 我是常驻迪拜的中国一级注册建筑师，在 NBBJ 上海和 Killa Design 工作过。在 Killa Design，我负责建筑立面设计（包括大型建筑）和单体建筑的完整设计文件，主导过海岛项目的总图规划和建筑影片，也建立了 AI 辅助和计算化的建筑设计工作流。 | 改5：按业主定稿分三类动词 |
| 三栏标题 / 注 | What I bring / Each column links to public work | 三个方向 / 每一栏都链接到公开作品 | 新写 |
| 栏名 | Projects / Skills / Storytelling | 项目 / 技能 / 叙事 | 新写（任务书指定结构） |
| Projects 第 1 段 | At Killa Design, responsible for façade design, including for large buildings, and for complete design packages for individual buildings, from concept through plan, elevation and section. Led masterplanning for island projects. | 在 Killa Design 负责建筑立面设计（包括大型建筑）和单体建筑从概念到平面、立面、剖面的完整设计文件；主导海岛项目的总图规划。 | 改5：按业主定稿分三类动词 |
| Projects 第 2 段 | Selected professional work is available on request. | 职业项目资料可应要求提供。 | 任务书 |
| Skills 第 1 段 | Parametric rules, controlled geometry, analytical motion and AI-assisted design workflows. | 参数化规则、可控的几何、分析动画，以及 AI 辅助的建筑设计工作流。 | 改3：加上 AI 辅助设计工作流 |
| Skills 第 2 段 | （沿用样张“计算”主线第一句） | （沿用样张） | 样张 |
| Storytelling | Film direction, camera and rhythm express how architecture is felt. | 用导演、机位和节奏，表达人在建筑里的感受。 | 英旧中新 |
| 链接 | Showreel on Vimeo | Vimeo 上的作品集锦 | 新写 |
| 职业项目 节标题 | Professional work | 职业项目 | 新写 |
| 职业项目 说明 | Projects made for employers are not published on this site. Ask through LinkedIn for portfolio material. | 为雇主完成的项目不在本站公开。需要作品集资料，请通过 LinkedIn 联系。 | 新写 |
| 按钮 | More about me / Download CV | 关于我 / 下载简历 | 新写 |

## 6. 404

文件：`src/views/NotFoundPage.astro`（全部新写）

| 位置 | English | 中文 |
| --- | --- | --- |
| `<title>` | Page not found · Yizhou Liu | 页面不存在 · 刘奕舟 |
| description | This page is not on the site. Start from the index or one of the four sections. | 本站没有这个页面。可以从首页或四个栏目重新开始。 |
| 大标题 | This sheet is not in the set. | 图纸目录里没有这一张。 |
| 导语 | The page may have moved or never existed. Start from the index or one of the sections below. | 这个页面可能已经移动，或者从来没有存在过。可以从首页或下面的栏目重新开始。 |
| 节标题 | Where to go | 从这里继续 |
| 图签 | Not found | 未找到 |

## 7. 作品：The Day Before — Case 02

文件：`src/content/works/case-02/en.mdx`、`zh.mdx`。旧站原句用“旧”标注；样张原句（副标题、引语、卡片描述、封面 alt 与图注）不列。

### frontmatter

| 位置 | English | 中文 | 来源 |
| --- | --- | --- | --- |
| meta description | The Day Before, Case 02: an original waterfront residence in Dubai becomes the subject of a film about light, time and anticipation. Key frames, architecture and image-to-video process. Work in progress. | The Day Before（Case 02）：一座原创的迪拜滨海住宅，成为一部关于光、时间和期待的影片的主角。页面包括关键帧、建筑设计特征和图生视频的制作过程。制作中。 | 新写（改自旧站 meta） |
| 图签 · 类型 | Independent AI-enabled film experiment | 独立的 AI 影片实验 | 英旧中新 |
| 图签 · 作者 | Louis Yizhou Liu | 刘奕舟 Louis Yizhou Liu | 英旧中新 |
| 署名 | Concept, architecture, narrative, visual direction and AI production: Louis Yizhou Liu. | 概念、建筑、叙事、视觉导演、AI 制作：刘奕舟。 | 英旧中新 |
| 标签 | architectural film, original concept, AI-assisted production, image-to-video, Rhino, waterfront residence, Dubai | 建筑影片、原创概念、AI 辅助制作、图生视频、Rhino、滨海住宅、迪拜 | 新写 |

### 正文

| 位置 | English | 中文 | 来源 |
| --- | --- | --- | --- |
| 摘要 节注 | The film, as text | 影片的文字版 | 新写 |
| 摘要 导语 | An original waterfront residence becomes the subject of a film about light, time and anticipation. | 一座原创的滨海住宅，成为一部影片的主角。影片讲的是光、时间和期待。 | 英旧中新 |
| 摘要 第 1 段 | The Day Before is an independent film experiment, made with AI tools. I designed the residence myself: four storeys of stone under deep eaves, facing the sea. | The Day Before 是一次独立的影片实验，制作中用到了 AI 工具。住宅是我自己设计的：四层石材，深挑檐，面朝大海。 | 新写（事实来自旧站和样张） |
| 摘要 第 2 段 | Rhino studies set the volume, the thresholds and the spatial sequence. The method runs from model to still to motion. | 体量、门槛和空间顺序，先在 Rhino 里研究清楚。方法是从模型到静帧，再到动态。 | 新写（改自旧站） |
| 摘要 第 3 段 | The film is in production. Selected excerpts appear in the Showreel on Vimeo. This page gives the film in text: six key frames, the architecture behind the images, and how the shots are made. | 影片还在制作中，部分节选可以在 Vimeo 上的 Showreel里看到。这一页用文字把影片讲一遍：六个关键帧，画面背后的建筑，以及镜头是怎么做出来的。 | 新写（改：中文去掉链接后的空格） |
| 关键帧 节注 | Six selected frames / Selected from a longer sequence | 选出的六帧 / 选自更长的镜头序列 | 新写。改：去掉否定式写法 |
| 关键帧 导语 | A day, carefully directed. Wind, traces of life, night, arrival. | 影片按一天来安排：风，生活的痕迹，夜晚，到达。 | 英旧中新 |
| 帧标题 01–06 | The wall wakes. / Imagined life. / The terrace. / Into the night. / The approach. / Arrival. | 墙醒了。/ 想象中的生活。/ 露台。/ 入夜。/ 来路。/ 抵达。 | 英旧中新 |
| 帧图说 01–06 | （旧站 alt 原句，见 en.mdx） | 风吹起面海客厅里的纱帘。/ 一只手伸向木书架上的一本书。/ 深深的阴影下放着躺椅，露台外是大海。/ 冷蓝色的光充满浴室，窗户框住了海面。/ 一辆车沿着海岸驶向石砌的大门。/ 一辆黑色 SUV 停在住宅的洞石入口雨棚下。 | 英旧中新 |
| 建筑 节标题 / 节注 | Architectural direction / Space · Material · Light | 建筑设计特征 / 空间 · 材料 · 光 | 英旧中新 |
| 建筑 导语 | Architecture shapes the image. | 画面由建筑决定。 | 英旧中新 |
| 特征标题 | Floating eaves / Travertine and light / Inner Sea | 悬浮的挑檐 / 洞石与光 / 内海 | 英旧中新 |
| 特征第 1 句 | Shade gives the residence its rhythm. / Texture becomes a close-up. / Water carries the horizon inside. | 阴影给了这栋住宅节奏。/ 质感本身就能撑起一个特写。/ 水把地平线带进了室内。 | 英旧中新 |
| 挑檐 第 2 句 | Deep horizontal slabs shelter a recessed terrace on each floor. | 每一层都有深挑檐，为退进去的露台遮阳。 | 新写（据旧站 alt） |
| 洞石 第 2 句 | Low sunlight reveals texture and depth in travertine steps. | 低角度的阳光照出洞石台阶的纹理和厚度。 | 英旧中新 |
| 内海 第 2 句 | The Inner Sea pool reflects light onto travertine walls beneath a timber canopy. | 木顶棚下的“内海”水池，把光反射到洞石墙面上。 | 英旧中新 |
| 小标题 + 段 | Space before atmosphere. Rhino studies establish the volume, thresholds and spatial sequence. | 先有空间，再有氛围。体量、门槛和空间顺序，先用 Rhino 研究确定。 | 英旧中新 |
| 模型图说 | Overall model. The building volume, terraces and pool. / Entrance study. The entrance hall and its spatial relationships. | 整体模型。建筑体量、露台和水池。/ 门厅研究。门厅和它周边的空间关系。 | 英旧中新 |
| 制作 节标题 / 节注 | Production / Model → Still → Motion | 制作过程 / 模型 → 静帧 → 动态 | 英旧中新 |
| 制作 导语 | From space to shot. | 从空间到镜头。 | 英旧中新 |
| 对照说明 | The pair below shows one shot at two stages: the Rhino view used as a spatial reference, and the directed still for the same view. | 下面两张图是同一个镜头的两个阶段：作为空间参照的 Rhino 视图，和同一视角下导演出来的静帧。 | 新写 |
| 对照图说 | 01 Rhino spatial reference. Corridor view in the model. / 02 Directed still. The same corridor with material, light and atmosphere. | 01 Rhino 空间参照。模型里的走廊视角。/ 02 导演静帧。同一条走廊，加上了材料、光线和氛围。 | 标题英旧，图说新写 |
| 小标题 | Frames prepared for motion. | 为动态准备的画面。 | 英旧中新 |
| 镜头板说明 | Selected images are organised in LibTV for shot-by-shot generation. The board holds 25 image nodes; each node is a still prepared for image-to-video generation. | 选好的图片在 LibTV 里整理成分镜组，逐个镜头生成视频。这块板上有 25 个图片节点，每个节点都是一张准备做图生视频的静帧。 | 第 1 句英旧，其余新写。改：去掉否定式写法 |
| 镜头板图说 | LibTV image-to-video board. 25 image nodes arranged for shot generation. Interface labels are in Chinese. | LibTV 图生视频节点板。25 个图片节点，为逐个生成镜头排好。 | 英旧中新。改：英文加一句说明界面是中文 |
| 结尾 | The final film is not finished yet. | 完整的影片还没有完成。 | 新写 |
| 画幅标签 | render / still / model view / board | 渲染图 / 静帧 / 模型视图 / 分镜组 | 新写 |

### alt（图片替代文字，两种语言都是新写，旧站 alt 只作参考）

| 图 | English | 中文 |
| --- | --- | --- |
| 帧 01 | Living room facing the sea: a timber dining table and chairs, a low linen sofa, full-height glazing, and sheer curtains blown inward by the wind. | 面海的客厅：木餐桌和餐椅、低矮的布艺沙发、落地玻璃，纱帘被风吹进室内。 |
| 帧 02 | Close-up of a hand drawing a book from a dark timber bookshelf, with a desk and the sea blurred behind. | 特写：一只手从深色木书架上抽出一本书，背景里是书桌和虚化的海面。 |
| 帧 03 | Covered terrace with two stone loungers and a draped throw under a deep timber soffit, looking over a glass balustrade to the beach and the ocean. | 有顶的露台：深色木吊顶下有两张石材躺椅和一条搭着的毯子，玻璃栏杆外是沙滩和大海。 |
| 帧 04 | Bathroom in deep blue light at night: a robe on the wall, a sunken bath and a tall window framing the moonlit sea. | 夜里的浴室笼罩在深蓝色的光中：墙上挂着浴袍，下沉式浴缸，高窗里是月光下的海面。 |
| 帧 05 | Aerial view of a coastal road through planting to a stone gateway, with a car approaching and the residence beyond along the shore. | 鸟瞰：一条沿海的道路穿过绿植通向石砌大门，一辆车正在驶来，住宅在远处的海岸边。 |
| 帧 06 | A black SUV parked under the travertine entrance canopy, with glazed skylights in the timber soffit and palms beyond. | 一辆黑色 SUV 停在洞石入口雨棚下，木吊顶上开着玻璃天窗，远处是棕榈树。 |
| 挑檐 | Front of one floor: deep horizontal slabs shelter a recessed terrace with loungers and planters, with glazed rooms behind. | 一层的正面：深远的水平楼板为退进去的露台遮阳，露台上有躺椅和盆栽，后面是玻璃围合的房间。 |
| 洞石 | Low sunlight across travertine steps and a timber deck, showing the grain and depth of the stone, with a terrace and the sea beyond. | 低角度的阳光掠过洞石台阶和木平台，照出石材的纹理和厚度，远处是露台和大海。 |
| 内海 | A shallow pool under a timber canopy reflects rippling light onto a travertine wall, with an olive tree and the sea beyond the opening. | 木顶棚下的浅水池把波光反射到洞石墙面上，开口外是一棵橄榄树和大海。 |
| 整体模型 | Rhino model of Case 02 in a parallel view: the stepped building volume, its terraces and the pool on the site. | Case 02 的 Rhino 模型平行视图：退台的建筑体量、各层露台和场地上的水池。 |
| 门厅 | Rhino model view inside the entrance hall: walls, openings, a framed panel and a sculpture, shown as translucent volumes. | Rhino 模型中的门厅视角：墙体、洞口、一块框起来的面板和一件雕塑，以半透明体块显示。 |
| 走廊模型 | Rhino model view down a corridor towards a window and the sea, shown as translucent volumes. | Rhino 模型中沿走廊看向窗外海面的视角，以半透明体块显示。 |
| 走廊静帧 | Directed still of the same corridor: travertine walls, timber doors, a large painting and a view through to the sea. | 同一条走廊导演后的静帧：洞石墙面、木门、一幅大画，尽头可以看到海。 |
| 镜头板 | LibTV image-to-video board with 25 image nodes in a five-by-five grid, numbered 01 to 25, from the front elevation to the arrival by car. | LibTV 图生视频节点板：25 个图片节点排成五行五列，编号 01 到 25，从正立面一直到乘车抵达。 |

## 8. 作品：Architectural Analysis in Motion（动态建筑分析）

文件：`src/content/works/analysis-in-motion/en.mdx`、`zh.mdx`。卡片描述、封面 alt 和图注沿用样张。

| 位置 | English | 中文 | 来源 |
| --- | --- | --- | --- |
| meta description | Architectural Analysis in Motion: ToolCat animations that turn architectural ideas into moving diagrams of circulation, spatial relationships and design logic. Excerpts appear in the Showreel. | 动态建筑分析（Architectural Analysis in Motion）：ToolCat 的分析动画，把建筑想法变成会动的图，讲流线、空间关系和设计逻辑。节选见 Showreel。 | 新写 |
| 图签 · 类型 / 工作内容 | ToolCat content / Analysis · Procedural animation · Visual storytelling | ToolCat 内容 / 分析 · 程序化动画 · 视觉叙事 | 英旧中新 |
| 摘要 导语 | Architectural ideas translated into moving diagrams: revealing spatial relationships, design logic and the decisions behind a building. | 把建筑想法变成会动的图，讲清空间关系、设计逻辑，以及一栋楼背后的决定。 | 英旧中新 |
| 摘要 第 1 段 | These animations are ToolCat content. Each frame on this page comes from one of them. Selected excerpts appear in the Showreel on Vimeo. | 这些动画是 ToolCat 的内容，这一页的每一帧都出自其中。部分节选可以在 Vimeo 上的 Showreel里看到。 | 新写（改：中文去掉链接后的空格） |
| 摘要 第 2 段 | In every frame, colour stands for time. In the stacked building above, walking routes run from under 1 minute to under 5 minutes. In the floor-plate studies below, the scale runs from 30 to 300 seconds. | 每一帧里，颜色都代表时间。上面的叠层楼体，步行路线从 1 分钟以内到 5 分钟以内；下面的楼板研究，色标从 30 秒到 300 秒。 | 新写（数字读自图中色标） |
| 节标题 / 节注 | Frames / Colour shows walking time | 画面 / 颜色表示步行时间 | 新写 |
| 图 2 图说 | Routes across stacked floor plates. (White-ground version.) Each line is a walking route; the scale runs from 30 s in blue to 300 s in red. | 叠层楼板上的路线。（白底版本。）每条线是一条步行路线，色标从蓝色的 30 秒到红色的 300 秒。 | 新写 |
| 图 3 图说 | Floor plates and ramps. (White-ground version of) a frame from the Showreel. Routes run along the plates and the ramps between them. | 楼板与坡道。Showreel 中一帧（的白底版本）。路线沿着楼板和楼板之间的坡道走。 | 新写 |
| 图 2 alt（浅 / 深） | Animation frame, white-ground version: stacked floor plates drawn in grey outline, rising to the right as a ramp, crossed by walking routes coloured from blue to red, with a walking figure and a scale from 30 s to 300 s. / （深色版同句，白色轮廓、黑底） | 动画中的一帧（白底版）：叠放的楼板以灰色轮廓线表示，向右抬升成坡道，步行路线从蓝到红着色，旁边有步行人形和 30 秒到 300 秒的色标。/（深色版同句） | 新写 |
| 图 3 alt（浅 / 深） | Animation frame, white-ground version: stacked floor plates in dark outline, linked by sloping ramps, with coloured walking routes along them. / （深色版同句） | 动画中的一帧（白底版）：深色轮廓线画出的叠层楼板，由倾斜的坡道相连，上面有彩色的步行路线。/（深色版同句） | 新写 |
| 视频图说 | Selected independent and professional work, including excerpts of these animations. | 精选的独立作品和职业作品，其中包括这些动画的节选。 | 英旧中新 |
| 视频下方 | If the player does not load where you are, open the Showreel on Vimeo. | 如果播放器在你所在的地区加载不出来，可以直接打开 Vimeo 上的 Showreel。 | 新写 |
| 画幅标签 | animation frame | 动画帧 | 英样张中新 |

## 9. 草稿：《双甲子》（不在正式构建里）

文件：`src/content/works/shuang-jiazi/`。描述沿用样张；以下为新写，发布前再审。

| 位置 | English | 中文 |
| --- | --- | --- |
| 摘要 第 1 段末（改3，业主回复 #18） | An alumni-initiated film, not an official production of the school. | 校友自发制作，非学校官方作品。 |
| 占位图说 2 | a second frame from the same camera position, in another decade. Suggested ratio 16:9. | 同一机位在另一个年代的画面。建议画幅 16:9。 |
| 占位图说 3 | a frame where the direction of light carries across the cut. Suggested ratio 16:9. | 一个光的方向跨过剪辑点保持不变的画面。建议画幅 16:9。 |

## 9b. 中文页的 Vimeo 提示（改5，只在中文页）

文件：`src/lib/showreel.ts`、`src/components/VideoEmbed.astro`、`src/components/mdx/ShowreelLink.astro`、`ShowreelNotice.astro`

| 位置 | 中文 | 来源 |
| --- | --- | --- |
| 提示（Analysis 播放器下方、Analysis 和 Case 02 摘要里 Showreel 链接后、首页和计算栏目的 Analysis 卡片、About 和首页平台列表 Vimeo 一行、/architect 叙事栏 Showreel 链接下） | 视频托管在 Vimeo，中国大陆网络可能无法播放。 | 业主指定 |
| Showreel 链接文字 | Vimeo 上的 Showreel（有 B 站版时为“B 站上的 Showreel”） | 新写 |
| Analysis 页播放器下一句 | 如果播放器加载不出来，可以直接打开 Vimeo 上的 Showreel。 | 改5（原：如果播放器在你所在的地区加载不出来……） |

`site.config.ts` 的 `showreel.bilibiliUrl` 填上后，中文页的这些位置改为链接 / 嵌入 B 站版本，提示不再显示。英文页始终用 Vimeo，不显示提示。

## 10. 给搜索引擎和 AI 看的文字

| 位置（文件） | English | 中文 | 来源 |
| --- | --- | --- | --- |
| JSON-LD Person.description（`src/lib/seo.ts`） | （沿用样张） | 在迪拜执业的中国一级注册建筑师，有 NBBJ 上海和 Killa Design 的工作经历。以 ToolCat（工具猫）的身份创作建筑影片、参数化动画和设计内容。 | 英旧中新 |
| JSON-LD WebSite.name / description | Yizhou Liu / Personal site of Yizhou Liu (刘奕舟): design, computation, storytelling and notes, in English and Chinese. | 刘奕舟 / 刘奕舟的个人网站：设计、计算、叙事与笔记，中英双语。 | 新写（改：中文页用中文站名） |
| JSON-LD Showreel 关联 | `subjectOf`：Architectural Storytelling — Showreel 2026（Vimeo 链接） | 同左 | 改：不再输出 VideoObject（没有真实封面和上传日期） |
| RSS 频道说明（`src/lib/rss.ts`） | Works and notes by Yizhou Liu (刘奕舟): design, computation, storytelling. | 刘奕舟的作品和笔记：设计、计算、叙事。 | 新写 |
| llms.txt 开头（`src/pages/llms.txt.ts`，只有英文） | Personal site of Yizhou Liu (Louis Yizhou Liu, 刘奕舟), a PRC Class 1 Registered Architect practising in Dubai, with experience at NBBJ Shanghai and Killa Design. As ToolCat (工具猫) he makes architectural films, parametric animations and design content. The site has four sections … Projects made for employers are not published here; selected professional work is available on request. Contact: via LinkedIn. | — | 新写 |
| llms.txt / sitemap 的页面说明（`src/lib/routes.ts`） | Selected work, the three lines of practice, latest entries and platforms. / Profile, experience at NBBJ Shanghai and Killa Design, credentials, ToolCat, platforms and contact. / For recruiters in architectural design: positioning, design, computation and storytelling with links to public work, contact. Professional work on request. | 精选作品、三条实践主线、最近更新和发布平台。/ 简介，NBBJ 上海与 Killa Design 的经历，资格，ToolCat，平台与联系方式。/ 面向建筑设计岗位招聘方：定位，设计、计算、叙事三个方向及公开作品链接，联系方式。职业项目资料可应要求提供。 | 新写 |

---

## 事实待确认

下面这些事实来自旧站、业主的交接材料或任务书。业主已于 2026 年 12 月逐条回复；“业主回复”一栏记录结果，空着的是仍待确认的。行号以本次提交为准。

| # | 事实 | 所在页面 | 如何修改或关闭 | 业主回复 |
|---|---|---|---|---|
| 1 | Case 02 住宅的层数：四层石材住宅（four storeys / 四层） | 首页卡片、03 叙事列表、Case 02 摘要 | `src/content/works/case-02/en.mdx`、`zh.mdx` 第 5、51 行 | 已改：业主确认是四层，全站原写法已统一改为四层 |
| 2 | 从业八年多（Over eight years / 八年多），NBBJ 与 Killa Design 合计 | About 简介 | `src/views/AboutPage.astro` 第 39 行（en）、第 63 行（zh） | 已确认 |
| 3 | NBBJ 约六年（About six years / 大约六年） | About 经历 | `src/views/AboutPage.astro` 第 45、69 行 | 已确认 |
| 4 | NBBJ 职位 Former Associate（中文写“曾任 Associate”） | About 经历 | `src/views/AboutPage.astro` 第 45、69 行 | 已确认 |
| 5 | ToolCat 2020 年起（Since 2020） | About 经历 | `src/views/AboutPage.astro` 第 46、70 行 | 已确认 |
| 6 | 资格与学历：BREEAM AP、Bachelor of Architecture（建筑学学士）、Master of Urban Design（城市设计硕士），不写院校 | About 经历 | `src/views/AboutPage.astro` 第 47、71 行 | 已改：学位写全称 |
| 7 | 在 Killa Design 的职责：负责建筑立面设计（含大型建筑）和单体建筑的完整设计文件；主导海岛项目的总图规划和建筑影片；建立 AI 辅助和计算化的建筑设计工作流（不写项目名、地名、品牌名、客户名） | About 经历；/architect 定位段、Projects 栏 | `src/views/AboutPage.astro` 第 44、68 行；`src/views/ArchitectPage.astro` 第 42、48、72、78 行 | 已确认（2026-12 定稿用词：负责／主导／建立） |
| 8 | 受众数字 28,000+（各平台合计）和 100 万+（单部影片播放量） | About ToolCat 节 | `src/site.config.ts` 第 124 行 `audience.show` | 已确认，已显示 |
| 9 | 抖音、视频号账号：抖音号 32821116403（无主页链接），视频号“工具猫设计”（无网页） | About 和首页平台列表 | `src/site.config.ts` 的 `platforms`（`handle` 字段） | 已改：用账号显示，不生成链接，不进 sameAs |
| 10 | Bilibili 空间 34497992 是业主的账号，账号名“工具猫_” | 平台列表、JSON-LD | `src/site.config.ts` 第 53 行起（`handle`）、第 16 行（alternateName） | 已确认；账号名已显示并加入 alternateName |
| 11 | Case 02 年份 2026 | Case 02 图签 | `src/content/works/case-02/en.mdx`、`zh.mdx` 第 10 行 | 已确认 |
| 12 | Showreel 里有 Case 02 的节选 | Case 02 摘要 | `src/content/works/case-02/en.mdx`、`zh.mdx` 第 55 行 | 已确认 |
| 13 | Showreel 里有分析动画的节选；Showreel 收录“独立作品和职业作品” | Analysis 卡片、摘要、视频图说；最近更新“节选见 Vimeo” | `analysis-in-motion/en.mdx` 第 6、11、32、44、60 行；`zh.mdx` 第 7、12、33、45、61 行 | 已确认 |
| 14 | Showreel 标题 “Architectural Storytelling — Showreel 2026” | Analysis 视频、JSON-LD | `src/site.config.ts` 第 139 行；`analysis-in-motion/en.mdx` 第 31、60 行，`zh.mdx` 第 32、61 行 | 已确认 |
| 15 | 动态建筑分析页的第三张图（多层楼板线框加彩色流线，来自旧站首页循环短片的一帧）是不是你自己做的 ToolCat 分析动画里的画面？ | Analysis 图 3 | `analysis-in-motion/en.mdx` 第 54 行，`zh.mdx` 第 55 行 | 已确认：业主原创 |
| 16 | 这一页图签里写你的角色是“分析、程序化动画、视觉叙事”，这样描述你在这组动画里做的事对吗？ | Analysis 图签 | `analysis-in-motion/en.mdx` 第 26 行，`zh.mdx` 第 27 行 | 已确认 |
| 17 | Case 02 的说法：“I designed the residence myself”“made with AI tools”“The final film is not finished yet” | Case 02 摘要和结尾 | `src/content/works/case-02/en.mdx`、`zh.mdx` 第 51、132 行 | 已确认（最后一句随进度更新） |
| 18 | 《双甲子》：成片状态、年份、观看链接、可用画面 | 草稿，不在正式构建里 | `src/content/works/shuang-jiazi/en.mdx`、`zh.mdx`；发布时把第 13 行（en）、第 11 行（zh）的 `draft` 改成 `false` | 仍为草稿；已加“校友自发制作，非学校官方作品”；成片材料待提供 |
| 19 | 署名分工：页面主署名 “Yizhou Liu”；作品署名 “Louis Yizhou Liu”；JSON-LD alternateName 含 Louis Yizhou Liu、Louis Liu、刘奕舟、ToolCat、工具猫、工具猫_、工具猫设计 | 全站 | `src/site.config.ts` 第 13–16 行 | 已确认 |
| 20 | Vimeo 链接是一部视频，不是个人主页，没有放进 JSON-LD sameAs | JSON-LD | `src/site.config.ts` 的 `platforms` 加一条 `profile: true` 的 Vimeo 主页 | 已确认 |
| 21 | 中文品牌名全站用哪个（原写法与“工具猫”二选一）？ | 全站 | `src/site.config.ts` 第 16、18 行 | 已确认：工具猫（Bilibili 账号名“工具猫_”，视频号“工具猫设计”） |
