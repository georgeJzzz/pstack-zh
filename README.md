# pstack 中文版

本目录是独立的汉化副本（[中文更新日志](CHANGELOG.md)），按原仓库的相对路径保存文件。原始目录不作修改。

| 原始路径 | 中文副本 |
|---|---|
| `harness/pstack/` | [harness/pstack/](harness/pstack/) |
| `pstack/` | [pstack/](pstack/) |
| `scripts/generate-pstack-harness-trees.mjs` | [生成脚本](scripts/generate-pstack-harness-trees.mjs) |
| `scripts/check-pstack-docs.mjs` | [文档检查脚本](scripts/check-pstack-docs.mjs) |

Claude Code 的中文安装目录为 [harness/pstack/claude-code/](harness/pstack/claude-code/)，使用指南见 [pstack/docs/guide/README.md](pstack/docs/guide/README.md)。

文件名、目录结构、命令、配置键和代码保持原样。说明文档使用中文；测试快照、原始日志和许可证保留原文。

已记录本次翻译对应的插件版本、Git 提交号和逐文件指纹，见 [版本记录](translation-version.json)。后续增量翻译按 [更新说明](UPDATE.md) 执行；代理维护约定见 [AGENTS.md](AGENTS.md)。将 [cursor/plugins](https://github.com/cursor/plugins) 克隆到平级的 `plugins/` 后，在两个仓库的父目录运行以下命令，可快速确定哪些文件需要更新：

```sh
node pstack-zh/scripts/translation-status.mjs check
```

如需重新生成中文安装目录，在本目录运行：

```sh
node scripts/generate-pstack-harness-trees.mjs
node scripts/generate-pstack-harness-trees.mjs --check
node scripts/check-pstack-docs.mjs
```
