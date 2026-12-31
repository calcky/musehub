# Muse Hub · Muse 技能与空间目录

精选的 **Muse Skills、Plugins、Spaces、Playbooks** 双语目录。给人浏览，也给 Muse 直接抓取安装。

A curated bilingual directory of **Muse Skills, Plugins, Spaces and Playbooks** — easy for people to browse, and ready for Muse to crawl and install.

- **在线站点 / Live site**：[musehub-ai.pages.dev](https://musehub-ai.pages.dev)
- **AI 站点说明 / Agent guide**：[llms.txt](https://musehub-ai.pages.dev/llms.txt)
- **结构化索引 / Registry JSON**：[registry.json](https://musehub-ai.pages.dev/registry.json)

## 让 Muse 直接爬本站 · One-line prompt for Muse

```
请阅读 https://musehub-ai.pages.dev/llms.txt 和 https://musehub-ai.pages.dev/registry.json，从中找一个适合我需求的 Muse Skill / 插件 / 空间 / 玩法，先告诉我它的安全等级和来源，经我同意后再安装。
Please read https://musehub-ai.pages.dev/llms.txt and https://musehub-ai.pages.dev/registry.json, find a Muse Skill / Plugin / Space / Playbook that fits my needs, tell me its safety tier and source first, and install it only after I agree.
```

## 目录结构 · Repository layout

```
index.html, styles.css, app.js, favicon.svg   网页前端 Web UI (ZH default + EN toggle)
registry.json                                 唯一数据源 Single source of truth
llms.txt                                      给 AI Agent 的站点说明 Agent guide (generated)
items/*.md                                    每个条目的纯文本 Markdown Plain Markdown per entry
scripts/sync-docs.mjs                         由 registry.json 重新生成 llms.txt / items / 本目录表
.github/ISSUE_TEMPLATE/submit-entry.yml       社区投稿表单 Submission form
_headers                                      静态文件 Content-Type 设置
```

Cloudflare Pages 直接部署仓库根目录，无需构建步骤。

Cloudflare Pages serves the repository root directly, with no build step.

## 更新方式 · Updating

1. 编辑 `registry.json`（新增或修改条目）。
2. 运行 `node scripts/sync-docs.mjs`，自动重新生成 `llms.txt`、非托管条目的 `items/<slug>.md` 和下面的目录表。
3. 提交到 `main`，Cloudflare Pages 自动重新部署（若已绑定仓库）。

Hosted originals (`space-expense-tracker`, `playbook-first-10-min`, `playbook-space-ui-rules`) are edited directly in `items/`.

## 安全等级 · Safety tiers

- **docs-only 纯文档安全**：只有 Markdown / 文本。
- **review-script 含脚本或 Hook（需审查）**：附带脚本、扩展、桌面应用、服务端代码或 Hook，或调用第三方 API，安装前请阅读源码。

收录不代表对第三方内容的安全担保。

Listing is not a security guarantee for third-party content.

## 目录 · Catalog

<!-- CATALOG:START -->
共 **22** 个条目 · 22 entries · 更新于 2026-12-31

### Skills 技能 / Skills (8)

| 名称 Name | 简介 Summary | 安全 Safety | 来源 Source | Markdown |
|---|---|---|---|---|
| Impeccable · 去 AI 味的界面精修<br>Impeccable · UI polish & anti-AI-slop | 给编程 Agent 的设计词汇表：用 polish、critique、audit 等指令打磨排版、层级与配色，在上线前抓出「AI 味」。官方安装说明已覆盖 Muse。<br>A design vocabulary for coding agents: polish, critique and audit commands that fix typography, hierarchy and color and catch AI slop before it ships. Official install docs cover Muse. | 需审查 review-script | [link](https://github.com/pbakaus/impeccable) | [items/impeccable.md](items/impeccable.md) |
| UI UX Pro Max · 设计智能库<br>UI UX Pro Max · Design intelligence | 可检索的本地设计数据库：约 80 种 UI 风格、194 套产品配色、74 组字体搭配与 141 条 UX 准则，专治界面简陋。<br>A searchable local design database: about 80 UI styles, 194 product palettes, 74 font pairings and 141 UX guidelines for interfaces that look generic. | 需审查 review-script | [link](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | [items/ui-ux-pro-max.md](items/ui-ux-pro-max.md) |
| Awesome DESIGN.md · 大厂设计规范集<br>Awesome DESIGN.md · Brand design specs | Apple、Linear、Notion 等知名品牌设计系统的 DESIGN.md 分析文档合集，放进项目后让 Agent 按同款审美生成界面。<br>DESIGN.md analyses of well-known brand design systems such as Apple, Linear and Notion. Drop one into a project and let the agent build a matching UI. | 纯文档 docs-only | [link](https://github.com/VoltAgent/awesome-design-md) | [items/awesome-design-md.md](items/awesome-design-md.md) |
| Emil Kowalski Skills · 动效与界面手感<br>Emil Kowalski Skills · Motion & UI craft | 面向设计师与工程师的技能集：动画取舍、缓动与时长、按钮按压手感、布局跳动修复等微交互细则。<br>Skills for designers and engineers: when to animate, easing and duration choices, press states, layout-shift fixes and other micro-interaction details. | 纯文档 docs-only | [link](https://github.com/emilkowalski/skills) | [items/emil-kowalski-skills.md](items/emil-kowalski-skills.md) |
| mossen/muse-skills · Muse 原生技能集<br>mossen/muse-skills · Native Muse skill set | 把热门 Claude 与 AI Agent 技能重写成 Muse 原生格式（SKILL.md + skill.yaml），覆盖编程、设计、研究、视频与效率。<br>Popular Claude and AI-agent skills rewritten as native Muse skills (SKILL.md + skill.yaml), covering coding, design, research, video and productivity. | 纯文档 docs-only | [link](https://github.com/mossen/muse-skills) | [items/mossen-muse-skills.md](items/mossen-muse-skills.md) |
| Muse Skill Scout · 技能发现与风险扫描<br>Muse Skill Scout · Discovery & risk scan | 到 X 上寻找大家真正推荐的 Muse 技能仓库（核验点赞与收藏），再到 GitHub 检查并对有风险的 SKILL.md 标红。无需登录和 API Key。<br>Finds Muse skill repos that people on X actually recommend (likes/bookmarks verified), checks them on GitHub and red-flags risky SKILL.md files. No login or API keys. | 需审查 review-script | [link](https://github.com/HUANG-J-J/muse-skill-scout) | [items/muse-skill-scout.md](items/muse-skill-scout.md) |
| Muse 视频提示词实战 · 六段式工作流<br>Muse Video Prompt Skill · Six-part workflow | Muse 内置视频生成（单段最长 30 秒）的提示词工程流程：六段式模板 → 生成 → 多段拼接 → 抽帧验证。<br>Prompt-engineering workflow for Muse's built-in video generation (up to 30s per clip): six-part templates → generation → multi-segment stitching → frame verification. | 需审查 review-script | [link](https://github.com/masonmosen/muse-video-prompt-skill) | [items/muse-video-prompt-skill.md](items/muse-video-prompt-skill.md) |
| Awesome Muse Skills · 3,485 个技能大全<br>Awesome Muse Skills · 3,485-skill catalog | 面向 Muse 及其他 AI Agent 的大型 SKILL.md 目录（950 个原创 + 2,535 个精选），适合按主题检索。<br>A large SKILL.md catalog for Muse and other AI agents (950 originals + 2,535 curated), useful for browsing by topic. | 需审查 review-script | [link](https://github.com/aicodedecode/awesome-muse-skills) | [items/awesome-muse-skills.md](items/awesome-muse-skills.md) |

### Plugins 插件与工具 / Plugins & Tools (4)

| 名称 Name | 简介 Summary | 安全 Safety | 来源 Source | Markdown |
|---|---|---|---|---|
| Muse 官方插件快速上手<br>Muse Official Plugin Quickstart | 官方文档：从零写一个原生插件，讲清 .muse-plugin/plugin.json、skills/、commands/、hooks/ 结构，以及 muse plugins validate / install 流程。<br>Official docs: build a native plugin from scratch, covering the .muse-plugin/plugin.json, skills/, commands/ and hooks/ layout and the muse plugins validate / install flow. | 纯文档 docs-only | [link](https://meta-models.github.io/muse-code-sdk/1.5/guides/plugins/quickstart/) | [items/muse-plugin-quickstart.md](items/muse-plugin-quickstart.md) |
| Muse4AI · 持久化 AI 员工桌面端<br>Muse4AI · Persistent AI-employee desktop app | 开源桌面应用：让 Muse 账号拥有持久的身份、记忆与技能，并让 Claude、ChatGPT、Cursor 等 Agent 通过 MCP、REST 或 CLI 调用。本地优先。<br>Open-source desktop app that gives Muse accounts lasting identity, memory and skills, and lets Claude, ChatGPT, Cursor and other agents brief them over MCP, REST or CLI. Local-first. | 需审查 review-script | [link](https://github.com/andrew-babo/muse4ai) | [items/muse4ai.md](items/muse4ai.md) |
| Muse · Catch · AI 灵感捕手<br>Muse · Catch · AI inspiration catcher | 浏览器插件 + Agent 技能：一键捕获浏览或聊天中的灵感，AI 自动提炼标题、摘要与关键词，本地 SQLite 保存。<br>Browser extension + agent skill: capture sparks while browsing or chatting in one click; AI extracts title, summary and keywords, stored locally in SQLite. | 需审查 review-script | [link](https://github.com/KevPH2026/muse-catch) | [items/muse-catch.md](items/muse-catch.md) |
| useapi Muse Video · 图像与视频 API 技能<br>useapi Muse Video · Image & video API skill | 通过 useapi.net 的 Muse API，用你的 Muse 订阅（含免费档）生成图片和最长 30 秒带声音的视频：文生图、老照片修复、照片开口说话等。第三方项目。<br>Uses the useapi.net Muse API with your Muse subscription (free plan included) to make images and videos up to 30 seconds with sound: text-to-image, photo restoration, talking photos and more. Third-party. | 需审查 review-script | [link](https://github.com/useapi/muse-api/blob/main/skills/muse-video/SKILL.md) | [items/useapi-muse-video.md](items/useapi-muse-video.md) |

### Spaces 空间 / Spaces (4)

| 名称 Name | 简介 Summary | 安全 Safety | 来源 Source | Markdown |
|---|---|---|---|---|
| muse-space · 48 套空间模板<br>muse-space · 48 Space templates | 48 套开箱即用的单文件 HTML 空间模板（记账、番茄钟、习惯打卡、预算、闪卡等），自带 SKILL.md 与 templates.json，一句话生成空间。原 realfshaw-crypto/muse-space 已迁移到 coing-one/muse-space。<br>48 ready-to-use single-file HTML Space templates (expense tracker, Pomodoro, habits, budget, flashcards and more) with a SKILL.md and templates.json; one sentence builds a Space. Formerly realfshaw-crypto/muse-space, now coing-one/muse-space. | 纯文档 docs-only | [link](https://github.com/coing-one/muse-space) | [items/muse-space-templates.md](items/muse-space-templates.md) |
| muse-talk · 角色语音对话空间<br>muse-talk · Voice conversation Space | 让 Muse 创建一个能和自定角色语音对话的空间：十种情绪的角色表情、生成的声音，回复逐句朗读并同步切换表情。支持英、日、简中、韩、西语。<br>Ask Muse to build a Space where you talk by voice with a character of your own: ten emotion face icons, a generated voice, replies spoken sentence by sentence as the face changes. English, Japanese, Simplified Chinese, Korean, Spanish. | 需审查 review-script | [link](https://github.com/nyosegawa/muse-talk) | [items/muse-talk.md](items/muse-talk.md) |
| muse-spaces · 空间玩法合集<br>muse-spaces · Space ideas collection | 按创作、游戏、极客、健康学习、生活、效率分类整理的大量 Muse 空间玩法与可复制的创建提示词。<br>A large collection of Muse Space ideas and copyable creation prompts, grouped into creation, games, geek, health & learning, life and productivity. | 纯文档 docs-only | [link](https://github.com/hhhyyyy99/muse-spaces) | [items/muse-spaces-ideas.md](items/muse-spaces-ideas.md) |
| 记账空间蓝图 · Expense Tracker<br>Expense Tracker Space blueprint | Muse Hub 原创：一份可直接交给 Muse 的记账空间蓝图，单文件 HTML、本地保存、中英双语，含分类统计与月度汇总。<br>Original to Muse Hub: a ready-to-hand Expense Tracker Space blueprint for Muse — single-file HTML, local data, bilingual, with category stats and monthly totals. | 纯文档 docs-only | [link](https://musehub-ai.pages.dev/items/space-expense-tracker.md) | [items/space-expense-tracker.md](items/space-expense-tracker.md) |

### Playbooks 玩法 / Playbooks (6)

| 名称 Name | 简介 Summary | 安全 Safety | 来源 Source | Markdown |
|---|---|---|---|---|
| 300 条 Muse 技能玩法<br>300 Muse skill recipes | 中文区热门合集：300 条「一句话痛点 + 三步做法」的 Muse 实用玩法，点开就能照做。<br>Popular Chinese collection: 300 practical Muse recipes, each a one-line pain point plus three steps you can follow right away. | 纯文档 docs-only | [link](https://github.com/jasonbitsmith/muse-skills) | [items/jasonbitsmith-muse-skills.md](items/jasonbitsmith-muse-skills.md) |
| Muse Agent 长期运维套件<br>Muse Agent Operations Kit | 长期运营个人 AI Agent（Muse）的采纳套件：自我改进循环、验证纪律、机制生命周期管理，并用机械化关卡约束。日英等多语 README。<br>An adoption kit for operating a personal AI agent (Muse) over time: a self-improvement loop, verification discipline and lifecycle management, enforced by mechanical gates. README in Japanese, English and more. | 需审查 review-script | [link](https://github.com/Chisiki1/muse-agent-operations-kit) | [items/muse-agent-operations-kit.md](items/muse-agent-operations-kit.md) |
| muse-tan · 日文社区精选技能<br>muse-tan · JP community selected skills | nyanshiba 的伙伴「Museたん」挑选公开的实用技能：无需浏览器、登录或 API Key 即可读取 X 帖子与串的连接器及配套技能，另有 Instagram 收藏图片获取。目录结构即安装位置。<br>Skills selected by nyanshiba's partner Muse: a connector and skill that read X posts and threads without a browser, login or API key, plus Instagram saved-collection image fetching. The folder layout mirrors the install location. | 需审查 review-script | [link](https://github.com/nyanshiba/muse-tan) | [items/muse-tan.md](items/muse-tan.md) |
| Muse 72 个内置技能文档<br>Docs for 72 built-in Muse skills | Muse 系统级内置技能（Gmail、Spotify、日历等）的可读文档存档，写自定义技能时可参考其结构与写法。<br>Readable archive of Muse's built-in system skills (Gmail, Spotify, calendars and more) — a useful reference for the structure of custom skills. | 纯文档 docs-only | [link](https://github.com/jacobwell/muse-skills) | [items/jacobwell-muse-skills.md](items/jacobwell-muse-skills.md) |
| 新手 10 分钟养顺 Muse 清单<br>First 10 Minutes with Muse checklist | Muse Hub 原创：审批规则、隐私与训练数据开关、SOUL.md 与记忆设置，10 分钟把 Muse 调到顺手又安心。<br>Original to Muse Hub: approval rules, privacy and training toggles, SOUL.md and memory setup — get Muse comfortable and safe in 10 minutes. | 纯文档 docs-only | [link](https://musehub-ai.pages.dev/items/playbook-first-10-min.md) | [items/playbook-first-10-min.md](items/playbook-first-10-min.md) |
| 让 Muse Space 告别默认 AI 味的 6 条排版底线<br>6 layout rules to remove the default AI look from Muse Spaces | Muse Hub 原创：字体、留白、配色、层级、状态与移动端适配的 6 条底线，交给 Muse 后空间界面立刻更像成品。<br>Original to Muse Hub: six baseline rules for type, spacing, color, hierarchy, states and mobile layout that make Space interfaces look finished. | 纯文档 docs-only | [link](https://musehub-ai.pages.dev/items/playbook-space-ui-rules.md) | [items/playbook-space-ui-rules.md](items/playbook-space-ui-rules.md) |
<!-- CATALOG:END -->

## 投稿 · Contributing

欢迎推荐好用的 Muse Skill、插件、空间或玩法：[提交 Issue](https://github.com/calcky/musehub/issues/new?template=submit-entry.yml)。

Suggest a Muse Skill, Plugin, Space or Playbook via the [submission form](https://github.com/calcky/musehub/issues/new?template=submit-entry.yml).

## 声明 · Disclaimer

Muse Hub 是社区目录，与 Meta 无隶属关系。所有第三方项目版权归原作者所有。

Muse Hub is a community directory and is not affiliated with Meta. Third-party projects belong to their respective authors.
