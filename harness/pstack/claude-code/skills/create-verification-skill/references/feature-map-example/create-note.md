<a id="create-a-note"></a>
# 创建笔记

创建笔记功能让用户从浏览器或 CLI 保存带标题的笔记，取消未完成草稿，并从第二个用户视图确认已保存笔记。

<a id="sub-features"></a>
## 子功能

- `create-open` 从每个浏览器入口打开空白编辑器。
- `create-save` 持久化标题和正文。
- `create-cancel` 丢弃未完成的浏览器草稿。
- `create-cli` 从终端创建相同结构的笔记。

<a id="how-to-get-to-it-user-pov"></a>
## 如何进入（用户视角）

- 选择浏览器工具栏的 `New note` 按钮。
- 浏览器焦点不在可编辑字段时按 `n`。
- 在终端运行 `notes create --title <title> --body <body>`。

<a id="driving-it-with-control-notes"></a>
## 使用 control-notes 驱动

前提条件：

- Notes 在 `http://127.0.0.1:4173` 健康运行。
- 不存在标题为 `Release checklist` 的笔记。
- `control-notes doctor` 报告预期 URL 和临时数据目录。

- **打开编辑器。** 选择 `New note`。运行 `control-notes browser click --role button --name "New note"`。出现名为 `Note editor` 的表单，焦点位于 `Title` 文本框。
- **输入内容。** 输入标题和正文。运行 `control-notes browser fill --role textbox --name "Title" --value "Release checklist"` 和 `control-notes browser fill --role textbox --name "Body" --value "Tag and publish"`。`Save note` 按钮变为可用。
- **保存笔记。** 选择 `Save note`。运行 `control-notes browser click --role button --name "Save note"`。出现名为 `Note saved` 的状态，标题显示 `Release checklist`。
- **确认持久化。** 返回笔记列表并重新打开该笔记。运行 `control-notes browser click --role link --name "All notes"` 和 `control-notes browser click --role link --name "Release checklist"`。编辑器显示两个已保存值。
- **取消草稿。** 打开新笔记，输入 `Discard me`，选择 `Cancel`。运行 `control-notes browser click --role button --name "New note"`、`control-notes browser fill --role textbox --name "Title" --value "Discard me"` 和 `control-notes browser click --role button --name "Cancel"`。返回笔记列表，其中没有 `Discard me` 链接。
- **CLI 入口。** 创建第二条笔记。运行 `control-notes cli -- notes create --title "CLI note" --body "Created from terminal" --format json`。退出码为 `0`，stdout 包含新笔记 ID 和标题。
- **证明。** 从 `All notes` 重新打开两条已保存笔记。运行 `control-notes browser snapshot --aria --path artifacts/create-note/list.aria.txt` 和 `control-notes browser screenshot --path artifacts/create-note/list.png`。产物显示 `Release checklist` 和 `CLI note`。

<a id="gotchas"></a>
## 注意事项

- 文本框获得焦点时按 `n` 会输入字符，不会打开新编辑器。
- 保存时标题会去除首尾空白。断言渲染后的标题，而非草稿输入值。
- 单凭保存状态不足以证明。必须从列表重新打开笔记。
- 清理测试数据时删除 `Release checklist` 和 `CLI note`，但保留证明产物。
