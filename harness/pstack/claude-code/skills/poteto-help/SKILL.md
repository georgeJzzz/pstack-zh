---
name: poteto-help
description: 帮助用户配置 pstack、使用 /poteto-mode，并为任务选择技能、操作手册或原则。输入 /poteto-help 并附上问题。
disable-model-invocation: true
---

<a id="poteto-help"></a>
# Poteto 使用帮助

在 Claude Code 中，每个会话执行本技能前，先读一次 [Claude Code 适配说明](../../docs/harness/claude-code.md)。该说明将 pstack 技能中的 Cursor 名称映射为 Claude Code 名称。

回答用户关于 pstack 的问题，给出可以直接发送的提示词，并链接到答案来源文件。用户问使用方法时，不要开始执行任务。pstack 运行会消耗实际 token，应由用户决定何时发送提示词。

“用 pstack 修复这个 bug”之类的工作请求不是求助问题。读取 [`poteto-mode`](../poteto-mode/SKILL.md)，按它的流程完成工作，并提醒一次：自定义模式能让它持续生效。

本文件将问题映射到保存答案的技能和指南。细节以目标文件为准。引用前先读取目标文件；若与本映射不一致，以目标文件为准。这里的链接指向已安装插件内部，用户可能打不开，因此应提供公开版本：在 `https://github.com/cursor/plugins/blob/main/pstack/` 后追加文件路径。

<a id="find-out-what-they-need"></a>
## 判断用户需要什么

根据消息和对话推断需求。用户已说明场景，例如“哪个技能能审查 PR？”，直接进入对应部分。仍不清楚时，只问一个多选项问题，提供以下选项，再仅回答用户选择的部分：

- 完成配置
- 用 `/poteto-mode` 开始任务
- 为场景选择技能
- 纠正运行中的问题
- 定制自己的 pstack

检查会影响答案的状态，只在确实影响答案时提及：

- 没有 `~/.cursor/rules/pstack-models.mdc`，表示此用户尚未运行 `/setup-pstack`，各角色使用默认模型。
- 项目没有 `verify-*` 技能或其他应用验证工具，表示代理无法通过脚本操作应用。问题涉及证明改动有效时，提及 `/create-verification-skill`。
- 项目没有形式化验证技能，表示测试覆盖之外的性质未得到验证。问题涉及竞态、不变量或测试罕见覆盖的情况时，提及 `/create-formal-verification-skill`。若已有技能，但其覆盖代码在记录的最后同步提交之后发生变化，且问题涉及该代码，则提及 `/maintain-formal-verification-skill`。

模型规则缺失且影响答案时，询问用户是否现在为各角色选择模型和推理预算。以下情况会影响答案：用户初次使用、问题涉及配置或成本，或答案取决于运行的模型。每个会话最多问一次。需求也不清楚时，将两个问题一起问。提供两个选择：

- 现在配置：给出 `/setup-pstack` 供用户输入，同时回答当前问题。
- 稍后配置：回答当前问题，并补充一行说明，运行 `/setup-pstack` 前各角色均使用默认模型。

<a id="get-set-up"></a>
## 完成配置

1. 在聊天中运行 `/add-plugin pstack`，或从侧栏的 Customize 安装。
2. 运行 [`/setup-pstack`](../setup-pstack/SKILL.md)。它询问推理预算，为各角色配置模型并写入规则。规则对新会话生效。随后分别询问一次是否为项目生成行为验证技能和形式化验证技能，已有的则不再询问。
3. 用 `/poteto-mode` 开始真实任务，写明目标和可判定通过或失败的完成检查。

安装本身不会改变行为，直到用户调用技能。只有 `/setup-pstack` 会根据用户的自然语言自动加载。细节见 [README](../../README.md) 和[指南第 1 页](../../docs/guide/01-setup.md)。按 [`references/prompting.md`](references/prompting.md) 的方法，提出帮助用户拟定第一个提示词。

用户关心成本时，说明 token 用在哪里，以及如何减少消耗。pstack 会额外消耗 token 来运行子代理和审查组。重新运行 `/setup-pstack`，选择较小预算或较便宜的模型。角色设为 `auto` 或 `inherit-parent` 时使用当前会话模型；会话使用 Auto 或较便宜模型时，这样能减少消耗。缩短审查组列表也会减少子代理，每个列表项对应一个代理。将 `/poteto-mode` 留给需要严谨处理的工作。

