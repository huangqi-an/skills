---
name: react-component-review
description: 审查 React + TypeScript 组件的可访问性、类型安全与 Hooks 性能问题。Use when 用户要求 review/审查组件、PR 涉及 .tsx 文件、修复 a11y 问题或 hooks 依赖告警、排查组件重渲染与性能问题。
license: MIT
metadata:
  author: huangqi-an
  version: 0.1.0
---

# React 组件审查

对一个 React 组件做聚焦审查，输出可执行的问题清单，而不是泛泛的建议。

## 何时使用

- 用户要求审查某个组件或 PR 中的 `.tsx` 变更
- 出现 a11y 告警、`eslint-plugin-react-hooks` 报错
- 组件存在重渲染、陈旧闭包、状态更新异常等性能或正确性问题

## 边界

- 不做整站架构重构，不替换状态管理方案
- 目标文件不存在时先询问，不要猜测路径
- 默认只输出建议；只有用户明确要求时才修改文件

## 流程

1. 读取目标组件及其直接依赖的类型定义
2. 按 `references/a11y-checklist.md` 逐项检查语义化、键盘可达、ARIA、对比度
3. 检查类型：`any`、受控/非受控混用、props 可选性是否与用法一致
4. 检查 Hooks：依赖数组完整性、陈旧闭包、`useEffect` 清理、不必要的 state
5. 检查渲染：`key` 稳定性、`memo` 是否有实际收益、内联对象/函数导致的无效重渲染
6. 输出「严重度 / 问题 / 位置 / 修复建议」四列清单，按严重度排序

## 输出格式

| 严重度 | 问题 | 位置 | 修复建议 |
| --- | --- | --- | --- |
| 高 | 描述 | `Component.tsx:42` | 具体改法 |

严重度：阻断使用为高，体验受损为中，规范优化为低。

## 参考

- `references/a11y-checklist.md`：可访问性逐项检查表
