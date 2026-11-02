<a id="set-up-pstack"></a>
# 设置 pstack

本页介绍安装插件、选择 pstack 使用的模型，以及运行第一个任务。设置只需一条命令和一段简短对话。

<a id="install-the-plugin"></a>
## 安装插件

在 Cursor 聊天中运行：

```text
/add-plugin pstack
```

Cursor 会确认插件已安装。

在 Claude Code 中，先运行 `/plugin marketplace add cursor/plugins`，再运行 `/plugin install pstack@cursor-plugins`。Claude Code 会为插件命令添加前缀，因此本指南中的每条命令都需要加上 `pstack:`，例如 `/pstack:setup-pstack`。该命令将模型规则写入 `~/.claude/rules/pstack-models.md`。[Claude Code 适配器](../harness/claude-code.md)介绍了其他差异。

<a id="pick-your-models"></a>
## 选择模型

运行：

```text
/setup-pstack
```

[`/setup-pstack`](../../skills/setup-pstack/SKILL.md) 会检测你能使用的模型，询问推理预算，展示每个角色（代码执行代理、判断角色、评审小组），并询问你的选择。回答这些问题后，它会写入 `~/.cursor/rules/pstack-models.mdc`，这是每个 pstack 技能都会读取的小型规则文件。

默认使用 `xhigh` 推理级别，与 `large` 预算相同。`unlimited` 会将每个模型提升到它支持的最高级别，最高为 `max`。Opus 会升至 `max`。Grok 最高支持 `xhigh`，因此保持不变。`medium` 和 `small` 会降低推理级别，减少 token 消耗。

只需覆盖你关心的设置。规则中没有对应行的角色会沿用技能默认值。要恢复默认值，删除该角色的行即可。重新运行 `/setup-pstack` 时，模型与默认值不同的角色会保留。当默认值发生变化时，之前写入的规则仍会固定使用旧默认值。因此，请删除对应角色的行，或删除整个文件，然后重新运行 `/setup-pstack`。

如果使用 Auto，会发生什么？将角色设为 `inherit-parent` 或 `auto` 后，pstack 会省略子代理的 `model` 字段，让子代理继承主聊天的模型。这两个值含义相同，都不是模型标识。评审小组角色的值是一个列表，每个条目运行一个子代理，因此列表长度决定小组规模。设置还会配置 `swarm workers`，作为每个 `/swarm` 工作代理的默认模型，除非竞赛为每个方案指定了模型。

<a id="accept-the-verification-offers-or-dont"></a>
## 接受或拒绝验证技能建议

设置结束时，`/setup-pstack` 会在项目中寻找验证应用行为的方法，包括 `verify-*` 技能或现有测试框架。如果两者都没有，它会询问一次，是否通过 [`/create-verification-skill`](../../skills/create-verification-skill/SKILL.md) 生成验证技能。

同意后，它会写入 `.cursor/skills/verify-<app>/`。这个项目本地技能会教代理像用户一样操作应用，并在交付前实际运行一次，证明技能有效。拒绝后，设置会继续。你随时可以自行运行 `/create-verification-skill`。[验证并交付](./06-verify-and-ship.md#create-a-project-verification-skill)有详细说明。

如果你刚开始使用 pstack，建议接受。能够检查自身工作的代理会持续推进，直到检查通过。不能自检的代理则会把每个结果交回给你手动检查。本指南中，验证技能带来的收益最大。

随后，除非项目已有形式化验证技能，设置会再询问一次，是否通过 [`/create-formal-verification-skill`](../../skills/create-formal-verification-skill/SKILL.md) 生成一个。测试检查人们想到要编写的用例；形式化验证技能则在明确范围内，检查所有情况下代码的一项关键性质，例如“同一作业绝不会同时运行两次”。当代码涉及并发、重试、状态机或解析器，错误代价高，而测试又很难覆盖导致失败的情况时，可以接受。否则拒绝，等情况变化时再运行。[验证并交付](./06-verify-and-ship.md#prove-a-property-with-a-formal-verification-skill)介绍了这一点。

设置后，开启新聊天。模型规则会应用于新会话。

<a id="keep-the-cost-in-check"></a>
## 控制成本

pstack 会在子代理和评审小组上消耗额外 token。这是严格执行流程的成本。若要降低消耗：

- 重新运行 `/setup-pstack`，选择更小的推理预算或更便宜的模型。主聊天使用强模型，代码角色使用更便宜、更快的模型，是一种合理分配。
- 将角色设为 `auto` 或 `inherit-parent`，使其使用当前聊天的模型。
- 缩短评审小组列表。每个条目都会运行一个子代理。
- 将 `/poteto-mode` 留给需要严格流程的工作。明确的小改动不需要它。

<a id="run-your-first-task"></a>
## 运行第一个任务

选择一个真实但规模不大的任务，像向同事描述一样说明：

```text
/poteto-mode 为这个命令添加 --json 参数。文本输出保持逐字节一致。验证这两种输出。
```

观察待办列表。最前面的条目来自匹配到的操作手册。这个提示词匹配功能开发手册。如果 `/poteto-mode` 跳过某一步，该步骤仍会保留在列表中，并注明 `skip: <reason>`，让你看到它决定不做什么。

之后，你可以正常发送后续消息。如果想让整个聊天都保持 `/poteto-mode`，请在 `/` 菜单中选中它，用 Option+Enter（Mac）或 Alt+Enter（Windows）代替 Enter。这样会将它设为[自定义模式](https://cursor.com/docs/skills#using-a-skill-as-a-custom-mode)，在每轮对话中保留上下文，直到退出。自定义模式适用于 Agents Window 和 CLI。只按 Enter 会将技能附加到一条消息上，随着聊天推进，它会逐渐淡出上下文。

下一页：[通过 `/poteto-mode` 分派工作](./02-poteto-mode.md)。
