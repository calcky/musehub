---
name: muse-video-prompt-skill
description: "Prompt-engineering workflow for Muse's built-in video generation (up to 30s per clip): six-part templates → generation → multi-segment stitching → frame verification. / Muse 内置视频生成（单段最长 30 秒）的提示词工程流程：六段式模板 → 生成 → 多段拼接 → 抽帧验证。"
category: skill
safety: review-script
source: https://github.com/masonmosen/muse-video-prompt-skill
install_source: https://raw.githubusercontent.com/masonmosen/muse-video-prompt-skill/master/SKILL.md
generated_by: scripts/sync-docs.mjs from registry.json
---
# Muse 视频提示词实战 · 六段式工作流
# Muse Video Prompt Skill · Six-part workflow

Muse 内置视频生成（单段最长 30 秒）的提示词工程流程：六段式模板 → 生成 → 多段拼接 → 抽帧验证。

Prompt-engineering workflow for Muse's built-in video generation (up to 30s per clip): six-part templates → generation → multi-segment stitching → frame verification.

- Category / 分类: skill
- Safety / 安全等级: review-script (含脚本或 Hook（需审查） / Scripts or hooks (review first))
- Source / 来源: https://github.com/masonmosen/muse-video-prompt-skill
- Install source / 安装来源: https://raw.githubusercontent.com/masonmosen/muse-video-prompt-skill/master/SKILL.md
- Install path / 安装位置: ~/workspace/skills/muse-video-prompt-skill/SKILL.md / ~/workspace/skills/muse-video-prompt-skill/SKILL.md
- Triggers / 触发词: 帮我写一段视频提示词 · 把这几段视频拼起来并检查 · write a video prompt · stitch these clips and verify frames
- Tags / 标签: 视频, 提示词, video, prompt

## 安全说明 · Safety notes

附带 bin/extract_frames.py 抽帧脚本，安装前请审查。

Ships bin/extract_frames.py for frame extraction; review it before installing.

## 安装方式 · How to install

读取 installSource 指向的 SKILL.md（以及同目录的 skill.yaml、references、scripts），确认内容安全后，保存到 ~/workspace/skills/<name>/SKILL.md。

Read the SKILL.md at installSource (plus any skill.yaml, references or scripts beside it); once reviewed, save it to ~/workspace/skills/<name>/SKILL.md.

Catalog entry: https://muse-hub-dir.pages.dev/#muse-video-prompt-skill
