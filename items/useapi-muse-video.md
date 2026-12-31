---
name: useapi-muse-video
description: "Uses the useapi.net Muse API with your Muse subscription (free plan included) to make images and videos up to 30 seconds with sound: text-to-image, photo restoration, talking photos and more. Third-party. / 通过 useapi.net 的 Muse API，用你的 Muse 订阅（含免费档）生成图片和最长 30 秒带声音的视频：文生图、老照片修复、照片开口说话等。第三方项目。"
category: plugin
safety: review-script
source: https://github.com/useapi/muse-api/blob/main/skills/muse-video/SKILL.md
install_source: https://raw.githubusercontent.com/useapi/muse-api/main/skills/muse-video/SKILL.md
generated_by: scripts/sync-docs.mjs from registry.json
---
# useapi Muse Video · 图像与视频 API 技能
# useapi Muse Video · Image & video API skill

通过 useapi.net 的 Muse API，用你的 Muse 订阅（含免费档）生成图片和最长 30 秒带声音的视频：文生图、老照片修复、照片开口说话等。第三方项目。

Uses the useapi.net Muse API with your Muse subscription (free plan included) to make images and videos up to 30 seconds with sound: text-to-image, photo restoration, talking photos and more. Third-party.

- Category / 分类: plugin
- Safety / 安全等级: review-script (含脚本或 Hook（需审查） / Scripts or hooks (review first))
- Source / 来源: https://github.com/useapi/muse-api/blob/main/skills/muse-video/SKILL.md
- Install source / 安装来源: https://raw.githubusercontent.com/useapi/muse-api/main/skills/muse-video/SKILL.md
- Install path / 安装位置: ~/workspace/skills/muse-video/SKILL.md / ~/workspace/skills/muse-video/SKILL.md
- Triggers / 触发词: 用 Muse 生成一段视频 · 修复这张老照片 · generate a video with Muse · restore this old photo
- Tags / 标签: 视频, API, video, 第三方

## 安全说明 · Safety notes

需要 useapi.net 的 API Token，并会把内容发送到第三方服务；不要把 Token 写进聊天或公开文件。

Requires a useapi.net API token and sends content to a third-party service; never paste the token into chat or public files.

## 安装方式 · How to install

插件目录需包含 .muse-plugin/plugin.json，可带 skills/、commands/、hooks/。先运行 muse plugins validate <dir>，再运行 muse plugins install <dir>；带 Hook 的插件需要用户审批。桌面应用或浏览器插件按各自 README 安装。

A plugin folder contains .muse-plugin/plugin.json and may include skills/, commands/ and hooks/. Run muse plugins validate <dir>, then muse plugins install <dir>; plugins with hooks need user approval. Desktop apps or browser extensions follow their own README.

Catalog entry: https://muse-hub-dir.pages.dev/#useapi-muse-video
