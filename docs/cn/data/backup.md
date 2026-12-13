---
description: "NodeAuth 云端自动备份指南：分别说明手机 App 多云盘定时备份还原与自建服务端 9 种自动备份方式的配置方法。"
---
# 云端自动备份与历史版本还原

把加密备份定时存一份到云盘或其他地方，可以在手机丢失或服务器故障时快速恢复数据。根据你使用的终端不同，自动备份分成两种方式：

> [!IMPORTANT]
> **各端备份能力区别**
> - **手机 App（Pro）**：支持绑定多个个人网盘做**多云盘定时加密备份**，并支持按历史版本一键还原。
> - **自建服务端（BYOS）**：每天凌晨 `02:00` 由后台自动把加密备份推送到你配置的备份位置（共 9 种可选）。
> - **浏览器插件**：没有独立的定时备份功能，它直接同步你网盘或自建服务器里的最新数据。

---

## 第一部分：手机 App 多云盘定时备份（Pro）

即使你平时在手机上只用免费的本地存储模式，只要开通了 Pro，都可以打开 App 底部的 **`数据 -> 云端备份中心`** 绑定额外的网盘存历史备份版本：

1. **支持网盘**：Apple iCloud Drive、Google Drive、Microsoft OneDrive、Dropbox、WebDAV、S3 / R2 / MinIO。
2. **多网盘同时备份**：可以一次绑多个网盘（比如同时备份到 OneDrive 和坚果云），点一下就能全部上传。
3. **自动按时运行、漏了会补**：每天凌晨 `02:00` 自动备一次；如果当时手机关机或没网，下次打开 App 会自动补备一次。
4. **自动清理与历史还原**：支持只保留最近 `5 / 10 / 20 份` 或不限制；需要恢复时，选对应日期的历史版本输密码就能一键还原。

*(详见 [App 云盘同步与定时备份](../app/sync-backup)。)*

---

## 第二部分：自建服务端（BYOS）9 种自动备份方式

在自建服务端（BYOS）的 **`数据管理 -> 云端自动备份`** 里，可以配置以下 9 种后台自动备份方式（默认保留最近 **30 份**，多出的旧文件会自动清理）：

### 1. SMTP 邮件发送
定时把加密备份作为附件发到你的备用邮箱（*注：在 Cloudflare Workers 环境下仅支持把备份发出去，不支持在网页里直接点按钮从邮箱拉回恢复*）：
1. **SMTP 服务器**：如 `smtp.gmail.com` 或 `smtp.qq.com`。
2. **端口**：通常为 `465` (SSL) 或 `587` (STARTTLS)。
3. **账号与授权码**：输入邮箱地址和第三方应用授权码（注意不是登录密码）。
4. **收件人**：填写你常用的备用安全邮箱。

