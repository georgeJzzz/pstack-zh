<a id="worktree-and-simulator-cleanup"></a>
### 清理 worktree 和模拟器

1. 快照并审计。记录 `df -h /`，然后运行 `scripts/worktree-audit.sh [-b <pr-base-ref>] [repo-path]`（principle-build-the-lever）。不传 `-b` 时，它相对 `origin/HEAD` 检查 `MERGED`，PR 指向其他分支时传 `-b origin/<branch>`。路径从 `git worktree list` 读取，绝不手输，因为手写的 `myrepo-worktrees/x` 会漏掉实际位于 `.cursor/worktrees/myrepo/x` 的目录（principle-encode-lessons-in-structure）。它按大小、年龄、合并状态、未提交工作、PR 状态、最近触及它的聊天分类，并建议分组。对话扫描慢，应后台运行。
2. 分组是建议，不是许可。置顶和活跃聊天才是真实依据（principle-prove-it-works）。从用户或侧栏获取集合，交叉检查每个候选。工具曾把用户置顶的 worktree 标为 `safe`，因此以置顶集合为准。
3. 删除前验证使用情况。对每个 `verify-recent-chat` 行或任何存疑项，并行派子代理阅读记录，报告聊天是否置顶或仍在进行，以及触及哪些 worktree（principle-guard-the-context-window，对话记录属于大量内容）。置顶聊天会通过后台子代理在相邻 worktree 中建立 arena 和复现目录，即使名称未出现在侧栏，它们仍在使用。依“子代理”部分选择推理级别及 fast 或标准速度。
4. 涉及不可逆丢失时暂停。`wip:N` 表示 N 项已跟踪但未提交的编辑。先展示差异并取得决定，因为干净 worktree 可从分支恢复，未提交工作却会丢失。`scratch:N` 是未跟踪的可丢弃内容，可以删除，但要列明文件。按“自主性”，干净、已合并且未使用的可继续；`wip` 和使用中项必须暂停。
5. 清理已确认集合。逐路径执行 `git worktree remove --force <path>`。若目录因忽略的构建产物残留，用 `rm -rf` 删除，再执行 `git worktree prune`。分支引用保留，因此不会丢失提交。用 `df -h /` 确认并重新列出。
6. 模拟器和其他空间回收。模拟器通常是下一大项。使用 `xcrun simctl --set testing delete all`（XCTestDevices 克隆）、`xcrun simctl delete unavailable`，以及先 `xcrun simctl runtime list` 再 `runtime delete <id>` 删除旧运行时。必要时继续清理 Xcode `DerivedData` 和 `iOS DeviceSupport`、`~/Library/Application Support/Cursor`（`state.vscdb.backup`，以及 `snapshots/roots/<root>`，其中 `<root>` 以曾作为工作区打开的文件夹命名并可能膨胀）、包缓存（pnpm、uv、brew、yarn）。只清理用户未要求保留的缓存。

这是唯一会删除用户状态、却没有代码审查兜底的手册，因此上述关卡就是审查。

**回复：** 前后 `df -h /` 及回收空间、已清理 worktree，以及每个保留项的一行原因（哪个聊天正在使用，或存在未提交工作）。
