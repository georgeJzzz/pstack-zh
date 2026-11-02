<a id="search-notes"></a>
# 搜索笔记

搜索让用户按标题或正文查找笔记，查看匹配笔记，并区分无匹配结果与搜索不可用。

<a id="sub-features"></a>
## 子功能

- `search-open` 从每个支持的浏览器入口打开搜索。
- `search-match` 返回标题和正文匹配项，不修改笔记数据。
- `search-open-result` 在笔记编辑器中打开结果。
- `search-empty` 为无匹配查询显示完整空状态。
- `search-clear` 清除查询并恢复最近笔记视图。
- `search-cli` 从终端返回相同匹配笔记。

<a id="how-to-get-to-it-user-pov"></a>
## 如何进入（用户视角）

- 选择浏览器工具栏中的 `Search` 按钮。
- 浏览器焦点不在可编辑字段时按 `/`。
- 在终端运行 `notes search <query>`。

<a id="driving-it-with-control-notes"></a>
## 使用 control-notes 驱动

前提条件：

- Notes 在 `http://127.0.0.1:4173` 健康运行。
- 临时数据目录包含 `Quarterly plan`，正文为 `Draft budget`。
- `control-notes doctor` 报告预期 URL 和数据目录。

- **工具栏入口。** 选择 `Search` 按钮。运行 `control-notes browser click --role button --name "Search"`。出现名为 `Search notes` 的对话框，焦点位于搜索框。
- **键盘入口。** 关闭对话框，将焦点置于页面并按 `/`。运行 `control-notes browser press --key "/"`。同一对话框出现，页面未插入斜杠。
- **标题匹配。** 输入 `quarterly`。运行 `control-notes browser fill --role searchbox --name "Search notes" --value "quarterly"`。`Search results` 列表包含 `Quarterly plan`，不包含 `Grocery list`。
- **正文匹配。** 将查询替换为 `budget`。运行 `control-notes browser fill --role searchbox --name "Search notes" --value "budget"`。结果 `Quarterly plan` 仍可见，并附正文匹配摘录。
- **打开结果。** 选择 `Quarterly plan`。运行 `control-notes browser click --role link --name "Quarterly plan"`。对话框关闭，编辑器标题为 `Quarterly plan`。
- **空状态。** 重新打开搜索，输入 `volcano`。运行 `control-notes browser fill --role searchbox --name "Search notes" --value "volcano"`。搜索完成后出现名为 `No matching notes` 的状态。
- **清除查询。** 选择 `Clear search`。运行 `control-notes browser click --role button --name "Clear search"`。搜索框为空，`Recent notes` 区域替代结果列表。
- **CLI 匹配。** 从终端搜索。运行 `control-notes cli -- notes search "quarterly" --format json`。退出码为 `0`，stdout 包含一个标题为 `Quarterly plan` 的对象。
- **CLI 未匹配。** 搜索不存在的值。运行 `control-notes cli -- notes search "volcano" --format json`。退出码为 `0`，stdout 为 `[]`。
- **证明。** 捕获有结果的状态。运行 `control-notes browser snapshot --aria --path artifacts/search/results.aria.txt` 和 `control-notes browser screenshot --path artifacts/search/results.png`。两个产物都能识别 Notes、查询词和 `Quarterly plan`。

<a id="gotchas"></a>
## 注意事项

- 编辑器或搜索框获得焦点时按 `/` 会输入文字，不会打开搜索。
- 结果在短暂防抖后更新。等待结果列表或空状态，不要固定睡眠。
- 除非用户启用 `Include archived`，否则排除归档笔记。
- CLI 默认输出面向人的文本。使用 `--format json` 做稳定断言。
- 打开结果会改变浏览器状态。证明其他查询前重新打开搜索。
