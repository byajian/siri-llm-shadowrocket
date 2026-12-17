# Siri 大模型 · Shadowrocket 实验版

原项目：[githubdulong/Script · BabyBackup/siri-llm](https://github.com/githubdulong/Script/tree/master/BabyBackup/siri-llm)

本仓库提供 Shadowrocket 的实验适配，包括 **Siri 文字对话、连续追问、Web 设置面板、设置页账号名和画图**。写作工具和视觉智能可逐项测试。高级接管和画图默认关闭，不包含 Surge 状态面板。

## 导入模块

在小火箭中打开“配置 → 模块”，点右上角 `+`，粘贴以下地址并下载：

```text
https://raw.githubusercontent.com/byajian/siri-llm-shadowrocket/v1.6.2-shadowrocket.5/Siri.LLM.shadowrocket.sgmodule
```

启用“Siri 大模型（小火箭）”，然后重新“使用配置 / 编译配置”。首页“全局路由”选择“配置”。

## Nextin 完整模块

Nextin 用户请改用专用版本，不要直接导入小火箭版本：

```text
https://raw.githubusercontent.com/byajian/siri-llm-shadowrocket/nextin.2/Siri.LLM.nextin.sgmodule
```

Nextin 需要处于“规则模式”，安装并完全信任 Nextin CA，然后导入模块并检查四个脚本是否全部出现。专用版本使用 Nextin 支持的参数写法，并用 `Nextin="1"` 和 `DirectImage="1"` 处理平台默认值与直接画图。

## HTTPS 解密

当前配置必须开启 HTTPS 解密，并已安装、完全信任自己在小火箭生成的 CA 证书。模块只追加以下两个 MITM 域名：

- `prod-yabuli.qianwen.com`
- `oauth2-open.qianwen.com`
- `yabuli-sh-prod.oss-cn-shanghai.aliyuncs.com`（Siri 取回本模块生成的图片）

正常连接代理不等于已开启 HTTPS 解密。

## 配置模型

1. 打开“iOS 设置 → 千问 → 反馈与申诉”。
2. 正常时会跳到“Siri 大模型”设置页。
3. 在“模型”页选择服务商，填写开发者平台的 API Key 和模型名。
4. 点“测试连接”，成功后保存。
5. 如需显示模型名，在“接管”页打开“设置页账号名”并保存，然后彻底关闭并重新打开 iOS 设置。账号信息使用千问原始响应，仅替换显示名称。
6. 对 Siri 说：“嘿 Siri，问千问：用一句话介绍 Shadowrocket。”

## 逐项测试高级功能

每次只开启并测试一项，确认正常后再测试下一项：

- **画图**：在“模型”页配置绘图服务商和模型，先用“画一张试试”，保存后再对 Siri 说“问千问：画一只企鹅”。明确画图指令会直接调用绘图接口，不再依赖对话模型是否支持工具调用。
- **写作工具**：在“接管”页打开“写作工具”并保存，使用 iOS 写作工具里的“撰写”。校对、改写、总结不属于当前适配范围。
- **视觉智能**：使用支持识图的模型，在“接管”页打开“视觉智能”并保存，再通过相机视觉智能提问和追问。

模拟模型请求已覆盖文字、追问、账号名、撰写、识图以及画图后的本地图片取回；真机结果仍取决于小火箭版本、iOS 请求格式和模型能力。

模型、密钥和设置均保存在 Web 设置面板中，本模块不依赖 `$argument`。

## 注意

- 这是实验适配，不代表已完成小火箭或 Siri 真机验证。
- 高级功能应逐项开启和测试，不建议一次全部打开。
- 提问会发送给你配置的模型服务商，调用可能产生 API 费用。
- 请求格式无法识别或脚本异常时，请求可能回退给千问。
- 许可证与第三方声明见 `LICENSE`、`NOTICE` 和 `licenses/`。
