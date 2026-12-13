---
description: "NodeAuth Cloud Automatic Backup & Restore Guide: Mobile App scheduled multi-cloud backups and BYOS Server 9 automated backup channels."
---
# Cloud Automatic Backup & Version Restore

Saving encrypted copies off-device protects you if a phone is lost or a server breaks. Depending on what you use, automatic backups work in two ways:

> [!IMPORTANT]
> **Backup Support by Client**
> - **Mobile App (Pro)**: Saves **scheduled encrypted multi-cloud backups** with one-click historical version restore.
> - **BYOS Server**: Runs a daily `02:00` job pushing encrypted backups to up to **9 backup channels**.
> - **Browser Extension**: Has no separate backup schedule—it syncs directly with your configured cloud drive or BYOS server.

---

## Part 1: Mobile App Scheduled Multi-Cloud Backups (Pro)

Even if you keep daily use in free Local Storage Mode, Pro lets you configure **Data -> Cloud Backup Center**:
- **Supported Drives**: Apple iCloud Drive, Google Drive, Microsoft OneDrive, Dropbox, WebDAV, and S3 / R2 / MinIO.
- **Back up to multiple drives**: Push encrypted backups to several bound drives at once.
- **Automatic schedule + catch-up**: Runs daily at `02:00` and in the background; if your phone was off, it catches up automatically on next launch.
- **Cleanup & Version Restore**: Keep the latest **5 / 10 / 20** backup versions or **Unlimited**, and restore any past version with your backup password.

*(See [App Cloud Sync & Scheduled Multi-Cloud Backups](../app/sync-backup).)*

---

## Part 2: BYOS Server Automated Backup (9 Channels)

On a **NodeAuth BYOS Server**, open **Data Management -> Cloud Backup** to configure up to 9 channels (retaining the latest **30** backups by default):

### 1. SMTP Email
Sends encrypted backup archives to your fallback inbox (*Note: on Cloudflare Workers, Email supports outbound backup delivery only and cannot pull attachments back through the Web UI*).
1. **SMTP Server**: e.g., `smtp.gmail.com` or `smtp.qq.com`.
2. **Port**: Usually `465` (SSL) or `587` (STARTTLS).
3. **Account & App Password**: Enter your email and third-party app password.
4. **Recipient**: Your backup email address.

