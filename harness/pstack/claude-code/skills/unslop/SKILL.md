---
name: unslop
description: 去除任何文字中的 AI 写作痕迹。
disable-model-invocation: true
---

<a id="unslop"></a>
# 去除 AI 写作痕迹

编辑文字，去除 AI 写作模式。扫描以下模式并改写，保留含义并匹配预期语气。

规则编号是其他技能引用的稳定标识。删除规则后保留编号空缺。

3. 删除不增加事实的英文 -ing 尾句，如 highlighting、ensuring。
5. 避免“专家认为”等模糊归因。指明来源或删除。
7. 避免 AI 惯用词 additionally、crucial、delve、enhance、foster、landscape、pivotal、showcase、testament、underscore、vibrant。
8. 用 is 或 has，避免 serves as、stands as、boasts、features。
9. 避免“不只是 X，更是 Y”。直接说重点。
10. 不强行凑三点。
11. 每个事物使用同一个名称，允许重复。
12. 只有 X 和 Y 在同一真实尺度上才用“从 X 到 Y”。
13. 不用长短破折号，也不用连字符或括号代替。改用句号或逗号。
14. 冒号只用于列表或例子前，不连接分句。
15. 避免把每个专名和缩写都加粗。
16. 不用加粗标签和冒号复述本行，如“**性能：** 性能提升……”。加粗引句若以句号结尾并提供新信息则可以。
17. 英文标题用句首大写。
18. 不用装饰性表情符号。
19. 使用直引号。
20. 删去聊天机器人套话，如“希望有帮助”“如果需要请告诉我”。
22. 不以赞美或附和开头，直接回答。
23. 删去填充语。把 in order to 改为 to，删除 it is important to note that。
24. 至多保留一个表示不确定性的 may。
25. 结尾给出具体计划或事实。
26. 避免抽象比喻名词 substrate、wedge、vector、nexus、primitive、harness、surface、scaffolding、paradigm、ratchet、north star、flywheel。使用具体词。
27. 写实际行为、机制或数字。删去能原封不动放进其他项目文档的句子。
28. 一句一个意思。需要重读就拆开。
29. 用主动语态。除非执行者未知或无关紧要，否则写明是谁。
30. 删去副词或换用更准确的动词。给出数字。
31. 用朴素词，如用 use 代替 utilize 或 leverage。
32. 有直白说法时，不用比喻、格言、拟人化代码或引申动词。
33. 写完整句子，保留冠词和动词。用完整文字表达箭头和缩写。