### 2. 配置 Telegram 自动备份
1. 向 **[@BotFather](https://t.me/BotFather)** 申请一个机器人并获得 `Bot Token`。
2. 用准备接收备份的 Telegram 账号主动向该机器人发送一条消息（重要）。
3. 通过 **[@userinfobot](https://t.me/userinfobot)** 获取个人 `Chat ID` 并填入。

### 3. 配置 S3 / Cloudflare R2 云存储
1. **Endpoint**：S3 终结点地址（如 `https://xxx.r2.cloudflarestorage.com`）。
2. **Bucket**：存储桶名称。
3. **Access Key / Secret Key**：API 访问凭证。
4. **Region**：填写对应区域（R2 通常填 `auto`）。

### 4. 配置 GitHub 私有仓库
1. 在 GitHub 创建一个**私有仓库** (Private Repository，如 `nodeauth-backup`)。
2. 前往 **Settings -> Developer settings -> Personal access tokens -> Tokens (classic)** 生成 Token 并勾选 **`repo`** 权限。

<details>
<summary>点击查看：获取 Personal Access Token 步骤</summary> 
<img height="200" alt="在 GitHub Developer Settings 生成 Personal Access Token" src="/data/794ac8c0-9915-4bcd-9e52-eb39d368652a.png" /><br />
<img height="50" alt="选择 Tokens classic 创建路径" src="/data/8b4d5391-8e46-4af7-b5e3-42de5abc8f64.png" /><br />
<img height="50" alt="勾选 repo 权限范围以允许私有仓库备份" src="/data/ceefe88f-9520-45f4-a0a4-acc9ebd10728.png" />
</details>

3. 在 NodeAuth Web 端填入 Token、仓库所有者、仓库名、分支名（如 `main`）及保存目录（如 `/`）。

### 5. 配置 WebDAV（私有云）
适用于群晖、威联通、坚果云或 Nextcloud / Alist 用户，填入挂载地址、存放目录与 WebDAV 账密即可。

### 6. 配置 Google Drive（OAuth）
*   **隔离存储**：默认使用 `appDataFolder` 隔离目录。
*   **配置步骤**：
    1. 访问 [Google Cloud Console](https://console.cloud.google.com/) 创建项目并启用 `Google Drive API`。
    2. 创建品牌信息与“OAuth 2.0 客户端 ID”（Web 应用），重定向 URI 设为：`https://你的域名/api/backups/oauth/google/callback`。
    3. 发布应用后将以下环境变量填入 BYOS 部署配置（详见 [环境变量指南](../deploy/env)）：
        *   `OAUTH_GOOGLE_BACKUP_CLIENT_ID`
        *   `OAUTH_GOOGLE_BACKUP_CLIENT_SECRET`
        *   `OAUTH_GOOGLE_BACKUP_REDIRECT_URI` : `https://你的域名/api/backups/oauth/google/callback`

    <details>
    <summary>点击查看：详细配置步骤示例图</summary> 
        <img height="200" alt="Google Cloud Console 启用 Google Drive API 步骤 1" src="/data/1f56b474-3184-499e-9f96-efa7aa356c84.png" /><br />
        <img height="200" alt="Google Cloud Console 创建项目步骤 2" src="/data/37617025-e2cb-43ee-8aea-6c2d45384866.png" /><br />
        <img height="200" alt="Google Drive API 启用确认步骤 3" src="/data/81d364c0-d8a3-41d4-8f26-b82f076399ed.png" /><br />
        <img height="200" alt="配置 Google OAuth 同意屏幕品牌信息步骤 4" src="/data/ea5c9b3f-e774-4fa9-af21-f2a0215ae856.png" /><br />
        <img height="200" alt="填写 OAuth 应用名称与支持邮箱步骤 5" src="/data/4a462b9a-e5d0-4429-9f6a-7dbcc9c5e58f.png" /><br />
        <img height="200" alt="选择外部用户类型步骤 6" src="/data/6049ef0f-4875-4cc2-9272-55aecb1d63d0.png" /><br />
        <img height="300" alt="保存 Google OAuth 同意屏幕设置步骤 7" src="/data/15e3d212-526c-4d29-8a81-31ae214011c4.png" /><br />
        <img height="150" alt="进入凭据页面创建 OAuth 客户端 ID 步骤 8" src="/data/09529da2-4ad0-4407-a884-935ad0ef55df.png" /><br />
        <img height="150" alt="选择 Web 应用类型步骤 9" src="/data/f83e8bca-ebf3-41f2-9ac7-efd76b2a307b.png" /><br />
        <img height="150" alt="填写 Google Drive 备份回调地址步骤 10" src="/data/f6c2c63c-fcd7-480d-b808-8ffc789ecbfa.png" /><br />
        <img height="200" alt="确认生成 Google OAuth 客户端凭据步骤 11" src="/data/f779e997-2777-46f8-8d1a-0847193cc5e2.png" /><br />
        <img height="200" alt="复制 Google 客户端 ID 与密钥步骤 12" src="/data/a7380f05-b583-4e94-a255-2e2cb5750c09.png" /><br />
        <img height="350" alt="进入目标对象设置页面步骤 13" src="/data/cbe1c532-fecb-4cc5-a47b-7024bb0439e9.png" /><br />
        <img height="250" alt="将 Google OAuth 应用切换为已发布状态步骤 14" src="/data/b04ec959-e7d8-4da5-a87c-9b91c48db7b1.png" /><br />
        <img height="200" alt="Google Drive 备份 OAuth 发布完成确认步骤 15" src="/data/f3cef0d2-b9fc-4932-92ea-f7c22c311afd.png" />
    </details>

### 7. 配置 Microsoft OneDrive（OAuth）
1. 访问 [Azure 应用注册](https://portal.azure.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade) 注册应用。
   ::: warning 注意：微软已弃用“在目录外创建应用程序”的功能。
   纯个人账户（如 outlook.com）无法直接创建应用。你需要先 [注册 Azure](https://azure.microsoft.com/) 或加入 [M365 开发人员计划](https://developer.microsoft.com/en-us/microsoft-365/dev-program) 获取租户目录。创建应用时**受支持的帐户类型**请选择 **“任何组织目录中的帐户和个人 Microsoft 帐户”**。
   :::
2. “重定向 URI”选 Web 并填入：`https://你的域名/api/backups/oauth/microsoft/callback`。
3. 生成客户端密码，并添加 API 权限 `Files.ReadWrite.AppFolder` 与 `offline_access`。
4. 配置环境变量：
   *   `OAUTH_MICROSOFT_BACKUP_CLIENT_ID`
   *   `OAUTH_MICROSOFT_BACKUP_CLIENT_SECRET`
   *   `OAUTH_MICROSOFT_BACKUP_REDIRECT_URI` : `https://你的域名/api/backups/oauth/microsoft/callback`
   *   *(可选)* `OAUTH_MICROSOFT_BACKUP_TENANT_ID`

    <details>
    <summary>点击查看：详细配置步骤示例图</summary>  
        <img height="180" alt="Azure 应用注册控制台入口步骤 1" src="/data/8dcf2c03-986c-4099-b674-3ae8849ec00e.png"/><br />
        <img height="250" alt="选择支持组织与个人 Microsoft 账户步骤 2" src="/data/ae1e7dde-171b-4628-a122-3c6b27a4711b.png"/><br />
        <img height="200" alt="填写 OneDrive 备份回调 URI 步骤 3" src="/data/2995430f-9fc3-47da-b7a4-6e25a2c42f48.png"/><br />
        <img height="250" alt="查看 Azure 应用客户端 ID 步骤 4" src="/data/a90f68bb-87ac-4e62-acbb-f747c7078867.png"/><br />
        <img height="150" alt="创建 Azure 客户端密码步骤 5" src="/data/7e0ddaf3-be3c-4480-97fa-d48162650a1d.png"/><br />
        <img height="200" alt="复制客户端密码的值步骤 6" src="/data/c992b29b-ed71-4100-a575-abb39bd56d32.png"/><br />
        <img height="180" alt="添加 Microsoft Graph AppFolder 与 offline_access 权限步骤 7" src="/data/d12e0e7c-6414-4ca1-95b4-e3cf824a681e.png"/><br />
        <img height="150" alt="确认授予 OneDrive 备份 API 权限步骤 8" src="/data/47810c9e-c469-48d4-8d3a-b98a34111010.png"/>
    </details>

### 8. 配置 Dropbox（OAuth）
1. 访问 [Dropbox App Console](https://www.dropbox.com/developers/apps) 选择 `Scoped access -> App folder`。
2. 在 `Redirect URIs` 填入：`https://你的域名/api/backups/oauth/dropbox/callback`。
3. `Permissions` 勾选 `files.content.write`、`files.content.read`、`files.metadata.read`。
4. 配置环境变量：
   *   `OAUTH_DROPBOX_BACKUP_CLIENT_ID`
   *   `OAUTH_DROPBOX_BACKUP_CLIENT_SECRET`
   *   `OAUTH_DROPBOX_BACKUP_REDIRECT_URI` : `https://你的域名/api/backups/oauth/dropbox/callback`

    <details>
    <summary>点击查看：详细配置步骤示例图</summary>  
        <img height="100" alt="在 Dropbox App Console 创建 App folder 应用步骤 1" src="/data/417d4f8e-b518-42d1-81d6-ba13746848df.png" /><br />
        <img height="250" alt="设置 Dropbox OAuth 回调地址 Redirect URIs 步骤 2" src="/data/8d3f19bd-111f-4e08-b3ec-de0a72373c9e.png" /><br />
        <img height="180" alt="勾选 Dropbox 文件读写与元数据权限步骤 3" src="/data/8afae046-7061-46cd-8d84-5181b69b85a0.png" /><br />
        <img height="250" alt="复制 Dropbox App key 与 App secret 步骤 4" src="/data/145e461e-bbd8-4942-9aaf-d23101ef9585.png" />
    </details>

### 9. 配置百度网盘（OAuth）
1. 访问 [百度开放平台控制台](https://pan.baidu.com/union/console/applist) 创建“软硬一体”应用。
2. “安全设置”填入回调地址：`https://你的域名/api/backups/oauth/baidu/callback`，并开通“网盘基础服务”权限。
3. 配置环境变量：
   *   `OAUTH_BAIDU_BACKUP_CLIENT_ID`
   *   `OAUTH_BAIDU_BACKUP_CLIENT_SECRET`
   *   `OAUTH_BAIDU_BACKUP_REDIRECT_URI` : `https://你的域名/api/backups/oauth/baidu/callback`

---

## 🛡️ 自建端备份保护机制
- **密码加密**：所有自动备份包都会先用你设置的“备份密码”加密好再发出去。
- **保留数量控制**：默认最多保留最近 **30 份**，旧副本会自动清理，避免占满空间。
- **离线解密还原**：如果手头只有手动导出的加密备份文件，又一时打不开网页端，可以看 [应急恢复指南](../recovery/) 用本地脚本提取。
