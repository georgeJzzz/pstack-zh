<a id="feature-map-example"></a>
# 功能地图示例

映射 Benny 可能复现的每个面向用户的功能。操作应用前阅读相关章节。地图保持用户视角，内部机制和当前代码路径在运行时发现，不要固定在这里。

将本文件复制到 `.cursor/automations/benny/` 之外，例如 `.cursor/benny/feature-map.md`，并将 `control.feature_map_path` 指向副本。刷新包不得覆盖它。

<a id="per-feature-template"></a>
## 单功能模板

<a id="feature-name"></a>
### `<功能名称>`

`<一句话描述用户可见用途>`

<a id="how-a-user-gets-there"></a>
#### 用户如何到达

- 点击路径：`<页面> -> <菜单、标签页或面板> -> <控件>`
- 键盘快捷键：`<快捷键或无>`

<a id="how-the-control-adapter-drives-it"></a>
#### 控制适配器如何操作

- 用 `<输入>` 执行 `<适配器动作>` 应产生 `<可见结果>`。
- 重置：`<适配器如何恢复到全新状态>`。

<a id="stable-selectors"></a>
#### 稳定选择器

- `<角色和无障碍名称>`
- `<ARIA 关系>`
- `<data-component 或按用途命名的数据属性>`

绝不使用生成的 CSS 或 StyleX 类、动态哈希、子元素索引或脆弱的 DOM 位置。

<a id="states-to-exercise"></a>
#### 要操作的状态

- 默认、悬停、可见焦点、激活、禁用
- 加载、空、错误
- 选中、打开、展开
- `<相关功能特有变体>`

标注不适用的状态。

<a id="preconditions-and-setup"></a>
#### 前置条件和设置

- 认证：`<账户状态>`
- 数据：`<测试数据>`
- 权限：`<角色>`
- 开关：`<开关或无>`
- 服务：`<所需可用性>`

<a id="evidence-and-cross-check"></a>
#### 证据与交叉检查

- 截图：`<应用身份、功能和可区分状态>`
- 视频：`<入口路径、交互和最终状态>`
- 交叉检查：`<确认 UI 的只读状态或值>`

<a id="gotchas"></a>
#### 注意事项

- `<已知死路或错误界面>`
- `<安全的环境等价转换>`

<a id="fictional-example"></a>
## 虚构示例

这些功能属于虚构的任务应用，仅作示例，不是 Benny 的必需功能。

<a id="sign-in"></a>
### 登录

让用户进入任务应用。

<a id="how-a-user-gets-there-1"></a>
#### 用户如何到达

- 打开应用并选择 `Sign in`。无快捷键。

<a id="how-the-control-adapter-drives-it-1"></a>
#### 控制适配器如何操作

- `open_app`、`click Sign in`、`fill credentials` 和 `click Continue` 应打开条目列表。
- 通过退出登录并清除一次性会话重置。

<a id="stable-selectors-1"></a>
#### 稳定选择器

- 按钮 `Sign in`、文本框 `Email` 和 `Password`、`data-component="sign-in-form"`

<a id="states-to-exercise-1"></a>
#### 要操作的状态

- 默认、可见焦点、提交中、禁用、加载、错误

<a id="preconditions-and-setup-1"></a>
#### 前置条件和设置

- 一次性账户和可用认证服务

<a id="evidence-and-cross-check-1"></a>
#### 证据与交叉检查

- 录制从入口页到条目列表的过程，检查只读会话状态。

<a id="gotchas-1"></a>
#### 注意事项

- 营销页不是正确界面。认证服务缺失会阻塞。

<a id="item-list-and-detail"></a>
### 条目列表和详情

让用户浏览并打开条目。

<a id="how-a-user-gets-there-2"></a>
#### 用户如何到达

- 打开 `Items` 标签页，再选择一行。

<a id="how-the-control-adapter-drives-it-2"></a>
#### 控制适配器如何操作

- `select_tab Items` 和 `click <fixture item>` 应打开对应详情。
- 通过关闭详情并清除选择重置。

<a id="stable-selectors-2"></a>
#### 稳定选择器

- 名为 `Items` 的标签页和列表、按测试数据命名的行、`data-component="item-detail"`

<a id="states-to-exercise-2"></a>
#### 要操作的状态

- 加载、空、错误、选中、打开、展开

<a id="preconditions-and-setup-2"></a>
#### 前置条件和设置

- 有名称的测试条目、读取权限、可用条目服务

<a id="evidence-and-cross-check-2"></a>
#### 证据与交叉检查

- 展示选择及匹配的详情标题，检查所选条目 ID。

<a id="gotchas-2"></a>
#### 注意事项

- 搜索结果可能看起来相似，但路径不同。

<a id="item-editor"></a>
### 条目编辑器

让用户创建或编辑条目。

<a id="how-a-user-gets-there-3"></a>
#### 用户如何到达

- 在详情选择 `Edit`，或在列表选择 `New item`。

<a id="how-the-control-adapter-drives-it-3"></a>
#### 控制适配器如何操作

- `click Edit`、`fill <field>` 和 `click Save` 应更新详情。
- 通过恢复测试数据重置。

<a id="stable-selectors-3"></a>
#### 稳定选择器

- 按钮 `Edit`、`New item`、`Save`，表单 `Item editor`，与标签关联的字段

<a id="states-to-exercise-3"></a>
#### 要操作的状态

- 默认、可见焦点、已修改、验证中、禁用、保存中、错误、成功

<a id="preconditions-and-setup-3"></a>
#### 前置条件和设置

- 可编辑测试数据、写入权限、可用保存服务

<a id="evidence-and-cross-check-3"></a>
#### 证据与交叉检查

- 展示字段修改到详情更新的过程，只读检查存储的条目值。

<a id="gotchas-3"></a>
#### 注意事项

- 不注入表单状态。只读详情字段不是编辑器。

<a id="settings"></a>
### 设置

让用户修改个人偏好。

<a id="how-a-user-gets-there-4"></a>
#### 用户如何到达

- 打开个人资料菜单，再选择 `Settings`。

<a id="how-the-control-adapter-drives-it-4"></a>
#### 控制适配器如何操作

- `open_menu Profile`、`click Settings` 和 `toggle <preference>` 应更新控件。
- 通过恢复初始偏好重置。

<a id="stable-selectors-4"></a>
#### 稳定选择器

- 按钮 `Profile`、菜单项 `Settings`、区域 `Settings`、按用途命名的偏好属性

<a id="states-to-exercise-4"></a>
#### 要操作的状态

- 关闭、打开、选中、可见焦点、禁用、加载、错误

<a id="preconditions-and-setup-4"></a>
#### 前置条件和设置

- 已登录测试账户、已知偏好、可用偏好服务

<a id="evidence-and-cross-check-4"></a>
#### 证据与交叉检查

- 展示菜单路径和最终控件状态，只读检查偏好值。

<a id="gotchas-4"></a>
#### 注意事项

- 操作系统设置属于另一个界面。

<a id="completeness-checklist"></a>
## 完整性清单

- 每个可复现的面向用户功能都有独立章节。
- 每节明确用户路径、适配器动作和重置方式。
- 选择器使用角色、名称、ARIA、稳定组件标记或按用途命名的属性。
- 没有选择器使用生成类名或 DOM 位置。
- 覆盖相关交互、加载、空、错误、选中和展开状态。
- 明确认证、测试数据、权限、开关和服务。
- 明确截图、视频和底层交叉检查要求。
- 列出错误界面、死路和安全环境等价转换。
- 实现细节仍在运行时发现。
