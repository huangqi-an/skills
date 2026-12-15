# 断言编写指南

## 基本原则

- 断言用户可观察的结果：可见文本、语义角色、交互后的 DOM 状态
- 一个测试只验证一个行为，失败信息要能指出哪里错
- 用 AAA 结构：准备 → 执行 → 断言
- 优先查询语义（role、label、text），避免依赖测试 id 或 CSS 类名

## 必须覆盖的页面状态

- loading：加载中有明确反馈，提交按钮禁用
- empty：空态有引导，不是白屏
- error：错误可理解、可重试
- permission：无权限时不泄露内容
- offline：断网时有提示

## 坏断言与改写

| 坏断言 | 问题 | 改写 |
| --- | --- | --- |
| `expect(btn).toHaveClass('active')` | 绑定样式实现 | 断言 `aria-pressed` 或可见结果 |
| `expect(fn).toHaveBeenCalledTimes(1)` | 绑定调用细节 | 断言调用后的用户可见结果 |
| `expect(result).toEqual({...完整对象})` | 脆弱，无关字段变动就失败 | 只断言本行为相关字段 |
| `expect(getByText('成功')).toBeTruthy()` | 只验证存在，不验证行为 | 断言状态变化或后续动作 |
| 所有测试都在 happy path | 异常路径零覆盖 | 补 error / empty / boundary |

## 断言自问

写完后逐条问：

- 这个断言如果实现有 bug，会失败吗？
- 它会不会在实现正确但重构后误报？
- 它验证的是用户意图还是代码结构？
