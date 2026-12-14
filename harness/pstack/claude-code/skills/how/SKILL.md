---
name: how
description: "用于“X 如何工作”、改动前的代码讲解，以及位置、职责归属和分层问题，例如“这应该放在哪里”、“哪个包负责它”、“这是正确的层吗”。解释子系统架构、运行时流程，帮助建立入门理解。动机问题使用 why。"
disable-model-invocation: true
---

<a id="how"></a>
# 运行原理

在 Claude Code 中，每个会话执行本技能前，先读一次 [Claude Code 适配说明](../../docs/harness/claude-code.md)。该说明将 pstack 技能中的 Cursor 名称映射为 Claude Code 名称。

探索代码库，回答“X 如何工作”。

范围含糊时，说明你的理解并开始探索。用户可以调整方向。

<a id="1-explain"></a>
## 1. 解释

启动一个 Task 子代理，设置 `subagent_type: generalPurpose` 和 `readonly: true`，一次完成探索和解释。交给它用户的问题和以下简报。

> 为资深工程师撰写架构说明。探索代码库，让不熟悉这一领域的资深工程师读后能清楚理解架构，有信心直接上手。你只有代码库的只读权限。

<a id="2-present"></a>
## 2. 呈现

呈现子代理的输出。可为清晰或补充对话背景略作编辑，不要大幅重写。
