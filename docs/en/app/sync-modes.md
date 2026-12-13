---
description: "Comparing the three sync modes in NodeAuth Mobile App: free Local Storage, Personal Cloud Sync (Pro), and Self-Hosted BYOS (Pro)."
---
# Choosing Among Three Sync Modes

NodeAuth Mobile App offers **three ways to store and sync your tokens**. You can start free offline on one phone and switch modes anytime.

---

## 📊 Mode Comparison

| Feature | Local Storage (Default) | Personal Cloud Sync (Pro) | Private Node / BYOS (Pro) |
| :--- | :--- | :--- | :--- |
| **Pro Required** | ❌ **Free** | ✅ Yes | ✅ Yes |
| **Own Server Required** | ❌ No | ❌ No | ✅ Yes |
| **Where Data Lives** | Encrypted on this phone only | Phone + your encrypted cloud file | Phone + your own server database |
| **Multi-Device Sync** | ❌ No (use manual export/import) | ✅ Yes (phones & extensions; iCloud works across Apple devices + macOS Safari extension) | ✅ Yes (App + Extension + BYOS) |
| **Supported Services** | Device storage | iCloud, Google Drive, OneDrive, Dropbox, WebDAV, S3/R2 | Cloudflare Workers / Docker BYOS |
| **Protection** | Encrypted via device secure storage | Encrypted with your sync password before upload | Encrypted on device + server key |

---

## 1️⃣ Local Storage Mode (Default, Free)
- **Best for**: Using one phone without setting up cloud drives or servers.
- **How it works**: Works 100% offline. Save periodic [Manual Exports](../data/export) before switching phones.

## 2️⃣ Personal Cloud Sync Mode (Pro)
- **Best for**: Syncing between phones or with the Browser Extension without running a server.
- **6 Supported Drives**: Apple iCloud Drive (*works natively across iPhone, iPad, and the macOS Safari extension; not supported in Chrome/Edge/Firefox*), Google Drive, Microsoft OneDrive, Dropbox, WebDAV (Synology NAS, Nextcloud, etc.), and S3-compatible storage (Cloudflare R2, AWS S3, MinIO).
- **Smart Merging**: Edits and deletions across devices merge automatically by timestamp so deleted tokens stay deleted.

## 3️⃣ Private Node Mode / BYOS (Pro)
- **Best for**: Users who deployed a free [NodeAuth BYOS server](../deploy/) and want to sync with their phone.
- **How to connect**:
  1. Open your Self-Hosted Server (BYOS) console on desktop and make sure **NodeAuth Pro** is activated on the node (you can reuse your existing Pro license key from the bottom of the sidebar).
  2. Go to `Security Settings -> Pair Mobile Device` to show a QR code and 6-digit pairing PIN.
  3. In the Mobile App, go to `Data -> Sync Hub -> Private Node (BYOS)`, scan the QR code, and enter the 6-digit PIN to sync.

---

## ⚠️ Switching & Downgrade Notes

- If Pro expires, the App safely falls back to **Local Storage Mode** without deleting any existing accounts on your phone.
- Export an encrypted `.json` backup before switching between sync modes.
