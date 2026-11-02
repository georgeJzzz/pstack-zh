<a id="databricks-analytics--system-tables"></a>
# Databricks 分析与系统表

<a id="what-this-source-contains"></a>
## 来源包含什么

Databricks 提供产品分析、数据管道和仓库遥测，与 Datadog 互补。Datadog 侧重基础设施和运行时，Databricks 侧重产品与数据：用户做了什么、运行了哪些实验、功能使用如何变化、阈值常量来自哪里。

- 产品分析事件。原始表 `your_warehouse.events.analytics_track_event`，以及 `<your_analytics_db>.<schema>.<table>` 下按事件划分、类型明确且去重的 dbt 模型。记录功能调用、点击、接受或拒绝、提交和客户端错误等行为。
- 用量与计费事件。`your_warehouse.events.usage_event`、`<your_analytics_db>.<schema>.stg_usage_events`，以及 `your_warehouse.events.raw_model_event`、`<your_analytics_db>.<schema>.stg_raw_model_events`。适合追查成本或规模驱动的决策。
- 实验与功能开关数据。曝光和结果表。schema 因公司而异，先用 `SHOW TABLES` 探查，不要假定名称。
- 系统表。`system.query.history`、`system.compute.warehouses`、`system.billing.*`、`system.access.audit`。可回答查询是否昂贵、运行频率、仓库负载何时激增等问题。
- dbt 血缘。`<your_analytics_db>.<schema>` 中的模型揭示哪些管道依赖某表或字段。上游变化常促使消费方代码修改。
- Databricks notebook。工程师在改代码前写的探索分析。SQL MCP 无法查询它们。若怀疑理由在 notebook 中，明确列为缺口。

<a id="how-to-search-it"></a>
## 搜索方法

使用 Databricks SQL MCP，主要工具是 `execute_sql_read_only`。返回 `statement_id` 时，用 `poll_sql_result` 轮询，不要重新运行查询。

查询前先确认结构。schema 因公司而异，验证表名后再使用：

```sql
SHOW TABLES IN <your_analytics_db>.<schema> LIKE '*<keyword>*';
DESCRIBE TABLE <your_analytics_db>.<schema>.stg_<event>;
```

每个查询都限定时间。表通常很大，无约束扫描会超时。事件表按 `_timestamp` 筛选，`system.query.history` 按 `start_time` 筛选。一般取发布日期前后各约 30 天，只有充分理由才扩大。

优先使用类型明确的 dbt 模型，而非原始表。`<your_analytics_db>.<schema>.<table>` 已去重、类型化并采用 liquid clustering。`your_warehouse.events.analytics_track_event` 存在重复，`properties_json` 也没有类型。模型名格式为 `stg_<source>_<event_name_with_underscores>`，其中 `<source>` 是 `app`、`backend`、`website` 或 `cli`。仅凭模式无法确定时，用 `SHOW TABLES` 确认准确名称。只有尚无 dbt 模型，或需要读取尚未刷新进模型的事件时，才使用原始表。

类型化 dbt 模型的列约定如下，了解它们可减少一次 `DESCRIBE`：

- `_timestamp`、`_id`、`_auth_id`、`_request_id`、`event_name`：每个模型都有的标准列。
- `properties_<name>`：类型明确、下划线命名的事件属性，例如 `properties_entrypoint`、`properties_size_bytes`。
- `context_team_id`、`context_client_version`、`context_country`、`context_client_os`：预先提取的客户端上下文。

<a id="investigation-patterns-that-tend-to-pay-off"></a>
### 常用调查方式

选择与目标相符的表和列：

1. 事件用量趋势。在 PR 合并前后各 30 天，对相关 `stg_*` 模型按日计数。合并后一两天内从零跃升到稳定数量，是 PR 发布功能的较强旁证；衰减至零则暗示弃用或删除。
2. 防护阈值来源。查看 PR 前 14 天相关 `properties_<name>` 列的中位数、p99 和最大值。p99 与代码阈值一致，暗示数值来自数据。
3. 实验与功能开关查询。用 `SHOW TABLES ... LIKE '*experiment*'` 找曝光表，再查询 PR 日期附近相关开关键按变体划分的曝光数量。
4. 迁移、回填或性能重写的查询历史。对 `system.query.history` 使用 `statement_text ILIKE '%<table_or_symbol>%'` 和较窄的 `start_time` 窗口，找出可能促成改动的昂贵查询。按 `total_duration_ms` 排序，或聚合 `SUM(read_bytes)`、`COUNT(*)`。
5. dbt 血缘。目标读写 `<your_analytics_db>.<schema>` 模型时，模型在本仓库中的 git 历史常含原因。把线索交给 git 调查者，不要自行跨来源追查。

<a id="what-good-evidence-looks-like-here"></a>
## 有价值的证据

除上述模式外，还包括：

- 防御性代码 PR 后几天内，某类错误事件数量降至接近零，暗示 PR 解决了该类错误。
- 曝光表中的一行记录了目标功能开关键，并在 PR 发布日期附近标记为“shipped”或“concluded”。

<a id="common-pitfalls"></a>
## 常见误区

- 有埋点不等于有因果。事件存在只说明有人关心并记录了它。声称因果前，结合 git 调查者的 PR 或提交引用。
- 未明说的埋点变化。事件量突然变化，可能只是开始记录新事件，不代表用户行为变化。将增长解读为功能发布前，先检查同一窗口内的埋点 PR。
- schema 漂移。事件属性会演化，今天类型化模型中的列，编写目标代码时可能还不存在。旧数据的属性可能只在原始 `properties_json` 中。
- dbt 刷新延迟。`<your_analytics_db>.<schema>.*` 按计划重建，常为每小时或每天。最近几小时的事件应改查 `your_warehouse.events.*`，并按 `_id` 去重。
- 公司专属表。实验、功能开关、计费和用量表各不相同。未经确认就报告某表结果是常见错误，先用 `SHOW TABLES` 和 `DESCRIBE TABLE` 探查。
- 保留期边界。相关时间窗口早于表保留期或模型创建日期时，这是缺口，不是空结果。明确说明，避免综合者将“没有结果”理解为“没有活动”。
- Notebook 不可查询。SQL MCP 无法读取 Databricks notebook。怀疑理由在其中时，返回缺口。

<a id="what-to-return"></a>
## 返回内容

每项相关发现包含：

- 类型：产品事件、实验曝光、用量或计费事件、系统表行、dbt 模型。
- 全限定表名和实际执行的完整查询。
- 查询时间窗口。
- 精简数值摘要，如计数、分位数、首次和末次出现时间戳。不要倾倒原始行。
- 与目标发布日期的时间关系，例如“首条记录是 2024-08-15，PR #49074 于 2024-08-14 合并”。
- 相关性和强度：直接、旁证或较弱。
