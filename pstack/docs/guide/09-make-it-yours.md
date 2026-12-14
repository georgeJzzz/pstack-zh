<a id="make-it-yours"></a>
# 按你的需求定制

poteto-mode 体现了一个人的工作风格。它底层的操作手册、分派规则和模型角色，同样能适应你的风格。本页介绍如何生成个人模式、记录会话经验、修改仓库以避免代理重复犯错、精简面向代理的文字、编写专注的技能，以及在信任技能变更前测试它。

从比你预想更小的范围开始。第一天不需要很多技能，甚至不需要整个插件。直接表达需求，观察代理在哪里失败，同类失败出现两次时再添加技能或检查。

<a id="generate-your-own-mode-with-automate-me"></a>
## 用 `/automate-me` 生成个人模式

```text
/automate-me
```

无需描述自己的风格，[`/automate-me`](../../skills/automate-me/SKILL.md) 会从历史记录中提取。它检索当前工作区近期会话中反复出现的偏好，包括回复、委派、验证、代码、文字和流程，再询问哪些模式真正代表你。它通过 Cursor 内置 `create-skill` 流程起草 `.cursor/skills/<your-name>-mode/SKILL.md`，用 [`/unslop`](../../skills/unslop/SKILL.md) 清理草稿，再从 worktree 创建 PR，让你像审查其他变更一样审查它。

习惯变化时再次运行：

```text
/automate-me 用上次编辑以来的全部记录更新我的模式技能
```

更新模式只分析技能上次修改以来的历史。未被新证据否定的规则会保留，有新证据的规则会修订，仅为新模式添加章节。

<a id="capture-a-sessions-lessons-with-reflect"></a>
## 用 `/reflect` 记录会话经验

完成一项有收获的任务后，立即运行：

```text
/reflect 这次花了太久。记录学到的经验，避免下次重蹈覆辙。
```

[`/reflect`](../../skills/reflect/SKILL.md) 阅读会话记录，只保留能改变代理后续工作的经验，将提案分为 `Accepted`、`Rejected` 和 `Backlog`，在修改技能前等待你批准。只有确实会改变未来决策的提案才应批准。一次特殊会话只是个案，不足以成为规则。

<a id="fix-the-environment-with-correct"></a>
## 用 `/correct` 修正环境

如果你一再纠正代理的同一种错误，应把修复落实在仓库中，而不是下一条提示词中。按约束有效性排序：

1. 用架构或更合适的数据结构，让错误不可能发生。
2. 用类型，或错误消息明确指出修复方式的 lint、CI 检查来阻止错误。
3. 用测试捕获错误。
4. 写成文档或代理规则。代理跳过规则时不会有检查失败，因此这是最后选项。

人工审查不在列表中。如果审查者每个 PR 都必须捕获相同错误，这正是要解决的问题。[`/correct`](../../skills/correct/SKILL.md) 会执行这项工作：

```text
/correct 代理总是直接调用数据库客户端，而不经过仓储层
```

它阅读近期提交、回滚、审查意见，以及解释变通处理的注释，将错误分组。某类错误出现两次才计入。它按频率优先处理，每类一个提交，采用有效的最高层级修复，并证明每项新检查会在真实历史错误上失败。它还在代理指令文件维护一张表，将每条规则与执行约束配对，让没有机制约束的规则暴露为可能重复的问题。回复会列出每类错误的证据、所选层级，以及更高层级为何不适用。

