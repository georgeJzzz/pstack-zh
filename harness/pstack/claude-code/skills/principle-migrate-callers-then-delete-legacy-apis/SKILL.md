---
name: principle-migrate-callers-then-delete-legacy-apis
description: "引入新内部 API 而旧调用方仍存在时使用。在同一轮中迁移调用方并删除旧 API，不保留兼容层。"
disable-model-invocation: true
---

<a id="migrate-callers-then-delete-legacy-apis"></a>
# 迁移调用方后删除旧 API

- 更新测试，使其断言新约定，并删除只保护重构前实现细节的测试

**适用条件：**
- 没有外部用户依赖向后兼容
- 项目能够承受协调实施的破坏性改动
- 新 API 属于简化或重构计划的一部分
