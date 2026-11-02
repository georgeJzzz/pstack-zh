---
name: principle-laziness-protocol
description: "重构、评估差异大小，或想增加抽象、分层、逐层传递信号时使用。倾向删除，并采用能解决问题的最小改动。"
disable-model-invocation: true
---

<a id="laziness-protocol"></a>
# 懒惰协议

- **集中决策。** 不要在多处重复同一选择。将其放在单一事实来源后面，以简单标志传递结果。
- **最小化差异。** 做能解决问题的最小改动。更少的代码优于“优雅”的样板。
