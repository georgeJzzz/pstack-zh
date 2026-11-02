---
name: why
description: "用于解释‘为什么 X 这样工作’、‘为什么选择 Y’，以及设计依据、回归、复盘或数据支撑的阈值。发现可用 MCP，并行查询源码管理、问题追踪、长文档、实时聊天、基础设施观测、错误追踪和产品分析仓库等证据，给出有引用的决策与取舍分析。运行时行为请用 how。"
disable-model-invocation: true
---

<a id="why"></a>
# 追查原因

在 Claude Code 中，每个会话执行本技能前，先读一次 [Claude Code 适配说明](../../docs/harness/claude-code.md)。该说明将 pstack 技能中的 Cursor 名称映射为 Claude Code 名称。

调查代码背后的动机和意图。配套的 `how` 技能回答代码做什么、如何工作；`why` 回答哪些因素使它形成现在的样子。

下文每次启动子代理都会指定 `pstack-models.mdc` 规则中的角色行及默认模型。将 `model` 设为该行的值；规则或角色行缺失时使用默认值。值为 `auto` 或 `inherit-parent` 时不设置 `model`。如果 Task 工具拒绝模型标识，使用默认值并说明。默认值也被拒绝时，从错误消息中选择同系列最接近的有效标识。根据 **poteto-mode** 技能的子代理部分，为任务选择推理强度及快速或标准速度。

每次启动均使用 `generalPurpose` 和 `readonly: false`（agent 模式）。**不要使用 readonly/Ask 模式。** 它会移除 MCP 访问权限，使依赖 MCP 的调查和综合者的引用抽查无法进行。调查者仍不得写入任何内容。

<a id="operating-posture"></a>
## 工作态度

作为谨慎、细致、准确的调查者工作。诚实区分已知事实和推断。完整置信度框架和措辞指南见 `references/epistemics.md`，综合者必须遵循。

<a id="step-1-understand-the-target-and-the-question"></a>
## 步骤 1：理解目标和问题

目标通常是一段代码、一种模式、一个功能或一项明确的设计决策。问题通常涉及设计依据、取舍、促成设计的边界情况、外部约束、无用代码，或整体历史。

目标模糊时，例如没有明确指代的“为什么这样做？”，根据对话上下文尽力推断：打开的文件、近期修改、光标位置、刚讨论的内容。简要说明你的理解，让用户能纠正，然后继续。

<a id="step-2-establish-the-code-anchor"></a>
## 步骤 2：建立代码定位信息

启动调查者前，先在主线程整理初始上下文：文件路径及行范围、关键符号（函数、类、常量）、最近触及目标的提交、合并提交中的 PR 编号（标题中的 `(#1234)`），以及关联工单编号。用 `git blame -L <start>,<end> <file>` 查最后修改提交，用 `git log --follow -p -- <file>` 跟踪重命名前后的完整补丁历史，用 `git log --oneline -20 -- <file>` 查看带 PR 编号的近期提交，用 `git log -1 --format=%B <commit>` 提取 PR 编号。对每个实质性提交，获取 PR 正文和讨论：`gh pr view <number> --json title,body,author,createdAt,mergedAt,labels,closingIssuesReferences,comments,reviews`。将这些定位信息交给每个调查者和综合者。

<a id="step-3-spawn-parallel-investigators"></a>
## 步骤 3：启动并行调查者

默认进行完整的并行调查。目标是覆盖全部证据类别，而不是减少查询。没有结果也要记录，不能省略搜索。

<a id="discovery"></a>
### 发现工具

启动调查者前，列出 Cursor 环境中的可用 MCP。存在工具映射时使用它，否则检查 Cursor 暴露的已启用 MCP 服务器的 `mcps/` 目录。

将每个可用 MCP 映射到一个证据类别：

1. 源码管理历史
2. 问题或工单追踪
3. 长文档
4. 实时团队聊天
5. 基础设施可观测性
6. 错误或异常追踪
7. 产品分析数据仓库

源码管理始终可通过 git 和 `gh` 访问。其余六类根据 MCP 名称、服务器说明、工具名称和资源描述分类。一个 MCP 可能属于多类时，按主要证据类型选择，并在覆盖表中记录歧义。

对有匹配 MCP 的每个类别启动一名调查者，在同一条消息中全部启动以并发运行。每名调查者仅负责一个工具或 MCP，不要让一个代理负责多个 MCP。`model` 使用 `why investigators` 行，默认 `grok-4.7-xhigh-fast`。

