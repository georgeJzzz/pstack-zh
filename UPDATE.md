# 增量更新中文翻译

每次更新以 [translation-version.json](translation-version.json) 中记录的版本为基线。文件保存插件版本号、完整 Git 提交号，以及原文、译文和生成文件的 SHA-256 指纹。[translation-source.json.gz](translation-source.json.gz) 保存当时的原文快照，因此查看差异不依赖本地是否仍有旧提交。

跟踪范围是原仓库的 `pstack/` 和两个生成、检查脚本。`harness/pstack/` 是生成目录，更新中文源文件后重新生成，不逐份翻译重复副本。其他插件的变动不会触发重新翻译。新增或重命名的文件会进入清单；重命名显示为删除旧路径和新增新路径，需要人工确认对应关系。

以下示例从中文仓库的父目录运行。脚本优先使用平级的 `plugins/` 英文仓库，也兼容原版仓库内嵌套 `pstack-zh/` 的布局。可用环境变量 `PSTACK_UPSTREAM` 指定英文仓库根目录。

## 查看当前基线和待更新文件

```sh
node pstack-zh/scripts/translation-status.mjs check
```

先按你的日常方式更新原仓库，再执行检查。检查只读，不拉取上游、不修改原文件，也不会自动覆盖译文。

| 输出 | 处理方式 |
|---|---|
| `added` | 新增源文件，复制到中文目录的相同相对路径，再翻译说明文字。 |
| `modified` | 查看原文差异，仅修订相关译文；代码和资源文件按原版同步。 |
| `deleted` | 确认原文已删除或迁移，处理中文对应文件及引用。 |
| `中文=unchanged` | 译文与上次确认时一致；若原文已改变，该文件尤其需要处理。 |
| `中文=modified` | 译文发生了修改，需要核对是否已覆盖本次上游变化。 |
| `中文=missing` | 中文副本缺少该文件。 |
| 生成文件变化 | 检查是否已从中文源文件重新生成，并核对结果。 |

即使插件版本号没有变化，文件内容变化仍会被发现。UTF-8 文本的 CRLF 与 LF 换行差异会被忽略。退出码 `0` 表示与基线一致，`1` 表示有待核对项，`2` 表示执行失败。机器可读输出使用：

```sh
node pstack-zh/scripts/translation-status.mjs check --json
```

## 查看一份文件的原文变化

使用检查清单中的相对路径：

```sh
node pstack-zh/scripts/translation-status.mjs diff pstack/skills/architect/SKILL.md
```

命令比较已保存的原文快照和当前原文。它不比较中文与英文，也不自动翻译。对新增、删除文件，会将缺失的一侧视为空文件。

## 更新中文副本

1. 根据清单和逐文件差异更新 `pstack-zh/pstack/`，保持与原版一一对应的路径。原始 `pstack/` 不作修改。
2. 沿用现有术语。保留命令名、模型标识、配置键、模板固定标记及代码语法。章节变化时，维护文档链接和兼容锚点。
3. 同步插件清单中的版本号。若生成器或检查器有上游变化，将必要改动同步到中文目录中的脚本，保留中文提示和 Windows 兼容处理。
4. 在重新生成前确认目标是中文目录。运行下列命令：

```sh
node pstack-zh/scripts/generate-pstack-harness-trees.mjs
node pstack-zh/scripts/generate-pstack-harness-trees.mjs --check
node pstack-zh/scripts/check-pstack-docs.mjs
```

检查器会读取旁边原仓库中的 `cursor-team-kit` 技能目录，用来核对指南引用的配套技能。

## 确认并记录新基线

完成翻译审查和验证后，再运行：

```sh
node pstack-zh/scripts/translation-status.mjs record --reviewed
node pstack-zh/scripts/translation-status.mjs check
```

`record --reviewed` 表示操作者确认全部待更新内容已处理。它检查原版工作区是否干净、文件是否齐全、插件版本是否同步，并运行中文文档和生成目录检查，之后替换基线与原文快照。它无法判断中文语义是否准确，不能在尚未翻译时用它清空待办清单。

将译文、`translation-version.json` 和 `translation-source.json.gz` 一起提交或备份，保留历史版本。最后的检查应显示待核对项为零。以后可以直接要求代理：“根据当前 pstack 增量更新 pstack-zh，先检查差异，不修改原版。”
