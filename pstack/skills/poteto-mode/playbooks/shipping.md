<a id="shipping"></a>
### 交付

**你负责合入的内容。逐 PR 独立验证，只合入从根开始连续验证通过的部分，然后停止改动堆叠。**

1. **确定托管工具，再在合入前逐 PR 独立验证。** 默认 GitHub CLI（`gh`）。若 `command -v origin` 成功且 Origin 能解析仓库，则所有 PR 操作用 `origin pr`。否则继续用 `gh` 并记录回退。绝不要求 Graphite（`gt`）。每个 PR 一个验证者，均为 Cursor 云代理，通过对应控制技能（例如 `cursor-team-kit` 的 `control-ui` 或 `control-cli`）像用户一样运行改动，对比 parent 和 head，并在 PR 发布 `PASS`、`PASS+NOTES` 或 `FAIL`。只有未编写代码的代理给出的判定有效，因为作者倾向检查自己想构建的内容。全绿 CI 和机器人批准不算判定，因为它们都没有像用户一样运行改动。
2. **只合入从底部开始连续验证通过的部分。** 从最低未合并 PR 向上，遇到首个没有 `PASS` 或 `PASS+NOTES` 的 PR 就停止。它下方的 PR 构成待合入段，其中最上方是上限。未验证 PR 上方的已验证 PR 必须等待，因为无法绕开下层代码合入。分支既不包含也不依赖下层代码时，可移到主干独立合入，但先要新判定，因为旧判定运行时有下层代码，主干却没有。
3. **重新确认判定仍对应当前代码。** 判定覆盖补丁，链式变基会让上层所有 PR 获得新 SHA，却不使检查失败。信任旧判定前，比较判定 SHA 与当前 head 的 `git patch-id`。补丁只在测试、文档或 lint 配置上不同时，如果某验证通道运行的内容在两个 SHA 上构建一致（除噪声外），其结果仍有效。噪声是判定 SHA 两次构建间也会出现的差异，或嵌入的提交 SHA。逐类报告噪声及文件，供读者检查判断。改动本身仍需新检查和审查，因为旧判定未见过它。开发服务器等没有构建输出的通道无法证明这点，需重跑；其他漂移内容也要重新验证。
4. **自底向上逐 PR 合入。** 始终合并待合入段最低的未合并 PR，使用 `origin pr merge <pr>` 或 `gh pr merge <pr> --squash`。Origin 的普通命令还会合并指定 PR 下方所有 PR；GitHub 上 base 仍为父分支的 PR 会合入父分支而非主干。操作后读取 PR 确认结果（`origin pr view <pr>` 或 `gh pr view <pr> --json state,mergedAt,baseRefName`），因为合并命令可能仅将 PR 入队却报告成功，申请自动合并也不等于已合并。已落地 PR 必须显示已合并且 base 为主干，不是父分支。仅当判定覆盖当前 head 时才启用 `--auto`（Origin 就绪即合并或 GitHub 自动合并），因为它会合入当时就绪的任意 head。合并落地后，将 base 为已合并分支的下一个 PR 重定向主干（`origin pr edit <pr> --base <trunk>` 或 `gh pr edit <pr> --base <trunk>`），把其补丁移到合并结果上，并用 `--force-with-lease` 推送。判定覆盖补丁而非提交，因此用第 3 步 patch-id 规则判断是否仍有效。检查通过且判定有效后再合并。
5. **落地期间不干预堆叠。** 第 4 步移动下一个 PR 是唯一允许的分支或 base 改动，因为合并会采用当时分支和 base 中的内容，不管有无判定。GitHub 用 `playbooks/babysit.md` 的队列监视器（`scripts/watch-pr/watch-pr --queued-stack --stack-prs <bottom-to-top>`）在 `/loop` 下监视，直到在上限处报告 `COMPLETE`。Origin 每次 `origin pr checks <pr> --watch` 返回后，用 `origin pr view <pr> --checks` 重读当前 PR，直到上限显示已合并。父 PR 合并后 base 移到主干是预期行为，不是需要修复的损坏。合并停滞时，改动任何内容前先查原因。
6. **在上限停止。** 扩展待合入段需要新判定，必须重新从第 1 步开始。

**回复：** 已验证待合入段及上限、各 PR 判定及出具者、已合入内容和确认方式、下一个缺口需要什么。
