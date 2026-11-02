---
name: no-comments
description: "启动 Comment Sicko，修复被接受的发现，并为声称存在的约束提供结构化强制方案。"
disable-model-invocation: true
---

<a id="no-comments"></a>
# 清理注释

在 Claude Code 中，每个会话执行本技能前，先读一次 [Claude Code 适配说明](../../docs/harness/claude-code.md)。该说明将 pstack 技能中的 Cursor 名称映射为 Claude Code 名称。

启动 Comment Sicko，并处理被接受的发现。

尊重 Comment Sicko 带来的新视角。

<a id="scope"></a>
## 范围

使用调用者指定的文件或 diff。否则使用当前相对基准分支的 diff，默认基准为 `main`，包含工作树。

<a id="steps"></a>
## 步骤

1. 启动 `Task`，设置 `subagent_type: "comment-sicko"`，传入范围。按照 **poteto-mode** 技能的子代理部分，为子代理选择适合任务的推理级别以及快速或标准速度。不要复述它的规则。
2. 检查其报告和 diff。拒绝修改应用代码、超出范围、删除受例外保护的注释、错误陈述 `MUST KILL` 理由，以及把有意保留的代码视为问题的标记。对我们自身代码中意外行为提出的结构重塑标记仍应处理，不要恢复这些注释。只有证明注释涉及我们无法改变的事项，才允许保留。检查遗漏的范围内 lint 和 TypeScript 抑制项。涉及正确性或安全性的抑制仍是必须处理的 `MUST KILL`。恢复删除项必须有确切例外和范围内证据。在接受理由薄弱的 `IMPORTANT` 或 `do not remove` 注释删除或保留前，对其符号运行 `/how` 或 `/why`。删除理由有歧义时，不要恢复。保留理由被否定或仍有歧义时，删除。首次拒绝报告时，回退并重跑，明确指出失败原因。第二次仍被拒绝，则报告为未解决，并让 `/no-comments` 失败。
3. 对接受的简单标记直接修复，例如删除死路径、移除参数或使用真实 API。如果任何修复需要结构设计，对接受的整组问题及周边代码运行一次 `/architect`。停在草图阶段。Architect 负责设计结构，第 4 步负责实现。
4. 在范围内实现最小根因修复。移除每个已指出的变通方案。如果根因在范围外，落地范围内最小修复，并将剩余部分报告为未解决。**principle-fix-root-causes** 和 **principle-redesign-from-first-principles** 技能只指导意图，不授权扩大范围或修复范围外实例。绝不附加只针对症状的保护条件。
5. 约束注释包括 `do not remove`、`do not change wording` 或 `talk to X before changing`。保留涉及我们无法改变事项的注释。提出范围内成本最低的类型、运行时、测试或 CI lint 强制方案，等待交互式批准。无人值守和评估场景要求调用者预先批准。获批后，先编码约束再删除注释；否则删除注释，将约束报告为未解决，并勾勒范围外工作。
6. 报告删除数量、恢复的注释、重跑情况、architect 草图、修复、提出的强制方案、已编码约束、未强制约束，以及其他未完成工作。
