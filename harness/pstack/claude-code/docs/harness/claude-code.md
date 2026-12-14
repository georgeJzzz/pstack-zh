<a id="pstack-in-claude-code"></a>
# 在 Claude Code 中使用 pstack

pstack 技能使用 Cursor 的名称。在 Claude Code 中，每个会话先读一次本文件，再按下表转换技能中的 Cursor 名称。`<pstack>` 表示包含 `skills/` 和 `docs/` 的目录。若某个 Cursor 字段在表中没有对应项，省略该字段并说明。不得传入工具 schema 不接受的字段或值。

<a id="tools"></a>
## 工具

| Cursor | Claude Code |
| --- | --- |
| `Task` | `Agent` |
| `AskQuestion` | `AskUserQuestion`。`-p` 模式下没有此工具，改用普通文本提问。 |
| 创建待办清单或将步骤复制到 todolist 工具 | 会话提供 `TodoWrite` 时使用它，否则在回复中维护清单，并在每个阶段更新。 |
| 调用其他 pstack 技能（Run another pstack skill，`/name` 或“**name** 技能”） | 用 `Read` 读取 `<pstack>/skills/<name>/SKILL.md` 并遵循其中的指令。`Skill` 工具拒绝调用大多数 pstack 技能。让用户输入命令时，写成 `/pstack:<name>`。 |
| `Grep`、`Glob` | 会话没有 `Grep` 或 `Glob` 时，通过 `Bash` 运行 `rg`。 |

<a id="subagent-fields"></a>
## 子代理字段

| Cursor | Claude Code |
| --- | --- |
| `subagent_type: generalPurpose` | `subagent_type: "general-purpose"` |
| `poteto-agent`、`comment-sicko` | `pstack:poteto-agent`、`pstack:comment-sicko` |
| `poteto-agent` 文件中的 `model:` 行 | 这是 Cursor 标识。每次用 `Agent` 启动 `pstack:poteto-agent` 时，按模型表传递 `model` 和 `effort`，避免把该标识发送给 API。 |
| `readonly: true` | `subagent_type: "Explore"`。此类型仍可使用 `Bash`，所以任务说明还必须写明“不要编辑文件”，结束后检查 `git status`。 |
| `readonly: false` | `general-purpose`。保留会话的 MCP 服务器。 |
| `environment: "cloud"` | `isolation: "worktree"`。指定执行者应检出的分支或提交。 |
| `environment: "local"` | 省略。 |
| `cloud_base_branch: <b>` | 告诉执行者先检出 `<b>`。 |
| `run_in_background: true` | 省略。子代理默认在后台运行，完成后会通知你。 |
| `resume` | 启动新代理，将先前的结果粘贴到任务说明中。 |
| `file_attachments` | 在任务说明中列出路径。 |

<a id="models"></a>
## 模型

| Cursor | Claude Code |
| --- | --- |
| `claude-<family>-<version>-<effort>[-fast]`，例如 `claude-opus-5-5-xhigh` | `model: "opus"` 和 `effort: "xhigh"`。`model` 只接受 `opus`、`sonnet`、`haiku`、`fable`。去掉 `-fast`。 |
| `gemini-*` 或其他非 Claude 模型标识 | 省略 `model`，让代理使用会话模型，并说明这一点。 |
| `auto` 或 `inherit-parent` | 省略 `model`。 |
| `pstack-models.mdc` 规则、`~/.cursor/rules/pstack-models.mdc` | `~/.claude/rules/pstack-models.md`。Claude Code 会在每个新会话中加载它，因此角色配置行已在上下文中。若没有，读取该文件。文件或对应角色行不存在时，使用技能的默认模型标识。 |
| `<model> <effort>` 格式的角色值，例如 `opus high` | `model: "opus"` 和 `effort: "high"`。 |

<a id="setup-pstack"></a>
## setup-pstack

Claude Code 在每个新会话中加载 `~/.claude/rules/` 下的所有 `.md` 文件，因此 `setup-pstack` 将规则写到那里。遵循技能步骤，并作如下调整：

- 检测。可用模型是 `Agent` 工具 schema 列出的 `model` 值，各自搭配一个 `effort` 值。实际模型写成 `<model> <effort>`，例如 `opus xhigh`。推理强度是最后一个词，因此预算步骤可以按原样执行。
- 默认映射为 `claude-opus-5-5-xhigh-fast` 对应 `opus xhigh`，`claude-opus-5-5-high-fast` 对应 `opus high`，`claude-fable-5-2-high` 对应 `fable high`，`gemini-4-neon-xhigh` 对应 `inherit-parent`。
- 写入。将规则写入 `~/.claude/rules/pstack-models.md`，不含 frontmatter。依次写入注释行、`# budget` 行，以及步骤 5 中每个角色各占一行的配置。覆盖整个文件。不得将角色配置写进 `CLAUDE.md` 或 `AGENTS.md`。

<a id="paths"></a>
## 路径

| Cursor | Claude Code |
| --- | --- |
| `.cursor/skills/`、`~/.cursor/skills/` | `.claude/skills/`、`~/.claude/skills/` |
| `~/.cursor/plugins/`、`.cursor-plugin/plugin.json` | `~/.claude/plugins/`、`.claude-plugin/plugin.json` |
| `.cursor/rules/*.mdc`、始终应用的规则 | `CLAUDE.md`，或在没有 `CLAUDE.md` 时使用 `AGENTS.md`。Claude Code 不读取 `.mdc` 文件。模型规则是例外，见“模型”。 |
| `https://github.com/cursor/plugins/blob/main/pstack/<path>` | 文件存在时使用 `<pstack>/<path>`。插件包含技能、`docs/guide/` 和 `README.md`。读取本地副本，不要从远端获取。用户需要链接时再提供 URL。 |
| `~/.cursor/projects/<slug>/agent-transcripts/` 中的会话记录 | `~/.claude/projects/<slug>/<session>.jsonl`。slug 由工作区路径中的每个 `/` 和 `.` 替换为 `-` 得到，例如 `/Users/you/proj` 变为 `-Users-you-proj`。目录直属的最新 `.jsonl` 是当前会话。其 `<session>/subagents/` 子目录保存子代理记录。只读取当前工作区的目录。 |

<a id="cursor-only-features"></a>
## Cursor 专有功能（Cursor-only features）

Claude Code 没有 Cursor Automations、Bugbot、Cursor 云代理或内置 PR 工具。步骤需要这些功能时，在回复中写一行 `Claude Code 中已跳过：<步骤>。<原因>。`，然后继续下一步。不要停下、提问或重试。后续步骤依赖被跳过步骤的产物（例如 URL 或密钥）时，留下占位符，并在说明行中指出。

| Cursor | Claude Code |
| --- | --- |
| Cursor Automations：例程、`update_state` 例程调用、`api2.cursor.sh/automations` webhook、例程唤醒和 `SendToUser` 密钥请求 | 跳过并写出说明行。 |
| Bugbot | GitHub PR 中的 Bugbot 评论属于普通审查讨论，按步骤提供的代码托管平台命令处理。若 PR 没有 Bugbot 检查或评论，则跳过启动、等待或配置 Bugbot 的步骤。 |
| Cursor 云代理 | 按“子代理字段”将 `environment: "cloud"` 映射为 worktree。需要云代理本身的步骤（例如查看其控制台状态或使用其独立机器）应跳过。 |
| 内置 PR 工具 | 使用步骤给出的代码托管平台命令，例如 `gh pr create`。这不算跳过，无需说明行。 |
