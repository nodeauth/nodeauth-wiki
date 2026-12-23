---
description: "NodeAuth Self-Hosted Server (BYOS) deployment options: free Cloudflare Worker hosting or private Docker deployment."
---
# Deployment Overview (BYOS Server)

If you want to host the Web interface, database, and sync backend under your own domain, deploy **NodeAuth BYOS (Bring Your Own Server)**.

> [!TIP]
> Self-Hosted Server (BYOS) is free, open-source, and ready to use out of the box. Activate **NodeAuth Pro** inside your node anytime to unlock end-to-end encrypted sync with the Mobile App and Browser Extension.

---

## 🛠️ Two Primary Deployment Options

| Scenario | Recommended Option | Pros | What You Need | Difficulty |
| :--- | :--- | :--- | :--- | :--- |
| **Beginners / Free Hosting** | [Cloudflare Worker](./cf-worker) | Runs on Cloudflare's free tier, no server maintenance, built-in D1 DB | • GitHub Account<br>• Cloudflare Account<br>• Custom Domain (optional; defaults to `*.workers.dev`) | ⭐ |
| **Auto-Deploy on Push** | [GitHub Action](./github-action) | Deploys automatically to Cloudflare Workers on push with custom domain routing | • GitHub Account<br>• Cloudflare Account<br>• Custom Domain (optional) | ⭐⭐ |
| **Own VPS / NAS** | [Docker On-Premise](./docker) | Keep data on your own disk/database (SQLite / MySQL / PostgreSQL) | • VPS or NAS<br>• Docker<br>• Domain (HTTPS via Tunnel or reverse proxy) | ⭐⭐⭐ |

---

## 📖 Setup Order

### 1. Choose Your Deployment Path
- **Cloudflare Workers (Recommended)**: Open the **[3-Minute Deploy Wizard](https://tools.nodeauth.io/)** (details in [Cloudflare Worker](./cf-worker)) to automate repository forking, D1 setup, key generation, domain binding, and GitHub OAuth—no manual env editing needed.
- **Docker / GitHub Action**: Use the **[Deploy Helper](https://tools.nodeauth.io/)** to generate 32+ character `ENCRYPTION_KEY` and `JWT_SECRET` locally (and optionally encrypt env vars), then review the **[Environment Variables Guide](./env)**.

### 2. Deploy & Connect Clients
- Follow **[Cloudflare Worker](./cf-worker)**, **[GitHub Action](./github-action)**, or **[Docker](./docker)**.
- Complete **[Initial Setup & Pairing](./setup)** to pass startup checks, save your Recovery Kit PDF, and optionally activate Pro inside your node to pair your Mobile App and Browser Extension.
- See **[Update Guide](./update)** and **[BYOS Features & Settings](./features)** for ongoing use.
