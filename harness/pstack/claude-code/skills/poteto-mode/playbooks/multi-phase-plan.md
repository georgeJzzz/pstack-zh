<a id="multi-phase-or-multi-pr-plan"></a>
### 多阶段或多 PR 计划

**你负责计划，不负责代码。计划是负责人逐项执行、操作者依据证据审计的清单。** 交付物是计划，不要实现。

1. 改动只有一两个文件且方案明显时，跳过计划。说明后停止。
2. 写计划前用原型解决开放问题。每个问题运行 `playbooks/prototype.md`，保留分支、SHA 和截图供附录 A 使用。只向操作者询问任何运行都无法决定的产品或偏好事项，并给出选项（**never-block-on-the-human** 原则技能）。
3. 使用 `subagent_type: "poteto-agent"`，按“子代理”部分显式选模型进行探索（**guard-the-context-window** 原则技能）。按任务选择推理级别及 fast 或标准速度。各代理返回文件指针、约定、测试命令和入口点，不内嵌大段输出。
4. 将下方骨架复制到计划文件，填完所有占位符。操作者未指定路径时，写在代理存储的 `docs/` 下。按所示顺序保留所有标题和子块。每个 PR 一节，一个 PR 是带独立证据的一项改动（**sequence-verifiable-units** 原则技能）。在 **How to read this** 中说明执行手册。允许合并时选 `playbooks/autopilot-full.md`，由操作者合入时选 `playbooks/autopilot-stack.md`，常设计划选 `playbooks/orchestrate.md`。
5. 完整应用 `/technical-writing`，再用 `/unslop`。正文只用 Diátaxis 的操作指南模式，附录放解释和参考。每个标题表达任务或发现。不用长破折号，不用句中冒号。
6. 运行 `node pstack/skills/poteto-mode/scripts/check-plan.mjs <plan.md>`，修复它输出的每一项（**encode-lessons-in-structure** 原则技能）。
7. 交回。发布计划路径和脚本输出，然后停止。只有操作者明确准许后，才按计划指定手册开始执行。

**验证。** 单有测试不足以验证。只有单元、现场和性能复选框全部勾选，PR 才算验证完成。此句就是验证规则，每个验证块都以它开头。现场块强制保留。按 **swarm** 技能，在 PR head 上使用 `swarm workers` 模型（默认 `grok-4.7-xhigh-fast`）启动十条通道，通过控制技能驱动真实界面。每条通道一个复选框，明确场景、保存截图和通过条件。其中一条是**对照主干的回归通道**，在主干和 head 运行同一关键场景。主干没有功能时，记录事实，验证差异新增行为和用户等待的最终状态，不编造主干结果。性能关卡双侧执行，主干和 head 都必须产出指定指标。主干没有功能时，还要隔离差异新增工作，为它及用户等待的端到端状态设置绝对预算，不在不同场景之间声称比例。性能块列明指标、交错探测、先测的主干基线，以及包含失败阈值的规则。改变交互的 PR 设审阅关卡，合并前操作者在聊天中看截图和视频审阅。不改变交互的 PR 写 `**Review gate.** None. <PR id> is not review-gated.`，其下不放复选框。

**控制技能。** 按界面选择。浏览器、Electron 和 Web UI 用 `cursor-team-kit` 的 `control-ui`，CLI 和 TUI 用其 `control-cli`。原生移动应用用仓库已有的模拟器驱动技能。涉及两个界面的 PR 两边都设通道。没有控制技能的界面记为附录 C 风险，现场块仍需说明各通道如何驱动它。

下方模板的英文固定标题、标签和验证句由 `check-plan.mjs` 识别，必须保留。中文说明解释其含义；路径、命令和机器占位参数保持原样。

````markdown
# <Program> 计划

<少于十行。说明改变什么、为谁改变、计划强制的规则，以及按顺序排列的 PR id。>

## How to read this

One box is one unit of work. Every box names the evidence that checks it. Check a box only when its evidence exists.
每个复选框是一个工作单元，都要写明证明完成的证据。嵌套复选框是上方任务的子步骤。只有文件、日志行、截图、测试运行或 SHA 等证据存在时才勾选。正文是操作指南，附录用于解释和记录。

计划执行 `pstack/skills/poteto-mode/playbooks/<execution playbook>.md`。<谁负责合并，哪些 PR id 由操作者处理并停在可合并状态。>

Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.
单有测试不足以验证。单元、现场和性能复选框全部勾选，PR 才算验证完成。

