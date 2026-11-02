<a id="sentry-error-history"></a>
# Sentry 错误历史

<a id="how-to-search-it"></a>
## 搜索方法

使用 Sentry MCP。

1. 确定范围。不知道项目 slug 和组织时，调用 `find_organizations`、`find_projects`。
2. 搜索与目标相关的问题。使用 `search_issues`，自然语言查询示例为“PaymentService 超时错误”或“uploadFile 中未处理的异常”。根据目标处理的异常类名、函数或类名、检查的错误消息字符串及文件路径构造查询。
3. 按版本和时间窗口缩小范围。用 `search_issue_events` 按版本、时间、环境、trace ID、标签筛选；用 `get_issue_tag_values` 查看问题在版本、用户和环境中的分布。对疑似问题检查首次和末次出现时间，是否与目标发布日期对应；检查受影响版本和修复版本，以及频率是否先激增后消失。
4. 获取完整事件了解背景。用 `get_sentry_resource` 传入 Sentry URL 或类型加 ID。检查堆栈是否经过目标代码，标签和 breadcrumbs 是否匹配目标防护的条件。
5. 检查目标提交日期附近的发布。用 `find_releases`，将发布版本与 PR 合并日期交叉核对。
6. 谨慎使用 Seer。`analyze_issue_with_seer` 的 AI 根因分析只能生成假设，应视为推断而非权威。实际事件和堆栈才是一手证据。

<a id="what-to-return"></a>
## 返回内容

每个相关问题包含：

- 问题 ID 和标题。
- 项目和组织。
- 首次、末次出现时间戳。
- 事件数量，以及已知的采样率。
- 受影响版本。
- 体现与目标关联的代表性堆栈片段，逐字摘录而非概括。
- 首次、末次出现时间与目标发布日期的对应关系。
- 问题链接。
- 作者评论或解决说明。
