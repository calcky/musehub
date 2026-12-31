---
name: muse-skill-scout
description: "Finds Muse skill repos that people on X actually recommend (likes/bookmarks verified), checks them on GitHub and red-flags risky SKILL.md files. No login or API keys. / 到 X 上寻找大家真正推荐的 Muse 技能仓库（核验点赞与收藏），再到 GitHub 检查并对有风险的 SKILL.md 标红。无需登录和 API Key。"
category: skill
safety: review-script
source: https://github.com/HUANG-J-J/muse-skill-scout
install_source: https://raw.githubusercontent.com/HUANG-J-J/muse-skill-scout/main/SKILL.md
generated_by: scripts/sync-docs.mjs from registry.json
---
# Muse Skill Scout · 技能发现与风险扫描
# Muse Skill Scout · Discovery & risk scan

到 X 上寻找大家真正推荐的 Muse 技能仓库（核验点赞与收藏），再到 GitHub 检查并对有风险的 SKILL.md 标红。无需登录和 API Key。

Finds Muse skill repos that people on X actually recommend (likes/bookmarks verified), checks them on GitHub and red-flags risky SKILL.md files. No login or API keys.

- Category / 分类: skill
- Safety / 安全等级: review-script (含脚本或 Hook（需审查） / Scripts or hooks (review first))
- Source / 来源: https://github.com/HUANG-J-J/muse-skill-scout
- Install source / 安装来源: https://raw.githubusercontent.com/HUANG-J-J/muse-skill-scout/main/SKILL.md
- Install path / 安装位置: ~/workspace/skills/muse-skill-scout/SKILL.md / ~/workspace/skills/muse-skill-scout/SKILL.md
- Triggers / 触发词: 最近 X 上有什么好用的 Muse 技能 · 检查这个技能有没有风险 · what Muse skills are trending on X · check this skill for risks
- Tags / 标签: 安全, 发现, X, security

## 安全说明 · Safety notes

附带 scout.py 脚本并会访问 X 与 GitHub 公开页面，安装前请审查脚本。

Ships scout.py and reads public X and GitHub pages; review the script before installing.

## 安装方式 · How to install

读取 installSource 指向的 SKILL.md（以及同目录的 skill.yaml、references、scripts），确认内容安全后，保存到 ~/workspace/skills/<name>/SKILL.md。

Read the SKILL.md at installSource (plus any skill.yaml, references or scripts beside it); once reviewed, save it to ~/workspace/skills/<name>/SKILL.md.

Catalog entry: https://muse-hub-dir.pages.dev/#muse-skill-scout
