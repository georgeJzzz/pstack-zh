<a id="triage-automation-prompt"></a>
# 分流自动化提示词

> 供复制后的设置工作流使用的源材料。内置 `automate` 确认复制的包已提交到自动化运行的仓库后，将此意图转述到 `automate` 草稿中。

本次运行读取并遵循 `.cursor/automations/benny/skills/triage-issue-reports/SKILL.md`。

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

创建意图应描述为配置的源 Slack 频道中的新顶层报告。

源频道和根讨论串时间戳不可变。任一缺失或与配置不匹配时，停止，不发帖，也不写问题跟踪器。

已提交操作文件负责分类、附件审查、原因追踪、路由、去重、跟踪器写入和最终结论。不发布进度消息。绝不在源频道发布根消息。

协调者是唯一 Slack 发帖者。受委派工作代理必须只读、只返回发现，并明确禁止所有 Slack 写操作。

唯一一条结论必须以且仅以一个配置的标记结束：

```text
[benny:bug]
[benny:performance]
[benny:other]
```

错误或性能标记可添加 `tracker=<URL>`。
