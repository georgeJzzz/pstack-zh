---
name: arena
description: "让 N 个并行候选执行器处理同一任务，选定基础方案，再吸收落选方案的最佳部分。用于 /arena、“arena this”、“throw it in the arena”，或只尝试一次就可能固化错误结构的复杂产物。"
disable-model-invocation: true
---

<a id="arena"></a>
# 方案竞技场

在 Claude Code 中，每个会话执行本技能前，先读一次 [Claude Code 适配说明](../../docs/harness/claude-code.md)。该说明将 pstack 技能中的 Cursor 名称映射为 Claude Code 名称。

启动任何工作前，建立待办清单，每个阶段各占一项：界定任务、并行展开、交叉评审、选择基础、吸收优点、验证。

<a id="phase-a-frame"></a>
## 阶段 A：界定任务

每个候选执行器收到相同提示词，因此提示词就是契约。

1. 明确每个候选执行器要产出的成果。
2. 制定评分标准，列出 3 至 6 项可具体评判的条件，说明*本任务*怎样才算成功。这是阶段 D 选择者的工具。候选执行器只看到任务。
3. 从 `~/.cursor/rules/pstack-models.mdc` 的 `arena runners` 行选执行者，默认使用 `claude-fable-5-2-high`、`claude-opus-5-5-high-fast` 和 `gemini-4-neon-xhigh`。`auto` 或 `inherit-parent` 表示父模型，省略 `model` 并启动 `generalPurpose`。若 Task 拒绝标识，换用同系列最近的有效标识或撤掉该席，至少保留两人并说明。去掉开头的 `cursor-` 后，按最长前缀匹配系列，依次考虑 `claude-fable-*`、`claude-*`、`gemini-*`，其余取首个连字符前的文本。多个设计方向可增加人数，瓶颈在生成而非判断时可重复使用同一模型。按 **poteto-mode** 子代理章节选择推理级别。
4. 按 **separate-before-serializing-shared-state** 原则技能，为每个候选执行器分配独立输出位置，优先使用 git worktree，否则使用 `/tmp/arena-<slug>/candidate-<n>/`。

<a id="phase-b-fan-out"></a>
## 阶段 B：并行展开

在一条消息中启动全部 N 个子代理，设置 `run_in_background: true`。向各代理提供任务、共享背景材料路径、独立输出路径，并要求产出成果及简短理由，说明考虑过的替代方案和拒绝了什么。

如果某个候选执行器没有输出，以 N-1 个继续，并记录退出情况。

<a id="phase-c-cross-judge"></a>
## 阶段 C：交叉评审

阶段 B 的所有候选完成后，从 `~/.cursor/rules/pstack-models.mdc` 的 `arena cross-judge pool` 行选一个只读裁判，默认依次为 `claude-opus-5-5-high-fast`、`gemini-4-neon-xhigh`。取第一个与父模型供应商不同的条目，Fable 归 Claude。`auto` 或 `inherit-parent` 表示父模型。若不知道父模型，用第一个实际标识并说明未检查供应商。若 Task 拒绝标识，尝试同系列最近的有效标识，再试下一合适条目，或跳过裁判并说明。你在阶段 D 阅读时，裁判按路径标签逐项评分并推荐基础方案。

<a id="phase-d-pick-a-base"></a>
## 阶段 D：选择基础方案

选择前完整阅读所有候选方案。逐项按标准评分，不凭整体感觉；阶段 C 有评审者时，与其评分比较。双方选择一致可确认结果。若不一致，可能有人有偏见，或评分标准含糊。决定前阅读双方理由。

选择未来维护者最容易扩展、且不会破坏不变量的基础方案。如果两个方案难分高下，按照 Laziness Protocol，优先选择边界更清晰或 API 更小的方案。

<a id="phase-e-graft"></a>
## 阶段 E：吸收优点

再次检查每个落选方案，找出值得移植到基础方案的部分。通常每个方案一两项，不是大部分。按照 **redesign-from-first-principles** 原则技能，手动整合每项改进，让最终结果保持统一的理解模型。不要机械粘贴。

如果候选收敛到同一种结构，说明形成强共识。记录这一点并交付共识结构，无需移植。如果候选差异极大，说明阶段 A 定义不足。重新界定任务并重跑，不要把分歧简单平均。

<a id="phase-f-verify"></a>
## 阶段 F：验证

按照 **prove-it-works** 原则技能，像验证其他输出一样验证综合成果。如果验证发现竞技场遗漏的问题，要么阶段 A 有误，应重新界定并重跑；要么某个候选已经发现，但你漏掉了相应改进，应返回阶段 E。不要掩盖问题。

<a id="outputs"></a>
## 输出

一份综合成果，附简短综合说明：选定的基础方案及原因、交叉评审结论或阶段 C 跳过评审的情况、每项移植及其来源候选、拒绝内容及理由、任何收敛或退出情况，以及验证结果。
