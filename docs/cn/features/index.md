---
description: "认识 NodeAuth：全面了解 iOS/Android 手机 App、Chrome/Safari/Edge/Firefox 浏览器插件、免费开源自建服务端及各端官方安全下载入口。"
---
# 产品总览与各端下载

**NodeAuth** 是 [NextMatrix](https://nextmatrix.app) 推出的**跨平台二步验证（2FA）身份验证器**，用于安全保管各类账号的动态验证码（全面支持标准 TOTP 与 HOTP 协议）。

不同于要求绑定官方账号、将密钥托管在厂商服务器上的传统验证器，NodeAuth 将数据控制权完整留给用户：

- **无需注册，离线可用**：安装手机客户端即可添加账号，支持 20+ 应用迁入与 9 种开放导出，无网络环境也可正常生成验证码。
- **跨端同步与多云盘备份**：升级 Pro 后可利用个人云盘实现跨端加密同步，开启多云盘定时备份并支持历史版本一键还原，或部署自建私有节点（BYOS）。
- **便捷填充与官方高清图标**：支持浏览器插件一键自动填充与网页扫码；Pro 同时提供智能匹配官方高清图标（iOS 端另支持系统级自动填充）。

---

## 📱 1. 手机客户端（NodeAuth App）

无需注册账号，打开就能用，默认将数据加密保存在手机本地。

| 平台 / 渠道 | 下载入口 | 说明 |
| :--- | :--- | :--- |
| **iPhone / iPad** | <img src="/icons/app-store.svg" width="16" height="16" alt="App Store 图标" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[App Store 下载](https://apps.apple.com/app/id6820337516)** | 兼容 iPhone 与 iPad，Pro 支持系统级 Face ID 自动填充 |
| **Android（商店版）** | <img src="/icons/google-play.svg" width="16" height="16" alt="Google Play 图标" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[Google Play 下载](https://play.google.com/store/apps/details?id=com.nextmatrix.nodeauth)** | Google Play 官方商店版本 |
| **Android（直装版）** | <img src="/icons/android.svg" width="16" height="16" alt="Android APK 图标" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[下载最新 `NodeAuth.apk`](https://release.nextmatrix.app/nodeauth/android/latest/NodeAuth.apk)** | 官方独立安装包（免费离线可用；升级 Pro 时使用授权码激活） |

> 查看完整说明：[手机客户端指南](../app/)

---

## 🧩 2. 浏览器插件（一键自动填充助手）

需 **NodeAuth Pro** 激活。支持同步你的个人云盘或自建私有节点，直接在网页扫描二维码添加账号，实现浏览器插件一键自动填充验证码。

| 浏览器 | 安装入口 | 兼容性 |
| :--- | :--- | :--- |
| **Chrome 及衍生浏览器** | <img src="/icons/chrome.svg" width="16" height="16" alt="Chrome 应用商店图标" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[Chrome 应用商店](https://chromewebstore.google.com/detail/nodeauth/ejknfokfdojopelcbidgchnopeapnjgd)** | 兼容 Google Chrome、Brave、Arc、Vivaldi、Opera 等 |
| **Microsoft Edge** | <img src="/icons/edge.svg" width="16" height="16" alt="Microsoft Edge 扩展图标" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[Edge 扩展商店](https://microsoftedge.microsoft.com/addons/detail/nodeauth/bclpbakllopgjhelikbhccpjkgbmfpgd)** | Microsoft Edge 官方扩展商店 |
| **Mozilla Firefox** | <img src="/icons/firefox.svg" width="16" height="16" alt="Firefox 扩展图标" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[Firefox 扩展商店](https://addons.mozilla.org/zh-CN/firefox/addon/nodeauth/)** | Mozilla Firefox 官方扩展商店（Firefox 140.0+） |
| **Apple Safari** | <img src="/icons/safari.svg" width="16" height="16" alt="Apple Safari 图标" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[macOS (`.dmg`)](https://release.nextmatrix.app/nodeauth/safari/latest/NodeAuth-Safari.dmg)** | 适用于 macOS 的官方 Safari 浏览器扩展（独立 DMG 安装包） |

> 查看完整说明：[浏览器插件使用指南](../extension/)

---

## 🛠️ 3. 自建服务端（BYOS）

如果你希望把界面和数据库完全掌握在自己手中，可以免费部署自建服务端（如需与 App 或浏览器扩展跨端同步，部署后在界面内激活 Pro 即可）：

| 组件 / 站点 | 入口 | 作用 |
| :--- | :--- | :--- |
| **BYOS 服务端仓库** | <img src="/icons/github.svg" width="16" height="16" alt="GitHub 图标" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[nodeauth-byos](https://github.com/nodeauth/nodeauth-byos)** | 私有化后端与网页端，支持 Cloudflare Workers 与 Docker 部署 |
| **在线试用体验站** | <img src="/icons/demo.svg" width="16" height="16" alt="在线演示图标" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[demo.nodeauth.io](https://demo.nodeauth.io)** | 免部署在线预览自建服务端（BYOS）的界面与功能 |
| **3 分钟部署向导** | **[tools.nodeauth.io](https://tools.nodeauth.io/cn/)** | Cloudflare Workers 一键引导部署，以及本地密钥生成与环境变量加密 |

> 查看完整说明：[自建服务端部署方案](../deploy/)

---

## 💡 你可以怎么开始用？

- **只想在手机上免费用**：直接下载 **NodeAuth 手机 App**，不用注册也不用配网盘，直接扫码添加或从旧验证器导入即可。
- **手机 + 电脑同步，但不想折腾服务器**：在手机 App 里开通 Pro，选一个自己常用的网盘（如 Google Drive、OneDrive、Dropbox、坚果云 WebDAV 或对象存储），再把浏览器扩展扫码连上同一个网盘就行。
- **想完全自己搭建服务器**：按照自建部署教程，把服务端部署在免费的 Cloudflare Worker 或自己的 Docker 服务器上，然后把手机 App 和浏览器扩展都连到你自己的域名。

---

## ➡️ 接下来看什么

- 购买、激活与查看设备名额：[Pro 授权与设备管理](../guide/license)（或直接访问 [授权中心](https://license.nextmatrix.app/?product=nodeauth)）
- 看常见搭配方案：[常见使用场景指南](./scenarios)
- 准备自建服务器：[自建服务端部署方案](../deploy/)
