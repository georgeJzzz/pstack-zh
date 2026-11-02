<a id="notes-verification-map"></a>
# Notes 验证地图

本目录是持续维护的 Notes 用户行为验证来源。操作应用前先读索引，再按对应功能文件执行。

<a id="baseline-preconditions"></a>
## 基线前提

- 使用临时数据目录，在 `http://127.0.0.1:4173` 启动 Notes。
- 设置 `NOTES_DATA_DIR=/tmp/notes-verify-$RUN_ID`，避免并发运行共享状态。
- 预置标题为 `Quarterly plan` 和 `Grocery list` 的笔记。
- 将 `control-notes` 和 `notes` CLI 加入 `PATH`。
- 运行 `control-notes doctor`，要求 URL、数据目录和构建版本符合预期。
- 绝不操作不是本次验证启动的实例。

<a id="driving-conventions"></a>
## 操作约定

- 除非前提另有说明，每个方案从基线状态开始。
- 优先使用 ARIA 角色和无障碍名称，而非 CSS 选择器或 DOM 位置。
- 每条命令都按字面执行。保持引号内名称和标志不变。
- 浏览器操作通过 `control-notes browser` 执行。
- 终端操作通过 `control-notes cli -- <command>` 执行。
- 修改后恢复种子数据。清理时不删除证明产物。

<a id="proof-and-skip-reporting"></a>
## 证明与跳过报告

- 捕获用户操作及结果状态，不只最终屏幕。
- UI 证明包括 ARIA 快照和可见应用标识的截图。
- CLI 证明包括命令、stdout、stderr 和退出码。
- 修改操作的证明包括以第二种只读视图查看已存储值。
- 每份产物记录功能 ID 和使用的入口。
- 不可达路径需报告尝试的命令和未满足的前提。
- 不要因为其他路径验证成功，就将跳过的入口报告为已验证。

<a id="feature-entry-contract"></a>
## 功能条目契约

每个功能文件以 H1 标题及一段用户可见行为说明开始。随后严格按顺序使用四个 H2 章节。

1. “子功能”（`Sub-features`）列出简短 ID，每种行为一行。
2. “如何进入（用户视角）”（`How to get to it (user POV)`）列出全部用户入口。
3. “使用 <harness> 驱动”（`Driving it with <harness>`）以“前提条件：”开始，使用带标签的列表项，将每个用户动作与确切命令和可观察结果配对。
4. “注意事项”（`Gotchas`）列出可能浪费验证时间或使验证失效的陷阱。

地图中不要包含实现细节。只列用户路径、稳定标识、必要状态、命令和可观察证据。

<a id="features"></a>
## 功能

- [创建笔记](./create-note.md) 覆盖浏览器和 CLI 创建、取消、持久化及清理。
- [搜索笔记](./search.md) 覆盖工具栏、键盘和 CLI 搜索，以及匹配、空结果和清除状态。