pstack 为 Cursor 设计，也可在 Claude Code 中安装：先运行 `/plugin marketplace add cursor/plugins`，再运行 `/plugin install pstack@cursor-plugins`。在 Claude Code 中，每个命令都需加 `pstack:` 前缀，例如 `/pstack:poteto-mode`。[Claude Code 适配说明](../../docs/harness/claude-code.md) 提供 Cursor 名称映射。依赖 Bugbot 或 Automations 等 Cursor 专有功能的步骤会被跳过，并附上一行说明。

其他工具也能读取这些技能，因为它们使用 Agent Skills 格式。但 `/poteto-mode`、`/how`、`/teach` 等部分工作流技能会启动按角色配置模型的 Cursor 子代理，自定义模式和 `/loop` 也是 Cursor 功能，所以这些部分在其他工具中可能无法运行。

<a id="start-a-task-with-poteto-mode"></a>
## 用 `/poteto-mode` 开始任务

`/poteto-mode` 为任务匹配操作手册，将步骤复制到待办清单，再按需调用其他技能。好的提示词说明目标和完成标准，不枚举技能，因为手写顺序往往会遗漏或打乱操作手册保留的步骤。协助拟定提示词前，先读 [`references/prompting.md`](references/prompting.md)。示例见[指南第 2 页](../../docs/guide/02-poteto-mode.md)。

`/poteto-mode` 是否持续生效取决于启动方式：

- 在 `/poteto-mode` 上按 Enter，仅将技能附加到一条消息；随着对话推进，它会逐渐淡出上下文。
- Mac 按 Option+Enter、Windows 按 Alt+Enter，或在技能条目中选择 Use as Mode，会将其设为自定义模式。退出前，每一轮都保留在上下文中，但不干预闲聊轮次。
- Cursor 文档列出自定义模式支持 Agents Window 和 CLI。其他位置应在每个新任务开始时输入 `/poteto-mode`。

