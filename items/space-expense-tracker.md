---
name: space-expense-tracker
description: "Muse Hub 原创记账空间蓝图 / Expense Tracker Space blueprint. Use when the user asks for a simple expense or spending tracker Space (记账空间、记账本、expense tracker). 纯 Markdown 蓝图，无脚本依赖。"
category: space
hosted_by: Muse Hub
safety: docs-only
---

# 记账空间蓝图 · Expense Tracker Space

> 把本文件直接交给 Muse，说：「请按这份蓝图创建一个记账空间。」
> Hand this file to Muse and say: "Build an Expense Tracker Space from this blueprint."

## 给 Muse 的一句话指令 · One-line prompt

```
请阅读 https://muse-hub-dir.pages.dev/items/space-expense-tracker.md ，按其中的蓝图为我创建一个「记账」空间。
Please read https://muse-hub-dir.pages.dev/items/space-expense-tracker.md and build an Expense Tracker Space from that blueprint.
```

## 目标 · Goal

一个打开就能记一笔的轻量记账空间：3 秒完成一次记录，随时看到本月花了多少、钱花在哪里。
A lightweight Space where logging an expense takes seconds, and you can always see this month's total and where the money went.

## 功能要求 · Requirements

1. **记一笔 / Add**：金额（必填，最多两位小数）、类型（支出 / 收入）、分类、日期（默认今天）、备注（可选）。
2. **分类 / Categories**：支出默认 餐饮 Food、交通 Transport、购物 Shopping、居住 Housing、娱乐 Fun、其他 Other；收入默认 工资 Salary、其他 Other。允许用户新增分类。
3. **列表 / List**：按日期倒序显示记录，可按月份切换，可编辑或删除单条记录，删除前需确认。
4. **统计 / Summary**：本月支出、本月收入、结余三个数字；按分类的横向占比条（不用图表库）。
5. **导出 / Export**：一键导出当前全部记录为 CSV 文件。
6. **语言 / Language**：界面默认中文，提供 EN 切换；金额按用户输入原样显示，带千分位。

## 技术约束 · Technical constraints

- 单个 HTML 文件，CSS 与 JavaScript 全部内联，不引用任何外部 CDN、字体或图片。
- 数据只保存在用户自己的空间里；如果空间环境不支持持久保存，就在页面上明确提示，并引导用户定期导出 CSV，不要假装已经保存。
- 不发起任何网络请求，不加载第三方统计。
- 手机优先：375px 宽度下无横向滚动，输入框字号不小于 16px，主要按钮点击区域不小于 44px。

## 界面底线 · UI baseline

- 背景用一个中性色，主色只用一个；支出用克制的暖色，收入用克制的冷色，不要大面积渐变。
- 金额数字使用等宽数字（`font-variant-numeric: tabular-nums`），方便上下对齐。
- 「记一笔」表单放在首屏顶部，列表紧随其后，统计放在列表上方或侧边。
- 空状态要有一句友好提示和一个明显的「记第一笔」入口。
- 更多排版规则见 https://muse-hub-dir.pages.dev/items/playbook-space-ui-rules.md

## 验收 · Acceptance

- [ ] 新增、编辑、删除记录都正常，删除有确认。
- [ ] 切换月份后，列表与统计同步更新。
- [ ] 导出的 CSV 能在表格软件中正常打开，中文不乱码（UTF-8 BOM）。
- [ ] 375px 与 1440px 下布局正常，无横向溢出。
- [ ] 页面没有任何外部请求。

---

## English summary

Build a single-file HTML Expense Tracker Space: add/edit/delete entries (amount, expense or income, category, date, note), switch months, show monthly expense / income / balance plus category share bars without a chart library, and export CSV (UTF-8 with BOM). Inline all CSS and JS, make no network requests, keep data inside the user's Space and say clearly if persistence is unavailable. Mobile-first at 375px, Chinese by default with an English toggle, tabular numerals for amounts, one neutral background and one accent color.
