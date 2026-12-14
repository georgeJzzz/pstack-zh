---
name: principle-type-system-discipline
description: "设计类型、审查函数签名或使用任意静态类型语言编写代码时使用。让非法状态无法表示，为有语义的基本类型添加专用类型标记，在边界解析外部数据，穷尽变体，并从权威模式派生类型。"
disable-model-invocation: true
---

<a id="type-system-discipline"></a>
# 类型系统纪律

在 Claude Code 中，每个会话执行本技能前，先读一次 [Claude Code 适配说明](../../docs/harness/claude-code.md)。该说明将 pstack 技能中的 Cursor 名称映射为 Claude Code 名称。

让编译器拒绝不可能的状态、错配的基本类型和未处理的变体。

- **为基本类型标记语义。** 两个参数基础类型相同但含义不同时，各自定义类型，在创建时验证一次。
- **外部数据解析前视为无类型。** JSON、RPC 载荷、CLI 参数、配置、环境变量和数据库行在边界经过解析函数，返回带类型的模型。
- **从权威模式推导类型。** 形态由模式文件定义时，从中推导类型，不手写平行版本。

TypeScript 语法见 **typescript-best-practices** 技能。
