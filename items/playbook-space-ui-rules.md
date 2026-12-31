---
name: playbook-space-ui-rules
description: "让 Muse Space 告别默认 AI 味的 6 条排版底线 / 6 layout rules to remove the default AI look from Muse Spaces. Use when creating or restyling a Muse Space interface."
category: playbook
hosted_by: Muse Hub
safety: docs-only
---

# 让 Muse Space 告别默认 AI 味的 6 条排版底线

> 创建或修改空间前，把本文件交给 Muse，说：「请遵守这 6 条排版底线。」
> Before building or restyling a Space, hand this file to Muse: "Follow these 6 layout rules."

## 1. 字体先定层级 · Type hierarchy

- 全站最多两种字体：一种正文，一种可选的标题或数字字体；只用系统字体栈，不加载外部字体。
- 标题、正文、辅助文字至少拉开三个层级，靠字号和字重区分，而不是靠颜色堆砌。
- 正文不小于 15px，行高 1.5–1.7；中文正文避免过细的字重。

## 2. 留白要有节奏 · Spacing rhythm

- 使用固定的间距刻度（例如 4 / 8 / 12 / 16 / 24 / 32 / 48），不要随意取值。
- 相关元素靠近，不相关的区块拉开；卡片内边距不小于 16px。
- 内容区设置最大宽度（桌面端约 960–1120px），不要让文字横跨整个屏幕。

## 3. 配色克制 · Restrained color

- 一个中性背景 + 一个主色 + 必要的状态色（成功、警告、错误）。
- 不要默认的紫色到蓝色渐变、发光描边和大面积玻璃拟态。
- 正文与背景对比度至少达到 WCAG AA（4.5:1）。

## 4. 层级靠结构，不靠装饰 · Structure over decoration

- 每个页面只有一个视觉焦点和一个主按钮。
- 卡片边框用 1px 低对比度线条或轻微阴影，二选一，不要同时叠加。
- 图标只在帮助理解时使用，统一线性风格和尺寸，不用 emoji 充当图标。

## 5. 状态要完整 · Complete states

- 每个列表和表单都要设计：空状态、加载中、错误、成功反馈。
- 空状态写一句人话说明，并给出下一步操作按钮。
- 可点击元素要有 hover、focus 和按下状态，键盘焦点可见。

## 6. 移动端优先 · Mobile first

- 先在 375px 宽度下排版，再扩展到桌面端。
- 不允许横向滚动；按钮和可点击区域不小于 44px；输入框字号不小于 16px，避免 iOS 自动放大。
- 长标题、长数字要能换行或截断，不能撑破容器。

## 交付前自检 · Pre-delivery check

- [ ] 375px 和 1440px 各看一遍，无横向溢出。
- [ ] 只有一个主色，没有默认紫蓝渐变。
- [ ] 空状态、错误状态都已设计。
- [ ] 没有外部字体、CDN 或第三方请求。

---

## English summary

Six baseline rules for Muse Space UI: (1) at most two system font stacks and three clear type levels; (2) a fixed spacing scale, generous padding and a max content width; (3) one neutral background, one accent and only necessary status colors, no default purple-blue gradients, AA contrast; (4) one focal point and one primary button per view, borders or shadows but not both, no emoji icons; (5) design empty, loading, error and success states, with visible focus; (6) design at 375px first, no horizontal scroll, 44px tap targets, 16px inputs.
