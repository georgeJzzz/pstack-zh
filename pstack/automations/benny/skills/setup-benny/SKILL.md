---
name: setup-benny
description: 配置 Benny 并准备其分流与复现自动化。安装 Benny，或更改 Slack、跟踪器、仓库、路由、控制、模型或预算设置时使用。
disable-model-invocation: true
---

<a id="set-up-benny"></a>
# 设置 Benny

Benny 是 pstack 中默认休眠的自动化包。插件清单仅暴露 pstack 的常规技能根目录；本文件和两份操作文件都不是斜杠技能。

用户通过让 Cursor 阅读包内 `FOR_AGENTS.md` 进入设置。引导流程将整个包复制到目标仓库，然后直接读取 `.cursor/automations/benny/skills/setup-benny/SKILL.md`。

Benny 需要外部配置和两个实际运行的 Cursor 自动化。

除非用户明确要求，否则不要创建或更新自动化。绝不将密钥值放入插件文件、提示词或已提交配置。

<a id="1-copy-the-pack-and-enable-shared-pstack-skills"></a>
## 1. 复制包并启用共享 pstack 技能

在询问 Benny 配置和调用内置 `/automate` 技能前完成本步骤。

询问自动化将在哪个仓库运行。源包是包含 `FOR_AGENTS.md` 的目录，目标为 `<target-repository>/.cursor/automations/benny/`。

将整个源包合并到目标：

1. 目标不存在时创建。
2. 将每个源文件复制到相同相对路径。
3. 保留仅存在于目标的文件。安装或刷新时绝不删除无关文件。
4. 将用户拥有的配置、功能地图和路由地图放在目标之外，绝不覆盖。
5. 现有源管理文件不同时，检查差异并合并，不丢弃本地编辑。归属不明时，替换前停止并询问。
6. 验证目标包含 `FOR_AGENTS.md`、本设置文件、两份操作文件、其参考资料和模板。

如果已经从目标位置读取本文件，视为复制完成，但继续前仍执行相同验证。

在目标仓库 `.cursor/settings.json` 添加 pstack。文件或 `.cursor` 目录不存在时创建。

将以下条目合并到现有 JSON 或 JSONC：

```json
{
	"plugins": {
		"pstack": { "enabled": true }
	}
}
```

保留所有无关顶层设置和其他插件条目。如果 `plugins.pstack` 已存在，只修改 `enabled` 值。文件使用 JSONC 时，保留注释和有效 JSONC 语法。编辑后验证文件。

重新加载目标项目，或启动以该仓库为根目录的新代理。确认以下共享 pstack 技能可从项目范围解析：

- `how`
- `why`
- `tdd`
- `unslop`
- `principle-separate-before-serializing-shared-state`
- `principle-minimize-reader-load`
- `principle-guard-the-context-window`
- `principle-sequence-verifiable-units`
- `principle-fix-root-causes`
- `principle-prove-it-works`

当前会话加载的技能或用户范围插件不算。检查必须证明目标仓库的新代理通过项目设置获得 pstack。

项目范围插件安装不可用，或任一共享依赖无法解析时，停止并说明失败。

直接从 `.cursor/automations/benny/` 读取 Benny 文件。不要将此目录加入插件清单，也不要期待其中 `SKILL.md` 出现在斜杠技能列表中。

告诉用户，启用任一自动化前，必须提交 `.cursor/settings.json`、`.cursor/automations/benny/` 及引用的无密钥配置。用户未要求时，不要提交。

检查通过后，线上自动化提示词可以通过稳定的仓库相对路径读取已提交操作文件，不得嵌入插件缓存路径或复制文件内容。

<a id="2-adapt-the-configuration"></a>
## 2. 调整配置

打开复制后的示例：

- `../../templates/configuration.example.yaml`
- `../reproduce-and-fix-issues/references/feature-map.example.md`

在 `.cursor/automations/benny/` 之外创建用户拥有的副本。这些属于配置文件，不属于包文件。示例位置：

- 项目配置，例如 `.cursor/benny/configuration.yaml`
- 项目功能地图，例如 `.cursor/benny/feature-map.md`
- 项目路由地图，例如 `.cursor/benny/routing.md`
- 用户配置，例如 `~/.config/benny/configuration.yaml`
- 用户功能地图，例如 `~/.config/benny/feature-map.md`

