<a id="routing-map-example"></a>
# 路由地图示例

将本文件复制到 `.cursor/automations/benny/` 之外，例如 `.cursor/benny/routing.md`，替换每个占位符，并将 `routing.map_path` 指向副本。刷新包不得覆盖它。

分流技能将其视为数据。路由需要报告或原因追踪中的证据，仅有关键词匹配不够。

```yaml
routes:
  - name: "billing-example"
    match:
      product_areas:
        - "billing-area-placeholder"
      code_paths:
        - "billing-code-path-placeholder"
      error_signatures:
        - "billing-error-placeholder"
    destination:
      slack_channel: "billing-channel-placeholder"
      tracker_team: "billing-team-placeholder"
    owners:
      - "billing-owner-placeholder"
    allow_feature_owner_ping: false

  - name: "desktop-example"
    match:
      product_areas:
        - "desktop-area-placeholder"
      code_paths:
        - "desktop-code-path-placeholder"
      error_signatures:
        - "desktop-error-placeholder"
    destination:
      slack_channel: "desktop-channel-placeholder"
      tracker_team: "desktop-team-placeholder"
    owners:
      - "desktop-owner-placeholder"
    allow_feature_owner_ping: false

fallback:
  destination: ""
  owners: []
  allow_feature_owner_ping: false

ping_policy:
  default: "off"
  allow:
    - "configured-feature-owner"
    - "confirmed-regression-author"
  deny:
    - "broad-on-call-group"
    - "unverified-owner"
```

<a id="rules"></a>
## 规则

- 除非有一个团队接受所有未匹配报告，否则保持 `fallback.destination` 为空。
- 使用稳定的产品区域、代码路径和错误特征。
- 公开副本不要包含私有数据。
- 将要发布的示例中，不要粘贴原始用户或频道 ID。
- 目标团队同意前，保持功能负责人提醒关闭。
- 重新路由只告诉报告者去哪里，自动化绝不跨频道发帖。
