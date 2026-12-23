---
description: "NodeAuth 自建服务端（BYOS）部署方案：提供 Cloudflare Worker 免费托管与 Docker 私有化部署两种方式。"
---
# 部署方案总览（BYOS 自建服务端）

如果你希望把网页版界面、数据库和同步服务完全部署在自己名下，可以自行搭建 **NodeAuth 服务端（BYOS）**。

> [!TIP]
> 自建服务端（BYOS）免费开源、开箱即用；如需与移动端 App 或浏览器扩展开启端到端加密同步，部署后在界面内按需激活 **NodeAuth Pro** 即可。

---

## 🛠️ 两种主推部署方式对比

| 使用场景 | 推荐方案 | 优点 | 需要准备什么 | 难度 |
| :--- | :--- | :--- | :--- | :--- |
| **新手 / 不想花钱买服务器** | [Cloudflare Worker 部署](./cf-worker) | 使用 Cloudflare 免费额度托管，免维护服务器，内置 D1 数据库 | • GitHub 账号<br>• Cloudflare 账号<br>• 自己的域名（可选，没有时会分配 `*.workers.dev`） | ⭐ |
| **自动化同步升级** | [GitHub Action 自动化部署](./github-action) | 推送代码自动部署到 Cloudflare Worker，支持更多自定义域名路由 | • GitHub 账号<br>• Cloudflare 账号<br>• 自己的域名（可选） | ⭐⭐ |
| **已有 VPS / NAS，数据全放自己硬盘** | [Docker 私有化部署](./docker) | 数据完全留在本地或自有数据库，支持 SQLite / MySQL / PostgreSQL | • 一台 VPS 或 NAS<br>• Docker 环境<br>• 域名（推荐配合 Tunnel 或反代开启 HTTPS） | ⭐⭐⭐ |

---

## 📖 部署顺序

### 1. 选择部署方式
- **Cloudflare Workers 用户（推荐）**：直接打开 **[NodeAuth 3 分钟极速部署向导](https://tools.nodeauth.io/cn/)**（详解见 [Cloudflare Worker 部署](./cf-worker)），全自动完成 Fork、D1 数据库、加密密钥、域名绑定与 GitHub 登录配置，无需手动填变量。
- **Docker / GitHub Action 用户**：先到 **[部署辅助工具](https://tools.nodeauth.io/cn/)** 本地生成 32 位以上的 `ENCRYPTION_KEY` 与 `JWT_SECRET`（可按需批量加密配置），再参考 **[环境变量配置指南](./env)** 与对应教程完成部署。

### 2. 上线与初始化
- 按教程完成 **[Cloudflare Worker 部署](./cf-worker)**、**[GitHub Action 自动化](./github-action)** 或 **[Docker 私有化部署](./docker)**。
- 打开域名，按照 **[初始化、多端配对与自检](./setup)** 完成第一次登录、下载恢复 PDF；如需跨端同步，在节点内激活 Pro 后即可连接手机 App 和浏览器扩展。
- 后续版本升级见 **[更新与维护指南](./update)**，网页版具体功能见 **[BYOS 专属功能与设置](./features)**。
