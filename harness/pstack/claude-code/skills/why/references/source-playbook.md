<a id="source-playbooks"></a>
# 来源操作手册

why 技能为每个可用证据类别启动一名调查者，每人读取下方对应的一份手册。这些手册提供常见 MCP 的具体示例；同类别使用其他 MCP 时，按实际工具调整。

| 类别 | 操作手册 | 示例 MCP |
|---|---|---|
| 源码管理历史 | [`code-archaeology.md`](./sources/code-archaeology.md) | git、`gh` |
| 问题或工单追踪 | [`linear.md`](./sources/linear.md) | Linear，可适配 Jira、GitHub Issues、Plane、Shortcut |
| 长文档 | [`notion.md`](./sources/notion.md) | Notion，可适配 Confluence、Google Docs、Coda |
| 实时团队聊天 | [`slack.md`](./sources/slack.md) | Slack，可适配 Discord、Microsoft Teams、Mattermost |
| 基础设施可观测性 | [`datadog.md`](./sources/datadog.md) | Datadog，可适配 New Relic、Honeycomb、Grafana、Splunk |
| 错误或异常追踪 | [`sentry.md`](./sources/sentry.md) | Sentry，可适配 Rollbar、Bugsnag、Airbrake |
| 产品分析数据仓库 | [`databricks.md`](./sources/databricks.md) | Databricks SQL，可适配 Snowflake、BigQuery、ClickHouse、dbt |

跨类别补充：

- [`incident-postmortem.md`](./sources/incident-postmortem.md)：目标代码看起来具有防御性时加入，例如空值检查、重试、超时、限流、功能开关、出口流量防护、OOM 处理。