为自动化可能复现的每个面向用户的功能填写一节功能地图。保持用户视角，不把实现细节或当前代码路径固定在地图中。

不要编辑复制后的示例。刷新包时，可以在审查冲突后更新源管理文件，但绝不触碰用户拥有的副本。

如果新自动化检出必须读取这些内容，优先使用目标仓库中已提交且无密钥的文件，否则将所需值转述到线上提示词。只有内置 `/automate` 确认文件已提交到自动化运行的仓库后，才引用仓库文件。

对已提交的包和配置文件使用稳定的仓库相对路径。线上自动化绝不引用插件源目录或插件缓存路径。

<a id="3-fill-the-required-choices"></a>
## 3. 填写必需选项

询问或确认：

- 源 Slack 频道 ID
- 可选运维或状态频道 ID
- 仓库 URL 和默认分支
- 分流身份或 Slack 用户 ID
- 问题跟踪器类型、团队、项目、标签和受理状态
- 跟踪器适配器技能或 MCP 操作
- 可选路由地图路径
- 必需的控制技能名称
- 必需的面向用户的功能地图路径
- 状态表情字符串
- PR URL 格式
- 轮询和工作量预算
- 分流、复现、代码工作和媒体审查的模型标识

只使用用户 Cursor 模型选择器或受支持模型列表中显示可用的标识。不要猜测标识，也不要沿用私有默认值。

源频道、分流身份、仓库、跟踪器适配器、控制技能和功能地图必须明确。任何必需值仍有歧义时，设置失败。

保存前，对最终自动化名称、描述和提示词入口应用 pstack 的 `unslop` 技能。

<a id="4-check-integration-capabilities"></a>
## 4. 检查集成能力

分流自动化需要：

- 配置的源 Slack 频道及其讨论串读取权限
- 该频道的讨论串回复权限
- 报告包含媒体时，附件元数据和文件下载权限
- 通过配置的问题跟踪器适配器进行搜索、读取、创建和更新的权限

复现自动化需要：

- 源讨论串读取权限
- 源频道讨论串回复权限
- 可选的已配置运维频道发帖和编辑权限
- 仓库读取和历史访问权限
- 能创建草稿 PR 的操作
- 配置的控制适配器技能

读取和发帖优先使用已配置的 Cursor Slack 操作。可选 `BENNY_SLACK_BOT_TOKEN` 只用于补足狭窄能力缺口，例如编辑一条运维状态消息或下载附件。值存入密钥管理器或环境变量，不放入 YAML。

不要使用未公开记录的集成端点。

<a id="5-prepare-the-routing-map"></a>
## 5. 准备路由地图

如果用户需要重新路由或提醒负责人：

1. 将 `../triage-issue-reports/references/routing.example.md` 复制到 `.cursor/automations/benny/` 之外。
2. 用公开值或组织内部值替换每个占位符。
3. 默认关闭负责人提醒。
4. 只允许提醒配置的功能负责人，或有充分证据确认的疑似回归作者。

未配置路由地图时，分流可以分类报告，但不能猜目标或负责人。

<a id="6-verify-the-control-adapter"></a>
## 6. 验证控制适配器

阅读 `../reproduce-and-fix-issues/references/control-adapter.md` 和用户完成的功能地图。

确认指定技能能够：

- 启动目标应用
- 通过真实 UI 导航到每个已映射功能
- 通过声明的适配器动作操作已映射状态
- 检查状态而不强制制造结果
- 捕获截图
- 开始和停止录像
- 清理自身进程和临时数据

缺少任何能力时，保持复现自动化禁用。必须安全停止，不能声称完成了实际未执行的复现。

<a id="7-prepare-the-live-automations"></a>
## 7. 准备线上自动化

询问这是首次创建，还是配置现有自动化。

两种路径都以复制包中的 `../../FOR_AGENTS.md` 为主要用户意图来源，了解两个触发器、工具、指令、结果和共享规则。

<a id="first-time-creation"></a>
### 首次创建

一次创建一个自动化。

对每个自动化：

