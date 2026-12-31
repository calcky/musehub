---
name: muse4ai
description: "Open-source desktop app that gives Muse accounts lasting identity, memory and skills, and lets Claude, ChatGPT, Cursor and other agents brief them over MCP, REST or CLI. Local-first. / 开源桌面应用：让 Muse 账号拥有持久的身份、记忆与技能，并让 Claude、ChatGPT、Cursor 等 Agent 通过 MCP、REST 或 CLI 调用。本地优先。"
category: plugin
safety: review-script
source: https://github.com/andrew-babo/muse4ai
install_source: https://github.com/andrew-babo/muse4ai
generated_by: scripts/sync-docs.mjs from registry.json
---
# Muse4AI · 持久化 AI 员工桌面端
# Muse4AI · Persistent AI-employee desktop app

开源桌面应用：让 Muse 账号拥有持久的身份、记忆与技能，并让 Claude、ChatGPT、Cursor 等 Agent 通过 MCP、REST 或 CLI 调用。本地优先。

Open-source desktop app that gives Muse accounts lasting identity, memory and skills, and lets Claude, ChatGPT, Cursor and other agents brief them over MCP, REST or CLI. Local-first.

- Category / 分类: plugin
- Safety / 安全等级: review-script (含脚本或 Hook（需审查） / Scripts or hooks (review first))
- Source / 来源: https://github.com/andrew-babo/muse4ai
- Install source / 安装来源: https://github.com/andrew-babo/muse4ai
- Install path / 安装位置: 本地安装桌面应用（见 README） / Install the desktop app locally (see README)
- Triggers / 触发词: 把 Muse 接到其他 Agent · connect Muse to other agents
- Tags / 标签: 桌面应用, MCP, desktop, agent

## 安全说明 · Safety notes

需要在本机安装并运行桌面程序，会接触 Muse 账号；安装前请阅读源码与安全说明。非 Meta 官方项目。

Installs and runs a desktop program locally and works with your Muse account; read the source and security notes first. Not affiliated with Meta.

## 安装方式 · How to install

插件目录需包含 .muse-plugin/plugin.json，可带 skills/、commands/、hooks/。先运行 muse plugins validate <dir>，再运行 muse plugins install <dir>；带 Hook 的插件需要用户审批。桌面应用或浏览器插件按各自 README 安装。

A plugin folder contains .muse-plugin/plugin.json and may include skills/, commands/ and hooks/. Run muse plugins validate <dir>, then muse plugins install <dir>; plugins with hooks need user approval. Desktop apps or browser extensions follow their own README.

Catalog entry: https://muse-hub-dir.pages.dev/#muse4ai
