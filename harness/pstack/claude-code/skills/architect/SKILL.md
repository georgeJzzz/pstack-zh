---
name: architect
description: "先勾勒类型、签名和模块结构，再在实现过程中持续参与。用于 /architect、“为此设计架构”、“设计这个”，或直接编码可能固化错误结构的复杂工作。"
disable-model-invocation: true
---

<a id="architect"></a>
# 架构设计

在 Claude Code 中，每个会话执行本技能前，先读一次 [Claude Code 适配说明](../../docs/harness/claude-code.md)。该说明将 pstack 技能中的 Cursor 名称映射为 Claude Code 名称。

编码前先追踪变更涉及的所有系统，再草拟两种设计（类型、签名、模块边界）。选择每份状态只有一个所有者、每项任务只有一种做法、调用方所需知识最少的方案。若反复需要变通，重新设计。

大型或有争议的设计用 **arena** 技能比较方案。