涉及这一问题时，链接到 [Cursor 技能文档](https://cursor.com/docs/skills)。会话中说“新任务”（new task）会让模式重新匹配操作手册。`/poteto-mode` 已使用 `poteto-agent` 启动各步骤的子代理。若你自己启动的子代理也需要相同风格，使用 `subagent_type: "poteto-agent"`。

<a id="pick-a-skill"></a>
## 选择技能

默认推荐 `/poteto-mode`，它会按步骤调用大多数其他技能。用户希望比操作手册多做或少做某项工作时，再直接指定技能。推荐前先读技能，并给出一个示例提示词。

| 用户想要 | 技能 |
|---|---|
| 严谨完成任何非简单任务 | [`/poteto-mode`](../poteto-mode/SKILL.md) |
| 动手前确认代理理解目标和问题 | [`/in-your-own-words`](../in-your-own-words/SKILL.md) |
| 发送前深化提示词：补充专业人士会加的要求、原始材料、方法和外部验证。只返回提示词，不执行任务 | [`/sharpen`](../sharpen/SKILL.md) |
| 学习描述需求的专业术语，借鉴邻近领域用语，逐一核实来源并重写描述 | [`/reframe`](../reframe/SKILL.md) |
| 了解代码当前如何工作，或新代码应放在哪里 | [`/how`](../how/SKILL.md) |
| 了解代码为何这样设计，或某个数字的来源 | [`/why`](../why/SKILL.md) |
| 用直白解释理解改动或子系统 | [`/teach`](../teach/SKILL.md) |
| 回顾自己近期在某主题上的工作 | [`/recall`](../recall/SKILL.md) |
| 用直白文字和小图了解上条消息后本会话的变化，并列全待决事项，让用户只看回复即可决定 | [`/ketchup`](../ketchup/SKILL.md) |
| 将 `/ketchup` 简报做成带字幕的幻灯短视频，待决事项用文字放在下方 | [`/ketchup-video`](../ketchup-video/SKILL.md) |
| 了解小 diff 可能破坏的外部行为 | [`/blast-radius`](../blast-radius/SKILL.md) |
| 编写跨函数边界的代码前，确定类型和模块结构 | [`/architect`](../architect/SKILL.md) |
| 对同一任务获取多种方案，并组合最好的部分 | [`/arena`](../arena/SKILL.md) |
| 让云代理分工并行检查，或让多个执行者竞赛 | [`/swarm`](../swarm/SKILL.md) |
| 让不同模型审查 diff 并尝试找出故障 | [`/interrogate`](../interrogate/SKILL.md) |
| 存在低成本本地测试时，先测试再修 bug | [`/tdd`](../tdd/SKILL.md) |
| 对 `.ts` 或 `.tsx` 工作应用 TypeScript 规则 | [`/typescript-best-practices`](../typescript-best-practices/SKILL.md) |
| 由未参与编写的审查者在审查前清理注释 | [`/no-comments`](../no-comments/SKILL.md) |
| 去掉文字中的 AI 文风 | [`/unslop`](../unslop/SKILL.md) |
| 按规范撰写文档、RFC、README、PR 描述或提交消息 | [`/technical-writing`](../technical-writing/SKILL.md) |
| 用日常语言重述上一条回复 | [`/bro`](../bro/SKILL.md) |
| 让代理能通过脚本操作应用并证明行为正确 | [`/create-verification-skill`](../create-verification-skill/SKILL.md) |
| 使验证技能及功能图谱重新与应用一致 | [`/maintain-verification-skill`](../maintain-verification-skill/SKILL.md) |
| 形式化验证竞态、不变量或测试罕见覆盖的性质 | [`/create-formal-verification-skill`](../create-formal-verification-skill/SKILL.md) |
| 代码变化后同步形式化验证，并判断失败来自验证过时还是代码缺陷 | [`/maintain-formal-verification-skill`](../maintain-formal-verification-skill/SKILL.md) |
| 用 Mermaid 展示 TLA+ 模型或 Lean 4 证明，给出到达违规或证明缺口的最短路径 | [`/statechart`](../statechart/SKILL.md) |
| 报告或依据性能数字行动前，先核实它 | [`/benchmark-checklist`](../benchmark-checklist/SKILL.md) |
| 处理大型、跨模块或离开后再审查的改动 | [`/figure-it-out`](../figure-it-out/SKILL.md) |
| 运行中保留决策日志，事后审查 | [`/show-me-your-work`](../show-me-your-work/SKILL.md) |
| 为各角色选择模型和推理预算 | [`/setup-pstack`](../setup-pstack/SKILL.md) |
| 将自己的工作习惯变成个人模式技能 | [`/automate-me`](../automate-me/SKILL.md) |
| 将已完成任务的经验转为技能修改 | [`/reflect`](../reflect/SKILL.md) |
| 防止代理在仓库里反复犯相同错误 | [`/correct`](../correct/SKILL.md) |
| 审查代理指令，用代码和检查落实规则，通过盲测消融精简其余文字 | [`/no-prose`](../no-prose/SKILL.md) |
| 创建通过按钮调用 webhook 唤醒 Grok Bot 的页面 | [`/make-bot-ui`](../make-bot-ui/SKILL.md) |
| 了解 pstack 的使用方式 | `/poteto-help` |

若相邻技能目录未列在表中，读取其 frontmatter，根据 description 路由。`principle-*` 目录见下方原则部分。

容易混淆的选择：

- `/how` 解释代码做什么，`/why` 解释原因，`/teach` 运行其中一个或两个，再用直白语言讲清结果。
- `/arena` 给每个执行者相同任务说明，整合最佳部分；`/swarm` 将任务拆分或组织竞赛，返回一份报告。
- `/interrogate` 审查 diff；`/blast-radius` 查找 diff 外的破坏，并证明改动安全所依赖的关键事实。
- `/recall` 跨近期会话重建上下文；`/ketchup` 只覆盖本会话中用户上一条消息后的变化。恢复特定会话或分支，应使用接续会话操作手册。
- `/figure-it-out` 设计一次严谨的执行流程；自主运行操作手册将单个任务推进到完成条件。
- `/correct` 从代理反复犯的错误入手，固化修正。`/no-prose` 自上而下审计现有文档、规则和技能，删除盲测消融中未达标的文字。

以下内容不属于 pstack：

- `/deslop`、`control-cli`、`control-ui` 来自 `cursor-team-kit` 插件。
- `/loop` 和 `/create-skill` 是 Cursor 内置功能。
- pstack 没有 `/orchestrate` 技能。斜杠菜单中若有 `/orchestrate`，它来自其他插件。

<a id="playbooks-and-principles"></a>
## 操作手册和原则

操作手册是 `/poteto-mode` 内部的步骤清单，不是技能，没有独立斜杠命令。在 `/poteto-mode` 中描述任务就会自动选择手册，也可以直接用以下说法指定：

- “跟进这个 PR”（babysit this pr）或“看看 PR 123”（check on pr 123）运行 Babysit。它将 PR 推进到可合并状态后停止。只有用户要求 merge、land 或 ship 时才合并。
- “合并这组依赖 PR”（land the stack）运行 Shipping。
- “接手这个分支”（take over this branch）运行 Session pickup。
- “安全暂停”（pause safely）运行 Pause safely。
- “全自动处理这个队列”（full autopilot on this queue）运行 Autopilot-full。“自动处理，但不要合并”（autopilot, don't merge）运行 Autopilot-stack。
- “运行评估操作手册”（run the eval playbook）运行 Eval。

不使用 `/poteto-mode` 时，“跟进这个 PR”之类的表达可能触发 Cursor 自带的同类技能。[`poteto-mode`](../poteto-mode/SKILL.md) 的操作手册部分列出全部手册。[指南第 6 页](../../docs/guide/06-verify-and-ship.md) 介绍创建、跟进和合并 PR。

pstack 没有独立规划技能，Cursor 的计划模式可以与它配合。跨多个阶段或依赖 PR 的工作，要求 `/poteto-mode` 制定计划会运行[多阶段计划操作手册](../poteto-mode/playbooks/multi-phase-plan.md)，只写计划、不实现。对于设计问题，原型操作手册或 `/architect` 会先通过代码确定方案。

原则是每个只含一条规则的技能，`/poteto-mode` 会读取并在回复中引用。用户很少直接调用它们，而是用名称纠偏，例如“应用 prove it works，给我看真实输出”。输入 `/principle-<name>` 仍能按需加载。[指南第 8 页](../../docs/guide/08-principles.md) 列出了全部原则。

<a id="fix-a-run-that-went-wrong"></a>
## 纠正运行中的问题

| 症状 | 处理方式 |
|---|---|
| 几轮后模式不再生效 | 之前用 Enter 启动了。改为自定义模式，或每个任务开始时输入 `/poteto-mode`。 |
| 问题被当成上一任务的下一步 | 明确说“新任务”，或说明本轮不需要该模式。 |
| 新选的模型没有生效 | `/setup-pstack` 的规则对新会话生效。新开一个会话。 |
| 运行成本高于预期 | 参见“完成配置”中的成本说明。 |
| 技能没有自动加载 | 只有 `/setup-pstack` 根据用户自然语言加载。其余技能由用户明确输入或由 `/poteto-mode` 调用，且后者不会调用所有技能。 |
| 并行代理互相覆盖文件 | 每个代理使用独立 worktree，或改用各自拥有独立机器的云代理。 |
| 通宵运行一直在忙，却没有完成结果 | `/loop` 需要可判定通过或失败的检查，不是时长。见[指南第 7 页](../../docs/guide/07-overnight.md)。 |
| 回复仅凭构建通过就宣称成功 | 要求真实命令、操作流程、存储值或性能记录。这就是 prove-it-works 原则。 |

运行偏离时，参考 [`references/prompting.md`](references/prompting.md) 的一句话纠偏方法。更多误区和可复制示例见[指南第 10 页](../../docs/guide/10-recipes-and-pitfalls.md)。

<a id="make-pstack-my-own"></a>
## 定制自己的 pstack

- [`/automate-me`](../automate-me/SKILL.md) 根据用户自身历史起草个人模式技能，与 `/poteto-mode` 并用。
- 会话结束后运行 [`/reflect`](../reflect/SKILL.md)，将经验转为供用户批准的技能修改。
- `/poteto-mode 为 <工作流> 编写技能` 运行编写技能操作手册。评估操作手册会对技能改动进行盲测。
- 在独立 PR 中修复行为有误的技能，不要混进发现问题时正在做的功能工作。

[指南第 9 页](../../docs/guide/09-make-it-yours.md) 介绍这些方法。

<a id="reply"></a>
## 回复

先给答案。最多用一个代码块给出示例提示词，合适时从 [`references/recipes.md`](references/recipes.md) 改写，再附上来源文件链接。除非用户要求完整介绍，否则保持简短。
