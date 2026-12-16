# Siri 大模型 · Shadowrocket 实验版

原项目：[githubdulong/Script · BabyBackup/siri-llm](https://github.com/githubdulong/Script/tree/master/BabyBackup/siri-llm)

本仓库仅提供 Shadowrocket 的实验适配，目标是 **Siri 文字对话、连续追问、Web 设置面板和设置页账号名**。写作工具、视觉智能和画图默认关闭，不包含 Surge 状态面板。账号名接管也默认关闭，需要在设置面板的“接管”页手动打开并保存。

## 导入模块

在小火箭中打开“配置 → 模块”，点右上角 `+`，粘贴以下地址并下载：

```text
https://raw.githubusercontent.com/byajian/siri-llm-shadowrocket/main/Siri.LLM.shadowrocket.sgmodule
```

启用“Siri 大模型（小火箭）”，然后重新“使用配置 / 编译配置”。首页“全局路由”选择“配置”。

## HTTPS 解密

当前配置必须开启 HTTPS 解密，并已安装、完全信任自己在小火箭生成的 CA 证书。模块只追加以下两个 MITM 域名：

- `prod-yabuli.qianwen.com`
- `oauth2-open.qianwen.com`

正常连接代理不等于已开启 HTTPS 解密。

## 配置模型

1. 打开“iOS 设置 → 千问 → 反馈与申诉”。
2. 正常时会跳到“Siri 大模型”设置页。
3. 在“模型”页选择服务商，填写开发者平台的 API Key 和模型名。
4. 点“测试连接”，成功后保存。
5. 如需显示模型名，在“接管”页打开“设置页账号名”并保存，然后彻底关闭并重新打开 iOS 设置。
6. 对 Siri 说：“嘿 Siri，问千问：用一句话介绍 Shadowrocket。”

模型、密钥和设置均保存在 Web 设置面板中，本模块不依赖 `$argument`。

## 注意

- 这是实验适配，不代表已完成小火箭或 Siri 真机验证。
- 不要开启尚未单独验证的画图、写作工具、视觉智能和账号名接管。
- 提问会发送给你配置的模型服务商，调用可能产生 API 费用。
- 请求格式无法识别或脚本异常时，请求可能回退给千问。
- 许可证与第三方声明见 `LICENSE`、`NOTICE` 和 `licenses/`。
