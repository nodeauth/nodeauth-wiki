---
description: "NodeAuth Disaster Recovery Guide: how to restore your 2FA accounts after losing a phone, deleting data, forgetting a PIN, or replacing a BYOS server."
---
# Disaster Recovery & Self-Rescue

Whether you use the **Mobile App**, **Browser Extension**, or **BYOS Server**, use this guide to recover your accounts after switching phones, accidental edits, forgotten PINs, or server failures.

---

## 🚑 Quick Recovery Table

| What You Have | Recovery Path | What You Need |
| :--- | :--- | :--- |
| **Mobile App + Cloud Sync / Backups** | **Path A: Re-sync from cloud or restore backup version** | Same cloud drive + sync/backup password |
| **Manual `.json` export file** | **Path B: Re-import into App or BYOS** | Backup file + export password (if encrypted) |
| **BYOS Server: Recovery PDF + Database** | **Path C: Redeploy BYOS with original key** | `ENCRYPTION_KEY` + DB |
| **Manual encrypted `.json` + PC** | **Path D: Unpack locally with Node.js script** | Encrypted `.json` + export password + `decrypt_backup.js` |
| **Browser Extension forgot PIN / reinstall** | **Path E: Reset extension & reconnect** | Pro license + cloud drive or BYOS URL |

---

## 📱 Path A: Mobile App Cloud Sync or Historical Version Restore

1. Install **NodeAuth Mobile App** on your new phone and activate/restore **Pro**.
2. **If Cloud Sync was on**: Go to `Data -> Sync Hub`, select your cloud drive, and enter your **sync password** to pull your tokens back.
3. **To restore a past backup version**: Go to `Data -> Cloud Backup Center`, connect your backup drive, and pick a backup version with your backup password.

---

## 📂 Path B: Re-Import a `.json` Backup File

1. On a fresh **Mobile App** (no Pro or internet required) or new **Self-Hosted Server (BYOS)** instance, open **Import**.
2. Choose your `.json` file and enter the password you set when exporting/backing up.

---

## 📄 Path C: Redeploy BYOS Server (Recovery Kit PDF)

**Best when**: Your BYOS host stopped working, but your database (Cloudflare D1 or Docker `data/nodeauth.db`) is still intact.

1. Deploy a new BYOS instance connected to your **existing database**.
2. Find your **Recovery Kit PDF** and enter the original **`ENCRYPTION_KEY`** (also keep the same `JWT_SECRET` if you used `aes:` encrypted environment variables; to resume cross-device sync, simply reactivate Pro inside the node UI after startup).
3. Sign in—all stored accounts unlock right away.

---

## 🛠️ Path D: Unpack a Manual Export Offline (`decrypt_backup.js`)

When you have a **manual** encrypted `.json` export and need to read plaintext keys on a computer:
- Requires [Node.js](https://nodejs.org/) + [scripts/decrypt_backup.js](https://github.com/nodeauth/nodeauth-byos/blob/main/scripts/decrypt_backup.js).
- Run:
  ```bash
  node decrypt_backup.js <backup-file.json> <export-password>
  ```
- *Note*: Automated BYOS server backups keep inner secrets encrypted (`nodeauth:...`) even after unwrapping the outer password—import those via **Path B** into any NodeAuth Web instance instead.

---

## 🧩 Path E: Browser Extension Recovery

Click **Forgot Unlock PIN** on the extension lock screen to reset local extension data (your cloud/BYOS data is untouched), reactivate Pro (scanning from Mobile App is fastest), and reconnect your cloud drive or BYOS server.

---

> [!CAUTION]
> **Important**: NodeAuth never stores your keys, sync passwords, or export passwords. Without a backup file, Recovery Kit PDF, or synced cloud drive, lost local-only data cannot be recovered by anyone.
