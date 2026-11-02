<a id="steer-with-principle-names"></a>
# 用原则名称引导代理

pstack 将 24 条原则作为独立技能提供。`/poteto-mode` 在每个多步骤任务开始时读取索引，应用任务触发的原则，并在回复中列出所用原则，以及它改变了哪项决策。

你不必调用原则，而是用名称引导代理。每个名称对应代理已经读过的完整规则，因此一句话就能比一段说明更精确地改变工作方向。

<a id="steering-in-practice"></a>
## 实际引导示例

假设代理准备在三个现有适配器之上再添加一个：

```text
使用“先减后加”原则。先删除过时的适配器，再设计剩余部分。
```

假设它因为构建通过就宣布成功：

```text
应用“证明它有效”原则。运行真实导入流程，展示写入的记录。
```

假设两个并行尝试即将写入同一分支：

```text
应用“先隔离再串行化共享状态”原则。给每个尝试独立 worktree，不要加锁。
```

每句话有效，是因为背后的规则具体明确。代理仍须在回复中说明规则改变了哪项决策。只引用原则却没有对应决策，说明它只点了名，没有执行。

<a id="the-24-briefly"></a>
## 24 条原则概览

核心原则决定构建多少内容，以及何时重新思考设计：

- [懒惰协议](../../skills/principle-laziness-protocol/SKILL.md)优先删除，并采用能解决问题的最小改动。
- [基础思考](../../skills/principle-foundational-thinking/SKILL.md)先选核心数据结构，再写逻辑。
- [从第一性原理重新设计](../../skills/principle-redesign-from-first-principles/SKILL.md)将新需求融入设计，视同它从第一天就存在。
- [质疑前提](../../skills/principle-attack-the-premise/SKILL.md)写下两次或更多失败修复共有的前提，并在下一次修复前直接检验它。
- [先减后加](../../skills/principle-subtract-before-you-add/SKILL.md)先移除多余负担，再构建新内容。
- [减轻阅读负担](../../skills/principle-minimize-reader-load/SKILL.md)减少读者必须记住的层级和隐藏状态。
- [面向结果执行](../../skills/principle-outcome-oriented-execution/SKILL.md)让重写收敛到目标设计，不保留用完即弃的兼容状态。
- [体验优先](../../skills/principle-experience-first/SKILL.md)优先用户结果，而非实现便利。
- [充分探索设计空间](../../skills/principle-exhaust-the-design-space/SKILL.md)在没有先例时，构建两到三个竞争原型。
- [构建可复用工具](../../skills/principle-build-the-lever/SKILL.md)编写执行或验证工作的脚本，让审查者可以重新运行。当代理反复手动做同一件事时，让它编写自己需要的工具或技能。如果脚本能每次以相同方式完成一步，就使用脚本，把代理留给需要判断的事项。

架构原则决定状态、验证和兼容逻辑放在哪里：

- [领域建模](../../skills/principle-model-the-domain/SKILL.md)将重复规则编码进一个结构，不散落在条件判断中。
- [边界纪律](../../skills/principle-boundary-discipline/SKILL.md)在边界验证，信任内部类型。
- [类型系统纪律](../../skills/principle-type-system-discipline/SKILL.md)让非法状态无法表示。
- [使操作幂等](../../skills/principle-make-operations-idempotent/SKILL.md)让重试收敛到同一最终状态。
- [先迁移调用方，再删除旧 API](../../skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md)在同一轮完成迁移和删除。
- [先隔离再串行化共享状态](../../skills/principle-separate-before-serializing-shared-state/SKILL.md)先消除共享，再考虑增加协调机制。

验证原则定义什么算证据：

- [证明它有效](../../skills/principle-prove-it-works/SKILL.md)验证真实产物，而非替代指标。
- [修复根因](../../skills/principle-fix-root-causes/SKILL.md)在修改代码前复现并追踪到原因。
- [将工作拆成可验证单元](../../skills/principle-sequence-verifiable-units/SKILL.md)在每个小单元结束时执行检查，再开始下一单元。
- [测试行为而非实现](../../skills/principle-test-behavior-not-implementation/SKILL.md)断言代码使用者能观察到的行为，使测试在行为受损时失败，在内部实现变化时仍然有效。
- [解释数字](../../skills/principle-explain-the-number/SKILL.md)在任何人信任或报告测量值前，说明限制因素，并排除实际测到别的内容的可能。[`/benchmark-checklist`](../../skills/benchmark-checklist/SKILL.md)将它化为七个需用真实运行回答的问题。

委派原则保证并行工作有序：

- [保护上下文窗口](../../skills/principle-guard-the-context-window/SKILL.md)把大量阅读交给子代理，将结论留在主聊天。
- [不要因等待人类而阻塞](../../skills/principle-never-block-on-the-human/SKILL.md)继续可逆工作，并展示结果。

还有一条元原则：

- [将经验编码进结构](../../skills/principle-encode-lessons-in-structure/SKILL.md)把重复两次的建议转化为 lint、检查或脚本。[`/correct`](../../skills/correct/SKILL.md)将它应用到整个仓库，详见[按你的需求定制](./09-make-it-yours.md#fix-the-environment-with-correct)。

不必背下列表。现在浏览一遍，之后发现代理的行为本可由某条原则避免时，再回来查阅。通过使用记住这些词汇。

下一页：[按你的需求定制](./09-make-it-yours.md)。