## Program checklist

### Arm the program

- [ ] 向操作者说明协议和本计划，然后停止。只有操作者明确准许才开始执行。
- [ ] 计划启动时从主干读取下列内容，每轮重新阅读。
  - [ ] `git show origin/main:pstack/skills/poteto-mode/playbooks/<execution playbook>.md`
  - [ ] `git show origin/main:pstack/skills/swarm/SKILL.md`
  - [ ] `git show origin/main:<control skill path>`
  - [ ] `git show origin/main:pstack/skills/poteto-mode/playbooks/opening-a-pr.md`
  - [ ] `git show origin/main:pstack/skills/<each other leaf skill the program uses>`
- [ ] 操作者准许后，用下方提示词启用 `/loop 1h` 审计。绝不只靠记忆保持节奏。
- [ ] 原样使用此轮询提示词。"从主干重读执行手册，对照它审计运行并在本轮修复偏移。检查每条活跃通道，只根据副作用判断进度。立即停止卡住的通道并派替代者。只有审计发现此前状态消息未报告的已跟踪变化时，才在聊天中向操作者发送简短状态消息（status message），例如创建 PR、代码就绪 head、某轮启动或结束、判定、合并、代理停滞及采取的行动、阻塞新增或解除，或只有操作者能做的决策。逐项说明所有这类变化，不写其他内容。不重复表格、已合并列表或未变化阻塞。没有变化时，本轮结束不输出回复文字。无论哪种情况，都在决策轨迹记录本轮一行，注明已报告事项或无。"
- [ ] 操作者要求保持或停止时，立即向所有负责人发送禁止任何写入的命令。

### Spawn owners

- [ ] 每个 PR 启动一位负责人，覆盖执行手册规定的完整生命周期。
- [ ] 遵循此依赖图。父项合并后才开始依赖工作；执行手册允许堆叠时，以父分支为基线。
  - [ ] <PR id> 和 <PR id> 独立且先执行，均从 `main` 分支。
  - [ ] <PR id> 在 <PR id> 之后。
- [ ] 遵守文件边界。<PR id or class> 只修改 `<glob>`。
- [ ] 遵守审阅关卡。<PR ids> 改变交互，合并前等待操作者在聊天中通过截图和视频审阅。

### PR mechanics, for every PR

- [ ] 只确定一次托管工具。默认 `gh`；若 `command -v origin` 成功且 Origin 能解析仓库，所有 PR 操作用 `origin pr`。记录任何回退到 `gh` 的情况。绝不要求 `gt`。
- [ ] 按**创建 PR**以就绪状态创建，绝不草稿。环境有内置 PR 工具时使用它，否则按平台用 `origin pr create --status open --base <base-branch>` 或 `gh pr create --base <base-branch>`。堆叠子 PR 指向父分支。
- [ ] 面向 PR 的推送前，运行一次仓库 lint 和类型检查。推送时启用 hooks。
- [ ] 每次提交前运行 `/deslop`，审查前运行 `/no-comments`。
- [ ] 按 `../references/bugbot-triage.md` 分流每条 Bugbot 和安全审查评论。
- [ ] 代码就绪报告和看护前，变基到当前主干。修复轮次保持该合并基线。只有合并准备、`git merge-tree` 与主干冲突、主干改动导致 CI 失败，或同文件已知并发改动落地时才再次变基。

### Verdict and merge, for every PR

- [ ] 完整 swarm 在代码就绪 head 上只跑一次。只有新增行为、重新设计或大量新差异才再次完整运行。变基、合并冲突解决、小修复在新 head 上运行单个验证者，仅措辞改变不需要。每次完整 swarm 遵循 `pstack/skills/swarm/SKILL.md`。一个关卡通道，PR **Verify, live** 块的十个现场通道，**Verify, perf** 块的性能通道，以及至少两个各有重点的审计通道。审计阅读差异和证据，不信任 PR 正文。根代理在判定前审计可合并报告中的证据。
- [ ] 按执行手册的阻塞规则判断每个发现。没有阻塞项才算干净判定。标为 `Regression lane against trunk.` 的通道若主干行为失败，将其记录为主干问题，不阻塞 PR。新 head 需要新判定，但 `playbooks/shipping.md` 的 patch-id 规则允许保留的结果除外。
- [ ] <执行手册中的合并或交接规则，以及 `playbooks/shipping.md` 的 patch-id 规则。>

