---
description: "NodeAuth GitHub Action 自动化部署教程。面向开发者提供的高级部署方案，支持通过 GitHub Secrets 安全管理 API 令牌与数据库 ID。实现代码提交即自动同步至 Cloudflare Workers 与 D1 数据库，提供全透明的部署日志与版本追溯能力。"
---
# GitHub Action 自动化部署 (开发者推荐)

如果你希望拥有更高的控制权、版本追溯能力，或者需要更精确地管理 Cloudflare Worker 配置，GitHub Action 是最稳健的选择。

---

## 📋 部署前置条件
- **GitHub 账号**：用于托管源码与运行 Action CI。
- **Cloudflare 账号**：用于提供 Worker 运行环境及生成 API 令牌。
- **CF 托管域名 (可选)**：若想绑定自定义域名须提前在 CF 托管 (若无则分配 `*.workers.dev`)。

---

## 🛠️ 部署流程

### 1. 准备工作 (D1 数据库)
在 Cloudflare 后台创建一个名为 `nodeauth-db` 的数据库，并记录其 **Database ID**。
*   进入 `存储和数据库` -> `D1` -> `创建数据库`。

<details>
<summary>点击查看：创建 D1 SQL 数据库的具体步骤</summary>
<img height="500" alt="进入 Cloudflare 后台存储和数据库菜单" src="/deploy/80824e1b-73f8-4d13-992c-a51dc4e53308.png" /><br />
<img height="350" alt="点击创建 Cloudflare D1 数据库" src="/deploy/560c9977-2f89-4135-839d-bdf37208bfdc.png" /><br />
<img height="350" alt="命名 nodeauth-db 并记录 Database ID" src="/deploy/25261345-8da6-40de-86b6-a23e910e737d.png" />
</details>

### 2. 获取 API 令牌

1. 登录 Cloudflare Dashboard
2. [前往获取](https://dash.cloudflare.com/profile/api-tokens)  https://dash.cloudflare.com/profile/api-tokens
3. 点击“创建令牌” 
4. 选择使用模版 “编辑 Cloudflare Workers”  
5. 配置“帐户资源”和“区域资源”
6. 依次点击“继续以显示摘要”，点击“创建令牌”
7. 复制生成的令牌

<details>
<summary>点击查看：获取 Cloudflare Worker 部署令牌的具体步骤</summary>
<img width="500"  alt="在 Cloudflare 控制台选择编辑 Workers API 令牌模板" src="/deploy/6487aa6e-e505-4980-aef4-e08172116746.png" /><br />
<img width="800"  alt="配置账户与区域权限并生成 Cloudflare API 令牌" src="/deploy/d4c737f7-2d9f-4cfb-a712-b1af416c8ef6.png" />
</details>

### 3. 配置仓库机密 (Secrets)
这是最关键的一步，绝不要把你的核心密钥写在代码里。
1.  进入你的 GitHub 项目，点击 **"Settings"** -> **"Secrets and variables"** -> **"Actions"**。
2.  点击 **"New repository secret"**，依次添加以下内容：

| 机密名 | 获取来源 / 建议值 |
| :--- | :--- |
| `CLOUDFLARE_API_TOKEN` | 你刚刚在 Cloudflare 生成的 API 令牌 |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare Workers 后台右侧显示的账户 ID |
| `CLOUDFLARE_D1_DATABASE_ID` | 你刚刚创建的 `nodeauth-db` 的 ID |
| `CLOUDFLARE_D1_DATABASE_NAME` | `nodeauth-db` |
| `ENCRYPTION_KEY` | 32 位以上随机密钥，从[tools.nodeauth.io](https://tools.nodeauth.io/cn/)获取。 |
| `JWT_SECRET` | 32 位以上随机密钥，从[tools.nodeauth.io](https://tools.nodeauth.io/cn/)获取。 |
| `OAUTH_ALLOWED_USERS` | 登录白名单，如：your@example.com |
| **三方登录机密 (示例)** | **详细获取请参考 [登录平台配置](./env)** |
| `OAUTH_GITHUB_CLIENT_ID` | 你申请的 GitHub Client ID |
| `OAUTH_GITHUB_CLIENT_SECRET`| 你申请的 GitHub Client Secret |
| `OAUTH_GITHUB_REDIRECT_URI` | `https://你的域名/oauth/callback` |

<details>
<summary>点击查看：Secrets 配置示例图</summary>  
<img width="600" alt="Secrets 配置示例" src="/deploy/ef907021-303d-4fd5-ba3e-913e8b0014a5.png" />
</details>

---

## ⚙️ 高级自定义参数 (可选)

除了上面的必填参数外，如果还需要修改部署后的 Worker 名称或自动绑定域名，可以继续添加以下可选 Secrets，部署脚本会自动帮你改好配置：

| Secret 名 | 作用说明 | 示例值 |
| :--- | :--- | :--- |
| `CLOUDFLARE_WORKERS_NAME` | 自定义部署到 Cloudflare 上的 Worker 名称（默认值为 `nodeauth-worker`）。 | `my-2fa-server` |
| `CLOUDFLARE_WORKERS_ROUTES` | 绑定自定义域名。格式为 `请求路径,域名后缀`（多个路由使用分号 `;` 分隔）。配置此项要求你的域名已由 Cloudflare DNS 托管。 | `2fa.example.com/*,example.com` |
| `CLOUDFLARE_WORKERS_DEV` | 是否启用 Cloudflare 默认分配的 `*.workers.dev` 域名。如果你绑定了自定义域名并希望完全阻断原始域名访问，可将其设为 `false`。 | `false` |
| `CLOUDFLARE_WORKERS_PREVIEW_URLS` | 是否启用预览分支生成的 URL，一般仅用于二次开发。 | `true` |

### 4. 触发部署
*   **初次部署**：点击项目顶部的 **"Actions"**，选择 `Deploy to Cloudflare Workers` 工作流，点击 **"Run workflow"**。
*   **后续更新**：每当你向 `main` 分支推送代码，GitHub 都会自动帮你完成部署并同步数据库。

<details>
<summary>点击查看：手动触发部署示例图</summary>  
<img width="600" alt="手动触发部署" src="/deploy/b2891365-5c1a-4a46-83c6-5cd53dd4b895.png" />
</details>

---

## 💡 为什么选择 GitHub Action？
*   **部署全透明**：每一次部署都有日志记录，出错时一目了然。
*   **机密更安全**：所有密钥由 GitHub 高强度加密存储，即便仓库被公开，密钥也依然处于保护状态。
*   **持续集成**：自动化测试与预览机制能确保你推送的代码始终是可用的。

<!-- [📸 UI截图提示：此处展示 GitHub Secrets 的配置页面截图及 Actions 运行状态截图] -->
