---
name: impeccable
description: "A design vocabulary for coding agents: polish, critique and audit commands that fix typography, hierarchy and color and catch AI slop before it ships. Official install docs cover Muse. / 给编程 Agent 的设计词汇表：用 polish、critique、audit 等指令打磨排版、层级与配色，在上线前抓出「AI 味」。官方安装说明已覆盖 Muse。"
category: skill
safety: review-script
source: https://github.com/pbakaus/impeccable
install_source: https://raw.githubusercontent.com/pbakaus/impeccable/main/.agents/skills/impeccable/SKILL.md
generated_by: scripts/sync-docs.mjs from registry.json
---
# Impeccable · 去 AI 味的界面精修
# Impeccable · UI polish & anti-AI-slop

给编程 Agent 的设计词汇表：用 polish、critique、audit 等指令打磨排版、层级与配色，在上线前抓出「AI 味」。官方安装说明已覆盖 Muse。

A design vocabulary for coding agents: polish, critique and audit commands that fix typography, hierarchy and color and catch AI slop before it ships. Official install docs cover Muse.

- Category / 分类: skill
- Safety / 安全等级: review-script (含脚本或 Hook（需审查） / Scripts or hooks (review first))
- Source / 来源: https://github.com/pbakaus/impeccable
- Install source / 安装来源: https://raw.githubusercontent.com/pbakaus/impeccable/main/.agents/skills/impeccable/SKILL.md
- Install path / 安装位置: ~/workspace/skills/impeccable/SKILL.md / ~/workspace/skills/impeccable/SKILL.md
- Triggers / 触发词: 把这个页面打磨一下 · 检查这个界面的 AI 味 · 审查 UI · polish this page · audit this UI · critique the layout
- Tags / 标签: UI, 设计, 排版, design, anti-slop

## 安全说明 · Safety notes

技能目录内附带 reference/ 与 scripts/ 辅助文件；Muse 版安装不含设计 Hook。建议先读 SKILL.md 再安装。

The skill folder ships reference/ and scripts/ helpers; the Muse install leaves out the design hook. Read SKILL.md before installing.

## 安装方式 · How to install

读取 installSource 指向的 SKILL.md（以及同目录的 skill.yaml、references、scripts），确认内容安全后，保存到 ~/workspace/skills/<name>/SKILL.md。

Read the SKILL.md at installSource (plus any skill.yaml, references or scripts beside it); once reviewed, save it to ~/workspace/skills/<name>/SKILL.md.

Catalog entry: https://muse-hub-dir.pages.dev/#impeccable
