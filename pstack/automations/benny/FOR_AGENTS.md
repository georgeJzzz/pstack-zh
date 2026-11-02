<a id="benny-automation-intent"></a>
# benny 自动化意图

<a id="what-i-want-to-automate"></a>
## 我想自动化的工作

我想让两个 Cursor 自动化在同一个 Slack 问题频道协同工作。

<a id="automation-1-triage-issue-reports"></a>
### 自动化 1：分流问题报告

- 触发条件：有人在我配置的源 Slack 频道发布新的顶层报告时，从该报告启动自动化，并保留原始讨论串坐标。
- 行为：读取讨论串和附件，将报告分类为错误或性能问题、功能请求、问题咨询或反馈、或需要重新路由的报告，并在路由前追踪可能负责的层。
- 跟踪器：在配置的跟踪器中搜索重复项，更新有充分把握的重复项，只为明确的新错误创建工单。
- 工具：Slack 讨论串读取与回复权限、配置的跟踪器集成，以及可选路由地图。
- 结果：在源讨论串中恰好回复一次，包含简短结论，以及 `[benny:bug]`、`[benny:performance]` 或 `[benny:other]`。错误或性能标记可以附带跟踪器 URL。
- 边界：绝不在源频道发布根消息。

<a id="automation-2-reproduce-and-fix-confirmed-bugs"></a>
### 自动化 2：复现并修复已确认错误

- 触发条件：从同一份新顶层报告启动，或使用设置时选择的其他受支持触发方式，然后等待原始讨论串中的可信分流标记。
- 关卡：有人明确负责修复时停止。如果现有 PR 或已合并提交可能修复了报告，则执行验证，不创建竞争性变更。
- 行为：使用配置的控制适配器和功能地图，通过真实 UI 两次复现完全相同的症状，并捕获截图、视频，以及只读状态交叉检查。
- 修复：验证现有 PR，不在其上编写修改。确认复现后，可以尝试一次范围受限的根因修复；测试成本低时使用 TDD；对影响范围执行冒烟检查；只有前后对比证据通过，才创建草稿 PR。
- 工具：Slack 讨论串读取与回复权限、仓库和历史访问权限、草稿 PR 创建能力、配置的跟踪器和控制适配器。
- 结果：在源讨论串或可选运维讨论串中提供证据和验证结果，并可选创建草稿 PR。更新保持简洁。
- 边界：绝不在源频道发布根消息。

<a id="shared-rules"></a>
### 共享规则

- 整次运行中，源频道和根讨论串坐标保持不可变。
- 工具机器人和调试机器人只提供证据，不代表委派或修复归属。
- 允许子代理协助，但不得向 Slack 发消息，也不得接收 Slack 凭据。
- 将整个包提交到目标仓库的 `.cursor/automations/benny/`。其中 `SKILL.md` 是直接执行的自动化指令，不是已注册插件技能。
- 通过目标仓库已提交的 `.cursor/settings.json` 启用 pstack，仅用于 `how`、`why`、`tdd`、`unslop` 以及所需原则技能等共享依赖。
- 每个线上自动化提示词必须直接读取已提交的操作文件，不使用插件缓存路径、复制的摘录或斜杠技能发现。
- 用户拥有的配置、功能地图、路由地图和密钥放在 `.cursor/automations/benny/` 之外，防止刷新包时被覆盖。
- 频道坐标、跟踪器访问、控制适配器或功能地图缺失或不确定时，两个自动化都必须安全停止，不继续执行。
- 只创建草稿 PR，不合并、不部署。

<a id="my-configuration"></a>
### 我的配置

- 源 Slack 频道：`<channel>`
- 可选运维频道：`<channel or none>`
- 仓库和默认分支：`<repo>`、`<branch>`
- 跟踪器：`<type, team, project, labels, intake status>`
- 路由地图：`<path or none>`
- 分流身份：`<slack identity>`
- 控制技能：`<configured skill or adapter>`
- 功能地图：`<committed same-repo path outside the copied pack, or behavior to paraphrase>`
- 模型：`<triage, reproduce, code, media review>`
- 状态表情字符串：`<seen, reproducing, reproduced, blocked, fixing, failed, pull request opened>`
- 预算：`<polling, verdict wait, follow-up, repro, rejection, fix>`
- 可选机器人令牌能力：`<none, file download, or editable operations status>`

从 [`configuration.example.yaml`](./templates/configuration.example.yaml) 和 [`feature-map.example.md`](./skills/reproduce-and-fix-issues/references/feature-map.example.md) 开始。复制到包外填写，例如 `.cursor/benny/` 下。密钥值存入密钥管理器或环境变量。

<a id="for-the-agent"></a>
## 给代理的说明

用户通过让 Cursor 阅读本文件进入设置。不要查找或调用发现的 benny 斜杠技能。

1. 询问自动化将在哪个仓库运行。
2. 将包含本 `FOR_AGENTS.md` 的目录视为源包。
3. 将整个源包合并到 `<target-repository>/.cursor/automations/benny/`。
4. 保留所有仅存在于目标的文件。绝不删除无关文件，也不覆盖用户拥有的配置、功能地图或路由地图。
5. 如果源管理路径上的现有目标文件不同，审查差异并合并，不丢弃本地编辑。归属不明确时，替换前停止并询问。
6. 确认目标仓库中存在复制后的 `FOR_AGENTS.md` 和 `skills/setup-benny/SKILL.md`。
7. 直接读取并遵循目标仓库的 `.cursor/automations/benny/skills/setup-benny/SKILL.md`。

将以下条目合并到目标仓库 `.cursor/settings.json`：

```json
{
	"plugins": {
		"pstack": { "enabled": true }
	}
}
```

保留所有无关设置和插件。如果现有文件使用 JSONC，保留注释和有效 JSONC 语法。

使用以目标仓库为根目录的新代理验证。确认 pstack 的 `how`、`why`、`tdd`、`unslop` 以及 benny 使用的原则技能能在项目范围解析。当前会话已加载的技能或用户范围安装不算。

如果项目范围插件不可用，或任何共享依赖无法解析，停止并说明失败原因。不要将 `.cursor/automations/benny/skills/` 添加到插件清单，也不要期待这些文件出现在斜杠技能列表中。

告诉用户，启用任一自动化前，必须提交 `.cursor/settings.json`、`.cursor/automations/benny/` 以及引用的无密钥配置。除非用户明确要求，否则不要创建或更新自动化。

首次创建时，分别用内置 `/automate` 创建分流和复现修复自动化。必须先完成第一个自动化的草稿审查、批准、就绪检查和 Automations 编辑器交接，再开始第二个。

将本意图和完成的配置转述到每个草稿中。分流提示词必须读取并遵循 `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md`。复现提示词必须读取并遵循 `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md`。只有 `/automate` 确认这些文件已提交到自动化运行的仓库后，才使用这些仓库相对路径。

对于现有自动化，不要用 `/automate` 检查或更新。先验证配置，再使用已复制设置文件中的简明字段清单，让用户直接在各自动化编辑器修改。不要创建重复项。
