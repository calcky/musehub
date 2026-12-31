---
name: muse-catch
description: "Browser extension + agent skill: capture sparks while browsing or chatting in one click; AI extracts title, summary and keywords, stored locally in SQLite. / 浏览器插件 + Agent 技能：一键捕获浏览或聊天中的灵感，AI 自动提炼标题、摘要与关键词，本地 SQLite 保存。"
category: plugin
safety: review-script
source: https://github.com/KevPH2026/muse-catch
install_source: https://raw.githubusercontent.com/KevPH2026/muse-catch/main/SKILL.md
generated_by: scripts/sync-docs.mjs from registry.json
---
# Muse · Catch · AI 灵感捕手
# Muse · Catch · AI inspiration catcher

浏览器插件 + Agent 技能：一键捕获浏览或聊天中的灵感，AI 自动提炼标题、摘要与关键词，本地 SQLite 保存。

Browser extension + agent skill: capture sparks while browsing or chatting in one click; AI extracts title, summary and keywords, stored locally in SQLite.

- Category / 分类: plugin
- Safety / 安全等级: review-script (含脚本或 Hook（需审查） / Scripts or hooks (review first))
- Source / 来源: https://github.com/KevPH2026/muse-catch
- Install source / 安装来源: https://raw.githubusercontent.com/KevPH2026/muse-catch/main/SKILL.md
- Install path / 安装位置: ~/workspace/skills/muse-catch/SKILL.md / ~/workspace/skills/muse-catch/SKILL.md
- Triggers / 触发词: 记下来 · 捕获这个灵感 · 稍后读 · save this idea · capture this · read later
- Tags / 标签: 灵感, 浏览器插件, extension, capture

## 安全说明 · Safety notes

包含浏览器插件、Python 服务端与 LLM 路由，可能涉及 API Key 配置；安装前请审查 extension/ 与 server.py。

Includes a browser extension, a Python server and LLM routing, and may need API keys; review extension/ and server.py before installing.

## 安装方式 · How to install

插件目录需包含 .muse-plugin/plugin.json，可带 skills/、commands/、hooks/。先运行 muse plugins validate <dir>，再运行 muse plugins install <dir>；带 Hook 的插件需要用户审批。桌面应用或浏览器插件按各自 README 安装。

A plugin folder contains .muse-plugin/plugin.json and may include skills/, commands/ and hooks/. Run muse plugins validate <dir>, then muse plugins install <dir>; plugins with hooks need user approval. Desktop apps or browser extensions follow their own README.

Catalog entry: https://muse-hub-dir.pages.dev/#muse-catch
