---
name: how
description: "用于“X 如何工作”、改动前的代码讲解，以及位置、职责归属和分层问题，例如“这应该放在哪里”、“哪个包负责它”、“这是正确的层吗”。解释子系统架构、运行时流程，帮助建立入门理解。动机问题使用 why。"
disable-model-invocation: true
---

<a id="how"></a>
# 运行原理

在 Claude Code 中，每个会话执行本技能前，先读一次 [Claude Code 适配说明](../../docs/harness/claude-code.md)。该说明将 pstack 技能中的 Cursor 名称映射为 Claude Code 名称。

探索代码库，回答“X 如何工作”。面向刚接手某个子系统的资深工程师解释架构，深度足以建立可用于工作的理解，又不至于像逐行注释的源码。

每次启动均使用 Task 子代理，设置 `subagent_type: generalPurpose` 和 `readonly: true`。探索者使用 `pstack-models.mdc` 规则中的 `how explorer` 行，默认 `grok-4.7-xhigh-fast`；所有讲解者使用 `how explainer` 行，默认 `claude-opus-5-5-xhigh`。`model` 设为对应行的值；规则或该行缺失时使用默认值。值为 `auto` 或 `inherit-parent` 时不设置 `model`。Task 工具拒绝某个标识时，使用默认值并说明。若默认值也被拒绝，从错误信息中选择同家族最接近的有效标识。按照 **poteto-mode** 技能的子代理部分，为每个子代理选择适合任务的推理级别及快速或标准速度。

<a id="1-assess-complexity"></a>
## 1. 评估复杂度

范围含糊时，说明你的理解并开始探索。用户可以调整方向。

- **简单**：单个模块、小工具，或“函数 X 如何工作”之类的具体问题。不启动探索者。启动一个讲解者，在同一轮完成探索和讲解。使用 `references/explainer-prompt.md` 构建提示词，去掉探索者发现部分，然后转到第 4 步。
- **复杂**：跨多个文件或服务的子系统、横切功能、完整架构概览。转到第 2 步。

拿不准时，采用简单路径。

<a id="2-explore-complex-only"></a>
## 2. 探索（仅复杂任务）

将问题拆为 2 至 4 个角度，每个角度对应子系统的独立部分。在一条消息中启动所有探索者，向各代理提供 `references/explorer-prompt.md`，并填入其角度。

<a id="3-synthesize-complex-only"></a>
## 3. 综合（仅复杂任务）

所有探索者返回后，启动一个讲解者，提供 `references/explainer-prompt.md`，并填入全部探索者的发现。

<a id="4-present"></a>
## 4. 展示

展示讲解者的输出。可以为清晰度或对话背景做轻微修改，不要大幅重写。

<a id="output-format"></a>
## 输出格式

按 `references/explainer-prompt.md` 定义的章节编写说明，删除不适用的部分：概览、关键概念、运行流程、文件位置、注意事项。
