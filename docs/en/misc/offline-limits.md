---
description: "What works offline vs. what requires an internet connection in NodeAuth."
---
# Offline Mode & Functional Limits

All 2FA codes in NodeAuth are calculated locally on your phone or computer—**you don't need internet access to view your codes**. Only cloud sync, login, and backup pushes require connectivity.

---

## ✅ Works Offline

- **Generate All Codes**: TOTP, HOTP, Steam Guard, and Battle.net codes calculate 100% locally.
- **App Lock**: 6-digit PIN, Face ID, and fingerprints verify locally.
- **Search, Categories & Edits**: Search anytime; additions or edits on App/BYOS wait safely until you're back online to sync.
- **Local Import / Export (App & Self-Hosted BYOS)**: Works completely offline.

---

## ❌ Paused When Offline

1. **Cloud Sync & Scheduled Backups**: Cannot upload or pull changes from iCloud, Google Drive, OneDrive, Dropbox, WebDAV, or S3.
2. **BYOS Server Sync & Remote Sign-Out**: Cannot sync with your BYOS server, sign in via OAuth, or kick other online devices.
3. **BYOS Automated Backup Triggers**: Cannot manually trigger server backups to Email, Telegram, or drives.
4. **First-Time Pro Activation**: Activated devices keep working offline, but initial code activation or App QR push needs internet.
5. **Loading New Service Icons**: Cached icons still display offline; brand-new uncached icons load once back online.

---

## 💡 App Offline Mode vs. Web Offline Mode

- **Mobile App Local Storage Mode**: Default standalone mode designed for permanent offline use.
- **Self-Hosted Server (BYOS) Offline Mode**: A temporary privacy toggle that blocks outgoing server requests and runs strictly from cached browser files (*cannot run alongside server Trash Mode*).
