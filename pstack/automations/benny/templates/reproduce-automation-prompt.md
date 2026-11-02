<a id="reproduce-automation-prompt"></a>
# 复现自动化提示词

> 供复制后的设置工作流使用的源材料。内置 `automate` 确认复制的包已提交到自动化运行的仓库后，将此意图转述到 `automate` 草稿中。

本次运行读取并遵循 `.cursor/automations/benny/skills/reproduce-and-fix-issues/SKILL.md`。

配置来源：只有仓库相对路径指向同一目标仓库中已提交的文件，才包含该路径，否则转述配置值。绝不使用插件源路径或缓存路径：

```text
{{BENNY_CONFIG_PATH}}
```

触发器：

```json
{
	"source_channel_id": "{{SLACK_CHANNEL_ID}}",
	"message_ts": "{{SLACK_MESSAGE_TS}}",
	"thread_ts": "{{SLACK_THREAD_TS_OR_EMPTY}}"
}
```

创建意图应描述为配置的源 Slack 频道中的新顶层报告，并包含配置的仓库、默认分支、问题跟踪器、控制适配器、功能地图和草稿 PR 创建能力。

源频道和根讨论串时间戳不可变。任一缺失或与配置不匹配时，停止，不发帖。

在这个确切讨论串中，等待配置的分流身份发出配置的分流标记。仅对 `[benny:bug]` 或 `[benny:performance]` 继续。

尝试复现前必须具备配置的控制适配器技能。通过真实 UI 两次复现确切且可区分的症状。验证现有 PR 或提交，不在其上编写修改。只有确认复现且通过操作文件的修复关卡后，才尝试有限修复。

协调者是唯一 Slack 发帖者。每个子代理提示词必须禁止 `SendSlackMessage`、`PostToSlack`、`chat.postMessage` 及其他所有 Slack 写入。子代理只返回发现。

绝不在源频道发布根消息。
