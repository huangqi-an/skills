# 设计真源定位指南

## 查找顺序

命中即停，不要跳过前面的层级自行发挥。

1. **设计系统文档**：`docs/design-system.md`、`DESIGN.md`、`design-tokens.md`、`.storybook/`
2. **Token 文件**：`tokens.css`、`theme.ts`、`design-tokens.json`、`*.tokens.json`、`tailwind.config.*`、`uno.config.*`
3. **组件库入口**：组件目录的 `index.ts`、组件清单、Storybook stories
4. **Figma MCP**（可用时）：读取 variables、组件变体、Code Connect 映射
5. **现有页面**：选择最近稳定迭代过的页面作为模式参考

## 各技术栈常见位置

- **Tailwind**：`tailwind.config.*` 的 `theme.extend`、`@theme` 块、CSS 变量定义文件
- **CSS Variables**：`:root` 块、`tokens.css`、`variables.css`
- **TypeScript Theme**：`theme.ts`、`tokens.ts`、`theme/index.ts`
- **设计令牌 JSON**：W3C DTCG 格式（`design-tokens.json`），关注 color / spacing / typography / radius / shadow
- **Vue / React 组件库**：`src/components/`、`packages/ui/`、`src/ui/` 的入口与 stories
- **CSS-in-JS**：主题 Provider 文件、`createTheme` 调用处

## 需要记录的字段

定位后整理为一张简表，供实现和 Review 引用：

| 类别 | 记录内容 |
| --- | --- |
| 颜色 | token 命名规则、语义色映射、暗色模式变量 |
| 间距 | 刻度值与单位、是否使用 4px / 8px 网格 |
| 排版 | 字号、行高、字重、字体族层级 |
| 圆角 / 阴影 / 边框 | 各档取值与适用场景 |
| 断点 | 断点点位与命名 |
| 图标 | 图标库来源、尺寸规范 |
| 动效 | 时长与缓动曲线 |

## 项目适配模板

若项目尚无设计系统文档，建议在 `docs/design-system.md` 填入以下内容后，本技能即可稳定工作：

```markdown
# 设计系统

- Token 文件: <路径>
- 组件库入口: <路径>
- 颜色语义映射: <路径或说明>
- 断点定义: <路径>
- 图标来源: <包名 / Figma 文件>
- 动效约定: <时长与缓动>
- 参考页面: <路径>
```

## 真源缺失时

不要自行发明颜色、间距或组件。向用户说明缺失了什么，请求提供设计系统文档或参考页面；在得到答案前只做结构与逻辑，不写视觉样式。
