#!/usr/bin/env node
// Zero-dependency sync: registry.json is the single source of truth.
// Regenerates llms.txt, items/<slug>.md for non-hosted entries, and the catalog
// section of README.md (between <!-- CATALOG:START --> and <!-- CATALOG:END -->).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const reg = JSON.parse(fs.readFileSync(path.join(root, "registry.json"), "utf8"));
const SITE = reg.site.replace(/\/$/, "");
const CATS = ["skill", "plugin", "space", "playbook"];
const entries = reg.entries;

const installHow = {
  skill: {
    zh: "读取 installSource 指向的 SKILL.md（以及同目录的 skill.yaml、references、scripts），确认内容安全后，保存到 ~/workspace/skills/<name>/SKILL.md。",
    en: "Read the SKILL.md at installSource (plus any skill.yaml, references or scripts beside it); once reviewed, save it to ~/workspace/skills/<name>/SKILL.md.",
  },
  plugin: {
    zh: "插件目录需包含 .muse-plugin/plugin.json，可带 skills/、commands/、hooks/。先运行 muse plugins validate <dir>，再运行 muse plugins install <dir>；带 Hook 的插件需要用户审批。桌面应用或浏览器插件按各自 README 安装。",
    en: "A plugin folder contains .muse-plugin/plugin.json and may include skills/, commands/ and hooks/. Run muse plugins validate <dir>, then muse plugins install <dir>; plugins with hooks need user approval. Desktop apps or browser extensions follow their own README.",
  },
  space: {
    zh: "读取模板或蓝图（SKILL.md、templates.json 或 /items/<slug>.md），按用户需求挑选模板，生成单文件空间。",
    en: "Read the template or blueprint (SKILL.md, templates.json or /items/<slug>.md), pick the template that fits the user, and build the Space.",
  },
  playbook: {
    zh: "读取玩法或清单内容，向用户说明要点，并在用户同意后按步骤执行或保存到 ~/workspace/prompts/<slug>.md。",
    en: "Read the playbook, explain the key points to the user, and with their consent follow the steps or save it to ~/workspace/prompts/<slug>.md.",
  },
};

fs.mkdirSync(path.join(root, "items"), { recursive: true });
for (const e of entries) {
  if (e.hosted) continue;
  const fm = [
    "---",
    `name: ${e.slug}`,
    `description: ${JSON.stringify(e.summary.en + " / " + e.summary.zh)}`,
    `category: ${e.category}`,
    `safety: ${e.safety}`,
    `source: ${e.source}`,
    `install_source: ${e.installSource}`,
    "generated_by: scripts/sync-docs.mjs from registry.json",
    "---",
    "",
  ].join("\n");
  const body = [
    `# ${e.title.zh}`,
    `# ${e.title.en}`,
    "",
    e.summary.zh,
    "",
    e.summary.en,
    "",
    `- Category / 分类: ${e.category}`,
    `- Safety / 安全等级: ${e.safety} (${reg.safetyTiers[e.safety].zh} / ${reg.safetyTiers[e.safety].en})`,
    `- Source / 来源: ${e.source}`,
    `- Install source / 安装来源: ${e.installSource}`,
    `- Install path / 安装位置: ${e.installPath.zh} / ${e.installPath.en}`,
    `- Triggers / 触发词: ${[...e.triggers.zh, ...e.triggers.en].join(" · ")}`,
    `- Tags / 标签: ${e.tags.join(", ")}`,
    "",
    "## 安全说明 · Safety notes",
    "",
    e.safetyNote.zh,
    "",
    e.safetyNote.en,
    "",
    "## 安装方式 · How to install",
    "",
    installHow[e.category].zh,
    "",
    installHow[e.category].en,
    "",
    `Catalog entry: ${SITE}/#${e.slug}`,
    "",
  ].join("\n");
  fs.writeFileSync(path.join(root, "items", e.slug + ".md"), fm + body);
}

