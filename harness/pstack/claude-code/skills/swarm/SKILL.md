---
name: swarm
description: "并行展开 N 个工作者，等待它们结束并返回一份报告。用于 /swarm、“swarm this”，或并行覆盖、竞赛、连续考验和探索。"
disable-model-invocation: true
---

<a id="swarm"></a>
# 并行协作

在 Claude Code 中，每个会话执行本技能前，先读一次 [Claude Code 适配说明](../../docs/harness/claude-code.md)。该说明将 pstack 技能中的 Cursor 名称映射为 Claude Code 名称。

<a id="start"></a>
## 开始

启动任何工作前建立待办清单，每个阶段各占一项。

1. 界定任务
2. 并行展开
3. 汇总
4. 报告

<a id="phase-a-frame"></a>
## 阶段 A：界定任务

1. 明确完成判定条件，以及并行团队必须返回的产物或报告。
2. 选择形式。拆分为独立部分，让 N 个工作者按相同说明竞赛，或混合两者。竞赛或混合形式必须在启动前声明选择规则：`first pass`、`rank all` 或 `best-of`。
3. 从 `~/.cursor/rules/pstack-models.mdc` 的 `swarm workers` 行选择工作者模型。规则或该行缺失时使用 `grok-4.7-xhigh-fast`。值为 `auto` 或 `inherit-parent` 时省略 `model`，让工作者使用父模型。Task 工具拒绝标识时，使用默认值并说明。默认值也被拒绝时，从错误信息中选择同家族最接近的有效标识。模型竞赛需提前声明各分支模型。按照 **poteto-mode** 技能的子代理部分，为每个子代理选择适合任务的推理级别以及快速或标准速度。
4. 工作者需要写入时，分配各自独立的可写输出位置。工作者验证或测量提交时，每份任务说明都要指定确切 SHA。测量说明还要指定方法，包括样本数、单个样本的定义和顺序。工作者在结果中记录 SHA 和方法。

<a id="phase-b-fan-out"></a>
## 阶段 B：并行展开

在一条消息中启动全部 N 个工作者，设置 `subagent_type: generalPurpose`、`environment: "cloud"`、`run_in_background: true`，并使用第 3 步的模型；值为 `auto` 或 `inherit-parent` 时不设置模型。只有工作者需要访问用户电脑上的内容时，才使用 `environment: "local"`。

工作者必须从已推送的非默认分支开始时，传入 `cloud_base_branch`。

每份任务说明必须独立完整。包括目标、范围、具体分工或竞赛分支、验证方法和报告要求。报告使用 `PASS`、`ISSUES` 或 `BLOCKED`，并附证据。能够证明缺陷的工作者报告 `ISSUES`，列出所有可证明的问题，而非只列第一个。

如果某个工作者退出，以 N-1 个继续，并记录情况。

<a id="phase-c-aggregate"></a>
## 阶段 C：汇总

阅读最终结果。如果结果未记录任务说明要求的 SHA 和方法，丢弃并重新启动该工作者一次。第二次仍遗漏，则记录缺口。缺口不算通过。覆盖任务的每个必需部分都应有结果。竞赛应用预先声明的 `first pass`、`rank all` 或 `best-of` 规则。不要直接粘贴工作者的原始输出。

<a id="phase-d-report"></a>
## 阶段 D：报告

在对话中返回一份汇总报告，包含结果表、每个问题的一句话描述、缺口或退出情况，以及使用过的竞赛规则。
