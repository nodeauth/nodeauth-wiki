---
description: "NodeAuth Mobile App Cloud Sync Hub and Scheduled Multi-Cloud Backups & Version Restore guide."
---
# Cloud Sync & Scheduled Multi-Cloud Backups

In the **Data** tab, NodeAuth Mobile App separates **Sync Hub** (keeping devices up to date) from **Cloud Backup Center** (saving scheduled encrypted multi-cloud backups with historical version restore).

---

## 🔄 Sync Hub

When using **Cloud Sync (Pro)** or **BYOS (Pro)**, you can control when syncing happens:
- **Auto-sync on launch / resume**: Pulls the latest changes whenever you open the App.
- **Sync after edits**: Automatically pushes updates when you add, edit, or delete tokens.
- **Daily midnight sync**: Runs an automatic check at `00:00`.
- **Wi-Fi Only**: Pauses background sync over cellular data.

*Cloud Mode supports iCloud Drive, Google Drive, OneDrive, Dropbox, WebDAV, and S3/R2.*

---

## 🕰️ Cloud Backup Center (Scheduled Multi-Cloud Backups)

Even if you keep daily use in free Local Storage Mode (or sync via iCloud), Pro lets you bind extra cloud drives in **Cloud Backup Center**:

1. **Back up to multiple drives at once**: Push encrypted backups simultaneously to multiple drives (e.g., OneDrive + WebDAV).
2. **Automatic schedule with catch-up**: Runs daily at `02:00` and in the background; if your phone was off or offline, it catches up silently on next launch.
3. **Auto-cleanup**: Keep the latest **5 / 10 / 20** backup versions or **Unlimited**.
4. **One-Click Historical Version Restore**: Pick any past date from the backup version list and enter your backup password to restore.

> [!IMPORTANT]
> Both sync files and scheduled cloud backups are encrypted on your phone before upload—unencrypted files are strictly blocked.
