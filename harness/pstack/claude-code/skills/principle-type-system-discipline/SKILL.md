---
name: principle-type-system-discipline
description: "设计类型、审查函数签名或使用任意静态类型语言编写代码时使用。让非法状态无法表示，为有语义的基本类型添加专用类型标记，在边界解析外部数据，穷尽变体，并从权威模式派生类型。"
disable-model-invocation: true
---

<a id="type-system-discipline"></a>
# 类型系统纪律

让编译器拒绝不可能的状态、混淆的基本类型和未处理的变体。优先通过定义消除错误和特殊情况，不要不断增加处理器。TypeScript 语法参见 `typescript-best-practices` 技能。

- **为有语义的基本类型添加专用类型标记。** `UserId` 和 `OrderId` 底层都是字符串，但不应互换。为各自定义独立类型，例如 TypeScript 中带品牌标记的交叉类型，或其他语言中的 newtype。创建时校验一次，下游信任类型。如果两个参数基本类型相同但含义不同，就添加专用类型标记。
- **外部数据在解析前没有类型。** 包括 RPC 载荷、JSON、IPC 消息、CLI 参数、配置文件、环境变量和数据库行。在每个边界设置解析函数，将非结构化输入转换为有类型的模型。**boundary-discipline** 原则技能说明校验应放在哪里。
- **从权威模式派生类型。** 当 Protocol Buffers、OpenAPI 规范、GraphQL 模式、数据库迁移、设计令牌文件或其他文件定义数据形态时，从它派生，不手写平行类型。参见 **encode-lessons-in-structure** 原则技能。
