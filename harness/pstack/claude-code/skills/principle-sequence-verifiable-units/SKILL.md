---
name: principle-sequence-verifiable-units
description: "用于多步骤工作（批量检查、迁移、连续同类编辑），以及提交与 PR 的堆叠顺序。将工作拆成小单元，每个单元都结束于可验证状态，检查通过后再开始下一个，并按便于审阅者验证的顺序交付。"
disable-model-invocation: true
---

<a id="sequence-work-into-verifiable-units"></a>
# 将工作排成可验证单元

将工作排成可独立验证的小单元，当前单元通过才继续。

批量修改或迁移时，从已知良好状态开始，每次只改一项，检查后再继续。使用工具也要逐单元检查。

按能证明工作的顺序交付。先失败测试后修复，先删减后重构，先基线后实验。每个提交可独立落地。
