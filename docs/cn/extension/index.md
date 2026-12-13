---
title: "浏览器插件安装、激活与使用指南"
description: "NodeAuth 浏览器插件安装与使用指南：商店安装、Pro 扫码激活、网盘或自建同步、网页扫码加账号与一键自动填充验证码。"
---
# 🧩 浏览器插件安装、激活与使用指南

NodeAuth 浏览器插件支持 **Chrome、Apple Safari、Microsoft Edge 与 Firefox**。开通 **NodeAuth Pro** 后，它可以连上你的 **个人网盘** 或 **自建服务端**，在电脑浏览器里直接查看和一键自动填充验证码。

---

## 1. 安装扩展程序

### 推荐方式：官方应用商店
- 👉 **[Chrome 应用商店](https://chromewebstore.google.com/detail/nodeauth/ejknfokfdojopelcbidgchnopeapnjgd)**（兼容 Google Chrome、Brave、Arc、Vivaldi、Opera 等）
- 👉 **[Edge 扩展商店](https://microsoftedge.microsoft.com/addons/detail/nodeauth/bclpbakllopgjhelikbhccpjkgbmfpgd)**（适用于 Microsoft Edge）
- 👉 **[Firefox 扩展商店](https://addons.mozilla.org/zh-CN/firefox/addon/nodeauth/)**（适用于 Firefox 140.0+）
- 👉 **[Apple Safari (`macOS .dmg`)](https://release.nextmatrix.app/nodeauth/safari/latest/NodeAuth-Safari.dmg)**（适用于 macOS 13.3+ / Safari 16.4+ 的官方独立安装包，支持原生 Apple iCloud Drive 同步）

### macOS Safari 安装与启用步骤
Safari 扩展以官方公证的 macOS 应用安装包（`.dmg`）形式提供，启用方式与商店扩展略有不同：
1. 下载并打开 `NodeAuth-Safari.dmg`，将 **NodeAuth** 拖入 **「应用程序」** 文件夹并打开一次宿主应用。
2. 打开 **Safari 浏览器**，进入菜单栏 **`Safari 浏览器 -> 设置 -> 扩展`**，勾选启用 **NodeAuth**。
3. 如需使用页内自动填充或连接个人云盘 / 自建服务端，按 Safari 提示授予对应网站访问权限即可。

### 备选方式：GitHub 手动安装
如无法打开应用商店，可前往 [Release 页面](https://github.com/nodeauth/nodeauth-browser-extension/releases) 下载对应浏览器的压缩包（注意区分 `-chrome.zip` 与 `-firefox.zip`，不要下载 `nodeauth-source-*.zip` 源码包）：
- **Chrome / Edge**：解压 `-chrome.zip`，在地址栏输入 `chrome://extensions/` 并打开右上角 **“开发者模式”**，点击 **“加载已解压的扩展程序”** 选择解压后的文件夹。
- **Firefox**：在地址栏输入 `about:debugging`，点击 **“此 Firefox” -> “临时载入附加组件...”**，选择 `-firefox.zip`（临时加载重启后会失效，日常使用建议走 Firefox 官方商店）。

---

## 2. 激活 NodeAuth Pro

首次点击浏览器右上角 NodeAuth 图标，会进入 **Pro 激活界面**：

1. **用手机 App 扫码一键激活（推荐）**：
   - 插件界面默认显示一个二维码。
   - 打开手机上已激活 Pro 的 [NodeAuth 手机 App](../app/)，使用 `工具 -> 二维码解析` 扫一下，手机就会把 **Pro 授权码** 和 **同步配置**直接传给插件（**macOS Safari 扩展支持直接同步 Apple iCloud 配置**；Chrome / Edge / Firefox 仅支持非 iCloud 网盘或自建服务端）。
2. **手动输入授权码**：
   - 也可以切换为手动输入，填入 `NA-XXXX-XXXX-XXXX` 授权码。

---

## 3. 选择同步方式并设 6 位密码

### 方式 A：个人网盘同步（不需要自己搭服务器）
- 支持 **Apple iCloud Drive（macOS Safari 扩展专属，与 iPhone / iPad 原生无缝同步）**、**Google Drive、Microsoft OneDrive、Dropbox、WebDAV、S3 / R2 / MinIO**（*注：受限于苹果系统权限，Chrome / Edge / Firefox 扩展无法读写 iCloud Drive*）。
- 选择 Apple iCloud（Safari）或授权登录对应网盘 / 填入 WebDAV / 对象存储信息，再输入和手机端一样的 **同步密码** 即可。

### 方式 B：连接自建服务端（BYOS）
- 输入你自己部署的 NodeAuth 网址（如 `https://2fa.yourdomain.com`），同意浏览器提示的站点访问权限后点击 **“开始配对”**。
- 浏览器会自动打开你的私有节点网页（如未登录请先完成登录），随后弹出 **「浏览器扩展配对授权」** 确认弹窗。核对请求设备指纹与加密协议后点击 **「确认授权」** 即可完成配对（需节点已激活 **NodeAuth Pro**；若尚未激活，弹窗内会直接引导输入授权码在线激活）。

### 设置本地 6 位解锁密码
连好网盘或服务器后，设置一个 **6 位数字 PIN 码** 并点击 **“保存并继续”**，就会直接进入账号列表。
- 连续输错 **5 次** 会进入 **30 秒冷却锁定**。
- 如果忘了 PIN 码，可在解锁页面直接点 **“忘记解锁密码”** 重置扩展（只会清空扩展本地缓存，不会影响你网盘或服务器里的账号）。

---

## 4. 添加与管理账号

支持 **标准 TOTP、计次 HOTP、Steam 令牌与暴雪安全令**：
- **扫描当前网页（常用）**：在网页上看到绑定 2FA 的二维码时，点扩展右上角 `+` -> **「扫描当前网页」**，扩展会直接在当前页面识别二维码并保存，不用掏手机。
- **上传图片 / 手动输入**：也支持选一张二维码截图或手动填密钥。
- **编辑与删除**：支持改名、改分类，或者移入回收站。
- **单条分享**：在单个账号详情里可以生成二维码或复制密钥，方便把单个账号转到其他设备。
- **手动同步**：列表支持下拉刷新，设置页也可随时点 **「立即同步」**。

> [!NOTE]
> 浏览器插件只用于日常查码、扫码添加和网页自动填充，**不支持批量导入或导出整库备份文件**。如需从旧验证器批量迁入或导出一整份备份，请在 [手机 App](../app/) 或 [自建服务端（BYOS）](../deploy/) 操作，插件会自动同步结果。

---

## 5. 浏览器插件一键自动填充

1. 打开插件底部 **「设置」**，打开 **「验证码一键填充」**（默认关闭，开启时浏览器会询问是否允许访问网页内容，关闭后会自动收回该权限）。
2. 打开需要输入两步验证码的网页（如 GitHub、Google 登录页）。
3. 当网页存在匹配的账号时，输入框旁会自动出现 NodeAuth 图标（浏览器右上角插件图标也会显示匹配数量角标），点击即可**一键自动填充验证码**；若插件处于锁定状态，输入 6 位密码解锁即可完成填充。
4. 页面上如果同时装了其他密码管理器，填充图标会自动错开位置避免遮挡。

---

## 6. 推荐设置

在扩展底部的 **「设置」** 里，可以切换中英文、浅色/深色主题、标准/紧凑列表以及服务图标开关。建议按使用环境调整安全选项：
- **自己常用的电脑**：打开 **「验证码一键填充」** 和 **「建议数量角标」**；**自动锁定延迟** 设为 `5 分钟`（默认）或 `直到浏览器关闭`；**剪贴板自动清除** 设为 `不清除`（默认）或 `60 秒`。
- **公司或公共电脑**：**自动锁定延迟** 设为 `1 分钟` 或 `立即锁定`；**剪贴板自动清除** 设为 `30 秒`；离开前记得在设置底部点 **「退出登录」** 或 **「重置扩展」**。
