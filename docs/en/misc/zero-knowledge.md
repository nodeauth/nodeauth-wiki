---
description: "Why cloud providers and self-hosted servers cannot read your 2FA secrets: a plain-language guide to NodeAuth's local encryption."
---
# Why Cloud Drives Cannot Read Your Keys

Many users ask: **"If I sync to Google Drive, OneDrive, or my own server, can the cloud company or server see my 2FA secret keys?"**

**No.** NodeAuth locks your secrets on your own device with passwords only you hold *before* uploading anything.

---

## ☁️ 1. Personal Cloud Sync: Just Scrambled Data in the Cloud

When using **Personal Cloud Sync** or **Scheduled Multi-Cloud Backups** in the Mobile App or Browser Extension:
1. Your **sync password** (or **backup password**) stays strictly on your device—it is **never uploaded** to the cloud drive or sent to NodeAuth.
2. Before uploading, the App or extension encrypts all your saved accounts locally into an unreadable file (`nodeauth-sync.json` or encrypted backup archive) and sends that file to iCloud, Google Drive, OneDrive, Dropbox, WebDAV, or S3.
3. Anyone inspecting files on your cloud drive without your password only sees scrambled data.

---

## 🛠️ 2. Self-Hosted BYOS: The Server Acts as a Blind Storage Box

When running your own BYOS server, NodeAuth uses two layers so the server stays blind to your secret keys while keeping search fast:

- **Your 2FA Secrets (Server cannot read)**: As soon as you save a token in your browser or Mobile App, your device encrypts the secret before sending it to the server. The server then wraps it again with `ENCRYPTION_KEY` before saving to the database—even looking straight into database tables won't reveal plaintext keys.
- **App & Account Names (Encrypted for fast search)**: Encrypted with your server's `ENCRYPTION_KEY` so once you sign in, searching, sorting, and filtering hundreds of tokens stays fast.

---

## 📱 3. How Data Is Protected on Your Own Device

- **Mobile App**: Tokens sit in a locally encrypted database unlocked by keys held in your phone's secure hardware area, and memory keys clear immediately when locked.
- **Browser Extension**: Stored tokens remain encrypted locally and are only unlocked in memory for the current session after you enter your 6-digit PIN.
