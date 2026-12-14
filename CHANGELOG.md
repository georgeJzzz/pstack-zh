# pstack 中文更新日志

## 0.15.51（2026-12-14）

从 0.15.36 更新至 [cursor/plugins 的 0a7e681](https://github.com/cursor/plugins/commit/0a7e681e52d45436846fd182ca728e7d5b5f7435)。跟踪范围内上游新增 94 个文件，修改 88 个，移除 24 个。

- 新增 [reframe](pstack/skills/reframe/SKILL.md) 和 [no-prose](pstack/skills/no-prose/SKILL.md)，分别用于澄清需求用语和评估代理指令的价值。
- [statechart](pstack/skills/statechart/SKILL.md) 增加 Lean 4 引理依赖图、证明树与审计报告。
- [poteto-mode](pstack/skills/poteto-mode/SKILL.md) 改为 22 份操作手册，移除独立的 Orchestrate 手册。大型或跨领域工作转交 figure-it-out，新增 [worker.md](pstack/skills/poteto-mode/worker.md)。跟进 PR 时遇到冲突或过期基线会报告并停止。
- [setup-pstack](pstack/skills/setup-pstack/SKILL.md) 更新角色默认模型和预算迁移规则。代码、文字和判断默认使用 Opus 5.5，审查组引入 Fable 5.2 和 Gemini 4 Neon。
- 中文维护脚本支持平级 `plugins/`、嵌套目录和 `PSTACK_UPSTREAM`。具体操作见[增量更新说明](UPDATE.md)。
