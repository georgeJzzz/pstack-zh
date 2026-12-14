---
name: statechart
description: "用 TLC 检查 TLA+ 模型，或检查 Lean 4 证明，并绘制 Mermaid 图。报告 TLA+ 最短缺陷路径，或用浅白英语展示 Lean 4 引理图、证明树、缺口、失败步骤、原生代码和自定义公理。用于 /statechart。"
disable-model-invocation: true
---

<a id="statechart"></a>
# 状态图

用操作者的语言画出 TLA+ 系统如何转换状态，或 Lean 4 证明如何成立。

<a id="run"></a>
## 运行

`scripts/statechart` 用 Node 22.18 至 22.x、Node 23.6 及以上、Bun 1.1.5 及以上或 Deno 2.0 及以上运行 `scripts/statechart.ts`。原生 Windows 用上述 Node 版本执行 `node --disable-warning=ExperimentalWarning <skill dir>/scripts/statechart.ts`。首个位置参数选择 TLA+ 或 Lean 4。两种模式的 `--out DIR` 都必须是新目录或空目录。

<a id="tla-models"></a>
### TLA+ 模型

在仓库外的临时目录中工作。编写 TLA+ 规格及其配置，然后运行：

```sh
<skill dir>/scripts/statechart SPEC.tla [--config FILE] [--view FILE] [--out DIR]
```

首次运行 TLA+ 时用 mise 安装 TLC 和 Java，需要联网。`--tactics` 仅适用于 `.lean`，对 `.tla` 使用会以 2 退出。

<a id="lean-4-proofs"></a>
### Lean 4 证明

使用固定 Lean `v4.34.1` 的 `.lean` 文件，或没有 `lean-toolchain` 的独立 `.lean` 文件。

```sh
<skill dir>/scripts/statechart FILE.lean THEOREM [--view FILE] [--tactics] [--out DIR]
```

- `THEOREM` 接受完整声明名或在 `FILE.lean` 中唯一的点分后缀。不安全声明和非定理定义以 2 退出。
- 将 `--out` 指向仓库外临时目录，避免图表进入工作区。省略时写入 `FILE.lean` 旁的 `<short-theorem>-proof`。
- `--view FILE` 为 `lemmas.mmd` 和 `proof.mmd` 应用浅白英文视图模块。
- `--tactics` 在 `proof.mmd` 方框中显示原始 Lean 策略行。
- `--config` 仅用于 TLA+ 规格，对 `.lean` 使用会以 2 退出。
- 工具链依次查找 `LEAN_SYSROOT`、从包根目录通过 `PATH` 找到的 `lean` 和 `lake`、由 `mise` 的 `http:lean` 固定安装的 `v4.34.1`。所有解析到的程序必须报告 `v4.34.1`，其他固定版本或实际版本均以 2 退出。
- 对 Lake 包会原地调用 `lake setup-file`，写入 Git 忽略的 `.lake/`，也可能在缺失时创建 `lake-manifest.json`。先把包复制到临时目录，避免影响工作区。

<a id="tla-workflow"></a>
## TLA+ 工作流程

<a id="write-the-spec"></a>
### 编写规格

- 将读者认可的每项规则写成 INVARIANT。规则可以涉及界面、结果、存储值或消息。模型缺少表达规则的变量时，补上变量。不得为了让规则成立而削弱规则。
- 将 `Next` 写成各动作的析取，例如 `YouPressPlay \/ YouPressStop`。否则 TLC 会把每一步都命名为 `Next`。
- 没有后续转换的状态会违反 `NoDeadlock`，即使它是合法结束状态。当已有 INVARIANT 或 PROPERTY 使用这个名称时，该规则改名为 `CHECK_DEADLOCK`。在 `Next` 中加入仅在结束状态成立且不改变任何值的动作，例如 `Done == phase \in {"paid", "failed"} /\ UNCHANGED vars`，并在 `step()` 中为它设置标签。

<a id="pick-the-tla-chart"></a>
### 选择 TLA+ 图表

将操作者的状态标签、箭头标签、阶段、颜色和标题写入 `--view FILE` 模块。导出的 `state(vars)` 决定图的形式。

- 字符串生成平面图：`export const state = (v) => (v.paid ? "已付款" : "付款中");`
- 数组生成父状态：`export const state = (v) => v.main.split(".");`
- 对象按每个键生成一个并行区域：`export const state = (v) => ({ Playback: v.playback, Volume: v.volume });`

状态标签应描述读者能看见或关心的内容，例如“付款中”或“已持有租约，等待写入”。不要把变量名写进标签。在 `vars` 中，TLA+ 序列是从 1 开始索引的对象，所以 `v.pc[1]` 对应 `pc[1]`。集合则是数组。

视图导出 `step(action, from, to)`。它接收 TLC 动作名以及步骤前后的值，返回箭头标签。按用户看到的事件描述步骤，例如“你按下播放”或“连接失败”，不要使用代码或 TLA+ 动作的名称。如果两个动作在图中产生相同结果，使用同一标签，使它们共用一个箭头。

