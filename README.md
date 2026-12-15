# frontend-agent-skills

一套面向前端开发者的 Agent Skills，遵循 [Agent Skills 开放标准](https://agentskills.io/specification)。一份 `SKILL.md` 可同时用于 Claude Code、OpenAI Codex、DeepSeek Harness（以及 Cursor、Amp、Warp 等）。

## 仓库结构

```text
skills/                    唯一真源，所有技能都放在这里
scripts/add.mjs            交互式按需安装
scripts/sync.mjs           全量分发
scripts/validate.mjs       规范校验
```

`.agents/skills/`、`.claude/skills/`、`.dsh/skills/` 是安装时生成的目录，已加入 `.gitignore`，不提交进仓库。只安装项目真正需要的技能，避免上下文里堆满用不到的 `description`。

## 按需安装

类似 `create-vue` 勾选 Router / Pinia，运行安装器勾选需要的技能和目标平台：

```bash
npm run add
```

交互流程：选择技能（↑↓ 移动、空格选中、`a` 全选、回车确认）→ 选择平台（Codex / Claude Code / DeepSeek Harness）→ 选择范围（项目级 / 用户级）。只复制选中的技能，不会删除目标目录里的其他技能。

非交互模式（适合脚本 / CI）：

```bash
npm run add -- <技能名>            # 装到全部平台的项目级目录
npm run add -- <技能名> --user      # 装到用户级目录
```

如果确实需要全量分发，仍可用 `npm run sync`。

## 全局技能与项目配置

技能（无论全局还是项目级安装）只提供通用指令和 `assets/` 里的种子模板；项目自己的配置始终生成在**项目内**的 `docs/` 下：

| 技能 | 项目配置 | 种子模板 |
| --- | --- | --- |
| ui-consistency | `docs/design-system.md` | `skills/ui-consistency/assets/design-system.md.template` |
| frontend-testing | `docs/testing-guide.md` | `skills/frontend-testing/assets/testing-guide.md.template` |

触发技能时，AI 会检查项目配置是否存在；缺失就用种子模板在项目内生成并引导填写。改项目规范只改项目内文件；要改技能本身，改仓库源后重新 `npm run add --user` 分发，不要直接编辑全局安装目录。

## 新增技能

1. 在 `skills/` 下新建 kebab-case 目录，目录名必须与 frontmatter 的 `name` 一致。
2. 编写 `SKILL.md`：

```markdown
---
name: my-skill
description: 做什么。Use when 具体触发条件与关键词。
---

# My Skill

正文指令
```

frontmatter 约束：

- `name`：1–64 字符，小写字母/数字/连字符，与目录名一致；避开 `claude`、`anthropic` 等保留字。
- `description`：1–1024 字符，同时写明「做什么 + 何时用 + 触发关键词」，不要 XML 标签。中英文触发词都写上，提高隐式触发率。
- 可选字段：`license`、`compatibility`、`metadata`、`allowed-tools`。**不要写厂商扩展字段**，否则会破坏跨平台通用性。
- 正文控制在 500 行 / 5000 tokens 以内；长文档拆到 `references/`，脚本放 `scripts/`，模板放 `assets/`。

3. 校验 frontmatter 与正文规范：

```bash
npm run validate
```

4. 用 `npm run add` 勾选安装，或用 `npm run sync` 全量分发。

5. 只需提交 `skills/` 与 `scripts/`；平台目录由使用者本地安装生成。

## 三平台验证

| 平台 | 显式调用 | 发现路径 |
| --- | --- | --- |
| Claude Code | 输入技能名作为斜杠命令 | `.claude/skills/` |
| Codex | `$` 提及或 `/skills` | `.agents/skills/` |
| DeepSeek Harness | `/<name>` | `.dsh/skills/` 或 `.agents/skills/` |

隐式触发验证：用一句自然语言提问，观察 agent 是否自动加载技能。若不触发，优先修改 `description` 里的触发词。

## 全局生效

`npm run add` 的第三步选择「用户级」即可安装到 `~/.codex/skills`、`~/.claude/skills`、`~/.dsh/skills` 等路径，所有项目通用。

## 当前技能

- `frontend-ai-workflow`：编排前端需求从澄清到发布的 AI 工作流，提供七阶段流水线、退出门禁与按风险裁剪的路由。
- `ui-consistency`：定位项目设计令牌与组件库，约束 UI 实现复用现有样式，并逐项检查视觉偏差。
- `frontend-testing`：制定测试策略、编写行为断言，并独立审查结果，避免 AI 自测自判绿。

## 许可

MIT
