---
name: setup-pstack
description: 配置 pstack 各角色使用的模型与推理预算。检测可用模型并写入始终应用的规则，覆盖技能默认值。用于 /setup-pstack、“配置 pstack 模型”“pstack 预算”，或修改 pstack 模型选择。
---

<a id="setup-pstack"></a>
# 配置 pstack

在 Claude Code 中，每个会话执行本技能前，先读一次 [Claude Code 适配说明](../../docs/harness/claude-code.md)。该说明将 pstack 技能中的 Cursor 名称映射为 Claude Code 名称。

写入 `~/.cursor/rules/pstack-models.mdc`，作为始终应用的规则，设置 pstack 各角色模型。

<a id="steps"></a>
## 步骤

<a id="1-detect-available-models"></a>
### 1. 检测可用模型

枚举本会话可传给 `Task` 子代理的模型标识，这是可靠来源。Cursor 若还提供列出用户获授权模型的 API 或 CLI，优先用它获取完整列表。无法检测任何模型时，请用户粘贴可访问标识。绝不写入未确认可用的真实标识。别名 `inherit-parent` 和 `auto` 始终有效，即使它们不是检测到的标识。

<a id="2-load-current-state"></a>
### 2. 加载当前状态

默认角色模型映射见下方第 5 步规则格式。`~/.cursor/rules/pstack-models.mdc` 已存在时，读取并将 `# budget` 行和角色值视为当前选择，否则从默认值开始。角色不在第 5 步中的行，例如 `how critics`，属于已停用角色，应删除。

<a id="3-budget-map-and-confirm"></a>
### 3. 选择预算、映射并确认

**(a) 询问预算。** 优先 AskQuestion，不用自由文本。提供下列四个选项，标签必须原样保留；规则记录当前预算时应指出。没有规则时，说明 `large` 与技能默认值一致。

- `unlimited — max reasoning`（不限预算，max 推理）
- `large — xhigh reasoning`（大预算，xhigh 推理）
- `medium — high reasoning`（中预算，high 推理）
- `small — medium reasoning`（小预算，medium 推理）

**(b) 应用预算。** 从技能默认值建立工作表，重新运行时保留曾按模型家族、列表或别名（`inherit-parent`、`auto`）修改的角色。`unlimited`、`large`、`medium`、`small` 将每个真实标识（包括面板条目）的推理 token 分别设为 `max`、`xhigh`、`high`、`medium`。推理 token 是最后一个 token，或末尾 `fast` 前的 token，等级为 `max` > `xhigh` > `high` > `medium` > `low`。结果不在已检测标识中时，使用同家族中不高于目标且推理级别最高的可用标识，否则将角色标为待选择。`inherit-parent` 和 `auto` 不变。因此 `unlimited` 将 `claude-opus-5-5-xhigh` 改为 `claude-opus-5-5-max`。Grok 最高为 `xhigh`，所以 `unlimited` 下回退到 `xhigh`，保留 `grok-4.7-xhigh-fast`。`large` 保持两种默认值；`small` 将其改为 `claude-opus-5-5-medium` 和 `grok-4.7-medium-fast`。

**(c) 展示角色并确认。** 展示每个角色及模型，将不在检测集合中的真实标识标为待选择。同时列出第 2 步删除的各行。询问原样接受还是修改特定角色，选项为已检测模型加 `inherit-parent`、`auto`（两者都表示使用父聊天模型，让 Auto 用户继续使用 Auto）。优先 AskQuestion。面板角色（arena runners、architect runners、interrogate reviewers）的值是列表，每个条目启动一个子代理，别名也计入，因此列表长度决定数量。`arena cross-judge pool` 也是列表，但 Arena 只运行一个评审，按列表顺序仅尝试不同于父模型家族的值，因此按偏好排序。`inherit-parent` 或 `auto` 绝不担任评审。`swarm workers` 是所有工作代理的默认模型，除非竞赛或对比为各组另行指定。

<a id="4-validate"></a>
### 4. 验证

写入的每个真实标识必须在检测集合中。`inherit-parent` 和 `auto` 始终通过。所选真实标识不可用时，停止并重新询问。

<a id="5-write-the-rule"></a>
### 5. 写入规则

写入 `~/.cursor/rules/pstack-models.mdc`，包含 `alwaysApply: true`、记录所选标签和目标强度的 `# budget` 行，以及每角色一行，使用与 poteto-mode 相同的标签。覆盖整个文件，让重跑保持幂等。格式如下（角色配置行与预算键保持英文供技能识别）：

```
---
description: pstack 各角色模型选择（覆盖技能默认值）
alwaysApply: true
---
# pstack 模型配置。每个角色一行。删除某行即回退到技能默认值。
# 值为 `inherit-parent` 或 `auto` 时，角色使用父聊天模型（省略 Task `model`）。面板列表中的别名项仍计入并行数量。
# budget: large (xhigh)
feature, refactoring: grok-4.7-xhigh-fast
bug-fix: grok-4.7-xhigh-fast
perf-issue: grok-4.7-xhigh-fast
hillclimb: grok-4.7-xhigh-fast
judgment and prose: claude-opus-5-5-xhigh
hardest tasks: claude-opus-5-5-xhigh
how explorer: grok-4.7-xhigh-fast
how explainer: claude-opus-5-5-xhigh
why investigators: grok-4.7-xhigh-fast
why synthesizer: claude-opus-5-5-xhigh
reflect tooling: grok-4.7-xhigh-fast
reflect judgment, divergent, synthesizer: claude-opus-5-5-xhigh
arena runners: claude-opus-5-5-xhigh, grok-4.7-xhigh-fast
arena cross-judge pool: claude-opus-5-5-xhigh, grok-4.7-xhigh-fast
swarm workers: grok-4.7-xhigh-fast
architect runners: claude-opus-5-5-xhigh, grok-4.7-xhigh-fast
interrogate reviewers: claude-opus-5-5-xhigh, grok-4.7-xhigh-fast

```

<a id="6-confirm"></a>
### 6. 确认

告知用户规则已写入，对新会话生效。重新运行本技能可更新规则。

<a id="7-offer-a-verification-skill-optional"></a>
### 7. 提议验证技能（可选）

检查项目是否已有驱动真实应用进行验证的方法（`verify-*` 技能或现有工具）。没有时只提议一次：“需要一个项目内验证技能，让代理像用户一样操作应用并证明改动有效吗？我可以用 /create-verification-skill 生成。”用户同意则调用 `/create-verification-skill`（从 pstack 安装位置解析，可在工作区、用户或插件目录）。不同意则继续，不追问。

<a id="8-offer-a-formal-verification-skill-optional"></a>
### 8. 提议形式化验证技能（可选）

检查项目是否已有形式化验证技能（针对代码运行模型检查器、证明或其他验证器的项目技能）。没有时只提议一次：“需要形式化验证技能，让代理证明代码某个关键属性在范围内所有情况都成立，而不仅是测试覆盖的情况吗？我可以用 /create-formal-verification-skill 生成。”用户同意则调用 `/create-formal-verification-skill`（从 pstack 安装位置解析，可在工作区、用户或插件目录）。不同意则继续，不追问。
