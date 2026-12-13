---
description: "NodeAuth Mobile App security lock and privacy settings: PIN & biometrics, wrong-attempt lockout, action gates, screen blur, and clipboard clearing."
---
# Security Lock & Privacy Protection

NodeAuth Mobile App stores your tokens locally inside encrypted OS storage and provides practical locks against shoulder-surfing and accidental exposure.

---

## 🔐 1. Encrypted On-Device Storage

- All 2FA secrets are encrypted with a key stored in your phone's secure hardware area before being saved locally.
- Locking the App immediately clears temporary keys from memory.

---

## 🔒 2. App Lock (6-Digit PIN, Biometrics & Lockout)

Configure under `Settings -> App Security`:
- **6-Digit PIN & Biometrics**: Unlock with a 6-digit PIN plus **Face ID / Touch ID / Fingerprint**.
- **Auto-Lock Delay**: Lock **Immediately**, or after **30s**, **1m**, or **5m** in the background.
- **Wrong-Attempt Lockout**: Limit consecutive wrong PIN tries (`3`, `5`, or `10` attempts) before enforcing a cooldown wait.

---

## 🛡️ 3. Extra Prompts for Sensitive Actions

Even while unlocked, you can require another PIN or biometric check before:
- Exporting all accounts or a single secret
- Opening Cloud Backup Center or changing Sync Mode
- Managing Pro licenses and devices
- Opening Trash or Security Settings

---

## 👀 4. Zero Tracking & Privacy Guards

- **No Ads. Zero Tracking. No Sign-Up.**: NodeAuth Mobile contains zero ads and zero third-party analytics or tracking SDKs—independently reflected as **0 trackers** in Exodus Privacy Google Play scans and **Data Not Collected** on Apple App Store Privacy labels.
- **iOS Background Screen Blur**: Blurs the App screen automatically when switching apps so iOS task-switcher previews don't show your codes.
- **Clipboard Auto-Clear**: Automatically clears copied codes after **10s**, **30s (default)**, **1m**, or Never.
- **Network Protection**: Verifies server certificates when checking licenses or updates to guard against public Wi-Fi interception.
