# pstack

我是 [poteto](https://x.com/poteto)。我不是总裁或 CEO，但曾在 Meta、Netflix 和 Cursor 处理过数百万行代码。我也是 React 核心团队成员，参与构建和维护 React Compiler。

越来越多人觉得 AI 产出了太多粗制滥造的代码，我也这么认为。我不想像二十个只图快的人组成的团队那样交付。只有产量、没有质量，不是我的目标。想做得快，就先钻得深。

**pstack 是我的答案。** 这些就是我每天在 Cursor 交付高质量代码时使用的技能，让 Cursor 像真正的工程团队一样工作。目标不是增加代码行数，恰恰相反，pstack 帮你写更少、质量更高的代码。

**pstack 让你放心并行。** 当你能让一个代理深入工作，并相信它会写出优质、可验证的代码时，才能放心扩大并行规模。用 `poteto-mode` 启动多个代理，让它们按严谨的工程原则完成工作。

**Cursor 让你结合各家模型的优势。** 每个前沿模型都有长短处。pstack 可以搭配任何模型。我的许多技能也采用多模型工作流，发挥各自的优势。

欢迎 fork、改进，做成适合自己的版本，也欢迎提交 PR！

<a id="install"></a>
## 安装

```bash
/add-plugin pstack
```

在 Claude Code 中：

```bash
/plugin marketplace add cursor/plugins
/plugin install pstack@cursor-plugins
```

Claude Code 默认不自动更新第三方市场插件，因此 pstack 会停留在安装时的版本。要开启自动更新，运行 `/plugin`，打开 **marketplaces** 选项卡，选择 `cursor-plugins`，再选择 **enable auto-update**。要手动更新一次，运行 `claude plugin update pstack@cursor-plugins`。

Claude Code 会为插件命令和代理加前缀，因此 `/poteto-mode` 要写成 `/pstack:poteto-mode`。其他 Cursor 名称的转换见 [Claude Code 适配说明](./docs/harness/claude-code.md)。在 Claude Code 中，`/pstack:setup-pstack` 将模型选择写入 `~/.claude/rules/pstack-models.md`；需要 Bugbot、自动化等 Cursor 专有功能的步骤会被跳过，并附上一行说明。

Claude Code 从仓库根目录的 [`harness/pstack/`](https://github.com/cursor/plugins/tree/main/harness/pstack) 安装 pstack 的生成副本，其中包含本 README 和指南。修改 pstack 后，在仓库根目录运行 `node scripts/generate-pstack-harness-trees.mjs` 并提交生成结果。生成副本未同步时，CI 会失败。

<a id="get-started"></a>
## 开始使用

只需两步：

1. 运行 [`/setup-pstack`](./skills/setup-pstack/SKILL.md)，选择推理预算和模型。
2. 需要严谨处理任务时，使用 [`/poteto-mode`](./skills/poteto-mode/SKILL.md)。

初次使用？[pstack 指南](./docs/guide/README.md) 带你完成第一个真实任务，涵盖设置、提示词、验证和通宵运行。遇到困难，或不知道该选哪个技能？问 [`/poteto-help`](./skills/poteto-help/SKILL.md)。

其余技能由主模式按需调用。默认将代码（功能、重构、缺陷修复、性能、指标优化）、文字和判断交给 Opus 5.5，推理级别为 xhigh，所有角色最高为 xhigh。审查组以外，仅在你点名或 Opus 5.5 对同一简报连续两次失败时使用 Fable 5.2。默认审查组为 Fable 5.2、Opus 5.5 和 Gemini 4 Neon。可通过 [`/setup-pstack`](./skills/setup-pstack/SKILL.md) 调整。

<a id="usage"></a>
## 用法

开始任务时使用 [`/poteto-mode`](./skills/poteto-mode/SKILL.md)。它读取请求，选择操作手册，并在各步骤中调用所需技能。

输入任务前，先从 `/` 菜单选择 `/poteto-mode`，让 Cursor 将技能附加到消息中。

<a id="just-use-poteto-mode"></a>
### 从 [`/poteto-mode`](./skills/poteto-mode/SKILL.md) 开始

这是主要入口。每当我需要代理做严谨的工程工作时都会用它。它包含 22 份操作手册：

```text
/poteto-mode 这个 PR 有一个隐蔽的 bug，即使空闲时滚动位置也会每 750ms 偏移一次。
先复现，再修复并验证。
```

```text
/poteto-mode 我要睡了。即使 CI 偶发失败，也要把这组依赖 PR 推进到合并。
我希望明早全部合并完成。
```

<details>
<summary>全部 22 份操作手册</summary>

| 操作手册 | 适用场景 |
|---|---|
| [调查](./skills/poteto-mode/playbooks/investigation.md) | 只读问题：某功能如何工作、为何这样设计、结论是否可靠。 |
| [缺陷修复](./skills/poteto-mode/playbooks/bug-fix.md) | 复现缺陷，定位根因，用运行时证据验证修复。 |
| [性能优化](./skills/poteto-mode/playbooks/perf-issue.md) | 追踪已测出的性能问题，并相对基线改进。 |
| [持续指标优化](./skills/poteto-mode/playbooks/hillclimb.md) | 围绕目标持续、科学地改善单个指标，循环提出假设、前后测量，每次接受的改进单独提交。 |
| [运行时取证](./skills/poteto-mode/playbooks/runtime-forensics.md) | 通过观测数据诊断运行中的症状，例如泄漏、空闲时 CPU 忙转或界面异常。 |
| [性能记录取证](./skills/poteto-mode/playbooks/trace-forensics.md) | 分析已捕获的 cpuprofile、trace、spindump、堆快照等性能记录。 |
| [功能开发](./skills/poteto-mode/playbooks/feature.md) | 从明确的数据结构出发，实现新增或变更的行为。 |
| [重构](./skills/poteto-mode/playbooks/refactoring.md) | 保持行为不变，调整结构。 |
| [原型](./skills/poteto-mode/playbooks/prototype.md) | 用可丢弃的原型低成本作出设计或行为决策，或通过观察解决需要实证的问题。 |
| [视觉一致性](./skills/poteto-mode/playbooks/visual-parity.md) | 让两个实现的 UI 达到像素级一致。 |
| [编写技能](./skills/poteto-mode/playbooks/authoring-a-skill.md) | 编写或编辑 SKILL.md。 |
| [评估](./skills/poteto-mode/playbooks/eval.md) | 用盲测检验技能或提示词修改对代理行为的影响。 |
| [跟进 PR](./skills/poteto-mode/playbooks/babysit.md) | 处理冲突、审查讨论和 CI，让单个 PR 或依赖 PR 栈达到可合并状态。 |
| [交付](./skills/poteto-mode/playbooks/shipping.md) | 独立验证检查通过的 PR 栈，再自底向上合并连续通过验证的部分。默认使用 GitHub，可用时使用 Origin。 |
| [自主运行](./skills/poteto-mode/playbooks/autonomous-run.md) | 持续推进长任务直到完成。 |
| [autopilot-full](./skills/poteto-mode/playbooks/autopilot-full.md) | 每个独立 PR 由一个负责人推进到合并。并行代理验证每个代码就绪的分支头，补丁后续每次变化都重新检查。 |
| [autopilot-stack](./skills/poteto-mode/playbooks/autopilot-stack.md) | 与 autopilot-full 相同，但不合并。构建并验证 PR，交给操作者审查和合并；只有存在依赖时才将 PR 叠放在另一 PR 上。 |
| [接续会话](./skills/poteto-mode/playbooks/session-pickup.md) | 恢复或接手先前代理尚未完成的工作。 |
| [安全暂停](./skills/poteto-mode/playbooks/pause-safely.md) | 妥善暂停进行中的工作，便于稍后恢复。 |
| [多阶段计划](./skills/poteto-mode/playbooks/multi-phase-plan.md) | 跨多个阶段或多个依赖 PR 的工作。 |
| [清理 worktree](./skills/poteto-mode/playbooks/worktree-cleanup.md) | 在安全检查后清理已合并或废弃的 worktree 及过时的 iOS 模拟器，回收磁盘空间。 |
| [创建 PR](./skills/poteto-mode/playbooks/opening-a-pr.md) | 基于小而有序的提交创建可审查 PR，使用 Conventional Commits 标题和简报式正文。每份其他操作手册结束时都会调用。 |

</details>

调用后，它会：

1. 为任务匹配[操作手册](./skills/poteto-mode/playbooks/)，创建待办清单，并将手册步骤原样放在清单开头。
2. 按步骤调用其他技能。
3. 面向使用者和维护者撰写回复，去掉空泛的 AI 文风。

完整规则和操作手册见 [`skills/poteto-mode/SKILL.md`](./skills/poteto-mode/SKILL.md)。

要让 [`/poteto-mode`](./skills/poteto-mode/SKILL.md) 跨轮次持续生效，从 `/` 菜单选择后，按 Option+Enter（Mac）或 Alt+Enter（Windows），而不是 Enter。这样会进入[自定义模式](https://cursor.com/docs/skills#using-a-skill-as-a-custom-mode)，可在 Cursor 的 Agents Window 和 CLI 中使用。退出模式前，它会在每一轮保留在上下文中。普通 Enter 只将技能附加到一条消息。

[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 很适合搭配 Cursor 的 `/loop` 命令，让 Cursor 连续工作数小时，同时保持严谨。

<a id="skills"></a>
## 技能

[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 会在步骤需要时自动调用大部分技能，包括 `why`、`architect`、`arena`、`swarm`、`interrogate`、`unslop`、`no-comments`、`technical-writing`、`tdd` 和各项原则。需要直接调用时，可参考下表：

```text
/how 我们如何取消运行？查询每个待取消的运行时，是否存在 N+1 问题？
```

```text
/interrogate 审查这个 PR。
```

<details>
<summary>全部技能</summary>

| 技能 | 使用时机 |
|---|---|
| [`/poteto-mode`](./skills/poteto-mode/SKILL.md) | 所有非简单任务的默认入口。 |
| [`/poteto-help`](./skills/poteto-help/SKILL.md) | 初次使用 pstack，或不确定应选哪项技能、操作手册或原则。它了解目标、回答问题，并给出可直接输入的提示词。仅在明确输入 `/poteto-help` 时运行。 |
| [`/in-your-own-words`](./skills/in-your-own-words/SKILL.md) | 希望代理先复述目标和问题再动手。仅在明确输入 `/in-your-own-words` 时运行。 |
| [`/sharpen`](./skills/sharpen/SKILL.md) | 发送提示词前，想让要求更深入而非更庞杂。补充优秀专业人士会做的事、原始材料、方法与工具，以及外部验证方式。返回改写后的提示词，要求代理用原型验证能通过实验判定的选择，把产品和偏好决定留给你，不执行任务。仅在明确输入 `/sharpen` 时运行。 |
| [`/reframe`](./skills/reframe/SKILL.md) | 说不清要构建什么时，结合文件和原话区分两三种可能的问题及其迹象，选择最可能的一种。给出 8 到 12 个专业术语，按对实现的影响排序，关联原描述和已核验链接的项目。从两三个相邻领域借用术语，指出类比的局限，再重写描述。只在输入 `/reframe` 时运行。 |
| [`/how`](./skills/how/SKILL.md) | 想了解子系统如何工作。 |
| [`/why`](./skills/why/SKILL.md) | 查明设计原因。查阅引入及历次变更的提交和 PR 讨论，必要时补查其他来源。引用作者原话，标明推断及记录未回答的问题。 |
| [`/recall`](./skills/recall/SKILL.md) | 开始或恢复工作时，希望从自己的聊天历史和共享记录重建某主题的近期上下文，得到精简的现状简报。 |
| [`/ketchup`](./skills/ketchup/SKILL.md) | 想知道自上条消息以来发生了什么。用直白文字和小型图示说明，列全等待你决定的事项，让你只看回复就能作决定，必要时可以写长。 |
| [`/ketchup-video`](./skills/ketchup-video/SKILL.md) | 想把 `/ketchup` 简报做成带字幕的幻灯短视频，并在下方用文字列出待决事项。 |
| [`/blast-radius`](./skills/blast-radius/SKILL.md) | 改动看似很小，但想知道还可能破坏什么，并通过实际运行代码证明它安全所依赖的关键事实。 |
| [`/architect`](./skills/architect/SKILL.md) | 即将编写跨函数边界的代码，需要先确定调用方式、类型和模块结构。 |
| [`/arena`](./skills/arena/SKILL.md) | 想并行尝试同一任务的 N 种方案，再吸收各自优点。 |
| [`/swarm`](./skills/swarm/SKILL.md) | 想让 N 个执行者并行处理不同分工或竞赛方案，最后汇总一份报告。 |
| [`/interrogate`](./skills/interrogate/SKILL.md) | 已有 diff，希望不同模型尝试找出问题，只保留经实际运行证实的发现。 |
| [`/automate-me`](./skills/automate-me/SKILL.md) | 想根据自己真实的工作方式生成专属 `-mode` 技能。 |
| [`/make-bot-ui`](./skills/make-bot-ui/SKILL.md) | 想构建页面或仪表盘，通过按钮调用 webhook 唤醒 Grok Bot，包含发送方密钥交接和 Tailscale 配置。 |
| [`/setup-pstack`](./skills/setup-pstack/SKILL.md) | 想为 pstack 各角色选择模型。它会检测可用模型并写入配置规则。 |
| [`/reflect`](./skills/reflect/SKILL.md) | 长任务完成后，希望将可复用的方法记录为技能修改。 |
| [`/correct`](./skills/correct/SKILL.md) | 总在纠正代理的同类错误。它从历史中归纳错误类型，按架构、类型、lint 与 CI、测试、最后文档的顺序修复，并维护规则与执行机制的对应表。 |
| [`/no-prose`](./skills/no-prose/SKILL.md) | 精简代理读取的 Markdown。清点文档、规则和技能，用代码、类型、lint 或测试替代可执行的要求，删除失效文字和未通过盲测消融实验的内容。 |
| [`/teach`](./skills/teach/SKILL.md) | 想真正理解改动或子系统。结合 how 和 why，用逐步展开的图示串成易懂的解释。 |
| [`/tdd`](./skills/tdd/SKILL.md) | 修复缺陷且本地测试成本低。先写失败测试，再修复。 |
| [`/benchmark-checklist`](./skills/benchmark-checklist/SKILL.md) | 跑了基准测试或测出加速、退化，需要在报告或行动前审查限制因素、调优、错误、重复测量及端到端相关性。 |
| [`/no-comments`](./skills/no-comments/SKILL.md) | 审查前清理注释。启动 Comment Sicko，处理采纳的问题，并为注释声称的约束提出可执行表达方式。 |
| [`/typescript-best-practices`](./skills/typescript-best-practices/SKILL.md) | 阅读或编辑 TypeScript，将类型系统原则落实到语法。 |
| [`/figure-it-out`](./skills/figure-it-out/SKILL.md) | 现有操作手册都不合适，需要为任务设计严谨、可审计的流程。 |
| [`/show-me-your-work`](./skills/show-me-your-work/SKILL.md) | 想要可审查的决策记录，将决策写入可提交的 TSV。 |
| [`/create-verification-skill`](./skills/create-verification-skill/SKILL.md) | 项目还没有脚本化的行为验证方式。为任意语言或平台生成带功能图谱的项目级验证技能。 |
| [`/maintain-verification-skill`](./skills/maintain-verification-skill/SKILL.md) | 验证技能的功能图谱已与应用不符。先查源码，再实际运行一遍，最多提交一个只含已证实修正的 PR。 |
| [`/create-formal-verification-skill`](./skills/create-formal-verification-skill/SKILL.md) | 测试难以覆盖会破坏竞态、重试、状态机、解析器或不安全代码的情况。选择合适工具验证一项性质，并生成项目级技能供每次改动后复查。 |
| [`/maintain-formal-verification-skill`](./skills/maintain-formal-verification-skill/SKILL.md) | 形式化验证覆盖的代码已变化。更新模型、验证程序或性质，使其匹配代码并重新运行，区分验证本身过时与代码缺陷。 |
| [`/statechart`](./skills/statechart/SKILL.md) | 让负责人读懂行为或证明。把 TLA+ 模型或 Lean 4 证明画成图，标出违反规则的状态或尚未证明的缺口。 |
| [`/unslop`](./skills/unslop/SKILL.md) | 清理文字，去掉 AI 文风。 |
| [`/bro`](./skills/bro/SKILL.md) | 希望用不含术语的日常语言重述上一条消息。 |
| [`/technical-writing`](./skills/technical-writing/SKILL.md) | 为文档、RFC、README、PR 描述和提交消息应用分层写作规范：Diátaxis、Google 开发者风格、STE 和 Global English。 |

</details>

<a id="examples"></a>
### 示例

我通常在任务开始时输入 [`/poteto-mode`](./skills/poteto-mode/SKILL.md)，让它选择操作手册，再按步骤调用其他技能。少数技能也会直接使用。


<details>
<summary>全部示例</summary>

```text
缺陷修复： /poteto-mode 这个 PR 有隐蔽的 bug，空闲时滚动位置也会每 750ms 偏移。先复现，再修复并验证。
性能优化： /poteto-mode 已经做了虚拟化，大列表仍要一两秒才加载。采集 CPU trace 并解释原因。
功能开发： /poteto-mode 在功能开关后实现一个小功能，验证它确实有效。
原型比较： /poteto-mode 为 Markdown 渲染器做两个原型以便比较，每个原型交给一个代理。
多阶段任务： /poteto-mode 把这些技能作为插件开源。不要泄露内部信息，在临时目录工作，先展示依赖图。
通宵运行： /poteto-mode 我要睡了。即使 CI 偶发失败，也要推进整个 PR 栈，明早全部合并。
跟进 PR： /poteto-mode 看看 PR 123，还有什么没处理？
视觉一致： /poteto-mode 开启这个开关后行间距太大，第二张图才是正确的。复现并修到一致。
自行解决： /poteto-mode 我要离开。将同步存储的所有调用者迁移到新的异步存储，保持行为完全一致。我回来时要能相信已经做好。
理解行为： /how 我们如何取消运行？逐个查询待取消的运行时是否有 N+1 问题？
理解原因： /why 为什么还没有开启这个功能开关？
架构设计： 设计这套观测代码，让信号有效且没有误报。先 /architect。
方案比较： /arena 将我的提示词原样交给各方，我想比较它们与你的方案。
并行检查： /swarm 按各自的 check.sh 检查 packages/ 下每个包。每包一个执行者，汇总一份报告。
交叉审查： /interrogate 审查这个 PR。
测试驱动： /tdd 实现它。
文字清理： 去掉新改动中的 AI 文风，让文字更紧凑。
回顾经验： /reflect 这次花得太久。记录经验，让下一次不要重蹈覆辙。
纠正错误： /correct
精简文字： /no-prose
决策记录： /show-me-your-work 保留决策记录，方便我回来后审查。
定制模式： /automate-me
使用帮助： /poteto-help 审查这个分支该用哪个技能？
```

</details>

<a id="the-poteto-agent-and-comment-sicko-subagents"></a>
## `poteto-agent` 和 Comment Sicko 子代理

[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 在接收命令的会话中运行。该会话负责操作手册、待办清单和所有子代理启动。

pstack 还提供 [`subagent_type: "poteto-agent"`](./agents/poteto-agent.md)，作为运行期间委派代理的包装器。开始工作前，它会完整读取 `poteto-mode`，包括内嵌的原则索引。换成 `generalPurpose` 会跳过这一步，导致行为偏离。不要启动 `poteto-agent` 来执行操作手册本身。

[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 和 [`subagent_type: "poteto-agent"`](./agents/poteto-agent.md) 使用同一包装器。

pstack 也提供只读注释审查代理 [Comment Sicko](./agents/comment-sicko.md)，类型为 `subagent_type: "comment-sicko"`。通常通过 [`/no-comments`](./skills/no-comments/SKILL.md) 调用，不直接启动。

<a id="principles"></a>
## 原则

24 个短技能，每个对应一项原则。`poteto-mode` 内嵌索引，并在任务开始时读取。独立文件供其他技能按名称引用，也让索引能链接到完整规则。

<details>
<summary>全部 24 项原则</summary>

| 原则 | 分组 | 规则 |
|---|---|---|
| [laziness-protocol](./skills/principle-laziness-protocol/SKILL.md) | 核心 | 优先删除，用能解决问题的最小改动完成任务。 |
| [foundational-thinking](./skills/principle-foundational-thinking/SKILL.md) | 核心 | 写逻辑前先选好核心类型与数据结构，安排基础结构和功能开发顺序，弄清并发参与者共享什么。数据结构选对，后续代码自然清晰。 |
| [redesign-from-first-principles](./skills/principle-redesign-from-first-principles/SKILL.md) | 核心 | 把需求视为从第一天就存在的基础假设，重新设计，而不是事后拼接。 |
| [attack-the-premise](./skills/principle-attack-the-premise/SKILL.md) | 核心 | 两个或更多基于同一前提的修复未通过同一检查时，先写明并直接检验前提，再尝试下一个修复。 |
| [subtract-before-you-add](./skills/principle-subtract-before-you-add/SKILL.md) | 核心 | 先删掉无用内容、重复校验器和占位引用，再在更简单的基础上构建。 |
| [minimize-reader-load](./skills/principle-minimize-reader-load/SKILL.md) | 核心 | 统计问题到答案之间的层数，以及读者必须记住的隐含状态。合并只有一个调用者的包装层，缩小可变状态的作用域。 |
| [outcome-oriented-execution](./skills/principle-outcome-oriented-execution/SKILL.md) | 核心 | 对有明确阶段边界的重写和迁移，直接收敛到目标架构，不用临时兼容代码维持过渡状态。 |
| [experience-first](./skills/principle-experience-first/SKILL.md) | 核心 | 优先用户体验。宁可交付更少但打磨好的功能，也不要堆砌粗糙功能。 |
| [exhaust-the-design-space](./skills/principle-exhaust-the-design-space/SKILL.md) | 核心 | 确定方案前，做 2–3 个不同原型并排比较。 |
| [build-the-lever](./skills/principle-build-the-lever/SKILL.md) | 核心 | 对编辑、迁移、分析、检查等非简单工作，先构建执行或验证工作的工具，如 codemod、脚本、生成器或子代理技能。审查者应能重新运行该工具。 |
| [model-the-domain](./skills/principle-model-the-domain/SKILL.md) | 架构 | 用结构表达领域，而不是散落的条件分支。 |
| [boundary-discipline](./skills/principle-boundary-discipline/SKILL.md) | 架构 | 将防护集中在 CLI、配置、网络和外部 API 等系统边界；信任内部类型，将业务逻辑放在纯函数中。 |
| [type-system-discipline](./skills/principle-type-system-discipline/SKILL.md) | 架构 | 让非法状态无法表达，为带语义的基本类型加品牌标记，在边界解析外部数据，穷尽变体，从权威 schema 派生类型。 |
| [make-operations-idempotent](./skills/principle-make-operations-idempotent/SKILL.md) | 架构 | 不论之前执行到哪一步，都能收敛到同一最终状态。 |
| [migrate-callers-then-delete-legacy-apis](./skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) | 架构 | 在同一轮中迁移调用者并删除旧 API，不保留兼容层。 |
| [separate-before-serializing-shared-state](./skills/principle-separate-before-serializing-shared-state/SKILL.md) | 架构 | 先消除共享。只有单个共享写入者确实是不变量时，才从结构上串行化。 |
| [prove-it-works](./skills/principle-prove-it-works/SKILL.md) | 验证 | 完成任务、宣布结束前，验证真实产物：运行功能、读取实际值、检查 diff。不能用替代指标、自述或“能编译”作证明。 |
| [fix-root-causes](./skills/principle-fix-root-causes/SKILL.md) | 验证 | 从症状追到系统最早出错的位置，在那里修复。只有处理的状态本身合法时，防护分支才算修复。 |
| [sequence-verifiable-units](./skills/principle-sequence-verifiable-units/SKILL.md) | 验证 | 将批量修改、迁移、多步工作及提交和 PR 栈拆成可验证单元。每个单元检查通过后再继续，并按能逐步证明正确性的顺序交付。 |
| [test-behavior-not-implementation](./skills/principle-test-behavior-not-implementation/SKILL.md) | 验证 | 编写、修改或保留测试时，断言用户可观察的行为。行为坏了测试应失败，只改内部实现时应继续通过。 |
| [explain-the-number](./skills/principle-explain-the-number/SKILL.md) | 验证 | 信任、报告或依据速度、退化、吞吐量、延迟、评估结果行动前，找出限制因素，排除测到了其他东西的可能。 |
| [guard-the-context-window](./skills/principle-guard-the-context-window/SKILL.md) | 委派 | 大量内容交给子代理，主线程保留摘要，不堆原始材料。 |
| [never-block-on-the-human](./skills/principle-never-block-on-the-human/SKILL.md) | 委派 | 先推进并展示结果，让人事后纠偏；只为不可逆操作请求确认。 |
| [encode-lessons-in-structure](./skills/principle-encode-lessons-in-structure/SKILL.md) | 元规则 | 用 lint、元数据标记、运行时检查或脚本落实规则，而不是不断增加文字。 |

</details>

<a id="not-shipped-here"></a>
## 未随插件提供的内容

`poteto-mode` 引用了以下未内置的功能：

- `/deslop` 和 `deslop` 技能由 `cursor-team-kit` 插件提供。
- 面向 CLI 和 TUI 的 `control-cli`，以及面向浏览器、Electron 和 Web 的 `control-ui`，也由 `cursor-team-kit` 提供。
- `/create-skill` 是 Cursor 内置命令。Cursor 还内置了用于跟进 PR 的 `/autopilot`。在 `poteto-mode` 中，PR 状态请求会交给[跟进 PR 操作手册](./skills/poteto-mode/playbooks/babysit.md)。

要使用完整功能，请在 pstack 之外同时安装 `cursor-team-kit`。

<a id="why-are-there-no-planning-skills"></a>
## 为什么没有专门的规划技能？

Cursor 已有很好的计划模式，能与 pstack 配合。不过我个人不太相信规划，最好的规格说明就是代码。确实想制定计划时，[`/poteto-mode`](./skills/poteto-mode/SKILL.md) 也能处理，但它不会默认这样做。

<a id="make-it-yours"></a>
## 按你的习惯定制

`poteto-mode` 体现的是我的工作方式，你未必想完全照搬。

输入 [`/automate-me`](./skills/automate-me/SKILL.md)。它分析近期会话记录，根据你的实际工作方式起草 `<your-name>-mode` 技能，并在底层调用 pstack。保留 pstack 作为基础，同时拥有与 `poteto-mode` 并列的个人调度技能。

模型也可以配置。输入 [`/setup-pstack`](./skills/setup-pstack/SKILL.md)，它检测可访问的模型，写入一份始终应用的小型规则，将代码、判断、审查组等角色映射到模型。每个技能都会读取它；没有规则时采用合理默认值，所以只需覆盖你在意的角色。

默认值变化后，旧规则仍会固定旧默认值。重新运行 `/setup-pstack` 会替换识别出的旧默认值，保留其他自定义模型。若要解除未识别的固定设置，先删除对应行或文件。

<a id="automations"></a>
## 自动化

pstack 还提供默认未启用的 [benny 自动化包](https://github.com/cursor/plugins/tree/main/pstack/automations/benny)。benny 对 Slack 问题报告进行分诊，再用真实 UI 证据复现并修复确认的缺陷。它的文件没有注册为斜杠技能。

配置时，让 Cursor 读取 [`FOR_AGENTS.md`](https://github.com/cursor/plugins/blob/main/pstack/automations/benny/FOR_AGENTS.md)。安装流程将包复制到目标仓库的 `.cursor/automations/benny/`，在那里启用 pstack 以使用共享技能，并将用户配置保存在包外。benny 依赖 Cursor Automations，因此仅支持 Cursor。

<a id="license"></a>
## 许可证

MIT
