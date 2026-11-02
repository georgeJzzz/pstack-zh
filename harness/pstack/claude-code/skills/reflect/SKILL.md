---
name: reflect
description: 针对当前对话记录并行启动三位审查子代理，提炼经验，并将每项经验落实为对现有技能的具体编辑。用户说 reflect 时使用。
disable-model-invocation: true
---

<a id="reflect"></a>
# 反思

在 Claude Code 中，每个会话执行本技能前，先读一次 [Claude Code 适配说明](../../docs/harness/claude-code.md)。该说明将 pstack 技能中的 Cursor 名称映射为 Claude Code 名称。

从当前对话挖掘持久经验，再转化为技能编辑。

用户说“reflect”或“/reflect”时调用。对话琐碎、离题，或已有技能覆盖且父代理正确遵循时跳过。一次性情况不算经验。

<a id="1-locate-the-active-transcript"></a>
## 1. 定位当前对话记录

并行分发前，在系统提示词指定的 `agent-transcripts/` 目录找到本对话记录。不要通配搜索 `~/.cursor/projects/*/`，那会跨工作区读取无关项目私密聊天。

```bash
ls -t <agent-transcripts>/*.jsonl <agent-transcripts>/*/*.jsonl <agent-transcripts>/*/subagents/*.jsonl 2>/dev/null | head -10
```

这覆盖旧版扁平（`<id>.jsonl`）、当前嵌套（`<id>/<id>.jsonl`）和子代理（`<parent>/subagents/<child>.jsonl`）布局。逐候选读取首行 JSONL，选择其 `message.content[0].text` 包含本对话开头用户提示词的文件。没有匹配时，改传简洁会话摘要。

<a id="2-spawn-three-reviewers-in-parallel"></a>
## 2. 并行启动三位审查者

一条消息、三次 `Task` 调用，使用 `subagent_type: generalPurpose` 和代理模式（`readonly: false`）。审查者需要 MCP 权限查阅对话引用的工单、聊天线程和可观测性跟踪，readonly 会移除 MCP。

每位审查者和综合者都有 `pstack-models.mdc` 规则中的角色行和默认值。将 `model` 设为该行值，规则或行缺失时用默认值。值为 `auto` 或 `inherit-parent` 时不设置 `model`。Task 拒绝某标识时，用默认值并说明；默认值也被拒绝时，使用错误消息中同家族最接近的有效标识。按 **poteto-mode** 技能“子代理”部分选择推理级别及 fast 或标准速度。

| 视角 | 角色行 | 默认 `model` | 提示词模板 |
|---|---|---|---|
| 判断 | `reflect judgment, divergent, synthesizer` | `claude-opus-5-5-xhigh` | `references/judgment-reviewer.md` |
| 工具 | `reflect tooling` | `grok-4.7-xhigh-fast` | `references/tooling-reviewer.md` |
| 发散 | `reflect judgment, divergent, synthesizer` | `claude-opus-5-5-xhigh` | `references/divergent-reviewer.md` |

原样传递各模板，在标记处替换对话路径或摘要。审查者在 `Task` 响应正文返回发现。

<a id="3-synthesize"></a>
## 3. 综合

一次 `Task` 调用，`subagent_type: generalPurpose`，`model` 取 `reflect judgment, divergent, synthesizer` 行（默认 `claude-opus-5-5-xhigh`），代理模式（`readonly: false`）。它通过 MCP 抽查引用，readonly 会移除 MCP。原样传递 `references/synthesizer.md`，在标记处内嵌每位审查者完整输出。它返回 Accepted／Rejected／Backlog（接受／拒绝／待办）列表。

<a id="4-structural-enforcement-check"></a>
## 4. 检查结构性约束

Accepted 中，若某项用 lint 规则、脚本、元数据标志或运行时检查能更可靠地强制执行，则移到 Backlog。参见 **encode-lessons-in-structure** 原则技能。

<a id="5-apply"></a>
## 5. 应用

展示综合者完整 Accepted／Rejected／Backlog 输出，获得明确批准后才应用 Accepted 编辑。用户选择子集，也可以改路由。技能改动影响组织未来所有代理，不得自动应用。

无需等待，将每个 Backlog 项提交团队开发体验或待办跟踪器。只有 Accepted 列表等待批准。

绝不编辑 `plugins/cache/` 下的技能。批准前展示目标位置：`.cursor/skills/<skill>/` 或 `~/.cursor/skills/<skill>/`。批准后将技能文件夹复制到该位置，编辑副本。绝不创建 PR 或推送。

严格遵循每个获批行的 Routing：

- 简单现有技能编辑（一行列表项、收紧一句话、纠正过时事实）：父代理直接做。
- 实质性现有技能编辑（新章节、新模式表、超过约 10 行）：交给 Cursor 内置 `create-skill` 技能，执行起草／测试／迭代循环。
- `tune description: <skill path>`（技能存在却未按需触发）：交给 `create-skill`，运行描述优化循环。
- `new skill via create-skill: <kebab-name>`：交给 `create-skill` 创建，不临时自创形态。

环境有 SKILL.md 验证器时，宣布完成前对每个修改技能运行。

<a id="6-summarize-for-the-user"></a>
## 6. 向用户总结

简短列表，不写前言：

- 已应用编辑：`<skill path>`。每项一行说明改动。
- 已创建技能：`<skill path>`。每项一行（应很少）。
- 已提交开发体验待办：`<issue title>`（`<tags>`）。每项一行。
- 已丢弃：每个被拒发现一行，附综合者理由。
