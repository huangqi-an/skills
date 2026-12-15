# 项目适配模板

测试框架、命令与约定因项目而异。建议在 `docs/testing-guide.md` 填入以下内容，本技能即可稳定工作：

```markdown
# 测试指南

- 单元测试框架: <Vitest / Jest / ...>
- 组件测试工具: <Testing Library / Vue Test Utils / ...>
- E2E 工具: <Playwright / Cypress / ...>
- 运行命令:
  - 单测: `<命令>`
  - 组件测试: `<命令>`
  - E2E: `<命令>`
  - 覆盖率: `<命令>`
- 覆盖率要求: <阈值或"无强制">
- fixture / mock 约定: <路径与模式>
- 测试文件命名: <如 *.test.ts, *.spec.ts>
- 关键用户路径: <列出必须 E2E 覆盖的路径>
- 禁止测试的区域: <如有>
```

## 缺失时

没有 `docs/testing-guide.md` 时，先从项目 `package.json` 的 scripts 和现有测试文件推断；推断不出来就向用户询问，不要自行假设框架和命令。
