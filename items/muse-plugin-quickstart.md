---
name: muse-plugin-quickstart
description: "Official docs: build a native plugin from scratch, covering the .muse-plugin/plugin.json, skills/, commands/ and hooks/ layout and the muse plugins validate / install flow. / 官方文档：从零写一个原生插件，讲清 .muse-plugin/plugin.json、skills/、commands/、hooks/ 结构，以及 muse plugins validate / install 流程。"
category: plugin
safety: docs-only
source: https://meta-models.github.io/muse-code-sdk/1.5/guides/plugins/quickstart/
install_source: https://meta-models.github.io/muse-code-sdk/1.5/guides/plugins/quickstart/
generated_by: scripts/sync-docs.mjs from registry.json
---
# Muse 官方插件快速上手
# Muse Official Plugin Quickstart

官方文档：从零写一个原生插件，讲清 .muse-plugin/plugin.json、skills/、commands/、hooks/ 结构，以及 muse plugins validate / install 流程。

Official docs: build a native plugin from scratch, covering the .muse-plugin/plugin.json, skills/, commands/ and hooks/ layout and the muse plugins validate / install flow.

- Category / 分类: plugin
- Safety / 安全等级: docs-only (纯文档安全 / Docs-only)
- Source / 来源: https://meta-models.github.io/muse-code-sdk/1.5/guides/plugins/quickstart/
- Install source / 安装来源: https://meta-models.github.io/muse-code-sdk/1.5/guides/plugins/quickstart/
- Install path / 安装位置: 参考文档（按步骤在本地创建插件目录） / Reference docs (create the plugin folder locally step by step)
- Triggers / 触发词: 教我写一个 Muse 插件 · help me write a Muse plugin
- Tags / 标签: 官方, 插件, plugin, hooks

## 安全说明 · Safety notes

这是文档而非可安装插件。文档示例中的 Hook 是 shell 脚本，自己编写或安装带 Hook 的插件时需审批并审查。

Documentation, not an installable plugin. Its example hook is a shell script; hooks you write or install need approval and review.

## 安装方式 · How to install

插件目录需包含 .muse-plugin/plugin.json，可带 skills/、commands/、hooks/。先运行 muse plugins validate <dir>，再运行 muse plugins install <dir>；带 Hook 的插件需要用户审批。桌面应用或浏览器插件按各自 README 安装。

A plugin folder contains .muse-plugin/plugin.json and may include skills/, commands/ and hooks/. Run muse plugins validate <dir>, then muse plugins install <dir>; plugins with hooks need user approval. Desktop apps or browser extensions follow their own README.

Catalog entry: https://muse-hub-dir.pages.dev/#muse-plugin-quickstart