const L = [];
L.push("# Muse Hub", "");
L.push("> 精选的 Muse Skills / Plugins / Spaces / Playbooks 双语目录，专为人和 AI Agent（Muse）阅读而设计。所有文件都是纯静态文本，无需 JavaScript 即可读取。");
L.push("> A curated bilingual directory of Muse Skills, Plugins, Spaces and Playbooks, readable by humans and AI agents (Muse). Every file is plain static text and needs no JavaScript.", "");
L.push(`Site: ${SITE}/`);
L.push(`Repository: ${reg.repository}`);
L.push(`Updated: ${reg.updated}`);
L.push(`Entries: ${entries.length}`, "");
L.push("## Machine endpoints", "");
L.push(`- ${SITE}/registry.json : full structured index (single source of truth). Each entry has slug, category, safety, title{zh,en}, summary{zh,en}, tags, triggers{zh,en}, source, installSource, installPath, hosted, item.`);
L.push(`- ${SITE}/items/<slug>.md : plain Markdown for every entry, with YAML frontmatter (name, description). Hosted originals contain the full content; other entries contain metadata and install pointers.`);
L.push(`- ${SITE}/llms.txt : this file.`, "");
L.push("## Safety tiers", "");
L.push("- docs-only: Markdown / text only. Still skim before use.");
L.push("- review-script: ships scripts, extensions, desktop apps, server code or hooks, or calls third-party APIs. Read the source and ask the user before installing or running anything.", "");
L.push("## How Muse should use this hub", "");
L.push(`1. Fetch ${SITE}/registry.json.`);
L.push("2. Filter entries by category, tags, triggers or keywords from the user's request.");
L.push("3. Check the entry's safety tier. For review-script entries, show the user the safetyNote and get explicit consent before installing.");
L.push("4. Fetch the content: if hosted is true, read installSource (a /items/<slug>.md file on this site) — it is the full content. Otherwise read installSource (usually a raw SKILL.md) or the source repository.");
L.push("5. Install according to the category rules below. Never install anything the user did not ask for.", "");
L.push("## Install rules by category", "");
for (const c of CATS) {
  L.push(`### ${c} — ${reg.categories[c].zh} / ${reg.categories[c].en}`);
  L.push(`- ${installHow[c].zh}`);
  L.push(`- ${installHow[c].en}`, "");
}
L.push("## Catalog", "");
for (const c of CATS) {
  const list = entries.filter((e) => e.category === c);
  L.push(`### ${c} (${list.length})`, "");
  for (const e of list) {
    L.push(`- [${e.title.en}](${e.item}): ${e.summary.en} | slug: ${e.slug} | safety: ${e.safety} | source: ${e.source} | install: ${e.installSource}`);
  }
  L.push("");
}
L.push("## Submit", "");
L.push(`Suggest an entry: ${reg.repository}/issues/new?template=submit-entry.yml`, "");
fs.writeFileSync(path.join(root, "llms.txt"), L.join("\n"));

const tier = (s) => (s === "docs-only" ? "纯文档 docs-only" : "需审查 review-script");
const R = [];
R.push(`共 **${entries.length}** 个条目 · ${entries.length} entries · 更新于 ${reg.updated}`, "");
for (const c of CATS) {
  const list = entries.filter((e) => e.category === c);
  R.push(`### ${reg.categories[c].zh} / ${reg.categories[c].en} (${list.length})`, "");
  R.push("| 名称 Name | 简介 Summary | 安全 Safety | 来源 Source | Markdown |");
  R.push("|---|---|---|---|---|");
  for (const e of list) {
    const esc = (s) => s.replace(/\|/g, "\\|");
    R.push(`| ${esc(e.title.zh)}<br>${esc(e.title.en)} | ${esc(e.summary.zh)}<br>${esc(e.summary.en)} | ${tier(e.safety)} | [link](${e.source}) | [items/${e.slug}.md](items/${e.slug}.md) |`);
  }
  R.push("");
}
const readmePath = path.join(root, "README.md");
if (fs.existsSync(readmePath)) {
  const md = fs.readFileSync(readmePath, "utf8");
  const a = "<!-- CATALOG:START -->", b = "<!-- CATALOG:END -->";
  const i = md.indexOf(a), j = md.indexOf(b);
  if (i >= 0 && j > i) {
    fs.writeFileSync(readmePath, md.slice(0, i + a.length) + "\n" + R.join("\n") + md.slice(j));
  } else {
    console.warn("README.md has no CATALOG markers; skipped");
  }
}
console.log(`synced ${entries.length} entries -> llms.txt, items/, README.md`);
