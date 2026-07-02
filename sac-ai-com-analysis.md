# 页面结构与视觉风格

> 创建日期：2026-06-30

这是一位 AI 内容创作 **Kenshin** 的个人品牌站，定位是「AI media × build in public」。整站是**单页长滚动**（Single Page），源码已开源在 [GitHub](https://github.com/Sac-Y/sac-ai.com)。下面从信息架构、视觉系统、交互动效三个维度拆解。

---

## 一、站点定位与信息架构

### 核心叙事线

网站围绕 **「写作 · 拍摄 · 建造」** 三条内容主线组织：

| 模块 | 英文 | 状态 | 功能 |
|------|------|------|------|
| Writing | 写作 | 已上线 | 展示 X/Twitter 长文，外链跳转 |
| Shoot | 拍摄 | 预告中 | 视频栏目占位，仿摄像机UI |
| Build | 建造 | 建造中 | 开源项目展示，终端 + Git 图谱 |

整体叙事是：**个人品牌 → 内容作品 → 产品 → 联系合作**，从「我是谁」到「怎么找我」形成完整闭环。

### 页面结构（自上而下）

```mermaid
flowchart TB
    subgraph global [全局层]
        NAV[固定导航 nav]
        RAIL[左侧韵律线 rail]
        CROSS[四角准星 cross]
        SVG[SVG 双色调滤镜]
    end

    subgraph main [main 主内容]
        HERO[Hero 首屏]
        ABOUT[About 关于]
        WRITING[Writing 写作]
        SHOOT[Shoot 拍摄]
        BUILD[Build 建造]
        CONTACT[Contact 联系]
    end

    NAV --> HERO
    HERO --> ABOUT
    ABOUT --> WRITING
    WRITING --> SHOOT
    SHOOT --> BUILD
    BUILD --> CONTACT
```

**导航锚点**：`ABOUT · WRITING · BUILD · CONTACT`，右侧显示 GitHub 入口。

**技术实现**：纯静态 HTML + 原生 CSS + 少量 Vanilla JS，无框架。CSS 按职责拆分：

- `tokens.css` — 设计变量
- `base.css` — 重置、导航、全局装饰
- `sections.css` — Hero / About / Contact
- `work-split.css` — Writing / Shoot / Build

动效依赖 **GSAP 3.12 + ScrollTrigger**，头像粒子在 `particles.js`，Build 区编译动画在 `build.js`。

---

## 二、视觉设计系统

### 1. 色彩：暖纸编辑风

核心 token 定义在 `tokens.css`：

| Token | 色值 | 用途 |
|-------|------|------|
| `--paper` | `#F4EFE6` | 主背景，仿旧纸/杂志纸 |
| `--ink` | `#1A1714` | 主文字，近黑暖棕 |
| `--accent` | `#F0652E` | 强调色，橙红 |
| `--line` | `#C9C0B2` | 分割线、装饰线 |
| `--muted` | `#7d756a` | 次要文字 |
| `--ink-soft` | `#3a342d` | 正文辅助色 |

**Shoot 区**单独切到深色主题：`#050504` 背景 + `#f2eee6` 文字，滚动到该区域时导航通过 `body.theme-shoot` 反色，而不是整页变黑。

### 2. 字体：西文衬线 + 中文混排

```css
--serif: 'Playfair Display', 'Noto Serif SC', Georgia, serif;
--sans:  'Inter', 'Noto Sans SC', system-ui, sans-serif;
--mono:  ui-monospace, 'SF Mono', 'Menlo', 'Roboto Mono', monospace;
```

分工清晰：

- **Playfair Display**：大标题（Sac、Writing、Build、Let's talk.）
- **Noto Serif SC**：中文标题与强调
- **Inter / Noto Sans SC**：正文与 UI
- **等宽字体**：蓝图标注、信号台、终端、Git 提交记录

中英文混排有明确的「刊物质感」：英文大标题 + 中文 slogan/副标题。

### 3. 质感：纸张 + 颗粒 + 工程线稿

三层背景叠加：

1. 纯色 `--paper`
2. 3px 点阵 `radial-gradient` 微纹理
3. `body::before` 用 SVG `feTurbulence` 噪点，`mix-blend-mode: multiply`，透明度约 4.5%

装饰语言统一为**工程制图 / 杂志排版**：

- 左侧三条平行竖线（`rail`）
- 页面四角十字准星（`cross`）
- L 形取景角、虚线圆、刻度尺
- 蓝图网格（31px 间距）
- 橙色准星靶点（`bp__target`）

### 4. 图片处理：双色调滤镜

内联 SVG 定义 `#duotone` 和 `#duotone-invert`：灰度 → **墨黑 + 橙色**映射，用于文章缩略图 hover。头像用 `mix-blend-mode: multiply` 融入纸底，偏编辑插画而非照片墙。

---

## 三、分区视觉拆解

### Hero — 超大字标 + 粒子头像

- **布局**：左 38% 文字 / 右 62% 人像，`grid` 双栏
- **Sac 字标**：`clamp(190px, 25vw, 460px)`，Playfair，行高 0.8，视觉冲击强
- **人像**：横向海报裁切（`aspect-ratio: 945/638`），四角 L 形取景框
- **粒子效果**：`particles.js` 让头像从左聚合显现，再左缘溶解；无 JS 时 `.is-ready` 兜底显示

这是典型的「编辑大刊封面」构图：巨大 wordmark + 出血人像。

### About — 蓝图档案 + 信号台

**左栏**：

- 「About me」大字 + 三行 bio
- **蓝图组件**（`blueprint`）：线稿头像、SPEC.001 规格表、经纬坐标、EST. 2023 等，像产品档案卡

**右栏**：

- **写·拍·创** 三圆节点，橙色描边圆 + 连接线
- **全平台信号台**：仿仪表盘，含平台 logo、粉丝数、信号柱、LIVE/SOON 状态；LIVE 有橙色脉冲动画

信息密度高，但用等宽小字和网格保持「控制面板」秩序感。

### Writing — 杂志式文章列表

- 标题 **Writing** 超大衬线
- 右上分类：**写**（当前，虚线圆高亮）/ **拍 SOON** / **创 SOON**
- **双栏网格**：左侧头条（大图 + 标题 + 摘要 + 阅读量），右侧列表（序号 02–04 + 缩略图）
- 列表项 hover：淡橙背景 `#F0652E` 约 7.5% 透明度
- 序号用 Playfair 大号灰色数字（58–78px），类似期刊期号

外链到 X/Twitter，本站不做 CMS，内容是策展式聚合。


### Shoot — 唯一深色「影院」区段
- 全黑背景 + 背景图 + 渐变遮罩
- 顶部 REC · 00:00:00 红点闪烁
- 中央半透明大标题：「AI时代最重要的能力是什么」
- 底部假播放器：▶ 00:00 进度条 0%
- 区段标题 Shoot 与 kicker「拍 — SHOOT」

刻意营造「拍摄中 / 敬请期待」，与浅色纸面形成节奏对比。

### Build — 工程蓝图 + 终端

视觉最「极客」的一屏，元素层叠：

| 元素 | 含义 |
|------|------|
| Git 分支图 | `main` 提交历史，HEAD 橙色高亮 |
| 终端窗口 | `$ sac build --in-public`，编译进度条动画 |
| 尺寸标注 | `build area 960×540`、`progress 0%` |
| 队列列表 | Sac skill、HyperFrames、crosspost |
| 底部刻度尺 | 0–960px 工程标尺 |

左侧文案「公开建造中 · 即将开源」，强化 build in public 人设。

### Contact — 编辑收尾 + 跑马灯

- 居中 **Let's talk.**，标题下橙色手绘 SVG 波浪线
- 状态：**当前开放合作 · Available**（脉冲点）
- 横向跑马灯：`AI 实践 · 媒体 · build in public · 搞钱`
- 底部联系栏：Email、X DM、Telegram DM、微信社群（敬请期待）
- Footer：© 2026 Sac + 回到顶部

---

## 四、交互与动效策略

```mermaid
sequenceDiagram
    participant User
    participant GSAP
    participant ScrollTrigger
    participant Particles

    User->>GSAP: 页面加载
    GSAP->>GSAP: Hero [data-reveal] stagger 0.14s
    Particles->>Particles: 头像粒子聚合
    User->>ScrollTrigger: 滚动
    ScrollTrigger->>GSAP: 各 section 逐项浮现 stagger 0.2s
    User->>ScrollTrigger: 进入 Shoot
    ScrollTrigger->>GSAP: body.theme-shoot 导航反色
    User->>Build: 进入 Build 区
    Build->>Build: 终端编译进度动画
```

要点：

1. **入场**：Hero 元素 `opacity: 0 → 1`，`y: 20 → 0`，`power3.out`
2. **滚动揭示**：`start: "top 76%"`，较慢（duration 1.4s），偏编辑感而非快消动效
3. **导航**：`IntersectionObserver` 高亮当前 section，active 项下橙色下划线
4. **Shoot 反色**：按导航条中线是否在 Shoot 内切换，避免上一屏被染黑
5. **无障碍**：`prefers-reduced-motion: reduce` 关闭动画；无 JS 时 `is-ready` 显示内容
6. **微交互**：按钮 hover 箭头右移 5px；ghost 按钮 hover 填橙；链接 hover 变 accent

---

## 五、布局与响应式

- **水平内边距**：`clamp(32px, 5vw, 72px)`
- **左侧 rail 偏移**：桌面 `48px + 56px`，内容相对韵律线对齐
- **移动端（≤600px）**：隐藏 rail 和四角准星，导航字号缩到 9px，padding 20px

整体偏**桌面编辑体验**，大屏下大字号和多层装饰才能完整呈现；移动端做简化而非完全重设计。

---

## 六、设计风格总结

### 美学标签

> **编辑杂志 × 工程蓝图 × 独立开发者个人站**

可拆解为：

1. **Editorial Brutalism（编辑野兽派）**  
   超大衬线标题、强对比、大量留白与细线，像独立杂志封面。

2. **Technical Drafting（技术制图）**  
   准星、坐标、SPEC 表、刻度尺、Git 图、终端——把「创作者」包装成「可查阅的档案」。

3. **Warm Minimalism（暖色极简）**  
   纸色底 + 单一 accent 橙，比冷灰科技站更有温度。

4. **Build in Public 叙事**  
   SOON、LIVE、compiling...、REC 等元素传递「进行中」，而非成品展示站。

### 与同类站的差异

| 维度 | 典型 AI 博主站 | sac-ai.com |
|------|----------------|------------|
| 背景 | 深色渐变 / 玻璃态 | 暖纸 + 颗粒纹理 |
| 字体 | Inter / 无衬线一统 | 衬线大标题 + 中文宋体混排 |
| 布局 | 卡片网格 | 杂志分栏 + 工程标注 |
| 动效 | 粒子背景 / 3D | GSAP 文字揭示 + 头像粒子 |
| 内容 | 站内博客 | 外链策展（X 文章） |

### 设计意图（推断）

面向 **AI 内容创作者 / 00 后创业者** 受众，传达：

- 专业但不 corporate（纸质感 vs 企业官网）
- 技术感但不冷冰冰（橙色 accent + 中文 slogan）
- 持续产出、公开建造（信号台、SOON、终端编译）
- 个人 IP 大于产品（Sac 字标占据首屏 25vw）

---

## 七、可借鉴的设计模式

若你想复用或参考这套风格，核心是这五条：

1. **设计 token 先行**：5 个颜色 + 3 套字体 + 统一 `--ease` 曲线
2. **全局装饰件复用**：rail / cross / dotsep / arr 箭头贯穿全站
3. **Section 主题切换**：仅深色区反色导航，而不是整页 dark mode
4. **中英混排层级**：英文 display + 中文 body，各用合适字体
5. **「档案感」信息展示**：把 social、作品、项目做成可读的「规格表」而非简单 icon 列表

---

## 附录：技术栈速查

| 类别 | 技术 |
|------|------|
| 标记 | 语义化 HTML5，单页锚点导航 |
| 样式 | 原生 CSS（Design Tokens + BEM 命名） |
| 字体 | Google Fonts（Playfair Display, Noto Serif SC, Inter, Noto Sans SC） |
| 动效 | GSAP 3.12.5 + ScrollTrigger |
| 交互 | Vanilla JS（main.js, particles.js, build.js） |
| 部署 | 静态站点（推测 Vercel / GitHub Pages） |
| 开源 | |
