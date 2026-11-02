<a id="the-pstack-guide"></a>
# pstack 使用指南

不再事事指挥代理，才能发挥 pstack 的作用。你说明想要什么，以及如何判断任务完成。`/poteto-mode` 选择操作手册，在各步骤需要时调用其他技能，并展示证据。本指南通过贴近实际的提示词，帮助你养成这种工作习惯。

你将学到：

1. [设置 pstack](./01-setup.md)。安装插件并选择模型。
2. [通过 `/poteto-mode` 分派工作](./02-poteto-mode.md)。给它一个目标，观察它如何选择操作手册。
3. [理解代码](./03-understand.md)。在编辑前先开展只读调查，再使用 `/how`、`/why`、`/teach` 和 `/recall`。
4. [设计变更](./04-design.md)。在代码确定结构前，使用 `/architect`、`/arena`、`/swarm`、`/interrogate`、原型和计划。
5. [构建并清理变更](./05-build-and-clean.md)。构建操作手册、`/tdd`、`/unslop` 和 `/no-comments`。
6. [验证并交付](./06-verify-and-ship.md)。在真实应用中证明行为，形式化验证测试很难覆盖的部分，用 `/benchmark-checklist` 审查数字，再创建范围明确的 PR 并推进合并。
7. [让工作在你睡觉时继续](./07-overnight.md)。先建立信任再运行循环，约定夜间任务，保留可审计的决策日志，并通过 Projects 和自动化扩展到多代理工作。
8. [用原则名称引导代理](./08-principles.md)。在任务中途改变代理方向的 24 个名称。
9. [按你的需求定制](./09-make-it-yours.md)。自己的模式、用 `/correct` 纠正反复出现的错误，以及测试技能变更的方法。
10. [实用配方与常见陷阱](./10-recipes-and-pitfalls.md)。可复制的提示词与应避免的错误。

第一次请按顺序阅读。之后，每一页都可以独立查阅。

遇到困难，或不知道该用哪个技能时，输入 [`/poteto-help`](../../skills/poteto-help/SKILL.md) 并附上问题：

```text
/poteto-help 审查这个分支应该用哪个技能？
```

它会回答问题，给你一条可以发送的提示词，并链接到答案依据的技能或指南页面。它不会开始执行，因为运行 pstack 会消耗实际的 token，你准备好之后再发送提示词。只有你输入命令时它才运行。

<a id="if-you-only-remember-one-thing"></a>
## 如果只记住一件事

用自己的话，给代理一个目标和检查方法：

```text
/poteto-mode 导出运行期间发生重试时，会写入重复行。先复现，再修复并验证。
```

你不需要指定操作手册或列出技能。“先复现”和可检验的结果，已经足以让 `/poteto-mode` 判断如何分派。它会匹配错误修复操作手册，将步骤复制到待办列表，并在每一步执行时调用合适的技能。

下一页：[设置 pstack](./01-setup.md)。
