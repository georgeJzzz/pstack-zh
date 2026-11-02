<a id="code-archaeology-git--in-repo"></a>
# 代码历史调查（git 和仓库内容）

<a id="what-this-source-contains"></a>
## 来源包含什么

- 提交历史，包括消息、日期、作者和 diff。
- PR 描述、审查评论和讨论串，通过 `gh` 获取。
- 行内注释、TODO、FIXME、弃用说明。
- 仓库中的架构决策记录（ADR）。
- 测试，其名称和断言常记录促成改动的边界情况。
- 同一提交修改的关联文件，可反映共同变更关系。
- 仓库中的 CHANGELOG 条目和发布说明。
- 提交消息和 PR 正文中的问题或工单编号。

这是与代码直接关联、最可信且最完整的来源。凡经过仓库的内容都应能在这里找到。

<a id="how-to-search-it"></a>
## 搜索方法

扩展初始提交列表：

```bash
# 跟踪重命名前后的历史
git log --follow --oneline -- <file>

# Pickaxe：添加或删除精确文本的提交
git log -S '<exact_string_from_code>' -- <file>

# 按正则模式查找
git log -G '<regex>' -- <file>

# 每行由谁在何时编写
git blame -L <start>,<end> <file>

# 单个提交的完整 diff
git show <hash>

# 两个版本之间影响该文件的提交
git log <old>..<new> -p -- <file>
```

查找其他相关文档：

```bash
# ADR 常位于 docs/adr/ 等目录
rg -l -i 'architecture.decision' --glob '*.md'

# 目标附近的 TODO 和 FIXME
rg -n -C2 '(TODO|FIXME|HACK|XXX|NOTE)' <target_file>

# 相关测试
rg -l '<symbol>' --glob '*test*'
```
