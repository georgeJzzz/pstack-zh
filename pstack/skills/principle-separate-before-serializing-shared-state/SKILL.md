---
name: principle-separate-before-serializing-shared-state
description: "当并发参与者可能写入同一文件、分支、键或状态对象时使用。先消除共享；只有单一共享写入目标确属不变量时，才用结构机制将访问串行化。"
disable-model-invocation: true
---

<a id="separate-before-serializing-shared-state"></a>
# 先隔离共享状态，再考虑串行化

并发参与者可能写入同一文件、分支、键或对象时，先区分共享对象和独立事实。默认各用自己的文件、键、分支或状态目录，读取时才合并。两个工作者分别写同一个 `state.json` 的不同字段依然属于共享修改。

只有确实必须写同一目标时，才通过锁文件、单一写入者、顺序阶段或比较并交换实现串行访问。指令不能控制并发，听到“需要锁”先核实前提。
