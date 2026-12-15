# React 组件可访问性检查表

逐项检查，记录「通过 / 失败 / 不适用」。失败项必须给出组件内具体行号。

## 1. 语义化结构

- [ ] 可点击元素使用 `<button>` 或 `<a href>`，而非仅靠 `onClick` 的 `<div>` / `<span>`
- [ ] 标题层级连续（h1 → h2 → h3），不跳级
- [ ] 列表使用 `<ul>` / `<ol>` / `<li>`，表格使用 `<table>` 及 `<th scope>`
- [ ] 表单控件有关联的 `<label>`；无可见标签时用 `aria-label` / `aria-labelledby`

## 2. 键盘可达性

- [ ] 所有交互元素可通过 Tab 到达，焦点顺序与视觉顺序一致
- [ ] 自定义控件支持 Enter / Space 激活，复合控件支持箭头键
- [ ] 焦点可见：不要 `outline: none` 而无替代样式，推荐 `:focus-visible`
- [ ] 模态框打开时焦点移入、关闭时归还，Tab 不逃逸（focus trap）
- [ ] 下拉 / 弹出层支持 Escape 关闭

## 3. ARIA 与状态

- [ ] 图标按钮有可读名称（`aria-label`）
- [ ] 展开 / 折叠状态用 `aria-expanded`，控件关系用 `aria-controls`
- [ ] 禁用状态区分 `disabled` 与 `aria-disabled` 的语义
- [ ] 异步加载区域用 `aria-busy`；状态变更按紧急程度用 `aria-live="polite"` / `"assertive"`
- [ ] 不给原生元素重复添加等价 role（如 `<button role="button">`）

## 4. 视觉与动效

- [ ] 文本与背景对比度 ≥ 4.5:1，大文本 ≥ 3:1
- [ ] 不只靠颜色传达状态，搭配文字、图标或形状
- [ ] `prefers-reduced-motion` 下减少或关闭动画
- [ ] 缩放至 200% 不丢失内容或功能

## 5. 图片与媒体

- [ ] 信息性图片有 `alt`；装饰性图片用 `alt=""`
- [ ] 视频有字幕，音频有文字稿

## 6. 常见反模式

- [ ] `onClick` 绑在非交互元素且无 `tabIndex` / 键盘处理
- [ ] `aria-hidden="true"` 用在可聚焦元素上
- [ ] 用 `placeholder` 代替 `<label>`
- [ ] 自动播放媒体且无暂停控制

## 输出要求

失败项记录为：`[严重度] 描述 — 文件:行号 — 修复建议`。
