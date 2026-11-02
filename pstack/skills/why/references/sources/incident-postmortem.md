<a id="incident--postmortem-context"></a>
# 事故与复盘背景

- **Linear**：查找带 `incident`、`sev-*`、`postmortem-action-item`、`reliability` 标签的工单。
- **Slack**：围绕目标代码添加日期，搜索 `#sev-*` 和 `#incident-*` 频道。
- **Git**：提交消息中的“fix for incident”“add defensive check”，以及“revert”后紧接“re-apply with...”等表达，都是强线索。