### Boot recipe, for every live lane

每条现场通道在独立云虚拟机的 PR head 上运行，通过 `cursor-team-kit` 的 `control-ui` 或 `control-cli` 驱动。

- [ ] `git fetch origin <head-branch> && git checkout <head SHA>`。
- [ ] <启动后端和界面，等待就绪。>
- [ ] <只通过控制技能命令输入，列出只读诊断。>
- [ ] 每张截图保存到 `/tmp/swarm-<pr-id>/worker-<n>/<slug>.png`，报告中返回路径。

## <以动词短语表达任务> (<PR id>)

**Depends on.** <PR id, or None.>（依赖项）

**Files.**

- [ ] 编辑 `<path>`。
- [ ] 创建 `<path>`。
- [ ] 删除 `<path>`。

**Build.**

- [ ] <一项改动，指出符号和文件。>

**You see.**

- [ ] <一个可观察结果，包含确切日志行或屏幕状态。>

**Verify, unit.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] <测试文件及新增案例。> 运行 `<command>`。

**Verify, live.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked. Ten lanes on `<swarm workers model>` at the PR head, per the boot recipe.

- [ ] Lane 1. Regression lane against trunk. 在主干和 head 运行<同一关键场景>。主干缺少功能时记录事实，并验证<差异新增行为及用户等待的最终状态>。Save `<slug>.png`. Pass when <通过条件>。
- [ ] Lane 2. <场景。> Save `<slug>.png`. Pass when <通过条件>。
- [ ] Lane 3. <场景。> Save `<slug>.png`. Pass when <通过条件>。
- [ ] Lane 4. <场景。> Save `<slug>.png`. Pass when <通过条件>。
- [ ] Lane 5. <场景。> Save `<slug>.png`. Pass when <通过条件>。
- [ ] Lane 6. <场景。> Save `<slug>.png`. Pass when <通过条件>。
- [ ] Lane 7. <场景。> Save `<slug>.png`. Pass when <通过条件>。
- [ ] Lane 8. <场景。> Save `<slug>.png`. Pass when <通过条件>。
- [ ] Lane 9. <场景。> Save `<slug>.png`. Pass when <通过条件>。
- [ ] Lane 10. <场景。> Save `<slug>.png`. Pass when <通过条件>。

**Verify, perf.** Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked.

- [ ] Metric. <主干和 head 都测量的指标。主干无该功能时，还要说明差异新增工作及用户等待的端到端状态。>
- [ ] Probe. <在主干和 head 交错运行的命令或过程，双方都必须产生指标。>
- [ ] Baseline. 先记录主干 <value>。
- [ ] Rule. <head 对照主干的规则及失败数字。场景不同时，为新增工作和用户可见最终状态增加绝对预算，不使用无效比例。>

**Review gate.** 操作者合并前审阅。

- [ ] 将通道 <n> 的截图（screenshot）复制到 `<media path>/<pr-id>-review-<slug>.png`。
- [ ] 在通道虚拟机录制改动的 30 至 60 秒视频（video），保存为 `<media path>/<pr-id>-review.mp4`。
- [ ] 在聊天发布截图和视频。停在可合并状态，等待操作者（operator）点击。

**Merge.**

- [ ] 根代理针对精确 head SHA 的干净判定。
- [ ] Bugbot 分流完成。
- [ ] 判定后变基到当前主干，patch-id 不变。
- [ ] <负责人 squash 合并自己的 PR，或根代理将其加入 base 分支堆叠，由操作者自底向上合入。>

## Close the program

- [ ] 上方每个复选框都有证据并已勾选。
- [ ] 按执行手册要求向操作者报告。

## Appendix A. Prototype evidence

<原型回答的每个开放问题，附分支、SHA 和产物链接。仍未证明的每个问题。>

## Appendix B. Alternatives rejected

<权衡过的每个方案及未采用原因。>

## Appendix C. Risks

<每项风险、落在哪个 PR，以及负责人要观察什么。>

## Appendix D. Links and reading list

<编辑前要读的文档。哪些 PR 使用 `pstack/skills/how/SKILL.md` 和 `pstack/skills/interrogate/SKILL.md`。按 `pstack/skills/show-me-your-work/SKILL.md` 记录的轨迹。>
````

**回复：** 计划路径、PR id 及依赖关系和需审阅集合、原型证明了什么及仍未证明什么、检查脚本输出。
