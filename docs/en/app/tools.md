---
description: "NodeAuth Mobile App built-in utilities (Password Generator, QR Scanner, Time Sync, OTP Debugger) and FAQ."
---
# Utilities & FAQ

The **Tools** tab in NodeAuth Mobile App includes four offline utilities that run entirely on your phone.

---

## 🧰 Built-in Utilities

1. **Password Generator**: Create strong random passwords with customizable length, character sets, and local history.
2. **QR Parser**: Scan via camera or pick an image to parse `otpauth://` links (one-tap save), URLs, or Browser Extension activation QR codes.
3. **Time Sync Check**: Measures clock drift between your phone and network time so you can fix invalid TOTP code errors.
4. **OTP Debugger**: Convert secrets across `Base32`, `Hex`, `ASCII`, and `Base64`, and test algorithms, periods, counters, or time offsets.

---

## ❓ Frequently Asked Questions

### Q1: How do I move my tokens to a new phone?
- **Cloud Sync or BYOS users**: Install NodeAuth on the new phone, restore/activate Pro, and connect the same cloud drive (with the same sync password) or scan your BYOS pairing QR.
- **Local Offline users**: Export an **encrypted `.json`** on your old phone (`Data -> Export`) and import it on the new phone (`Data -> Import`).

### Q2: Can the Browser Extension sync with iCloud Drive?
- **macOS Safari**: **Yes.** Install the official [NodeAuth Safari Extension](../extension/) to sync seamlessly with your iPhone and iPad via your personal Apple iCloud Drive container.
- **Chrome / Edge / Firefox**: Apple restricts iCloud app containers to native Apple apps, so non-Safari browser extensions cannot access iCloud. Choose **Google Drive, OneDrive, Dropbox, WebDAV, S3/R2**, or a self-hosted BYOS server to sync across non-Safari browsers.

### Q3: What works without NodeAuth Pro?
Unlimited local accounts, all OTP code types, 20+ importers & 9 open exports, PIN/biometric locks, and all 4 built-in tools are **100% free**. Pro is only needed for cross-device encrypted personal cloud sync, scheduled multi-cloud backups & version restore, one-click browser extension autofill (plus iOS system autofill), official HD logos, and self-hosted BYOS cross-device sync.
