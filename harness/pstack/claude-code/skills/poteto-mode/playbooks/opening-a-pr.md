<a id="opening-a-pr"></a>
### 创建 PR

在每份其他操作手册结束时调用。

**Worktree。** 从 main 派生的 git worktree 工作，子代理继承它。同分支多次 `Task` 调用各用独立 worktree，或调用之间执行 `git fetch && git reset --hard origin/<branch>`。脏分支有无关工作时，导出补丁、建新 worktree、应用补丁。worktree 混乱时，从 main 重置并做最小重做。

**提交。** 积极提交。创建 PR 前整理为小而有序的提交。每个提交都是未来 PR：可落地，按清晰顺序组织。修复属于刚做的提交时 amend，可分离时新建提交。正文不重复标题。

**PR。** 提交前对差异运行 `cursor-team-kit` 的 `/deslop`，审查前运行 `/no-comments`。每个 PR 标题、描述和提交正文都用 `/technical-writing`（除 Diátaxis 外的所有层，并应用 STE 用词规则：每个动作固定一个词，保留冠词，能用普通动词时不用 `-ing` 形式），再应用 `/unslop`。

**标题。** 使用 Conventional Commits `type(scope): subject`，末尾不加句号。type 如 `feat`、`fix`、`docs`、`refactor`、`test`、`chore`、`perf`。scope 是区域，例如 `pstack` 或 `poteto-mode`。subject 简短、祈使式，真实符号承载改动时应点名，例如 `fix(pstack): retarget opening-a-pr babysit trigger`。

**描述。** PR 正文是给已能查看差异的审阅者的一分钟简报，不是实验笔记。说明为什么改、排除什么、可能破坏什么、如何证明有效。用简短直接的句子，少放标识符，不堆砌长文。正文会变成 squash 提交正文，因此控制在约 40 行以内。按以下顺序使用 `##` 标题，不用粗体引导；没有内容的部分省略：

- `## Why`：问题和方案，1 至 3 个短句。不放 SHA、变基谱系或“基于 main”的前言。
- `## What changed`：1 至 3 个简短列表项。真实符号或路径承载改动时才点名。重命名或重定向要写出两端。
- `## Scope`：始终保留。1 至 3 个短项，说明覆盖范围和刻意排除项（后续任务、已知缺口）。不写符号、路径或逐文件长文。
- `## Tradeoffs`：只写审阅者可能追问的被拒绝方案。没有真实选择则省略。
- `## Blast Radius`：1 至 2 句，说明影响谁或什么，以及为何安全或有风险。main 失败时说明放任失败的成本。
- `## Verification`：1 至 3 项，每项为真实运行路径及结果。性能项只给一个带单位的主要数字、`before → after`，并链接 arena 或 swarm 目录查看其余内容。不写样本量方法、swarm 逐项陈述或指标表。

各部分之后，视频或截图能证明主张时附上。完整 SHA、swarm／arena 通道逐项陈述、工具纠正长文、逐文件清单和“CLEAN”判定放在链接产物中，不放正文。

**托管工具。** 首次 PR 操作前确定工具，创建、编辑、查看、监视和合并保持一致。默认 GitHub CLI（`gh`）。若 `command -v origin` 成功且 Origin 能解析仓库，优先 `origin pr ...`。Origin 不存在或无法解析仓库时，继续用 `gh` 并记录回退。不要求 Graphite（`gt`）。

**内置 PR 工具。** 运行环境提供内置 PR 工具时，通过它创建、编辑、重定向和标记就绪，绝不通过托管 CLI。CLI 创建的 PR 会缺少工具跟踪的信息。工具未覆盖的操作使用已确定的托管工具；没有内置工具时，所有 PR 操作都使用托管工具。

**规模与堆叠。** 五个范围窄的 PR 优于一个大 PR。堆叠是 base 分支链。根 PR 指向主干，每个子分支变基到父分支精确顶端，其 PR 指向父分支。父 PR 合并时，按 `playbooks/shipping.md` 第 4 步将子 PR 移到主干。没有内置 PR 工具时，按选定平台，用 `origin pr create --status open --base <parent-branch>` 或 `gh pr create --base <parent-branch>` 创建子 PR，用 `origin pr edit <pr> --base <parent-branch>` 或 `gh pr edit <pr> --base <parent-branch>` 重定向。只有独立工作才从主干开分支。大量堆叠工作前先变基到主干。

**就绪状态。** 每个 PR 都以就绪状态创建，绝不草稿。内置工具可能默认草稿，每次创建调用都设 `draft: false`。Origin 传 `--status open`，`gh` 不传 `--draft`。仍创建成草稿时，通过 PR 工具标记就绪，或按平台运行 `origin pr ready <number>`／`gh pr ready <number>`。提及 PR 状态前运行 `origin pr view <number>` 或 `gh pr view <number>`。

**看护。** 创建 PR 不触发看护。发布 URL，继续构建。先完成阶段或堆叠，整个堆叠存在后，只有用户要求才单独看护。每个新 PR 都看护会阻塞构建，把检查浪费在后续推送又会重启的提交上。反馈偏离意图时应提出异议。

创建 PR 的子代理运行 `/deslop` 和 `/no-comments`，发布 URL，然后返回父代理，不看护；Autopilot-full 或 Autopilot-stack 负责人除外。其简报已分配看护循环，满足 `playbooks/babysit.md` 等待的请求。负责人在代码就绪报告后启动循环，报告可合并状态，并豁免本文件和 `playbooks/babysit.md` 中要求整个堆叠完成后才看护的规则。
