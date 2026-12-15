# frontend-agent-skills

面向前端开发者的 Agent Skills 仓库，遵循 [Agent Skills 开放标准](https://agentskills.io/specification)。一份 `SKILL.md` 可用于 Claude Code、OpenAI Codex、DeepSeek Harness，以及 Cursor、Amp、Warp 等兼容 Agent。

## 技能

| 技能 | 作用 | 项目配置 |
| --- | --- | --- |
| [frontend-ai-workflow](skills/frontend-ai-workflow/SKILL.md) | 需求到发布的七阶段流水线、退出门禁与按风险裁剪的路由 | 无 |
| [ui-consistency](skills/ui-consistency/SKILL.md) | 定位设计令牌与组件库，约束 UI 复用现有样式，检查视觉偏差 | `docs/design-system.md` |
| [frontend-testing](skills/frontend-testing/SKILL.md) | 测试策略、行为断言、独立审查，避免自测自判绿 | `docs/testing-guide.md` |

## 安装

交互式选择技能、平台与范围：

```bash
npm run add
```

↑↓ 移动、空格选中、`a` 全选、回车确认。只复制选中的技能，不删除目标目录里已有的其他技能。

非交互安装（脚本 / CI）：

```bash
npm run add -- --yes <技能名>            # 当前项目的全部平台目录
npm run add -- --yes <技能名> --user      # 用户级目录，所有项目可用
```

全量分发：`npm run sync`

## 验证

| 平台 | 显式调用 | 发现路径 |
| --- | --- | --- |
| Claude Code | 技能名作为斜杠命令 | `.claude/skills/` |
| Codex | `$` 提及或 `/skills` | `.agents/skills/` |
| DeepSeek Harness | `/<name>` | `.dsh/skills/` 或 `.agents/skills/` |

隐式触发不生效时，优先调整技能 `description` 里的触发词。

## 分层

技能只含通用指令和种子模板；项目配置生成在项目内，随项目 git 追踪。

| 技能 | 项目配置 | 种子模板 |
| --- | --- | --- |
| ui-consistency | `docs/design-system.md` | `assets/design-system.md.template` |
| frontend-testing | `docs/testing-guide.md` | `assets/testing-guide.md.template` |

技能触发时检查项目配置，缺失则用种子模板生成并引导填写。

改技能：改本仓库源文件后重新分发，**不要直接编辑全局安装目录**（会被下次分发覆盖）。

## 命令

```bash
npm run add       # 交互式选择技能 / 平台 / 范围安装
npm run sync      # 全量分发到所有平台目录
npm run validate  # 校验所有技能的 frontmatter 与正文规范
```

## 新增技能

1. 在 `skills/` 下建 kebab-case 目录，目录名必须与 `name` 一致。
2. 编写 `SKILL.md`，可选 `references/`（长文档）、`scripts/`（脚本）、`assets/`（种子模板）。

```markdown
---
name: my-skill
description: 做什么。Use when 具体触发条件与关键词。
---

# My Skill

正文指令
```

约束：

- `name`：1–64 字符，小写字母 / 数字 / 连字符，与目录名一致；避开 `claude`、`anthropic`。
- `description`：1–1024 字符，含「做什么 + 何时用 + 触发关键词」，无 XML 标签；中英文关键词都写。
- 可选字段：`license`、`compatibility`、`metadata`、`allowed-tools`；不写厂商扩展字段。
- 正文 ≤ 500 行 / 5000 tokens，长内容拆到 `references/`。

3. `npm run validate`，通过后 `npm run add` 安装。
4. 提交 `skills/` 与 `scripts/`；平台目录由使用者本地生成，已在 `.gitignore` 中。

## 结构

```text
skills/
  <skill>/SKILL.md         必需
  <skill>/references/      可选：按需加载的长文档
  <skill>/scripts/         可选：脚本
  <skill>/assets/          可选：种子模板与静态资源
scripts/add.mjs            交互式按需安装
scripts/sync.mjs           全量分发
scripts/validate.mjs       规范校验
```

## 许可

MIT
