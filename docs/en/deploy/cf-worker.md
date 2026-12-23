---
description: "Step-by-step guide to deploying NodeAuth BYOS on Cloudflare Workers free tier. Recommended: use the 3-minute guided Deploy Wizard at tools.nodeauth.io, or follow the manual fallback steps."
---
# Cloudflare Worker Deployment (Recommended)

This is the easiest and fastest way to host NodeAuth yourself—no VPS needed, running directly on Cloudflare's free tier with minimal maintenance.

---

## 📋 Deployment Prerequisites
- **GitHub Account**: Used to fork the repository and configure admin login.
- **Cloudflare Account**: Provides the Worker runtime and D1 cloud database.
- **CF Hosted Domain (Optional)**: If you want to bind a custom domain, it must be hosted on Cloudflare (otherwise `*.workers.dev` is assigned).

---

## ⚡ Option 1: 3-Minute Guided Deploy Wizard (Recommended)

Open the **[NodeAuth Deploy Wizard (tools.nodeauth.io)](https://tools.nodeauth.io/)** and follow the 6 guided steps to finish setup automatically—no manual environment variable editing required:

1. **Connect GitHub Account**: Paste a minimal-scope token; the wizard automatically forks `nodeauth-byos` to your account and reads your GitHub email.
2. **Deploy Worker on Cloudflare**: Connect your `nodeauth-byos` repository in Cloudflare and click **Deploy**, then wait for the initial deployment to succeed.
3. **Grant Cloudflare Access**: Create and paste the pre-scoped Cloudflare API token.
4. **Configure Access Domain**: Pick a custom domain hosted on Cloudflare (automatic DNS & SSL) or use a free `*.workers.dev` subdomain.
5. **Initialize Database & Service Config**: Click **Start Auto-Configuration** to provision and bind D1, inject locally generated encryption keys, and attach your domain.
6. **Configure Admin Login**: Verify allowed admin emails, create the pre-filled GitHub OAuth app, and paste `Client ID` / `Client Secret` to go live.

> [!TIP]
> **Security Note**: Your GitHub token, Cloudflare token, OAuth secret, and generated keys stay **strictly in browser memory** and are cleared on page reload. The proxy endpoint forwards requests statelessly without storing or logging credentials.

Once live, open your URL and follow **[Initial Setup & Pairing](./setup)** to complete your first sign-in and save your Recovery Kit PDF.

---

## 🛠️ Option 2: Manual Setup (Fallback)

If you prefer configuring everything manually in the Cloudflare dashboard, follow these steps:

> [!NOTE]
> The repository (`nodeauth/nodeauth-byos`) already contains prebuilt files—no local build step is needed. On first launch, the Worker creates the required D1 database tables automatically with no manual SQL import.

### 1. Preparation
1.  **Fork** the [`nodeauth/nodeauth-byos`](https://github.com/nodeauth/nodeauth-byos) repository to your GitHub account.
2.  Give the project a **Star** ⭐ (this will help you stay notified about future updates).

### 2. One-click Automated Deployment
1.  [Click the Deploy Button](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create):
    [![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create)
2.  On the page that opens, click **"Continue with GitHub"**.
3.  Authorize Cloudflare to read your repositories and select the `nodeauth-byos` project you just forked.

<details>
<summary>Click to view: Authorization Guide Screenshot</summary>  
<img height="200" alt="NodeAuth Cloudflare GitHub repository authorization screen" src="/deploy/cb64bc2f-6dcc-40cb-a781-3bc2c7bc5b28.png" /><br/>
<img height="400" alt="Select the forked nodeauth-byos repository in Cloudflare" src="/deploy/3f186ea6-80f5-4d78-b90f-724af33a73ae.png" />
</details>

4.  Click **"Deploy"**, wait for the progress bar to complete, and then click **"Continue to project"**.

<details>
<summary>Click to view: Detailed Deployment Steps Screenshot</summary>
<img height="400" alt="NodeAuth Cloudflare Workers deployment setup" src="/deploy/6a933580-98d5-4b09-ac1f-e2aa33380807.png" /><br />
<img height="400" alt="NodeAuth Cloudflare Workers build progress" src="/deploy/14e57427-0eac-4d20-8d9c-f8957803f247.png" /><br />
<img height="400" alt="NodeAuth Cloudflare Workers deployment finished" src="/deploy/b123a063-4671-4fc2-94fc-94b7a2d71235.png" /><br />
<img height="600" alt="NodeAuth Cloudflare Workers project dashboard" src="/deploy/3b0062e4-fab3-4f33-8e7f-92f2078bb80e.png" />
</details>

### 3. Configure Core Variables
After a successful deployment, the app won't run yet. You need to inject security keys:
1.  Enter the project dashboard, click **"Settings"** -> **"Variables & Secrets"**.
2.  Click **"Add"**, select the type as **"Secret"**, and enter the following required items ([Environment Variables Guide](./env)):

> [!CAUTION]
> **Warning**: Be sure to select the `Secret` type. Otherwise, your configured environment variables may be lost when the project is updated.

  *   `ENCRYPTION_KEY`: A random key of at least 32 characters, obtain from [tools.nodeauth.io](https://tools.nodeauth.io).
  *   `JWT_SECRET`: A random JWT secret of at least 32 characters, obtain from [tools.nodeauth.io](https://tools.nodeauth.io).
  *   `OAUTH_ALLOWED_USERS`: Allowed login list, e.g., your@example.com

3.  **Don't forget the login channels**: If you want to use GitHub login, you also need to add:
  *   `OAUTH_GITHUB_CLIENT_ID`: Your CLIENT_ID
  *   `OAUTH_GITHUB_CLIENT_SECRET`: Your CLIENT_SECRET
  *   `OAUTH_GITHUB_REDIRECT_URI`: Your callback URI (e.g., `https://your-domain.com/oauth/callback`)

<details>
<summary>Click to view: Adding Variables & Secrets Screenshot</summary>
<img height="600" alt="Add NodeAuth secret environment variables in Cloudflare Workers" src="/deploy/51d6e702-142e-4f58-8f02-c4a0bbcf009c.png" />
</details>

4.  Finally, click **"Deploy"** to save your changes.

---

## 🌐 Custom Domain
By default, Cloudflare assigns a `xxx.workers.dev` subdomain. If you have your own domain:
1.  In the project dashboard, click **"Settings"**.
2.  Find **"Custom Domains"** -> **"Add Custom Domain"**.
3.  Enter the domain you want to bind (e.g., `2fa.example.com`). Cloudflare will automatically configure the DNS for you.

<details>
<summary>Click to view: Adding a Custom Domain</summary>
<img height="250" alt="Bind a custom domain to NodeAuth Cloudflare Worker" src="/deploy/1315e3e3-5bcc-4d9f-a6b3-023de851cf9e.png" />
</details>
