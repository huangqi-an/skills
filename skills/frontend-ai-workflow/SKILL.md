---
name: frontend-ai-workflow
description: 编排前端需求从澄清到发布的 AI 工作流，给出七阶段流水线、每阶段产物与退出门禁，并路由到下一步。Use when 用户要规划前端任务全流程、不清楚从哪一步开始、要做完整功能或页面从需求到上线、要求按规范流程开发前端、想引入 spec-driven 开发。
license: MIT
metadata:
  author: huangqi-an
  version: 0.1.0
---

# 前端 AI 工作流编排

把一次前端交付拆成七个有输入、产物、门禁的阶段。本技能负责**编排与门禁检查**，不替用户做需求决策，也不写具体业务代码。

## 何时使用

- 用户要做一个完整功能或页面，从需求到上线
- 用户问「这个任务该从哪一步开始」、要求按规范流程开发
- 团队要引入 spec-driven 开发或统一 AI 工作流
- 流程卡在验证 / 评审环节，需要补门禁

## 边界

- 不做具体页面编码，不替业务做优先级与技术选型
- 不替代专项技能：新增页面、接接口、补测试、a11y 审计、PR Review 各有独立 Skill
- 不强制生成无用文档，按风险决定 Spec 重量

## 核心原则

1. 每个阶段留下人类可检查的中间产物，不要把需求理解、架构、编码、测试、发布压进一个长会话。
2. 需求说错会让代码、测试、文档一起错 —— 先对齐 Spec 再编码。
3. AI 写代码变便宜后，瓶颈在「表达清楚」和「验证评审」，验证必须做成硬门禁。
4. 小步、可回滚、可验证：一次一个明确问题，隔离分支，明确 owned files。

## 七阶段流水线

| 阶段 | 输入 → 产物 | 退出门禁 |
| --- | --- | --- |
| 1 需求澄清 | 模糊 PRD → `requirements.md` / 验收标准 | 目标、非目标、异常态、验收标准明确 |
| 2 设计 | 需求 → 组件映射、Design Tokens | 复用现有组件库，a11y 要求明确 |
| 3 架构拆解 | 需求 + 设计 → `plan.md` / `tasks.md` | 依赖排序、接口契约、owned files 明确 |
| 4 编码 | tasks → 可审阅 diff | 单任务单改动，无关重构为零 |
| 5 测试验证 | diff → 测试 + 运行证据 | typecheck / lint / test / build 全绿，断言被读过 |
| 6 评审 | diff + 证据 → 分级 Review | AI 首过 + 人工最终责任 |
| 7 部署反馈 | 合入 → release notes、监控 | 审批、灰度、回滚路径明确 |

各阶段的详细动作、工具与失败信号见 `references/stages.md`。

## 路由：按风险决定 Spec 重量

- **轻**：文案、样式微调、单文件 bugfix —— 会话内说清验收标准即可，不落盘文档。
- **中**：单个组件 / 接口改动 —— `spec.md` + `tasks.md`，走阶段 4–6。
- **重**：跨模块、多人 / 多 Agent、长生命周期、高风险 bugfix —— 完整 `requirements.md / design.md / tasks.md`，走全七阶段。

## 四种上下文资产各管什么

- **AGENTS.md**：仓库级基线规则，属于具体项目，保持短小。
- **Skills**（本仓库）：某类任务怎么做的 SOP，可移植、按需加载。
- **MCP**：连接外部系统的工具，如 Figma、Playwright、GitHub。
- **Spec**：本次任务的范围与验收标准，一次性产物。

不要把这些混进同一份文档。Skill 采用渐进式加载，比把全部规则塞进 AGENTS.md 更省上下文。

## 执行检查

- 进入编码前：确认阶段 1–3 产物齐备，或已按风险明确裁剪。
- 提交前：逐项跑 `references/quality-gates.md`，不允许跳过。
- 评审时：先对照 `references/anti-patterns.md`，再给分级意见。

## 参考

- `references/index.md`：导航
- `references/stages.md`：七阶段详细动作与失败信号
- `references/quality-gates.md`：硬门禁清单
- `references/anti-patterns.md`：常见反模式与规避
