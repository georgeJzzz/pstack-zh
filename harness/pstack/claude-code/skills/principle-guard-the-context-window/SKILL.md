---
name: principle-guard-the-context-window
description: "当上下文逐渐填满时使用，包括大型输出、长文件、重复读取和并行任务规划。将大块工作交给子代理；主线程保留摘要，不保留原始大段内容。"
disable-model-invocation: true
---

<a id="guard-the-context-window"></a>
# 保护上下文窗口

**原因：** 上下文溢出会降低推理质量，产生压缩失真，并使进展停滞。

**做法：**
- **控制阶段大小和范围。** 限制每阶段的文件数量，设置轮次预算，并计入机制本身的成本。
