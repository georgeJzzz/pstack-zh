---
name: typescript-best-practices
description: TypeScript 最佳实践。阅读或编辑任何 .ts 或 .tsx 文件时使用。
paths: ["**/*.ts", "**/*.tsx"]
disable-model-invocation: true
---

<a id="typescript-best-practices"></a>
# TypeScript 最佳实践

先应用 **type-system-discipline** 原则技能。

| 规则 | 摘要 |
|------|---------|
| 可辨识联合 | 用 `kind` 字面量判别字段建模变体，让不可能状态无法表示。不要使用堆满可选字段的对象。 |
| 品牌类型 | 用 `& { readonly __brand: "X" }` 为原始类型添加品牌，避免混淆。在边界验证一次。品牌来自执行验证的类型守卫（`input is AgentId`），绝不来自 `as`。 |
| 构造式建模 | 设计类型结构，让非法值无法构造。非空用 `[T, ...T[]]`，偶数长度用 `[T, T][]`，范围用 `start` 加 `duration`。不要依赖运行时守卫，也不要寄望于精化类型。 |
| 最简单的全定义类型 | 只要所有操作对任意输入都有定义，就保留 `T[]`。只有宽松类型迫使使用 `!`、断言或“绝不应该发生”的异常时，才收紧为 `NonEmpty<T>`。 |
| 优先 `unknown` 而非 `any` | 外部数据使用 `unknown`。 |
| 模式优先于守卫 | 手写逐属性类型守卫之前，使用仓库已有的运行时模式库，并通过 `z.infer` 等机制从模式推导类型。 |
| 不使用 `as` 断言 | 每个 `as` 都可能导致运行时崩溃。只在验证后断言。 |
| 收窄优先级 | 判别字段 switch > `in` 运算符 > `typeof`/`instanceof` > 自定义类型守卫 > `as`。 |
| 类型守卫 | 必须验证其声明。说谎的守卫比 `as` 更糟，因为缺陷藏在声称安全的名称后面。命名为 `isX` 或 `hasX`。 |
| 穷尽检查 | 在 default 分支内写 `const _exhaustive: never = x;`，新增变体时让编译器报错。 |
| 优先 `satisfies` 而非 `as` | 校验值，同时不拓宽字面量类型。 |
| 边界校验 | 在数据进入时解析为具名领域类型。`Record<string, unknown>`（无论如何拼写）到该解析处为止。内部信任类型。参见 **boundary-discipline** 原则技能。 |
| 从模式派生类型 | 声明新接口前，优先考虑 `Pick`/`Omit`/`Parameters`/`ReturnType`/`Awaited`/`typeof`。 |
| 对象参数 | 传入对象而非位置参数，让参数顺序无需额外解释。热点路径例外，例如逐帧渲染、分词器、解析器。 |
| 真实测试 | 能实际运行就不要 mock。优先使用框架真实测试原语及泄漏、释放检查，并在运行中的构建里验证 UI。只 mock 无法本地运行的部分。 |
| 结构化遥测 | 优先使用结构化日志诊断，提供足够上下文，便于凭 ID 调试。交付代码中不使用 `console.log`。 |

示例见 `references/patterns.md`。