步骤只在特定条件下发生时，在标签末尾用方括号写出条件，并采用读者的语言，例如 `你按下播放 [文件加载时]`。在区域图中，命令会用其他区域的标签把条件写到箭头上，例如 `[when Offline]`。你写的方括号会替换自动条件，可能让同一状态出发的两个箭头看起来相同。因此，在区域图中，不要用方括号描述另一区域上的条件。若决定步骤去向的值没有出现在任何标签中，在标签里写明结果，例如“读取名单失败”。

视图还可导出三个可选属性。

- `group(vars)` 返回阶段名。每个图中状态采用所属组的颜色。若一个图中状态对应的模型状态属于不同组，则不着色。
- `colors` 将各组名映射到 `blue`、`orange`、`purple`、`yellow`、`teal`、`tan` 或 `pink`。
- `title` 是显示在图顶部的字符串。

命令对每个模型状态最多调用一次 `state()` 和 `group()`，对每个步骤最多调用一次 `step()`。图和报告共用这些返回值，所以函数必须只依赖自身参数。

图不会绘制始终停留在同一标签内的步骤。读者需要看到这种步骤时，应拆分标签。

尽量控制在约 20 个箭头以内，更多会难以阅读。先让 `state()` 返回更粗粒度的标签：行为相同的值共用标签，省略读者不需要的细节，例如返回后不会改变任何东西的进行中调用。保留缺陷路径上的每个状态和每个标记。若合并使 `breaks` 状态变成 `mayBreak`，就会掩盖规则具体在哪里被违反。不要合并违反不同规则的两个状态，否则读者无法分辨哪条规则在哪里出错。若图仍过于复杂，让 `step()` 对不必要的步骤返回 `null`，例如每个状态都有的重置，或重复其他箭头信息的步骤。隐藏步骤时遵守以下规则：

- 从起始状态沿箭头仍能到达每个图中状态。
- 模型中存在出边的图中状态，至少保留一个出箭头。
- 一个箭头对应的步骤，要么全部隐藏，要么全部保留。只隐藏一部分会使其条件变窄。
- 交付时说明图中隐藏了哪些步骤。

<a id="read-the-tla-report"></a>
### 阅读 TLA+ 报告

- 违反规则的图中状态使用 `breaks` 类。若只有部分对应模型状态违反规则，则使用 `mayBreak` 类。图例列出每个标记涉及的规则。两条规则被违反时，会写在同一个标记中，因此交付时应说明哪个状态违反哪条规则。在区域图中，如果包含某状态的每一种区域状态组合都可能违反规则，该状态就会被标记。若某个组合可能违反规则，但其中没有已标记状态，则标记该组合中的每个状态。
- TLC 在违规状态后继续探索，图中会出现缺陷之后的状态。无界模型可能永远跑不完，应缩小常量或添加 `CONSTRAINT`。
- 使用 VIEW 或 SYMMETRY 时，TLC 将视为相同的一组状态计为一个状态，图也只绘制这个代表状态。箭头可能指向代表状态，而不是步骤真正到达的状态。报告会说明这一点。
- TLC 会检查超出 CONSTRAINT 或 ACTION_CONSTRAINT 的状态中的规则，但不会继续探索，也不会检查该状态是否死锁。若某规则的 TLC 最短路径终止于这样的状态，图会绘制该状态，报告会给出路径。图不会绘制其他越界状态，也不会显示其中的死锁。对于 ACTION_CONSTRAINT 排除的步骤，TLC 仍会检查步骤之后的规则，即使下一状态也可以通过其他路径到达。若某规则的最短路径以此类步骤结束，图会绘制该步骤。
- 命令使用原始配置、单个 worker 运行 TLC 检查规则。发现规则被违反时，移除该规则并重新运行，直到没有规则被违反。第一次发现违规后，每轮最多探索 100,000 个不同状态，避免大模型无限运行。达到上限或因错误停止时，报告在“Rules not checked”中列出未检查的规则，图中不标记这些规则。未检查的规则可能成立，也可能被违反。要检查它们，从配置中移除已知被违反的规则，或缩小模型。上限机制会加入一个改变 TLC 变量顺序的模块，因此对 PROPERTY，TLC 可能找到与未设置上限时不同的反例。
- `tlc.out` 是 TLC 按原始配置运行时的输出。若图中没有展示某条被违反规则的缺陷路径，`tlc-RULE.out` 保存找到它的那轮输出。TLC 重复首条警告时，直接运行 TLC 会打印两次，但 `tlc.out` 只出现一次，因为本命令读取的输出不包含第二份。这只会发生在 Java 使用 `-XX:+UseParallelGC` 时；否则 TLC 的首条警告就是建议传入该参数，且仅打印一次。

<a id="lean-4-workflow"></a>
## Lean 4 工作流程

每次运行对 `FILE.lean` 做一次精化，在 `--out` 中最多写入四个文件。

