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

默认角色模型映射见下方第 5 步规则格式。`~/.cursor/rules/pstack-models.mdc` 已存在时，读取并将 `# budget` 行和角色值视为当前选择，否则从默认值开始。角色不在第 5 步中的行，例如 `hardest tasks`、`architect runners`、`reflect tooling` 或 `why investigators`，属于已停用角色，应删除。

旧版审查组先后用过其他 Gemini 模型和 `gemini-4-neon-high`。在任何规则的面板角色（`arena runners`、`arena cross-judge pool`、`interrogate reviewers`）中，将 `gemini-4-neon-high` 或不属于 `gemini-4-neon-*` 的 `gemini-4-*` 旧默认值改成 `gemini-4-neon-xhigh`。其他级别的 Gemini 4 Neon 是用户选择，保留。告知替换了哪些条目。

缺少 `# defaults: 3` 的规则来自旧配置。它为每个角色都写了一行，其中可能含有旧默认值。在第 3 步之前做以下替换。

- `arena cross-judge pool` 恰好含 `claude-fable-*`、`claude-opus-*`、`gemini-*` 各一项时，无论顺序如何都使用第 5 步列表。Fable 和 Opus 属于同一供应商，能用 Fable 裁判时也能用 Opus。
- 将 `# budget: unlimited` 改成 `large`，任何角色都不超过 `xhigh`。
- 若也无 `# defaults: 2`，将匹配 `grok-*` 的标识视为旧值。`feature, refactoring`、`bug-fix`、`perf-issue`、`hillclimb`、`swarm workers` 的旧值换为第 5 步默认值。面板角色（`arena runners`、`arena cross-judge pool`、`interrogate reviewers`）若恰好有一个 `claude-opus-*` 和一个旧值，顺序不限，换为第 5 步列表。其他列表中每个旧值改为 `claude-opus-5-5-high-fast`。

保留其他所有用户选择，包括其他角色中的旧标识和全部 `inherit-parent` 或 `auto` 值。告知替换了哪些值。

<a id="3-budget-map-and-confirm"></a>
### 3. 选择预算、映射并确认

**(a) 询问预算。** 优先 AskQuestion，不用自由文本。提供下列三个选项，标签必须原样保留；规则记录当前预算时应指出。没有规则时，说明 `large` 与技能默认值一致。

- `large — xhigh reasoning`（大预算，xhigh 推理）
- `medium — high reasoning`（中预算，high 推理）
- `small — medium reasoning`（小预算，medium 推理）

**(b) 应用预算。** 从技能默认值构建工作表。重跑时保留用户修改过的系列、列表或别名（`inherit-parent`、`auto`）。系列按 **arena** 阶段 A 定义，Fable 单列。推理级别按 `xhigh` > `high` > `medium` > `low` 排列。`large` 保持角色默认，`medium` 降一档，`small` 降两档，到底不再降，最高 `xhigh`。多数默认值是 `xhigh`，预算标签说明它们调整后的位置。每个实际标识（含面板成员）的末段或末尾 `fast` 前一段改为目标级别。未检测到结果时，在同系列已检测标识中取不高于目标的最高级，否则标为待选。别名不变。例如 `medium` 把 `claude-opus-5-5-xhigh-fast` 和 `claude-opus-5-5-high-fast` 分别改为 `claude-opus-5-5-high-fast` 和 `claude-opus-5-5-medium-fast`，`small` 则分别改为 `claude-opus-5-5-medium-fast` 和 `claude-opus-5-5-low-fast`。Opus 5.5 总以 `-fast` 结尾。Fable 5.2 和 Gemini 没有 fast 标识。Gemini 4 Neon 从 `low` 到 `xhigh`，无 `max` 或 `fast`。面板中按自身最高级别调整，三档预算依次对应 `gemini-4-neon-xhigh`、`gemini-4-neon-high`、`gemini-4-neon-medium`。

**(c) 展示角色并确认。** 展示每个角色及模型，将不在检测集合中的真实标识标为待选择。同时列出第 2 步删除的各行。询问原样接受还是修改特定角色，选项为已检测的 `xhigh` 或更低级别模型加 `inherit-parent`、`auto`（两者都表示使用父聊天模型，让 Auto 用户继续使用 Auto）。优先 AskQuestion。面板角色（arena runners、interrogate reviewers）的值是列表，每个条目启动一个子代理，别名也计入，因此列表长度决定数量。`arena cross-judge pool` 也是列表，但 Arena 只运行一个评审，按列表顺序仅尝试不同于父模型供应商的值，因此按偏好排序。Fable 与其他 Claude 模型属于同一供应商。`inherit-parent` 或 `auto` 绝不担任评审。`swarm workers` 是所有工作代理的默认模型，除非竞赛或对比为各组另行指定。

<a id="4-validate"></a>
### 4. 验证

写入的每个真实标识必须在检测集合中且不高于 `xhigh`。`inherit-parent` 和 `auto` 始终通过。所选真实标识不可用时，停止并重新询问。

<a id="5-write-the-rule"></a>
### 5. 写入规则

写入 `~/.cursor/rules/pstack-models.mdc`，包含 `alwaysApply: true`、`# defaults: 3` 行、记录所选标签和目标强度的 `# budget` 行，以及每角色一行，使用与 poteto-mode 相同的标签。覆盖整个文件，让重跑保持幂等。格式如下（角色配置行与预算键保持英文供技能识别）：

```
---
description: pstack 各角色模型选择（覆盖技能默认值）
alwaysApply: true
---
# pstack 模型配置。每个角色一行。删除某行即回退到技能默认值。
# 值为 `inherit-parent` 或 `auto` 时，角色使用父聊天模型（省略 Task `model` 并启动 `generalPurpose`）。面板列表中的别名项仍计入并行数量。
# defaults: 3
# budget: large (xhigh)
feature, refactoring: claude-opus-5-5-xhigh-fast
bug-fix: claude-opus-5-5-xhigh-fast
perf-issue: claude-opus-5-5-xhigh-fast
hillclimb: claude-opus-5-5-xhigh-fast
judgment and prose: claude-opus-5-5-xhigh-fast
arena runners: claude-fable-5-2-high, claude-opus-5-5-high-fast, gemini-4-neon-xhigh
arena cross-judge pool: claude-opus-5-5-high-fast, gemini-4-neon-xhigh
swarm workers: claude-opus-5-5-high-fast
interrogate reviewers: claude-fable-5-2-high, claude-opus-5-5-high-fast, gemini-4-neon-xhigh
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
