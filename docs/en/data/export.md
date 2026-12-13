---
description: "NodeAuth Manual Data Export Guide (Mobile App & Self-Hosted Server BYOS): encrypted/plaintext JSON, 2FAS, Aegis, Bitwarden, Proton Auth, GA QR, and printable HTML backup."
---
# Manual Data Export

Export all your saved accounts anytime for cold storage or moving to another app. All encryption happens locally on your device without sending plaintext keys to any server.

> [!IMPORTANT]
> **Which Clients Support Full Export?**
> - **Supported**: **NodeAuth Mobile App** (`Data -> Export`) and **Self-Hosted Server (BYOS)** (`Data Management -> Export`).
> - **Not Supported**: The **Browser Extension** only exports **one token at a time** (QR code, secret, or URI) from that entry's details view. Use Mobile App or BYOS for full backups.

---

## 📂 Supported Export Formats

| Format | Extension | Clients | Notes |
| :--- | :--- | :--- | :--- |
| **NodeAuth Encrypted JSON** | `.json` | App / BYOS | **Recommended for backups**. Protected by an independent password; re-import into any NodeAuth client or unpack with the [offline script](../recovery/). |
| **NodeAuth Plaintext JSON** | `.json` | App / BYOS | Unencrypted secrets—keep strictly in secure offline storage. |
| **2FAS** | `.2fas` | App / BYOS | Ready to import into 2FAS Authenticator. |
| **Aegis** | `.json` | App / BYOS | Compatible with Aegis on Android. |
| **Bitwarden Authenticator** | `.json` | App / BYOS | Compatible with Bitwarden Authenticator. |
| **Proton Authenticator** | `.json` | App / BYOS | Compatible with Proton Authenticator. |
| **Google Auth Migration QR** | QR Code | App / BYOS | Bundles selected tokens into QR codes for quick phone-to-phone transfer. |
| **OTPAuth URI Text** | `.txt` | App / BYOS | One `otpauth://` link per line. |
| **CSV Spreadsheet** | `.csv` | App / BYOS | Opens directly in Excel or spreadsheet tools. |
| **Printable HTML Backup** | `.html` | **BYOS Only** | Single-file **printable sheet** showing QR codes and plaintext secrets for paper or PDF cold storage (*static archive only; does not generate live rotating codes*). |

---

## 🛠️ About Your Export Password

- The password you choose for an encrypted `.json` export is **completely separate from your phone PIN, cloud password, and BYOS server key**. Even if you switch phones or reset your server, your old `.json` exports stay valid as long as you remember the export password.
- On Mobile App, exporting may prompt for PIN or biometrics if sensitive-action protection is enabled.
