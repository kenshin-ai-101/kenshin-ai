# Kenshin 个人网站 PRD

> 版本：v1.1 · 2026-07-01  
> 参考站点：[sac-ai.com](https://sac-ai.com/)（编辑杂志 × 工程蓝图 × build in public 叙事）  
> 目标：展示作品 / 文章 / 合作入口 / 建立个人 IP  
> 本版重点：将 sac-ai.com 的页面结构与视觉语言转译为 Kenshin 的「写 · 教 · 建」个人站内容规范。

---

## 1. 项目概述

### 1.1 我是谁

**Kenshin** — 10 年金融行业软件与数据中台开发维护经历。2025 年转型 AI 领域，专注 AI 实践、AI 商业应用与独立开发，持续公开记录从工程经验到 AI 产品的转型过程。

### 1.2 IP 定位


| 维度        | 内容                                |
| --------- | --------------------------------- |
| 核心标签      | AI 实践与分享 · AI 商业应用 · 独立开发者        |
| 角色定位      | 从金融数据中台转向 AI 应用的独立开发者             |
| 长期叙事      | 持续探索，持续记录，持续建造，增援未来的自己            |
| 对外一句话     | **AI practice × build in public** |
| 中文 slogan | 持续探索，持续记录，持续建造，增援未来的自己            |
| 内容母题      | 工具工作流、AI Agent、商业应用、独立产品、转型笔记     |


### 1.3 网站定位

- **展示**：代表作、开源项目、内容策展，让访客快速判断能力边界
- **获客**：合作咨询、私信转化，为 AI 应用、自动化、内容共创留下入口
- **品牌**：个人 IP 大于单一产品，长期沉淀可信任的公开建造档案

### 1.4 目标受众


| 受众           | 他们关心什么              | 网站要回答的问题               |
| ------------ | ------------------- | ---------------------- |
| AI 转型中的技术人   | 如何把既有工程经验迁移到 AI 工具链 | Kenshin 怎么学、怎么做、踩过什么坑  |
| 独立开发者 / 创作者  | 如何用 AI 更快做产品和内容     | 有哪些项目、工具、流程可以参考        |
| 想落地 AI 的业务方  | AI 能否解决具体业务问题       | Kenshin 是否有工程交付和产品判断能力 |
| 长期读者 / 潜在合作方 | 值不值得关注和联系           | 产出是否稳定、方向是否清晰、联系方式是否明确 |


### 1.5 设计意图（传达什么）

- 专业但不 corporate：像一份可翻阅的个人技术刊物，而不是企业官网
- 技术感但不冷冰冰：用纸质感、橙色 accent 和中文 slogan 把工程语言变得有人味
- 持续产出、公开建造：用信号台、SOON、终端编译、项目队列表达「正在发生」
- 个人 IP 大于产品：**Kenshin 字标占据首屏约 25vw，不换行**，产品与内容都归于个人品牌
- 参考但不复制：沿用 sac-ai.com 的结构骨架和视觉语法，替换为 Kenshin 的经历、项目和转型叙事

---

## 2. 信息架构

### 2.1 站点类型

**单页长滚动**（Single Page），锚点导航。不做 CMS，内容以**外链策展**为主（博客 / X / GitHub）。

### 2.2 核心叙事线

围绕 **「写 · 教 · 建」** 三条主线组织，对应参考站的 `Writing · Shoot · Build` 节奏，但语义更贴合 Kenshin 的内容方向：


| 模块      | 英文  | 状态  | 功能                 | 参考站映射        |
| ------- | --- | --- | ------------------ | ------------ |
| Writing | 写   | 已上线 | 展示博客 / X 长文，外链跳转   | Writing      |
| Teach   | 教   | 预告中 | 教程 / 课程 / 知识分享预告   | Shoot 的深色节奏段 |
| Build   | 建   | 建造中 | 开源项目展示，终端 + Git 图谱 | Build        |


叙事闭环：**个人品牌 → 经历可信度 → 内容作品 → 教学预告 → 产品建造 → 联系合作**

### 2.3 页面结构（自上而下）

```
全局层
├── 固定导航 nav
├── 左侧韵律线 rail
├── 四角准星 cross
└── SVG 双色调滤镜

主内容 main
├── #hero      Hero 首屏
├── #about     About 关于
├── #writing   Writing 写作
├── #teach     Teach 教学
├── #build     Build 建造
└── #contact   Contact 联系
```

### 2.4 导航

- **锚点**：`ABOUT · WRITING · TEACH · BUILD · CONTACT`
  - 注：参考站 sac-ai.com 用的是 `VIDEO`（对应 Shoot/拍摄区），Kenshin 站改为 `TEACH` 更贴合「教程/教学」定位，但视觉节奏应与参考站的 Shoot 区保持一致（深色「影院」段落）
- **右侧**：GitHub 入口（链到 Kenshin 主仓库或 profile）
- **状态位**：可选展示 `LIVE` / 粉丝数 / GitHub stars，但未确认数据时显示 `LIVE`，不要伪造数字
- **主 CTA 组**：`查看内容 →` · `联系我 →`
- **导航高度**：`--nav-h: 78px`，固定定位，`background: rgba(244, 239, 230, 0.82)` 毛玻璃效果

### 2.5 首屏阅读路径

1. 看到巨大 `Kenshin` 字标，确认这是个人品牌站。
2. 读到 `AI practice × build in public` 与中文 slogan，理解长期主题。
3. 通过 About 的 10 年金融软件与数据中台经历建立可信度。
4. 进入 Writing 看观点与方法论，进入 Teach 感知未来课程方向。
5. 进入 Build 看真实项目和 GitHub，最后到 Contact 完成关注或合作转化。

---

## 3. 视觉设计系统

> 参考 sac-ai.com 的视觉风格，保持 Kenshin 同一套暖纸编辑风，极简风，不做整站深色科技风。

### 3.1 美学标签

**编辑杂志 × 工程蓝图 × 独立开发者个人站**

可拆解为：

1. **Editorial Brutalism** — 超大衬线标题、强对比、留白与细线，像独立杂志封面
2. **Technical Drafting** — 准星、坐标、SPEC 表、刻度尺、Git 图、终端，把创作者包装成「可查阅的档案」
3. **Warm Minimalism** — 纸色底 + 单一 accent 橙，比冷灰科技站更有温度
4. **Build in Public 叙事** — SOON、LIVE、compiling... 等元素传递「进行中」

### 3.2 色彩 Token（实测 sac-ai.com CSS 变量）

> 以下为参考站实测 CSS 变量，Kenshin 站应保持完全一致的值，确保 design token 系统对齐。


| Token               | 色值                                                       | 用途                |
| ------------------- | -------------------------------------------------------- | ----------------- |
| `--paper`           | `#F4EFE6`                                                | 主背景，仿旧纸 / 杂志纸     |
| `--ink`             | `#1A1714`                                                | 主文字，近黑暖棕          |
| `--accent`          | `#F0652E`                                                | 强调色，CTA / 高亮 / 脉冲 |
| `--line`            | `#C9C0B2`                                                | 分割线、装饰线           |
| `--muted`           | `#7D756A`                                                | 次要文字              |
| `--ink-soft`        | `#3A342D`                                                | 正文辅助色             |
| `--serif`           | `'Playfair Display','Noto Serif SC',Georgia,serif`       | 衬线字体族             |
| `--sans`            | `'Inter','Noto Sans SC',system-ui,sans-serif`            | 无衬线字体族            |
| `--mono`            | `ui-monospace,'SF Mono','Menlo','Roboto Mono',monospace` | 等宽字体族             |
| `--nav-h`           | `78px`                                                   | 固定导航高度            |
| `--pad-x`           | `clamp(32px,5vw,72px)`                                   | 水平内边距             |
| `--rail-x`          | `48px`                                                   | 左侧 rail 起始偏移      |
| `--ease`            | `cubic-bezier(.22,.61,.36,1)`                            | 全局缓动曲线            |
| `--corner-overhang` | `6px`                                                    | L 形取景角突出量         |


**Teach 区**（唯一深色「影院」区段，对标 sac-ai.com Shoot 区）：


| Token          | 色值        | 用途                        |
| -------------- | --------- | ------------------------- |
| `--teach-bg`   | `#050504` | Teach 区背景（`rgb(5, 5, 4)`） |
| `--teach-text` | `#F2EEE6` | Teach 区文字                 |


滚动进入 Teach 时，仅导航通过 `body.theme-teach` **反色**，不整页变黑。

### 3.3 字体

```css
--serif: 'Playfair Display', 'Noto Serif SC', Georgia, serif;
--sans:  'Inter', 'Noto Sans SC', system-ui, sans-serif;
--mono:  ui-monospace, 'SF Mono', 'Menlo', 'Roboto Mono', monospace;
```

> **Google Fonts 实际引入参数**（侦察实测）：
>
> ```
> Playfair Display:ital,wght@0,400;0,500;0,600;0,700;1,500;1,600
> Noto Serif SC:wght@500;600;700
> Inter:wght@300;400;500;600
> Noto Sans SC:wght@300;400;500
> ```


| 层级      | 字体                   | 用途                                |
| ------- | -------------------- | --------------------------------- |
| Display | Playfair Display     | Kenshin、Writing、Build、Let's talk. |
| 中文标题    | Noto Serif SC        | 中文标题、slogan、强调                    |
| 正文 / UI | Inter + Noto Sans SC | 段落、按钮、导航                          |
| 标注      | 等宽                   | SPEC 表、信号台、终端、Git 记录              |


**混排原则**：英文 display + 中文 body，各用合适字体，形成刊物质感。

### 3.4 质感与装饰

三层背景叠加：

1. 纯色 `--paper`
2. 3px 点阵 `radial-gradient` 微纹理
3. `body::before` SVG `feTurbulence` 噪点，`mix-blend-mode: multiply`，透明度约 4.5%

全局装饰（桌面端，实现层可用装饰库）：

- 左侧三条平行竖线（`rail`）
- 页面四角十字准星（`cross`）
- L 形取景角、虚线圆、刻度尺
- 蓝图网格（31px 间距）
- 橙色准星靶点（`bp__target`）

**装饰使用原则**：以上元素是可复用的视觉语法库，不代表每个分区都必须完整出现。单个分区只选择 1-2 种与内容直接相关的工程装饰；背景优先保持干净，不能为了表现技术感而填满网格、坐标、刻度或准星。

### 3.5 图片处理

- **头像**：`mix-blend-mode: multiply` 融入纸底，偏编辑插画感，漫画风
- **文章缩略图**：内联 SVG `#duotone` 滤镜 — 灰度 → 墨黑 + 橙色映射；hover 时 accent 增强
- **Teach 区**：深色背景 + 渐变遮罩 + 背景图（教程/课程预告视觉）

### 3.6 禁止项

- 整站深色科技风、玻璃态、卡片瀑布流
- 彩虹渐变、无意义粒子背景、花哨 3D
- 默认 Inter 一统的无个性 AI 博主站
- 英雄区堆砌产品卡片或营销话术，削弱个人品牌第一信号
- 未确认的数据包装成成就数字，例如虚假粉丝数、虚假阅读量、虚假客户 logo

### 3.7 视觉翻译原则

参考站的重点不是具体文案，而是几种可迁移的视觉语法：


| 参考站语法               | Kenshin 转译           | 使用位置                    |
| ------------------- | -------------------- | ----------------------- |
| 巨大英文 wordmark       | `Kenshin` 单行超大字标     | Hero                    |
| SPEC 档案 / 坐标 / 工程标注 | 金融数据中台 → AI 应用转型档案   | About                   |
| 写作列表 + 深色预告 + 终端建造  | 写作输出 + 教学预告 + 开源项目队列 | Writing / Teach / Build |
| LIVE / SOON 状态      | 公开建造、平台信号、课程筹备状态     | About / Teach / Contact |
| 单一橙色强调              | CTA、脉冲点、当前节点、HEAD 提交 | 全站                      |


### 3.8 参考图生成约束

> 本节仅约束 Midjourney / GPT Image / 其他图像模型生成网页参考图时的画面取舍；实际前端实现仍以各分区规格为准。

生成参考图时，以**极简编辑风**为第一优先级。参考图优先表达布局、留白、字体层级、内容节奏和品牌气质，而不是装饰完整度。背景必须干净，不得为了表现工程感而堆叠无关元素。

**全局降噪规则**：

- 每张参考图最多出现 1-2 种工程装饰，且必须服务该分区内容。
- `rail`、`cross`、纸纹、噪点属于实现层背景语法，不要求在每张参考图中完整出现。
- 蓝图网格、坐标、刻度尺、准星、虚线圆、靶点不能同时出现在同一张图里。
- 橙色只用于 CTA、当前状态、脉冲点、HEAD 或少量结构强调，不作为大面积背景装饰。
- 不生成随机粒子、无意义涂鸦、复杂几何线稿、额外图纸批注或假数据面板。
- Awwwards 感来自排版、留白、裁切、节奏和克制的交互想象力，而不是背景复杂度。

**分区参考图限制**：


| 分区      | 允许出现                           | 明确避免                      |
| ------- | ------------------------------ | ------------------------- |
| Hero    | 字标、短文案、CTA、头像取景框、轻微纸纹          | 蓝图网格、刻度尺、额外坐标、多个准星靶点、背景涂鸦 |
| About   | Bio、SPEC 卡片、能力三环、信号台           | 把 SPEC 之外的背景做成整页工程图纸      |
| Writing | 大标题、头条卡、文章列表、分类切换、文章封面         | 额外图纸背景、无关科技图标、过多装饰线       |
| Teach   | 深色背景、课程预告标题、REC/PREP、假播放器 UI   | 粒子雨、霓虹光效、复杂网格、额外信息卡       |
| Build   | 终端、Git 图、项目队列、必要尺寸标注           | 背景线稿过密、多个无意义仪表盘、假 KPI     |
| Contact | Let's talk.、状态、跑马灯、联系栏、橙色手绘下划线 | 蓝图网格、准星堆叠、工程标尺、复杂背景纹样     |


**提示词优先级**：当“视觉丰富度 / Awwwards / 创意网站”与“极简背景 / 干净留白”冲突时，后者优先。生成提示词应使用 `quiet editorial minimalism`、`sparse technical details`、`clean paper background`、`one or two purposeful drafting marks only` 等约束，而不是只强调 `rich visual details`。

---

## 4. 布局规范


| 规则         | 值                                   |
| ---------- | ----------------------------------- |
| 水平内边距      | `clamp(32px, 5vw, 72px)`            |
| 左侧 rail 偏移 | 桌面 `48px + 56px`，内容相对韵律线对齐          |
| Hero 双栏    | 左 38% 文案 / 右 62% 主视觉                |
| 主内容最大宽度    | 不强行居中卡片化；section 内部元素按杂志分栏排布        |
| Section 高度 | Hero 约 100vh；Teach 可 90vh；其余按内容自然展开 |
| 移动端 ≤600px | 隐藏 rail 和四角准星；导航 9px；padding 20px   |
| 移动端结构      | 保持单页顺序，双栏改单栏，装饰降噪，内容不删减             |


整体偏**桌面编辑体验**：大屏下大字号、纸质感与少量工程装饰完整呈现；移动端进一步降噪，不重做信息架构。

---

## 5. 分区规格

### 5.1 Hero（#hero）

**目的**：3 秒内认识我是谁。

**布局**：`display: grid`，左文案 + 右人像 双栏（CSS grid，非 flex）。极简的背景，除了文案和头像外，不需要再出现其他的背景元素了。

**内容**：


| 元素        | 规格                                                                  |
| --------- | ------------------------------------------------------------------- |
| 字标        | `Kenshin`，Playfair，`clamp(190px, 25vw, 460px)`，行高 0.8，**单行显示，不得换行** |
| 英文副标      | AI practice × build in public                                       |
| 中文 slogan | 持续探索，持续记录，持续建造，增援未来的自己                                              |
| 主 CTA     | 查看内容 →                                                              |
| 次 CTA     | 联系我 →（ghost 样式）                                                     |
| 主视觉       | 横向海报裁切头像，`aspect-ratio: 945/638`，四角 L 形取景框，漫画风格的头像                  |
| 动效        |                                                                     |


**参考 sac-ai.com**：编辑大刊封面构图 — 巨大 wordmark。

**首屏文案定稿**：

```text
Kenshin

AI practice × build in public

持续探索，持续记录，持续建造，
增援未来的自己。

[查看内容 →]  [联系我 →]
```

---

### 5.2 About（#about）

**目的**：建立信任，说明我在做什么。

**布局**：左简介 + 右能力 / 社交，双栏。极简的背景，除了简介和能力外，不需要再出现其他的背景元素了。

**左栏**：


| 元素       | 内容                                                                                                 |
| -------- | -------------------------------------------------------------------------------------------------- |
| 标题       | About me                                                                                           |
| Bio（3 行） | ① 我是 Kenshin，10 年FinTech与数据中台开发经历。 ② 2025 年转型 AI 领域，持续实践 AI Agent、AI开发和商业应用。 ③ 持续分享、记录和建造，增援未来的自己。 |
| 蓝图档案卡    | 见下方 SPEC 组件                                                                                        |


**蓝图档案卡（blueprint）** — 对标 sac-ai.com SPEC.001，格式严格对齐：

```
SPEC.001
FOCUS  : AI PRACTICE & DEV
TOPIC  : AI 实践 & 独立开发 & 商业应用
FORMAT : ARTICLE / TUTORIAL / OPEN SOURCE
PRODUCT: DIGITAL
VALUE  : LONG-TERM
VER.   : 1.0.0
DATE.  : 2026
ID     : KENSHIN
CATEGORY: IN PUBLIC
EST.   : 2025
BASE   : HANGZHOU
COORD  : N 30°16′ · E 120°09′
```

蓝图档案卡含线稿头像（`mix-blend-mode: multiply` 融入纸底）、经纬坐标标注、EST. 2025 等，呈现「产品档案」感。字段名冒号对齐（`FOCUS  :`  两个空格），坐标格式为 `N xx°xx′ · E xxx°xx′`。

**右栏**：


| 元素     | 内容                                                                         |
| ------ | -------------------------------------------------------------------------- |
| 能力三环   | **写 · 教 · 建** — 三圆节点，橙色描边 + 直线连接线（不得使用圆形或圆弧形的连接线）；英文 WRITE · TEACH · BUILD |
| 全平台信号台 | 见下方组件                                                                      |


**全平台信号台**：

- 标题：全平台信号台 · LIVE / SOON
- 每行：平台 logo · @handle · 粉丝数 · 信号柱 · LIVE / SOON 状态
- LIVE 项：橙色脉冲动画
- 粉丝数未确认时显示 `—`，不要为了视觉效果编数字


| 平台          | Handle           | 状态          | 展示内容         |
| ----------- | ---------------- | ----------- | ------------ |
| X (Twitter) | @kenshin87654321 | LIVE        | 观点、产品进展、长文外链 |
| GitHub      | @kenshin-ai-101  | LIVE        | 开源项目、实验仓库    |
| 微信公众号       | @沈师傅的AI SPACE    | COMING SOON | 中文长文、教程沉淀    |
| 小红书         | —                | COMING SOON | 轻量工具笔记、图文    |
| 即刻 / 其他     | —                | COMING SOON | 日常记录、链接分发    |


---

### 5.3 Writing（#writing）

**目的**：展示代表作，引导外链。

**布局**：杂志式双栏 — 左头条大卡 + 右列表。极简的背景，除了杂志式双栏外，不需要再出现其他的背景元素了。

**栏目标题**：Writing（超大 Playfair）

**分类切换**（右上，对标 sac-ai.com 的「写·拍SOON·创SOON」）：

- **写** — 当前，虚线圆高亮
- **教 SOON** — 对应参考站的「拍SOON」
- **建 SOON** — 对应参考站的「创SOON」

**内容结构**：


| 位置    | 元素                                            |
| ----- | --------------------------------------------- |
| 头条（左） | 序号 01 · 封面大图 · 标题 · 摘要 · 标签 · 日期 · 阅读量 · 阅读 → |
| 列表（右） | 02–04 · 标题 · 标签 · 日期 · 阅读量 · 缩略图              |
| 底部    | 查看全部 →（外链博客或 X 主页）                            |


**交互**：

- 列表项 hover：淡橙背景 `rgba(240, 101, 46, 0.075)`
- 缩略图 hover：duotone accent 增强
- 序号：Playfair 大号灰色（58–78px），期刊期号感
- 头条文章：优先放「最能解释 Kenshin 方法论」的长文，不按发布时间机械排序
- 列表文章：放三个方向各一篇，分别证明 AI 实践、工程能力、独立开发思考

**内容来源**：外链策展，不做站内 CMS。文章数据可硬编码或后续 JSON 维护。

**推荐内容槽**（上线前替换为真实链接）：


| 序号  | 类型  | 推荐标题方向                        | 摘要方向                            | 标签        |
| --- | --- | ----------------------------- | ------------------------------- | --------- |
| 01  | 头条  | 我如何从金融数据中台转向 AI 独立开发          | 从旧工程经验到新 AI 工具链，解释转型逻辑和长期路线     | AI 转型     |
| 02  | 列表  | Claude Code / Codex 如何改变我的开发流 | 展示真实工作流、MCP、Skill、Provider 配置经验 | AI 工程     |
| 03  | 列表  | AI 商业应用不是 demo，而是工作流改造        | 面向业务方解释 AI 落地的判断框架              | 商业应用      |
| 04  | 列表  | 一个独立开发项目从想法到上线的记录             | 连接 Build 区项目，形成内容与产品互相导流        | Build Log |


**文章数据字段**：

```ts
type WritingItem = {
  id: '01' | '02' | '03' | '04'
  title: string
  excerpt: string
  tag: string
  date: string
  views?: string
  href: string
  cover: string
  featured?: boolean
}
```

---

### 5.4 Teach（#teach）

**目的**：预告教学 / 教程输出，与 Writing 形成「写 → 教」递进。

> 对标 sac-ai.com 的 Shoot 区 — 全站唯一深色「影院」段落，制造滚动节奏对比。

**布局**：全宽深色区段。

**视觉**：

- 背景 `#050504` + 背景图 + 渐变遮罩
- 顶部：REC · 00:00:00 红点闪烁（或 `PREP · 筹备中`）
- 中央：半透明大标题 — 例：「AI 时代，开发者最该掌握的能力是什么」
- 底部：假播放器 UI — ▶ 00:00 · 进度条 0%
- Kicker：`教 — TEACH`
- 区段标题：Teach

**状态文案**：敬请期待 · 教程筹备中

**导航联动**：进入 Teach 可视区时切换 `body.theme-teach`（参考站用 `body.theme-shoot`），顶栏文字由 `--ink` 反转为 `--teach-text`，**仅导航条中线进入 Teach 区时触发**，避免上一屏被染黑。

**页面文案建议**：

```text
PREP · 00:00:00
EP.01 · 筹备中

AI 时代，开发者最该掌握的能力是什么？

敬请期待
```

**教程方向**：


| 方向        | 内容形式         | 价值                                     |
| --------- | ------------ | -------------------------------------- |
| AI 工具链实战  | 文章 / 视频 / 小课 | 把 Codex、Claude Code、MCP、Skill 串成可复用工作流 |
| AI 商业应用拆解 | 案例 / 直播      | 用业务问题反推自动化方案，避免只做 demo                 |
| 独立开发公开课   | 系列教程         | 从选题、原型、开发、发布、内容分发到复盘                   |


**CTA**：暂不做复杂报名系统，MVP 只提供 `关注公众号` / `X 关注` / `联系我` 三个出口。

---

### 5.5 Build（#build）

**目的**：展示开源 / 产品，强调 build in public。

**布局**：左文案 + 右工程视觉层叠（最「极客」的一屏）。

**左栏文案**：

- Kicker：`建 — BUILD`
- 标题：Build
- 副标：公开建造中的 AI 应用与开发工具
- GitHub CTA → [https://github.com/kenshin-ai-101](https://github.com/kenshin-ai-101)

**右栏工程组件**（层叠）：

> 注：Build 区的 `canvas` 用于终端编译动画（侦察显示 `canvas` 宽 1586×661px），**非 Three.js**，是 2D canvas 绘制的终端输出效果。


| 组件      | 说明                                                  |
| ------- | --------------------------------------------------- |
| Git 分支图 | `main` 提交历史，HEAD 橙色高亮                               |
| 终端窗口    | `$ kenshin build --in-public`，**canvas 绘制**的编译进度条动画 |
| 尺寸标注    | `build area 960×540` · `progress 0%`                |
| 项目队列    | 6 个开源项目列表，链 GitHub                                  |
| 底部刻度尺   | 0–960px 工程标尺                                        |


**项目列表**：


| #   | 项目名                | 描述                                                                   | 状态       | 链接                                                                 |
| --- | ------------------ | -------------------------------------------------------------------- | -------- | ------------------------------------------------------------------ |
| 1   | CodePilotWeb       | Web 版 Claude Code 工作台，支持 Session 管理、MCP / Skill 管理和 Provider 快速接入配置。 | compiled | [GitHub](https://github.com/kenshin-ai-101/CodePilotWeb.git)       |
| 2   | kenshin-tools-wall | 个人工具墙，收集审美和实用性都过关的网站、产品与工具。                                          | compiled | [GitHub](https://github.com/kenshin-ai-101/kenshin-tools-wall.git) |
| 3   | foodbook 食之书       | 拍照或上传每餐食物，自动分析热量、菜系、食物结构和营养建议，并展示趋势与排行榜。                             | compiled | [GitHub](https://github.com/kenshin-ai-101/foodbook_app.git)       |
| 4   | kenshin-site       | 可探索的 3D 个人主页实验，用空间化方式展示作品、合作入口、社交信息和关于我。                             | compiled | [GitHub](https://github.com/kenshin-ai-101/kenshin-site.git)       |
| 5   | Script.ai          | 面向剧本创作的 Agent 应用，目标是成为剧本创作领域的 Claude。                                | compiled | [GitHub](https://github.com/kenshin-ai-101/script.ai.git)          |
| 6   | ziweidoushu        | 紫微斗数排盘系统，包含排盘算法、四化系统、格局知识库和古籍原文数据。                                   | queued   | [GitHub](https://github.com/kenshin-ai-101/ziweidoushu.git)        |


**项目状态规范**：


| 状态          | 含义             | 视觉         |
| ----------- | -------------- | ---------- |
| `committed` | 已有明确方向，正在持续提交  | 橙色 HEAD 高亮 |
| `compiled`  | 已有可展示版本或核心功能   | 墨色标签       |
| `queued`    | 已进入计划队列，尚未重点推进 | 灰色标签       |


**动效**：进入 Build 区触发终端编译进度动画（`build.js`）。

---

### 5.6 Contact（#contact）

**目的**：承接合作与私信。

**布局**：居中标题 + 跑马灯 + 底部联系栏。

**内容**：


| 元素     | 内容                                                                                            |
| ------ | --------------------------------------------------------------------------------------------- |
| Kicker | GET IN TOUCH / 联系                                                                             |
| 标题     | Let's talk.                                                                                   |
| 副标     | 聊聊 AI、内容共创，或者一起搞点长期有价值的事情。                                                                    |
| 状态     | 当前开放合作 · Available（脉冲橙点）                                                                      |
| 跑马灯    | `10000小时定律 · AI 实践 · 独立开发 · build in public · AI Agent · 商业应用 · 持续探索 · 持续记录 · 持续建造 · 增援未来的自己` |
| 联系栏    | Email → · X DM → · GitHub → · 微信社群（敬请期待）                                                      |
| Footer | © 2026 Kenshin · 回到顶部 ↑                                                                       |


**装饰**：标题下橙色手绘 SVG 波浪下划线。

**联系入口规则**：

- Email 用于正式合作，按钮文字显示 `EMAIL` 与邮箱地址。
- X DM 用于轻量交流，显示 handle 与 `DM`。
- GitHub 用于技术项目，显示 profile 链接。
- 微信社群在未开放前保持 `敬请期待`，不放假二维码。

---

## 6. 全局组件库


| 组件     | 类名建议            | 说明                  |
| ------ | --------------- | ------------------- |
| 韵律线    | `.rail`         | 左侧三条竖线              |
| 四角准星   | `.cross`        | 页面四角十字              |
| 蓝图档案   | `.blueprint`    | SPEC 表 + 线稿头像 + 坐标  |
| 信号台    | `.signal-tower` | 社媒仪表盘               |
| 能力三环   | `.tri-ring`     | 写·教·建 节点图           |
| 终端     | `.terminal`     | Build 区编译窗口         |
| Git 图  | `.git-graph`    | 分支提交可视化             |
| 跑马灯    | `.marquee`      | Contact 区 slogan 滚动 |
| 箭头 CTA | `.arr`          | 按钮 hover 右移 5px     |
| 虚线圆    | `.dot-circle`   | 栏目标签高亮              |
| 分隔点    | `.dotsep`       | 导航 · 分隔             |


### 6.1 内容数据模型

MVP 可以硬编码数据，但结构建议先稳定，方便后续迁移到 JSON / MDX / CMS。

```ts
type SocialLink = {
  platform: 'x' | 'github' | 'wechat' | 'xiaohongshu' | 'other'
  handle: string
  href?: string
  status: 'live' | 'soon'
  count?: string
}

type ProjectItem = {
  name: string
  description: string
  status: 'committed' | 'compiled' | 'queued'
  href: string
}

type ContactLink = {
  label: string
  value: string
  href?: string
  status?: 'live' | 'soon'
}
```

### 6.2 文案语气

- 中文为主，英文用于结构标识、状态、技术标签和大标题。
- 句子短，少用形容词，多用动作：实践、记录、建造、发布、复盘。
- 不用「颠覆」「赋能」「全链路智能化」这类空泛 AI 营销词。
- 可以保留一点工程幽默，例如 `compiling...`、`queued`、`HEAD`，但不要影响阅读。

---

## 7. 交互与动效

### 7.1 动效策略


| 场景       | 参数                                                                      |
| -------- | ----------------------------------------------------------------------- |
| Hero 入场  | `[data-reveal]` stagger 0.14s · `opacity 0→1` · `y 20→0` · `power3.out` |
| 滚动揭示     | ScrollTrigger `start: "top 76%"` · duration 1.4s · stagger 0.2s         |
| 导航高亮     | IntersectionObserver 当前 section · active 项橙色下划线                         |
| Teach 反色 | 导航条中线进入 Teach 区时切换 `body.theme-teach`                                   |
| Build 编译 | 进入 Build 区触发进度条动画                                                       |
| 头像粒子     | 加载后聚合 → 左缘溶解                                                            |


### 7.2 微交互

- 按钮 hover：箭头右移 5px
- Ghost 按钮 hover：填橙
- 链接 hover：变 `--accent`
- LIVE 状态：橙色脉冲
- REC 指示：红点闪烁

### 7.3 无障碍

- `prefers-reduced-motion: reduce` 关闭动画
- 无 JS 时 `.is-ready` 兜底显示全部内容
- 语义化 HTML5 + 锚点可键盘聚焦

### 7.4 技术依赖


| 类别  | 选型                                                                |
| --- | ----------------------------------------------------------------- |
| 标记  | 语义化 HTML5，单页锚点                                                    |
| 样式  | 原生 CSS（Design Tokens + BEM）或 Tailwind + CSS 变量                    |
| 框架  | 静态 HTML/CSS/JS **或** Next.js（SSG）                                 |
| 字体  | Google Fonts：Playfair Display, Noto Serif SC, Inter, Noto Sans SC |
| 动效  | GSAP 3.12.5 + ScrollTrigger（实测版本）                                 |
| 脚本  | Vanilla JS：`main.js` · `particles.js` · `build.js`（canvas 终端动画）   |
| 部署  | Vercel / GitHub Pages / Cloudflare Pages                          |


**CSS 文件拆分**（侦察实测 sac-ai.com 实际结构）：

- `tokens.css` — 设计变量（颜色、字体、间距 token）
- `base.css` — 重置、导航（`nav`）、全局装饰（`rail`、`cross`）
- `sections.css` — Hero / About / Contact
- `work-split.css` — Writing / Teach / Build

注：Kenshin 站应保持完全相同的 CSS 文件划分，class 命名可按 `nav`、`hero`、`about`、`writing`、`teach`、`build`、`contact` 对齐。

### 7.5 实现优先级


| 优先级      | 范围       | 必须完成                                                 |
| -------- | -------- | ---------------------------------------------------- |
| P0 / MVP | 单页静态站可上线 | Hero、About、Writing、Teach、Build、Contact；真实外链；响应式；基础动效 |
| P1       | 品牌质感增强   | 头像粒子、双色调滤镜、终端编译动画、Teach 导航反色、信号台脉冲                   |
| P2       | 内容系统化    | Writing 数据外置、项目数据外置、OG 图、站点分析、后续 MDX / CMS 接入        |


---

## 8. 内容资产清单（上线前待填）


| 区块      | 必备资产                                    | 状态规则                      |
| ------- | --------------------------------------- | ------------------------- |
| Hero    | 高清横向头像 / 漫画风头像、最终 slogan、头像 alt 文案      | 没有头像时先用静态图，不阻塞上线          |
| About   | 精确 bio、城市坐标、各平台 handle、是否展示粉丝数          | 未确认数据一律显示 `—`             |
| Writing | 4 篇真实文章：标题、摘要、封面、标签、日期、阅读量、外链           | 没有阅读量时隐藏该字段               |
| Teach   | 预告标题、背景视觉、未来教程方向、CTA 链接                 | 只做预告，不做假播放器可交互            |
| Build   | 6 个 GitHub 项目：名、描述、链接、状态                | 链接必须可访问，描述控制在 40 字左右      |
| Contact | Email、X handle、GitHub、微信社群计划            | 微信未开放前显示敬请期待              |
| 全局      | GitHub 仓库链接、Favicon、OG 图、站点 description | description 控制在 80 个中文字符内 |


### 8.1 SEO / 分享文案


| 位置            | 文案                                              |
| ------------- | ----------------------------------------------- |
| `title`       | Kenshin — AI practice × build in public         |
| `description` | Kenshin 的个人网站。记录 AI 实践、独立开发、AI 商业应用和公开建造过程。     |
| OG 标题         | Kenshin · AI practice × build in public         |
| OG 描述         | 持续探索，持续记录，持续建造，增援未来的自己。                         |
| 关键词           | AI 实践, AI Agent, 独立开发, AI 商业应用, build in public |


---

## 9. 与 sac-ai.com 的对照与差异


| 维度   | sac-ai.com           | Kenshin 站                      |
| ---- | -------------------- | ------------------------------ |
| 三条主线 | 写 · 拍 · 创            | **写 · 教 · 建**                  |
| 深色区段 | Shoot（拍摄 / 视频预告）     | **Teach（教程 / 知识产品预告）**         |
| 背景经历 | AI 内容创作者             | **10 年金融软件 / 数据中台 + AI 转型**    |
| 叙事重点 | AI 内容、商业应用、财富自由探索    | **AI 实践、AI 商业应用、独立开发、公开建造**    |
| 内容承载 | X 长文 + 社媒信号 + GitHub | **文章策展 + 教程预告 + 开源项目队列**       |
| 视觉体系 | 暖纸编辑风                | **暖纸编辑风，降低个人故事里的财富叙事，强化工程可信度** |
| 结构   | 6 区单页                | **6 区单页，一一对应但内容语义重写**          |


---

## 10. 验收标准

### 10.1 视觉

- [ ] 首屏 Kenshin 字标约 25vw，单行不换行
- [ ] 五色 token 全站一致，Teach 区独立深色主题
- [ ] 纸质感 + 颗粒 + 工程装饰语法完整（桌面），但单个分区装饰克制、不堆叠
- [ ] 移动端装饰简化但不破坏可读性
- [ ] 无玻璃态、无卡片瀑布流、无整站深色科技风
- [ ] Hero、Writing、Build 三个大标题都使用衬线 display，正文和 UI 使用 sans
- [ ] 橙色只用于 CTA、当前状态、脉冲、HEAD 高亮，不大面积铺色

### 10.2 功能

- [ ] 锚点导航 + section 高亮
- [ ] 全部外链可点击（文章、GitHub、社媒、Email）
- [ ] GSAP 滚动揭示 + Hero 入场 + Build 编译动画
- [ ] Teach 区导航反色
- [ ] `prefers-reduced-motion` 降级
- [ ] 无 JS 时内容仍可见，页面仍可完成阅读和点击
- [ ] 移动端 ≤600px 下无文字溢出、无导航遮挡、无装饰压住正文

### 10.3 内容

- [ ] 3 秒内可理解「Kenshin 是谁、做什么」
- [ ] 写·教·建 叙事线清晰
- [ ] SOON / LIVE / compiling 等「进行中」状态到位
- [ ] Contact 区合作状态与联系方式明确
- [ ] Writing 至少 4 条内容，Build 至少 6 个项目
- [ ] 未确认的粉丝数、阅读量、社群状态不伪造
- [ ] 所有中文文案没有明显 AI 营销腔，能读出个人经验

---

## 附录 A：参考资源

- 参考站点：[https://sac-ai.com/](https://sac-ai.com/)
- 参考站源码（已确认可访问）：[https://github.com/Sac-Y/sac-ai.com](https://github.com/Sac-Y/sac-ai.com)
- Kenshin GitHub：[https://github.com/kenshin-ai-101](https://github.com/kenshin-ai-101)
- 本地分析：`sac-ai-com-analysis.md`
- 侦察数据：`/tmp/sac-ai-recon/original-recon.json`

## 附录 C：实现检查清单（上线前必查）

基于 sac-ai.com 侦察数据，Kenshin 站实现时应逐项核验：

### 导航

- [ ] nav 固定定位，高度 78px，`background: rgba(244,239,230,0.82)`
- [ ] 锚点顺序：`ABOUT · WRITING · TEACH · BUILD · CONTACT`
- [ ] 进入 Teach 区时 `body.theme-teach` 触发导航文字反色
- [ ] 右侧 GitHub 入口，底部可选粉丝数（未确认显示 `LIVE`）

### Hero

- [ ] CSS `display: grid` 双栏布局（38% 文案 / 62% 主视觉）
- [ ] `Kenshin` 字标 `clamp(190px, 25vw, 460px)`，行高 0.8，单行不换行
- [ ] 头像 `aspect-ratio: 945/638`，四角 L 形取景框
- [ ] `particles.js` 头像粒子动画（非 Three.js）

### About

- [ ] Blueprint SPEC 字段格式：`FOCUS  :` （两个空格冒号）
- [ ] 信号台 LIVE 项目橙色脉冲动画
- [ ] 三圆节点 `WRITE · TEACH · BUILD` 橙色描边 + 连接线

### Writing

- [ ] 分类切换「写·教SOON·建SOON」，当前项虚线圆高亮
- [ ] 头条左侧大卡片，列表 02–04 右侧小卡
- [ ] 序号 Playfair 58–78px 灰色大字
- [ ] hover 淡橙背景 `rgba(240,101,46,0.075)`

### Teach

- [ ] 全宽深色 `#050504`，文字 `#F2EEE6`
- [ ] REC 红点闪烁，假播放器 UI
- [ ] `body.theme-teach` 导航反色

### Build

- [ ] `canvas` 终端动画（实测 1586×661px），非 Three.js
- [ ] Git 分支图 HEAD 橙色高亮
- [ ] 项目状态：`committed` / `compiled` / `queued`

### 全局

- [ ] GSAP 3.12.5 + ScrollTrigger
- [ ] `particles.js`、`build.js`、`main.js` 三个脚本
- [ ] CSS 四文件：`tokens.css`、`base.css`、`sections.css`、`work-split.css`
- [ ] 无 Cloudflare Insights 等追踪脚本（参考站有 `beacon.min.js`，克隆站必须移除）
- [ ] `prefers-reduced-motion` 降级
- [ ] 无 JS 时 `.is-ready` 兜底显示

## 附录 B：Sitemap（单页锚点）

```
/ (index)
├── #hero
├── #about
├── #writing
├── #teach
├── #build
└── #contact
```