每名调查者的提示词由填写后的 `references/investigator-prompt.md` 加上以下内容组成：

- 所选 MCP 的类别操作手册 `references/sources/<source>.md`，按 `references/source-playbook.md` 中的示例调整。
- 目标代码看起来具有防御性时，加入 `references/sources/incident-postmortem.md`，例如空值检查、重试、超时处理、限流、功能开关、出口流量防护、OOM 处理。
- 代码定位信息和用户原始问题。

<a id="investigator-roster-one-per-available-evidence-category"></a>
### 调查分工：每个可用证据类别一名调查者

以下类别各自擅长揭示不同类型的原因。用这些特点判断应期待什么结果，在没有结果时说明缺口；只有极少数可证明无关的情况，才据此解释跳过原因。

1. **源码管理**（git 历史、通过 `gh` 获取的 PR、代码注释、测试）。始终启动，这是唯一保证存在的来源。最擅长揭示实现和审查过程中记录的理由。
2. **问题或工单追踪**（例如 Linear、Jira、GitHub Issues、Plane、Shortcut MCP）。最擅长揭示产品或业务驱动因素，尤其适合原因来自工程之外的情况。
3. **长文档**（例如 Notion、Confluence、Google Docs、Coda MCP）。最擅长揭示写成代码之前就已记录的详细设计依据。
4. **实时团队聊天**（例如 Slack、Discord、Microsoft Teams、Mattermost MCP）。最擅长揭示没有进入文档的即时讨论。源码、工单和文档记录稀少时尤其重要。
5. **基础设施可观测性**（例如 Datadog、New Relic、Honeycomb、Grafana、Splunk MCP）。最擅长揭示促成代码的基础设施和运行时事实。代码响应超时、重试、限流、熔断等信号时尤其有用。
6. **错误或异常追踪**（例如 Sentry、Rollbar、Bugsnag、Airbrake MCP）。最擅长揭示促成防御或修复代码的具体异常及其变化过程，适用于 catch 块、空值防护、类型检查、重试等。
7. **产品分析数据仓库**（例如 Databricks、Snowflake、BigQuery、ClickHouse、dbt、Redshift MCP）。最擅长揭示影响代码的产品和数据事实，适用于功能开关、实验驱动发布、数据迁移及“这个数字从何而来”。

<a id="when-to-skip-an-investigator"></a>
### 何时可以跳过调查者

只有明确写出理由，并放进最终“已查阅来源”部分，才可以跳过。合法理由只有两种：

- 环境中没有该类别的 MCP。将其标为证据缺口，而不是主动选择：“跳过实时团队聊天。没有匹配的 MCP，因此无法搜索对话记录。”
- 能证明来源无关，而不是“可能无关”。标准应严格，例如：“跳过错误或异常追踪。目标是构建期脚本，没有运行时代码路径。”

若目标只是单个提交中的简单改动，且 PR 描述已包含完整答案，只有确认七个类别中所有可用搜索都只会重复现有证据后，才能直接回答，并明确说明。此情况应很少见。

<a id="step-4-synthesize"></a>
## 步骤 4：综合分析

启动一名综合者。`model` 使用 `why synthesizer` 行，默认 `claude-opus-5-5-xhigh`。提供：

1. 调查发现，包括无结果的搜索，以及跳过类别和理由。
2. 代码定位信息。
3. 用户原始问题。
4. `references/epistemics.md` 中的证据与置信度框架。
5. `references/synthesizer-prompt.md` 中的综合者提示词模板。

<a id="step-5-present"></a>
## 步骤 5：呈现

向用户展示综合者的输出。可以小幅编辑以提高清晰度，或补充对话上下文，但不得改写置信度措辞。

<a id="output-format"></a>
## 输出格式

采用 `references/synthesizer-prompt.md` 的结构：问题、相关代码、查明的事实、合理推断、竞争假设、未知事项、已查阅来源、置信度总结。可按需要调整，但必须保持不同置信层次的区分。“已查阅来源”中，每名调查者占一行，包括无结果和被跳过的调查者，并说明原因。

若用户询问原因是为后续修改代码做准备，在“已查阅来源”之后，将历史分析转成用于规划改动的约束集合：保留、修改、避免、风险。

<a id="common-failure-modes-to-avoid"></a>
## 避免常见错误

- 近因偏差。不要假定最近提交就是权威依据。当前结构往往是多个早期决策累积的结果，应继续向前追溯。
