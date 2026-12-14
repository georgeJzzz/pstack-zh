<a id="build-the-change-and-clean-the-diff"></a>
# 构建变更并清理差异

构建类操作手册遵循同一原则：说清你观察到的现象，让操作手册要求提供证据。本页介绍常见构建任务的提示词内容，以及让差异便于审查的清理习惯。

<a id="prompt-each-build-playbook-with-what-you-know"></a>
## 用已知信息启动构建操作手册

错误修复提示词要说明症状，并要求先复现：

```text
/poteto-mode 这个命令在重试后输出两条记录。先复现，再修复并验证。
```

功能开发提示词要说明行为，以及哪些内容必须保持不变：

```text
/poteto-mode 添加 --json 参数。文本输出保持逐字节一致。验证两种输出形式。
```

重构提示词要在调整结构前固定行为：

```text
/poteto-mode 将解析逻辑移到一个模块，行为零变化。先记录当前输出，再证明修改后完全一致。
```

性能提示词要给出测量值，而不是主观印象：

```text
/poteto-mode 使用这份测试数据时，启动耗时 1.8 秒。追踪原因，修复测量确认的原因，展示前后对比。
```

以上分别匹配[错误修复](../../skills/poteto-mode/playbooks/bug-fix.md)、[功能开发](../../skills/poteto-mode/playbooks/feature.md)、[重构](../../skills/poteto-mode/playbooks/refactoring.md)、[性能问题](../../skills/poteto-mode/playbooks/perf-issue.md)操作手册。手册会补齐你没有输入的步骤：修复前复现、实现前明确数据结构、重构前固定行为、优化前分析性能。

如果要持续改善单一指标，可以使用[爬山优化操作手册](../../skills/poteto-mode/playbooks/hillclimb.md)。给出指标、目标和最低尝试次数，它会固定测量工具，每次围绕一个假设循环。保留有效改进，撤销其余变更。

两份性能手册都会用 [`/benchmark-checklist`](../../skills/benchmark-checklist/SKILL.md) 审查测量数据。性能问题手册审查基线及后续每个数字；爬山优化手册在固定测量工具前审查工具。[验证并交付](./06-verify-and-ship.md#vet-a-measured-number-with-benchmark-checklist)说明了何时需要手动调用。

有时你只想先了解原因。对于内存泄漏、空闲时 CPU 忙循环或视觉异常等实时症状，[运行时取证操作手册](../../skills/poteto-mode/playbooks/runtime-forensics.md)会在运行中的进程加入观测。对于已捕获的性能分析文件，[跟踪取证操作手册](../../skills/poteto-mode/playbooks/trace-forensics.md)会读取产物，将热点栈帧映射到源码。两者都返回诊断，不执行修复：

```text
/poteto-mode 这里有启动缓慢时采集的 cpuprofile。告诉我时间花在哪里，以及对应哪些源码行。暂时不要修复。
```

<a id="write-the-failing-test-first-with-tdd"></a>
## 用 `/tdd` 先写失败测试

如果错误有成本低的本地测试方式，提示词可以只有：

```text
/tdd 实现
```

有上下文时，这就够了。[`/tdd`](../../skills/tdd/SKILL.md) 会先写出因预期原因失败的最小测试，再修复，然后重新运行测试。如果测试需要大规模搭建框架或依赖脆弱的 mock，技能会明确说明，并改用最接近的可执行检查。如果真实命令能提供更强证据，就不要强求测试。

<a id="load-the-typescript-rules-by-name"></a>
## 按名称加载 TypeScript 规则

[`typescript-best-practices`](../../skills/typescript-best-practices/SKILL.md) 将类型系统原则转化为具体规则，包括可辨识联合、边界使用 `unknown`、穷尽变体，以及从 schema 推导类型。它不会自动加载，因此任务涉及 `.ts` 或 `.tsx` 文件时，请输入 `/typescript-best-practices`。

<a id="clean-before-you-commit"></a>
## 提交前清理

[创建 PR 操作手册](../../skills/poteto-mode/playbooks/opening-a-pr.md)会在每次提交前对差异运行 `/deslop`，poteto-mode 则对 PR 描述和提交正文应用 [`/unslop`](../../skills/unslop/SKILL.md)。`/deslop` 来自 `cursor-team-kit` 插件，不包含在 pstack 中。如果没有安装，用普通话描述同样的要求：删除复述代码的注释、缺乏依据的防御检查、失效的兼容路径和无关编辑。

处理文字时，为 `/unslop` 指定目标及额外规则：

```text
/unslop 清理 README 的变更，不要使用破折号
```

你会逐渐形成自己的简写习惯。技能能理解简短表达，例如 `unslop 这段，再精简些`。

<a id="strip-the-comments-with-no-comments"></a>
## 用 `/no-comments` 清理注释

注释需要单独检查，而且不应由写注释的代理检查。作者会像你一样维护自己的注释。因此，审查前交给新的审查者：

```text
/no-comments 检查差异
```

[`/no-comments`](../../skills/no-comments/SKILL.md) 会启动只读审查者 [Comment Sicko](../../agents/comment-sicko.md)。它只保留少数注释：许可证头、公共 API 的文档注释、解释代码无法表达之处的链接，以及无法改造的外部依赖强制要求的行为。其余都删除。自己代码中的意外行为不享有这种保留资格，相关注释会作为需要重构的标记返回，`/no-comments` 会从根因修复它认可的标记。如果注释声称存在约束，例如“不要删除”，技能会建议将该约束编码为类型、测试或 lint 规则。无论采用哪种方式，注释都会移除。

请明确三者分工：`/deslop` 清理代码中的冗余，`/unslop` 清理文字中的套话，`/no-comments` 则把注释交给未参与编写的审查者。

**陷阱：** 清理不是可有可无的润色。包含复述代码的注释和多余防御代码的差异，会让审查者认为工作尚未完成，而额外代码往往藏着下一个错误。如果差异显得冗长，提交前就说 `deslop 一下`，不要等审查指出后再做。

下一页：[验证并交付](./06-verify-and-ship.md)。
