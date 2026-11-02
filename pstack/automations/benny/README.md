<a id="benny"></a>
# benny

benny 为 Slack 问题报告提供两个 Cursor 自动化。一个分流每份报告，另一个复现已确认的错误，并可能准备小型草稿修复。

本目录中的文件是默认不运行的设置与自动化源文件，不会显示为斜杠技能。

<a id="set-it-up"></a>
## 设置

1. 让 Cursor 阅读 [`FOR_AGENTS.md`](./FOR_AGENTS.md)，并指定目标仓库。
2. 让设置流程将整个目录合并到目标仓库的 `.cursor/automations/benny/`。必须保留仅存在于目标的文件，并审查冲突，不能覆盖本地编辑。
3. 让设置流程在目标仓库 `.cursor/settings.json` 中启用 pstack，以提供共享依赖：

```json
{
	"plugins": {
		"pstack": { "enabled": true }
	}
}
```

4. 将用户拥有的配置放在复制的包之外，例如 `.cursor/benny/`。按需调整 [`configuration.example.yaml`](./templates/configuration.example.yaml) 和 [`feature-map.example.md`](./skills/reproduce-and-fix-issues/references/feature-map.example.md)。
5. 启用任何一个自动化前，先提交 `.cursor/settings.json`、`.cursor/automations/benny/`，以及不包含密钥的配置。
6. 审查每个新自动化草稿，或在编辑器中更新现有自动化。然后发送无害的测试报告，确认源频道中的每条消息都留在原始讨论串。
