# Edge 本地强密码生成器

一个轻量、开源、完全离线的 Microsoft Edge 密码生成扩展。打开扩展即可生成随机密码，无需访问网页、登录账户或连接服务器。

[![Manifest V3](https://img.shields.io/badge/Edge-Manifest%20V3-2563eb)](https://learn.microsoft.com/microsoft-edge/extensions-chromium/)
[![Offline](https://img.shields.io/badge/privacy-offline-16a34a)](./PRIVACY.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-f59e0b.svg)](./LICENSE)

## 功能

- 使用 Web Crypto `crypto.getRandomValues()` 生成随机数，并通过拒绝采样避免取模偏差。
- 支持 8–128 位密码、自定义字符集和四类字符开关。
- 每次生成至少包含已选字符类型中的一个字符，再进行安全洗牌。
- 一键复制、密码显示/隐藏、粗略强度估算。
- 不请求网络权限，不保存密码和生成历史，不自动填充网页。
- 支持键盘操作和屏幕阅读器提示，适合日常快速使用。

## 安装（开发者模式）

1. 下载或克隆本仓库。
2. 在 Edge 打开 `edge://extensions/`，开启「开发人员模式」。
3. 点击「加载解压缩的扩展」，选择 `Edge-Local-Password-Generator` 文件夹。
4. 将扩展固定到工具栏。

## 安全边界

本扩展是密码生成器，不是密码管理器。请为每个网站使用唯一密码，并将密码保存到可信的密码管理器中。复制后，密码仍会留在系统剪贴板，直到被覆盖或清除。强度提示是字符集大小和长度的粗略估算，不代表网站安全性保证。

## 开发

扩展没有构建步骤。修改 `popup.html`、`popup.css` 或 `popup.js` 后，在 `edge://extensions/` 点击扩展卡片的刷新按钮即可重新加载。

欢迎提交 Issue 和 Pull Request。提交前请确认扩展仍然不需要网络权限，且密码不会写入 `localStorage`、同步存储或日志。

## 许可

MIT License，详见 [LICENSE](./LICENSE)。