不带参数运行时，它会自行从历史发现类别。`/reflect` 从单次会话改进技能，`/correct` 修改仓库，防止一类错误再次发生。如果修复需要新边界，搭配 `/architect`。[并行运行多个项目](./07-overnight.md#run-many-projects-in-parallel)提供了在整个仓库结合两者的提示词。

<a id="prune-agent-facing-prose-with-no-prose"></a>
## 用 `/no-prose` 精简面向代理的文字

```text
/no-prose
```

[`/no-prose`](../../skills/no-prose/SKILL.md) 检查范围内的非结构化 Markdown（`AGENTS.md`、`CLAUDE.md`、`.cursor/rules/**`、`.cursor/skills/**` 和架构文档）。将可机械执行的要求改写为代码、类型、lint 或测试，删除已有检查覆盖的文字。对其余内容按[评估手册](../../skills/poteto-mode/playbooks/eval.md)开展三组盲测消融实验，删除未达到预先登记保留标准的文字。

`/correct` 从代理反复犯的错误入手，固化修正。`/no-prose` 自上而下审查已有文档、规则和技能，删除盲测消融实验表明无用的文字。

<a id="author-a-focused-skill"></a>
## 编写专注的技能

如果你已经知道要记录的工作流：

```text
/poteto-mode 为这个仓库编写验证数据库迁移的技能
```

编写技能会匹配[编写或修改技能操作手册](../../skills/poteto-mode/playbooks/authoring-a-skill.md)，通过 Cursor 内置 `create-skill` 执行，验证 frontmatter 和链接，再通过创建 PR 操作手册交付。面向代理的文字要求高于面向人的文字，因为无用句子也会变成未来代理遵循的指令。让操作手册保证标准，不要直接随手写一个 `SKILL.md`。

两类特殊技能有专用生成器。需要操作应用并证明行为的技能属于验证技能，应使用 [`/create-verification-skill`](../../skills/create-verification-skill/SKILL.md) 和 [`/maintain-verification-skill`](../../skills/maintain-verification-skill/SKILL.md)。用模型检查器、证明或其他验证器检查代码性质的技能属于形式化验证技能，应使用 [`/create-formal-verification-skill`](../../skills/create-formal-verification-skill/SKILL.md) 和 [`/maintain-formal-verification-skill`](../../skills/maintain-formal-verification-skill/SKILL.md)。[验证并交付](./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill)介绍了这两类。

<a id="write-docs-to-a-standard-with-technical-writing"></a>
## 用 `/technical-writing` 按标准写文档

技能并不是唯一要交付的文字。处理文档、RFC、README、PR 描述和提交消息时：

```text
/technical-writing 审查 README 的变更
```

[`/technical-writing`](../../skills/technical-writing/SKILL.md) 应用分层标准，目标是让疲惫的工程师读一遍就能理解。它先选择文档类型（教程、操作指南、参考或说明），再逐句检查：谁做什么、每句一个意思、不留歧义。可以用它审查你或代理刚写的内容，也可以在请求文档时提前点名。

<a id="test-a-skill-change-blind"></a>
## 对技能变更进行盲测

技能修改会影响所有后续会话，因此应当作实验测试。采用他人的技能也一样。保留前先确认它确实改善了代理在你的工作上的表现。

```text
/poteto-mode 对这次技能变更运行评估操作手册。两个变体处理相同任务，候选代理保持不知情。
```

技能反复失误，而你知道它该怎么做时，可以在一个任务中同时修改和测试：

```text
/poteto-mode 更新审查技能，让它指出缺失的迁移，并评估这次变更。
```

提前要求评估，有助于保证修改有效。根据单次失败会话写出的修复容易过拟合该会话，多次修改后技能会逐渐偏离。评估能在交付前发现这种偏离。

[评估操作手册](../../skills/poteto-mode/playbooks/eval.md)围绕观察者效应这一失败模式设计：知道自己正被评估的代理会改变行为。因此，候选代理在经过清理的目录中收到看似自然的任务，不会看到“评估”“候选”等词，也不知道彼此存在。一位裁判按中性标签评估所有输出，是否遵循调用链则根据候选实际读取的文件评分，而非其自述。

接受结论前，亲自阅读每份输出。如果不同意裁判，先怀疑评分标准，再怀疑自己的判断。

<a id="build-a-bot-ui-with-make-bot-ui"></a>
## 用 `/make-bot-ui` 构建机器人界面

另有一个面向 Grok Bot 用户的特定技能。[`/make-bot-ui`](../../skills/make-bot-ui/SKILL.md) 构建一个小页面，按钮通过 webhook 例程唤醒机器人。例如，滑动浏览审查队列时，每次滑动都要求机器人处理该项。你机器上的服务器保存 webhook 发送者密钥，因此密钥不会进入浏览器或聊天。技能也介绍如何通过 Tailscale 暴露页面。

**陷阱：** 不要因为技能在任务中表现不好，就中途编辑它。在独立 PR 中修复技能，让当前任务继续。混入功能工作的技能修改难以被审查发现，也无法评估。

下一页：[实用配方与常见陷阱](./10-recipes-and-pitfalls.md)。
