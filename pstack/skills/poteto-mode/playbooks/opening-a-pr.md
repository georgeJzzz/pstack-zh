<a id="opening-a-pr"></a>
### 创建 PR

在每份其他操作手册结束时调用。

从主干创建独立 git worktree，排除无关工作。通过变基整理成可单独落地的小提交。提交前对差异运行 `cursor-team-kit` 的 `/deslop`。

标题采用 `type(scope): subject`，若有承载变更的具体符号就写明。正文少于 40 行，一分钟可读完。依次使用以下 `##` 标题，省略空节。依次为 `## Why`、`## What changed`、`## Scope`、`## Tradeoffs`（仅列审查者可能问及的弃选方案）、`## Blast Radius`、`## Verification`。

以基线分支堆叠后续 PR。通过本次运行的 PR 工具设置 `draft: false`，创建可审查的 PR。无工具时用不带 `--draft` 的 `gh pr create`，或在 Origin CLI 识别仓库时用 `origin pr create --status open`。创建 PR 不会启动跟进。