1. 阅读对应的已复制提示词模板，作为次要内部材料。
2. 将 `FOR_AGENTS.md`、完成的 Benny 配置和模板意图转化为完整自然语言请求。
3. 要求线上提示词读取并遵循 `.cursor/automations/benny/` 下确切的已提交操作文件。
4. 使用稳定仓库相对路径，不使用插件源路径或缓存路径。不要把操作文件内容复制到线上提示词。
5. 阅读并遵循内置 `automate` 技能。
6. 让 `automate` 发现 Slack 频道、仓库和已连接集成。
7. 让 `automate` 确认复制的包和引用的配置文件均已提交到自动化运行的同一仓库。
8. 让 `automate` 展示草稿表、获取批准、询问就绪状态，并打开 Automations 编辑器。
9. 完成此自动化的编辑器交接后，再开始下一个。

将根据配置填写的完整分流意图交给 `automate`：

- 名称为 `benny-triage`。
- 每次运行读取并遵循 `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md`。
- 配置的源 Slack 频道中每份新顶层报告都触发。
- 读取触发讨论串，只在其中回复。
- 使用配置的问题跟踪器集成。
- 分类、检查证据、追踪原因、去重，只创建明确的新错误。
- 唯一一条讨论串结论以配置的 `[benny:bug]`、`[benny:performance]` 或 `[benny:other]` 标记结束，可附跟踪器 URL。
- 绝不在源频道发布根消息。

分流编辑器交接完成后，将完整复现修复意图交给 `automate`：

- 名称为 `benny-reproduce`。
- 每次运行读取并遵循 `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md`。
- 由配置的源 Slack 频道中的同一批新顶层报告触发。
- 使用配置的仓库和默认分支。
- 读取源讨论串，只在其中回复。
- 包含 PR 创建能力，以及配置的跟踪器、控制适配器和功能地图要求。除非 `automate` 确认同一仓库中有符合条件的已提交文件，否则转述映射的用户路径和状态。
- 行动前等待可信分流标记。
- 通过映射的真实 UI 两次复现确切症状并捕获证据。
- 验证现有修复，不在其上编写变更。
- 只有确认复现后才尝试可选的有限修复，证据和检查通过后创建草稿 PR。
- 绝不在源频道发布根消息。

不要重复 `automate` 负责的 Slack、仓库、集成、完整性、认证、草稿审查、批准、就绪或编辑器交接工作。

<a id="existing-automations"></a>
### 现有自动化

内置 `automate` 仅用于创建。不要用它搜索、检查或更新现有自动化。

完成配置、路由、控制适配器和功能地图验证后，给用户以下简明编辑器清单。

更新现有分流自动化的：

- 名称和描述
- 直接读取 `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md` 的指令
- 新顶层 Slack 报告触发器和源频道
- Slack 讨论串读取与回复能力
- 问题跟踪器集成
- 转述后的分流指令、仅限讨论串规则和 Benny 结论标记

更新现有复现自动化的：

- 名称和描述
- 直接读取 `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md` 的指令
- 匹配的 Slack 触发器和源频道
- 仓库和默认分支
- Slack 讨论串读取与回复能力
- PR 操作
- 跟踪器、控制适配器和功能地图要求
- 转述后的标记等待、证据、验证和有限修复指令

请用户直接在各自动化的 Automations 编辑器更新。不要创建替代项或重复项。

<a id="creation-boundary"></a>
### 创建边界

绝不直接调用自动化后端服务或后端自动化工具。绝不使用携带草稿字段的浏览器 URL。绝不构造或打开 Cursor 协议深链接。新自动化唯一允许的完成路径，是内置 `automate` 技能经过审查的 Automations 编辑器交接。

编辑器保存后，讨论串安全测试通过前，不启用任何一个自动化。

<a id="8-test-thread-safety"></a>
## 8. 测试讨论串安全

使用测试频道或无害测试报告。

测试前，确认目标仓库的 `.cursor/settings.json`、`.cursor/automations/benny/` 和所有引用的无密钥配置文件，均已提交到自动化检出所用的分支。确认两个线上提示词均指向确切的已提交操作文件。任一检查失败时停止，并告诉用户自动化尚不能启用。

验证：

1. 分流保存根 `thread_ts`，且只作为回复发布一次结论。
2. 结论包含一个配置的标记。
3. 复现仅接受配置的分流身份发出的标记。
4. 复现保持相同的不可变源坐标。
5. 源频道没有出现根消息。
6. 受委派工作代理无法使用任何 Slack 写操作。
7. 坐标缺失、父消息被删除或预检失败时，不发帖，也不创建跟踪器问题。

七项全部通过后，才启用正常流量。