### 2. Telegram Bot
1. Contact **[@BotFather](https://t.me/BotFather)** to create a bot and obtain `Bot Token`.
2. Send a greeting message to your bot from the target Telegram account (required).
3. Get your `Chat ID` via **[@userinfobot](https://t.me/userinfobot)**.

### 3. S3 / Cloudflare R2
Enter your **Endpoint** (e.g., `https://xxx.r2.cloudflarestorage.com`), **Bucket**, **Access Key / Secret Key**, and **Region** (e.g., `auto`).

### 4. GitHub Private Repository
1. Create a **Private Repository** (e.g., `nodeauth-backup`).
2. Under **Settings -> Developer settings -> Personal access tokens -> Tokens (classic)**, generate a token with the **`repo`** scope checked.

<details>
<summary>Click to view: Steps to get Personal Access Token</summary> 
<img height="200" alt="Open GitHub Developer Settings to create Personal Access Token" src="/data/794ac8c0-9915-4bcd-9e52-eb39d368652a.png" /><br />
<img height="50" alt="Select Tokens classic option in GitHub" src="/data/8b4d5391-8e46-4af7-b5e3-42de5abc8f64.png" /><br />
<img height="50" alt="Check repo scope for private repository backups" src="/data/ceefe88f-9520-45f4-a0a4-acc9ebd10728.png" />
</details>

3. Fill in the token, owner, repository name, branch (`main`), and directory (`/`).

### 5. WebDAV
Suitable for Synology, QNAP, Nutstore, Nextcloud, or Alist: enter your WebDAV URL, folder path, username, and password.

### 6. Google Drive (OAuth)
*   **Private Storage**: Uses `appDataFolder` isolation by default.
*   **Configuration Steps**:
    1. Visit [Google Cloud Console](https://console.cloud.google.com/), create a project, and enable `Google Drive API`.
    2. Configure the OAuth consent screen and create a **Web application** OAuth 2.0 Client ID with redirect URI: `https://your-domain.com/api/backups/oauth/google/callback`.
    3. Publish the app and set these environment variables ([Env Guide](../deploy/env)):
        *   `OAUTH_GOOGLE_BACKUP_CLIENT_ID`
        *   `OAUTH_GOOGLE_BACKUP_CLIENT_SECRET`
        *   `OAUTH_GOOGLE_BACKUP_REDIRECT_URI` : `https://your-domain.com/api/backups/oauth/google/callback`

    <details>
    <summary>Click to view: Detailed configuration steps with screenshots</summary> 
        <img height="200" alt="Google Cloud Console enable Google Drive API step 1" src="/data/1f56b474-3184-499e-9f96-efa7aa356c84.png" /><br />
        <img height="200" alt="Google Cloud Console create project step 2" src="/data/37617025-e2cb-43ee-8aea-6c2d45384866.png" /><br />
        <img height="200" alt="Confirm Google Drive API activation step 3" src="/data/81d364c0-d8a3-41d4-8f26-b82f076399ed.png" /><br />
        <img height="200" alt="Open Google OAuth consent screen branding step 4" src="/data/ea5c9b3f-e774-4fa9-af21-f2a0215ae856.png" /><br />
        <img height="200" alt="Fill OAuth app name and support email step 5" src="/data/4a462b9a-e5d0-4429-9f6a-7dbcc9c5e58f.png" /><br />
        <img height="200" alt="Select External audience type step 6" src="/data/6049ef0f-4875-4cc2-9272-55aecb1d63d0.png" /><br />
        <img height="300" alt="Save Google OAuth consent screen step 7" src="/data/15e3d212-526c-4d29-8a81-31ae214011c4.png" /><br />
        <img height="150" alt="Create OAuth client ID under Credentials step 8" src="/data/09529da2-4ad0-4407-a884-935ad0ef55df.png" /><br />
        <img height="150" alt="Select Web application client type step 9" src="/data/f83e8bca-ebf3-41f2-9ac7-efd76b2a307b.png" /><br />
        <img height="150" alt="Enter Google Drive backup redirect URI step 10" src="/data/f6c2c63c-fcd7-480d-b808-8ffc789ecbfa.png" /><br />
        <img height="200" alt="Confirm OAuth client creation step 11" src="/data/f779e997-2777-46f8-8d1a-0847193cc5e2.png" /><br />
        <img height="200" alt="Copy Google Client ID and Client Secret step 12" src="/data/a7380f05-b583-4e94-a255-2e2cb5750c09.png" /><br />
        <img height="350" alt="Open Audience tab in Google Cloud Console step 13" src="/data/cbe1c532-fecb-4cc5-a47b-7024bb0439e9.png" /><br />
        <img height="250" alt="Publish Google OAuth app step 14" src="/data/b04ec959-e7d8-4da5-a87c-9b91c48db7b1.png" /><br />
        <img height="200" alt="Google Drive OAuth publishing confirmation step 15" src="/data/f3cef0d2-b9fc-4932-92ea-f7c22c311afd.png" />
    </details>

### 7. Microsoft OneDrive (OAuth)
1. Visit [Azure App Registration](https://portal.azure.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade).
   ::: warning Note: Microsoft requires a tenant directory for app registration.
   Pure personal accounts must sign up for [Azure](https://azure.microsoft.com/) or the [M365 Developer Program](https://developer.microsoft.com/en-us/microsoft-365/dev-program) first, then select **"Accounts in any organizational directory and personal Microsoft accounts"** under **Supported account types**.
   :::
2. Set Web Redirect URI to `https://your-domain.com/api/backups/oauth/microsoft/callback`, create a Client Secret, and add permissions `Files.ReadWrite.AppFolder` and `offline_access`.
3. Configure environment variables:
   *   `OAUTH_MICROSOFT_BACKUP_CLIENT_ID`
   *   `OAUTH_MICROSOFT_BACKUP_CLIENT_SECRET`
   *   `OAUTH_MICROSOFT_BACKUP_REDIRECT_URI` : `https://your-domain.com/api/backups/oauth/microsoft/callback`
   *   *(Optional)* `OAUTH_MICROSOFT_BACKUP_TENANT_ID`

    <details>
    <summary>Click to view: Detailed configuration steps with screenshots</summary>  
        <img height="180" alt="Azure App Registrations portal step 1" src="/data/8dcf2c03-986c-4099-b674-3ae8849ec00e.png"/><br />
        <img height="250" alt="Select organizational and personal Microsoft accounts step 2" src="/data/ae1e7dde-171b-4628-a122-3c6b27a4711b.png"/><br />
        <img height="200" alt="Enter OneDrive backup redirect URI step 3" src="/data/2995430f-9fc3-47da-b7a4-6e25a2c42f48.png"/><br />
        <img height="250" alt="View Azure Application Client ID step 4" src="/data/a90f68bb-87ac-4e62-acbb-f747c7078867.png"/><br />
        <img height="150" alt="Create Azure Client Secret step 5" src="/data/7e0ddaf3-be3c-4480-97fa-d48162650a1d.png"/><br />
        <img height="200" alt="Copy Client Secret value step 6" src="/data/c992b29b-ed71-4100-a575-abb39bd56d32.png"/><br />
        <img height="180" alt="Add Graph Files.ReadWrite.AppFolder and offline_access permissions step 7" src="/data/d12e0e7c-6414-4ca1-95b4-e3cf824a681e.png"/><br />
        <img height="150" alt="Grant consent for OneDrive backup permissions step 8" src="/data/47810c9e-c469-48d4-8d3a-b98a34111010.png"/>
    </details>

### 8. Dropbox (OAuth)
1. Visit [Dropbox App Console](https://www.dropbox.com/developers/apps) (`Scoped access -> App folder`).
2. Add Redirect URI `https://your-domain.com/api/backups/oauth/dropbox/callback` and check `files.content.write`, `files.content.read`, `files.metadata.read`.
3. Configure environment variables:
   *   `OAUTH_DROPBOX_BACKUP_CLIENT_ID`
   *   `OAUTH_DROPBOX_BACKUP_CLIENT_SECRET`
   *   `OAUTH_DROPBOX_BACKUP_REDIRECT_URI` : `https://your-domain.com/api/backups/oauth/dropbox/callback`

    <details>
    <summary>Click to view: Detailed configuration steps with screenshots</summary>  
        <img height="100" alt="Create App folder app in Dropbox App Console step 1" src="/data/417d4f8e-b518-42d1-81d6-ba13746848df.png" /><br />
        <img height="250" alt="Set Dropbox OAuth Redirect URI step 2" src="/data/8d3f19bd-111f-4e08-b3ec-de0a72373c9e.png" /><br />
        <img height="180" alt="Enable Dropbox file read, write, and metadata permissions step 3" src="/data/8afae046-7061-46cd-8d84-5181b69b85a0.png" /><br />
        <img height="250" alt="Copy Dropbox App key and App secret step 4" src="/data/145e461e-bbd8-4942-9aaf-d23101ef9585.png" />
    </details>

### 9. Baidu Netdisk (OAuth)
Create an app on [Baidu Open Platform](https://pan.baidu.com/union/console/applist), configure redirect URI `https://your-domain.com/api/backups/oauth/baidu/callback`, and set `OAUTH_BAIDU_BACKUP_{CLIENT_ID,CLIENT_SECRET,REDIRECT_URI}`.

---

## 🛡️ BYOS Backup Safeguards
- **Password Encrypted**: Backups are encrypted with your chosen backup password before leaving the server.
- **Auto Cleanup**: Keeps up to **30** recent backups by default so storage doesn't grow indefinitely.
- **Offline Script**: See [Disaster Recovery](../recovery/) if you need to unpack a manual encrypted export locally.