- `lemmas.mmd` 用 `flowchart TD` 绘制定理依赖图，最多 60 个节点。每个引理的短名前放文档字符串摘要，按词或分句截断。图例注明 `Arrows mean uses`。实线仅跨编译器辅助声明，点线 `via def` 跨用户定义、不透明声明或归纳类型。粗线标出最短未证明路径。
- 定理含策略步骤时，`proof.mmd` 用 `flowchart TD` 画证明树，最多 40 块。方框省略类型和绑定器前言，去掉嵌套分支重复的父前缀（如 `mp.`）。将 Lean 标准标签 `mp`、`mpr`、`inl`、`inr`、`zero`、`succ`、`nil`、`cons`、`true`、`false` 译为浅白英语。未用 `--tactics` 时隐藏原始策略脚本，显示命题、新增局部假设、所用引理和结果，包括 `Proven`、`Unproven gap (sorry)`、`Failing step`、`Open goal`、`Depends on unproven gap`。
- `report.md` 列出审计结论、最短未证明路径、完整公理列表、每块未截断的假设、目标和策略脚本、引理陈述及限于目标定理的 Lean 诊断。
- `facts.json` 存放 `scripts/lean/Extract.lean` 生成的 `format: 1` JSON。

<a id="write-a-lean-4-view"></a>
### 编写 Lean 4 视图

在 `--view FILE` 模块中用浅白英语写标题、命题摘要、组名和分支描述。

- `title` 是字符串或 `{ lemmas?: string, proof?: string }`。
- `lemma(info)` 返回浅白英文字符串、`{ label, group?, hide? }`、用于隐藏无问题辅助引理的 `null`，或 `undefined`。
- `group(info)` 返回替代原始模块名的浅白英文子图标题、`null` 或 `undefined`。
- `branch(info)` 为证明树节点返回浅白英文字符串或 `{ label, detail? }`。`info` 含稳定 `id`（如 `"root"` 和 `"root.0"`）及 `goal`、`newHyps`、`tactics`、`lemmas`、`status`、`caseTag`、`rawCaseTag`、`depth`、`isRoot`、`isLeaf`、`times`。当 `times > 1` 合并目标不同的分支时，`info.goal` 为 `""`，`info.newHyps` 为空。
- `caseLabel(tag, info)` 返回拆分分支的浅白英文边标签或 `undefined`。

编译器强制执行三条可靠性规则。

- 视图不能隐藏目标定理、含 `sorry` 或失败步骤的节点、自定义公理、原生计算节点，或依赖未证明缺口或公理的引理。尝试隐藏则以 2 退出。
- 视图不能改变信任类别或把未证明分支涂绿。状态类、红色或琥珀色形状、粗边和信任标记始终来自 Lean 事实。
- 隐藏无问题的辅助引理时，编译器跨过该节点接通传递依赖边，保留所有公理，使 `checkAxioms` 仍与 `Lean.collectAxioms` 一致，并在图例及 `report.md` 记录隐藏数量。

<a id="exit-codes-and-trust-boundary"></a>
### 退出码和信任边界

- `0` 表示证明闭合，最多使用 `propext`、`Classical.choice` 和 `Quot.sound`。
- `1` 表示审计发现 `sorry`、目标定理中的失败步骤、未闭合目标、未经检查的原生代码（如 `native_decide` 或 `Lean.ofReduceBool`）或自定义公理。
- `2` 表示参数无效、`--view` 导出错误或违反可靠性规则、Lean 版本不支持、文件带 `module` 头、定理缺失或有歧义，或 `checkAxioms`、`checkTree` 不变量失败。
- `130` 或 `143` 表示收到 `SIGINT` 或 `SIGTERM`，已终止工作进程组且没有写入。

提取策略会精化包代码。Lean 图表用于解释证明，独立构建和公理验证仍需执行。

<a id="show-the-chart"></a>
## 展示状态图

使用 `mermaid` 代码块。TLA+ 展示 `chart.mmd`，Lean 4 先展示 `lemmas.mmd`，可用 `proof.mmd` 深入查看。

TLA+ 按原配置由 TLC 统计，图表预算为 500 个状态。超过时仅画缺陷路径，若没有违规就不写 `chart.mmd`。仍检查各项规则，`report.md` 列出状态数和各缺陷路径。缩小模型可画完整图。

使用 Pele 渲染。用户要求图片，或图太大、不便阅读文本时，遵循 `references/render.md`。除非用户要求，不要改用其他渲染器。

<a id="hand-off"></a>
## 交付

交付每张图、Mermaid 文本和在新 `--out` 目录中重新生成文件的命令。

- TLA+ 每个缺陷写一行，给出规则、操作者对规则的描述及 `report.md` 中的编号路径。说明模型省略的内容和 `--view` 隐藏的步骤。
- Lean 4 先展示浅白英文引理图 `lemmas.mmd`，可附 `proof.mmd` 供深入查看。列出每条未证明路径和 `report.md` 的退出结论，注明 `--view` 隐藏的辅助引理。

TLA+ 模型描述代码时，对真实代码逐步重放每条缺陷路径，每个动作对应一步测试或现场复现。若缺陷没有发生，应先认为模型有误，直到证据证明并非如此。
