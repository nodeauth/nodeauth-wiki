---
layout: home
title: "NodeAuth Wiki – 官方使用文档、2FA 迁移与自建部署指南"
titleTemplate: false
description: "NodeAuth Wiki 官方文档 – 跨平台二步验证 (2FA/TOTP) 指南，涵盖 iOS/Android 手机 App、浏览器插件与 Cloudflare Worker / Docker 自建服务端。"

hero:
  name: NodeAuth Wiki
  tagline: NodeAuth 官方使用文档：涵盖手机 App、浏览器插件、数据迁移与自建服务端 (BYOS) 部署指南
  actions:
    - theme: brand
      text: 下载手机 App
      link: /cn/app/
    - theme: alt
      text: 浏览器插件
      link: /cn/extension/
    - theme: alt
      text: 自建服务端
      link: /cn/deploy/
    - theme: alt
      text: 在线体验
      link: https://demo.nodeauth.io

features:
  - icon: 📱
    title: 手机 App 开箱即用
    details: 支持 iOS 与 Android，无需注册账号，所有验证码默认加密保存在本机，断网也能用。
  - icon: 🧩
    title: 浏览器插件一键自动填充
    details: 支持 Chrome、Safari、Edge 与 Firefox，可在网页上直接扫描二维码，实现浏览器插件一键自动填充验证码。
  - icon: 🌍
    title: 自建服务端 (BYOS)
    details: 3 分钟即可免费部署至 Cloudflare Workers，或用 Docker 部署到自有服务器 / NAS。
  - icon: ☁️
    title: 跨端云同步与官方高清图标
    details: 利用个人云盘实现跨端加密同步，支持多云盘定时备份与历史版本一键还原，并智能匹配官方高清图标。
  - icon: 📦
    title: 20+ 应用导入与 9 种开放导出
    details: 手机 App 和自建服务端（BYOS）支持从 Google、微软、Bitwarden、1Password、2FAS、Aegis 等迁移，并随时开放导出。
  - icon: 🎟️
    title: 单机永久免费，Pro 全端通用
    details: 一份 Pro 授权支持同时授权 5 台设备（手机 / 平板 / 浏览器插件）+ 1 个自建私有节点。
---

<style>
.VPHome {
  margin-bottom: 50px !important;
}

.VPFeature {
  display: flex !important;
  flex-direction: column !important;
  align-items: flex-start !important;
  height: 100% !important;
  padding: 0 !important;
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  transition: border-color 0.25s;
}

.VPFeature:hover {
  border-color: var(--vp-c-brand);
  padding: 0 !important;
}

.VPFeature .box {
  display: grid !important;
  grid-template-columns: auto 1fr !important;
  grid-template-rows: auto auto !important;
  grid-template-areas: 
    "icon title"
    "details details" !important;
  column-gap: 0.5rem !important;
  align-items: center !important;
  width: 100% !important;
  padding: 12px 20px !important;
}

/** 首页 Feature 区域：响应式 3 列布局（2 行 × 3 列） **/
.VPFeatures .items {
  display: flex !important;
  flex-wrap: wrap !important;
  justify-content: flex-start !important; /* 强制左对齐 */
  gap: 16px !important;
  max-width: none !important;
}

@media (max-width: 639px) {
  .VPFeatures .item {
    width: 100% !important;
    max-width: 100% !important;
  }
}

@media (min-width: 640px) and (max-width: 959px) {
  .VPFeatures .item {
    width: calc((100% - 16px) / 2) !important;
    max-width: calc((100% - 16px) / 2) !important;
  }
}

@media (min-width: 960px) {
  .VPFeatures .item {
    width: calc((100% - 32px) / 3) !important;
    max-width: calc((100% - 32px) / 3) !important;
  }
}

.VPFeature .icon {
  grid-area: icon !important;
  margin-bottom: 0 !important;
  font-size: 1.35rem !important;
  line-height: 1 !important;
  background: transparent !important;
  width: auto !important;
  height: auto !important;
  display: flex !important;
  align-items: center !important;
}

.VPFeature .title {
  grid-area: title !important;
  margin-bottom: 0 !important;
  line-height: 1.3 !important;
  font-size: 1rem !important;
  font-weight: 600 !important;
}

.VPFeature .details {
  grid-area: details !important;
  margin-top: 8px !important;
  line-height: 1.5 !important;
  font-size: 0.875rem !important;
  color: var(--vp-c-text-2);
}

.VPSocialLink {
  margin-right: 12px !important;
}
</style>

## 快速找到你要看的内容

| 我想做什么 | 推荐入口 | 说明 |
| :--- | :--- | :--- |
| **只在手机上使用 2FA 验证码** | [下载 NodeAuth 手机 App](/cn/app/) | 支持 iPhone、iPad 与 Android，不用注册账号即可免费本地使用 |
| **用个人网盘在手机与电脑间同步** | [三种同步模式怎么选](/cn/app/sync-modes) | 支持 iCloud、Google Drive、OneDrive、Dropbox、WebDAV、S3/R2 |
| **在 Chrome / Safari / Edge / Firefox 自动填验证码** | [浏览器扩展使用指南](/cn/extension/) | 支持网页二维码扫描、本地 6 位锁屏与输入框一键填入 |
| **把数据与服务部署在自己名下** | [BYOS 自建服务端部署](/cn/deploy/) | 支持 Cloudflare Workers 免费部署与 Docker 私有化部署 |
| **从 Google Auth / Authy / Bitwarden 搬家** | [全平台数据导入教程](/cn/data/import) | 支持 20+ 主流验证器与密码管理器导出文件一键导入 |

## 常见疑问解答

### NodeAuth 必须自己搭建服务器才能用吗？
不需要。下载 [NodeAuth 手机 App](/cn/app/) 打开就能免费本地使用；开通 Pro 后也可以直接用自己的网盘在手机和浏览器扩展之间同步，只有需要自主托管界面与数据库时才需要部署自建服务端（BYOS）。

### NodeAuth 支持哪些类型的二步验证码？
支持标准 6 位 / 8 位 TOTP、计次 HOTP、Steam 令牌（含 `.maFile` 导入）以及暴雪战网安全令（Battle.net）。

### 如何把旧验证器里的账号迁入 NodeAuth？
你可以直接在手机 App 或自建服务端（BYOS）使用 [全平台数据导入](/cn/data/import)，支持 Google Authenticator 批量二维码、Microsoft Authenticator、2FAS、Aegis、Bitwarden、1Password、Proton Pass 等 20+ 主流应用导出文件。

