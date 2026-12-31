(() => {
  "use strict";
  const SITE = "https://muse-hub-dir.pages.dev";
  const CATS = ["skill", "plugin", "space", "playbook"];

  const I18N = {
    zh: {
      skip: "跳到目录", submit: "推荐收录", eyebrow: "精选 · 安全分级 · 给 Muse 直接爬装",
      h1: "Muse 的技能、插件、空间与玩法，<br>一个入口找齐。",
      sub: "人工挑选的 Muse Skills、Plugins、Spaces 和 Playbooks 双语目录。每一条都标明安全等级、来源和安装位置，复制一句指令就能交给 Muse 安装。",
      crawlTitle: "让 Muse 直接爬本站安装", copyMaster: "复制给 Muse 的总指令",
      crawlDesc: "把下面这句发给 Muse，它会读取机器索引，按你的需求挑选条目，并在安装前告诉你安全等级。",
      search: "搜索名称、简介、标签或触发词", empty: "没有找到匹配的条目，换个关键词试试。", reset: "清除筛选",
      footNote: "Muse Hub 是社区目录，与 Meta 无隶属关系。收录不代表对第三方内容的安全担保，安装前请阅读源码。",
      all: "全部", allSafety: "全部安全等级", docsOnly: "纯文档安全", review: "含脚本或 Hook（需审查）",
      total: "全部条目", copy: "复制安装指令", preview: "查看详情", source: "来源", copied: "已复制，去粘贴给 Muse 吧", copyFail: "复制失败，请手动选择文本复制",
      results: (n) => "共 " + n + " 个条目", hosted: "本站托管",
      cat: { skill: "Skills", plugin: "Plugins", space: "Spaces", playbook: "Playbooks" },
      mInstall: "安装说明", mSafety: "安全说明", mTriggers: "触发词", mSource: "来源链接", mInstallSrc: "安装来源", mPath: "安装位置", mPrompt: "给 Muse 的安装指令",
      mMd: "Markdown 源文件", mLoading: "正在加载…", mMdFail: "无法加载源文件，可直接打开链接查看。", openMd: "打开 .md", openSource: "打开来源", close: "关闭",
      langBtn: "EN", title: "Muse Hub · Muse 技能、插件、空间与玩法目录", loadFail: "目录加载失败，请刷新重试。",
    },
    en: {
      skip: "Skip to catalog", submit: "Submit", eyebrow: "Curated · Safety-tiered · Built for Muse to crawl",
      h1: "Muse Skills, Plugins, Spaces<br>and Playbooks, in one hub.",
      sub: "A hand-picked bilingual directory of Muse Skills, Plugins, Spaces and Playbooks. Every entry lists its safety tier, source and install location — copy one prompt and hand it to Muse.",
      crawlTitle: "Let Muse Crawl Muse Hub", copyMaster: "Copy Master Prompt",
      crawlDesc: "Send the prompt below to Muse. It reads the machine index, picks entries for your needs, and tells you the safety tier before installing.",
      search: "Search titles, summaries, tags or triggers", empty: "No matching entries. Try another keyword.", reset: "Clear filters",
      footNote: "Muse Hub is a community directory and is not affiliated with Meta. Listing is not a security guarantee for third-party content; read the source before installing.",
      all: "All", allSafety: "All safety tiers", docsOnly: "Docs-only", review: "Scripts or hooks (review)",
      total: "Total entries", copy: "Copy Install Prompt", preview: "Preview", source: "Source", copied: "Copied — paste it to Muse", copyFail: "Copy failed; please select and copy the text manually",
      results: (n) => n + (n === 1 ? " entry" : " entries"), hosted: "Hosted here",
      cat: { skill: "Skills", plugin: "Plugins", space: "Spaces", playbook: "Playbooks" },
      mInstall: "How to install", mSafety: "Safety notes", mTriggers: "Trigger phrases", mSource: "Source", mInstallSrc: "Install source", mPath: "Install location", mPrompt: "Install prompt for Muse",
      mMd: "Markdown source", mLoading: "Loading…", mMdFail: "Could not load the source file; open the link directly.", openMd: "Open .md", openSource: "Open source", close: "Close",
      langBtn: "中文", title: "Muse Hub · Directory of Muse Skills, Plugins, Spaces & Playbooks", loadFail: "Could not load the catalog. Please refresh.",
    },
  };

  // Language lives only in the URL (?lang=en); no localStorage, sessionStorage or cookies.
  let lang = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "zh";
  const t = (k) => I18N[lang][k];
  const L = (o) => (o && (o[lang] || o.zh)) || "";

  const state = { cat: "all", safety: "all", q: "", entries: [], reg: null, open: null };
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function masterPrompt() {
    return lang === "zh"
      ? "请阅读 " + SITE + "/llms.txt 和 " + SITE + "/registry.json，从中找一个适合我需求的 Muse Skill / 插件 / 空间 / 玩法，先告诉我它的安全等级和来源，经我同意后再安装。"
      : "Please read " + SITE + "/llms.txt and " + SITE + "/registry.json, find a Muse Skill / Plugin / Space / Playbook that fits my needs, tell me its safety tier and source first, and install it only after I agree.";
  }

  function installPrompt(e) {
    const review = e.safety === "review-script";
    const name = e.title.zh + " / " + e.title.en;
    if (lang === "zh") {
      const head = "请阅读并" + (e.category === "playbook" || e.category === "space" ? "参考" : "安装") + "以下 Muse " + ({ skill: "Skill", plugin: "插件", space: "空间资源", playbook: "玩法" }[e.category]) + "：「" + name + "」";
      const lines = [head, "来源：" + e.installSource, "项目主页：" + e.source, "安装位置：" + e.installPath.zh, "安全等级：" + (review ? "含脚本或 Hook（需审查）" : "纯文档安全") + "。" + e.safetyNote.zh];
      lines.push(review ? "请先完整阅读源码和附带脚本，把要点和风险告诉我，经我明确同意后再安装或运行。" : "请先阅读内容并向我确认，然后再安装或使用。");
      return lines.join("\n");
    }
    const kind = { skill: "Skill", plugin: "plugin", space: "Space resource", playbook: "playbook" }[e.category];
    const lines = ["Please read and " + (e.category === "playbook" || e.category === "space" ? "use" : "install") + " this Muse " + kind + ": \"" + e.title.en + "\"", "Source: " + e.installSource, "Project page: " + e.source, "Install location: " + e.installPath.en, "Safety tier: " + (review ? "scripts or hooks (review first)" : "docs-only") + ". " + e.safetyNote.en];
    lines.push(review ? "Read the source and any bundled scripts in full, tell me the key points and risks, and install or run it only after I explicitly agree." : "Read the content and confirm with me before installing or using it.");
    return lines.join("\n");
  }

  let toastTimer;
  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function legacyCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.top = "0"; ta.style.left = "0"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      const sel = document.getSelection();
      const prev = sel && sel.rangeCount ? sel.getRangeAt(0) : null;
      ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
      const ok = document.execCommand("copy");
      ta.remove();
      if (prev && sel) { sel.removeAllRanges(); sel.addRange(prev); }
      return ok;
    } catch (_) { return false; }
  }
  async function copyText(text) {
    if (legacyCopy(text)) return true;
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
    } catch (_) {}
    return false;
  }
  async function copy(text) { toast((await copyText(text)) ? t("copied") : t("copyFail")); }

  function applyStatic() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    $("langBtn").textContent = t("langBtn");
    $("mClose").setAttribute("aria-label", t("close"));
    $("masterPrompt").textContent = masterPrompt();
  }

  function renderStats() {
    const es = state.entries;
    const items = [{ k: "total", label: t("total"), n: es.length }].concat(CATS.map((c) => ({ k: c, label: t("cat")[c], n: es.filter((e) => e.category === c).length })));
    $("stats").innerHTML = items.map((s) => '<div class="stat ' + s.k + '"><b>' + s.n + "</b><span>" + esc(s.label) + "</span></div>").join("");
  }

  function renderControls() {
    const es = state.entries;
    const tabs = [{ k: "all", label: t("all"), n: es.length }].concat(CATS.map((c) => ({ k: c, label: t("cat")[c], n: es.filter((e) => e.category === c).length })));
    $("tabs").innerHTML = tabs.map((x) => '<button class="tab" type="button" role="tab" data-cat="' + x.k + '" aria-selected="' + (state.cat === x.k) + '">' + esc(x.label) + "<small>" + x.n + "</small></button>").join("");
    const chips = [{ k: "all", label: t("allSafety") }, { k: "docs-only", label: t("docsOnly") }, { k: "review-script", label: t("review") }];
    $("safetyChips").innerHTML = chips.map((x) => '<button class="chip" type="button" data-safety="' + x.k + '" aria-pressed="' + (state.safety === x.k) + '">' + esc(x.label) + "</button>").join("");
  }

  function matches(e) {
    if (state.cat !== "all" && e.category !== state.cat) return false;
    if (state.safety !== "all" && e.safety !== state.safety) return false;
    const q = state.q.trim().toLowerCase();
    if (!q) return true;
    const hay = [e.slug, e.title.zh, e.title.en, e.summary.zh, e.summary.en, ...(e.tags || []), ...(e.triggers?.zh || []), ...(e.triggers?.en || []), e.source].join(" ").toLowerCase();
    return q.split(/\s+/).every((w) => hay.includes(w));
  }

  const extIcon = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function renderGrid() {
    const list = state.entries.filter(matches);
    $("resultCount").textContent = t("results")(list.length);
    $("empty").hidden = list.length !== 0;
    $("grid").innerHTML = list.map((e) => {
      const other = lang === "zh" ? e.title.en : e.title.zh;
      return '<article class="card" id="' + esc(e.slug) + '" data-slug="' + esc(e.slug) + '">' +
        '<div class="card-top"><span style="display:flex;gap:6px;align-items:center"><span class="pill ' + e.category + '">' + esc(t("cat")[e.category]) + "</span>" + (e.hosted ? '<span class="hosted">' + esc(t("hosted")) + "</span>" : "") + "</span>" +
        '<span class="badge ' + e.safety + '">' + esc(e.safety === "docs-only" ? t("docsOnly") : t("review")) + "</span></div>" +
        "<h3>" + esc(L(e.title)) + "<small>" + esc(other) + "</small></h3>" +
        "<p>" + esc(L(e.summary)) + "</p>" +
        '<div class="tags">' + (e.tags || []).map((x) => '<span class="tag">' + esc(x) + "</span>").join("") + "</div>" +
        '<div class="actions"><button class="btn primary" type="button" data-copy="' + esc(e.slug) + '">' + esc(t("copy")) + "</button>" +
        '<button class="btn" type="button" data-preview="' + esc(e.slug) + '">' + esc(t("preview")) + "</button>" +
        '<a class="btn icon" href="' + esc(e.source) + '" target="_blank" rel="noopener" aria-label="' + esc(t("source")) + '" title="' + esc(t("source")) + '">' + extIcon + "</a></div>" +
        "</article>";
    }).join("");
  }

  function renderAll() { applyStatic(); if (state.reg) { renderStats(); renderControls(); renderGrid(); if (state.open) openModal(state.open, true); } }

  function find(slug) { return state.entries.find((e) => e.slug === slug); }

  async function openModal(slug, rerender) {
    const e = find(slug);
    if (!e) return;
    state.open = slug;
    const other = lang === "zh" ? e.title.en : e.title.zh;
    const link = (u) => '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(u) + "</a>";
    $("mBody").innerHTML =
      '<div class="card-top" style="justify-content:flex-start"><span class="pill ' + e.category + '">' + esc(t("cat")[e.category]) + '</span><span class="badge ' + e.safety + '">' + esc(e.safety === "docs-only" ? t("docsOnly") : t("review")) + "</span>" + (e.hosted ? '<span class="hosted">' + esc(t("hosted")) + "</span>" : "") + "</div>" +
      '<h2 id="mTitle">' + esc(L(e.title)) + '</h2><p class="en-title">' + esc(other) + "</p>" +
      "<p>" + esc(L(e.summary)) + "</p>" +
      "<h4>" + esc(t("mInstall")) + '</h4><dl class="kv"><dt>' + esc(t("mInstallSrc")) + "</dt><dd>" + link(e.installSource) + "</dd><dt>" + esc(t("mSource")) + "</dt><dd>" + link(e.source) + "</dd><dt>" + esc(t("mPath")) + "</dt><dd>" + esc(L(e.installPath)) + "</dd></dl>" +
      "<h4>" + esc(t("mSafety")) + '</h4><div class="note ' + e.safety + '">' + esc(L(e.safetyNote)) + "</div>" +
      "<h4>" + esc(t("mTriggers")) + '</h4><div class="triggers">' + [...(e.triggers?.zh || []), ...(e.triggers?.en || [])].map((x) => "<span>" + esc(x) + "</span>").join("") + "</div>" +
      "<h4>" + esc(t("mPrompt")) + '</h4><pre class="prompt" id="mPrompt">' + esc(installPrompt(e)) + "</pre>" +
      "<h4>" + esc(t("mMd")) + ' · <a href="' + esc(e.item) + '" target="_blank" rel="noopener" style="text-transform:none;letter-spacing:0">' + esc(e.item.replace(SITE, "")) + '</a></h4><pre class="md" id="mMd">' + esc(t("mLoading")) + "</pre>" +
      '<div class="modal-actions"><button class="btn primary" type="button" data-copy="' + esc(e.slug) + '">' + esc(t("copy")) + '</button><a class="btn" href="' + esc(e.item) + '" target="_blank" rel="noopener">' + esc(t("openMd")) + '</a><a class="btn" href="' + esc(e.source) + '" target="_blank" rel="noopener">' + esc(t("openSource")) + "</a></div>";
    $("overlay").hidden = false;
    document.body.style.overflow = "hidden";
    if (!rerender) $("mClose").focus();
    try {
      const r = await fetch(e.item.replace(SITE, "") || e.item, { cache: "no-cache" });
      if (!r.ok) throw new Error(String(r.status));
      const text = await r.text();
      if (state.open === slug && $("mMd")) $("mMd").textContent = text;
    } catch (_) {
      if (state.open === slug && $("mMd")) $("mMd").textContent = t("mMdFail");
    }
  }
  function closeModal() { state.open = null; $("overlay").hidden = true; document.body.style.overflow = ""; }

  // events
  $("langBtn").addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    const u = new URL(location.href);
    if (lang === "en") u.searchParams.set("lang", "en"); else u.searchParams.delete("lang");
    history.replaceState(null, "", u.pathname + u.search + u.hash);
    renderAll();
  });
  $("copyMaster").addEventListener("click", () => copy(masterPrompt()));
  $("tabs").addEventListener("click", (ev) => { const b = ev.target.closest("[data-cat]"); if (!b) return; state.cat = b.dataset.cat; renderControls(); renderGrid(); });
  $("safetyChips").addEventListener("click", (ev) => { const b = ev.target.closest("[data-safety]"); if (!b) return; state.safety = b.dataset.safety; renderControls(); renderGrid(); });
  $("q").addEventListener("input", (ev) => { state.q = ev.target.value; renderGrid(); });
  $("resetBtn").addEventListener("click", () => { state.cat = "all"; state.safety = "all"; state.q = ""; $("q").value = ""; renderControls(); renderGrid(); });
  document.addEventListener("click", (ev) => {
    const c = ev.target.closest("[data-copy]");
    if (c) { const e = find(c.dataset.copy); if (e) copy(installPrompt(e)); return; }
    const p = ev.target.closest("[data-preview]");
    if (p) openModal(p.dataset.preview);
  });
  $("mClose").addEventListener("click", closeModal);
  $("overlay").addEventListener("click", (ev) => { if (ev.target === $("overlay")) closeModal(); });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && !$("overlay").hidden) closeModal(); });

  applyStatic();
  fetch("registry.json", { cache: "no-cache" })
    .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then((reg) => {
      state.reg = reg; state.entries = reg.entries || [];
      renderAll();
      const h = decodeURIComponent(location.hash.slice(1));
      if (h && find(h)) { document.getElementById(h)?.scrollIntoView({ block: "center" }); openModal(h); }
    })
    .catch(() => { $("resultCount").textContent = t("loadFail"); });
})();
