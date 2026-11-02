---
name: principle-redesign-from-first-principles
description: "将新需求整合进现有设计时使用。"
disable-model-invocation: true
---

<a id="redesign-from-first-principles"></a>
# 从第一性原理重新设计

整合改动时，不要直接把它附加到现有设计上。重新设计，仿佛这个需求从一开始就是基础假设。

- 阅读所有受影响文件，理解当前设计
- 问：“如果带着这个新需求从零开始，我们会构建什么？”
- 将改动传播到每一处引用：类型、文档、示例和设计理由部分
- 先思考完整的重新设计，再逐步交付

这是在现有设计中整合改动时保留未来选择余地的方法。
