---
description: "NodeAuth Universal Data Import Guide (Mobile App & Self-Hosted Server BYOS only): import from 20+ authenticator apps and password managers."
---
# Universal Data Import (Migration Guide)

NodeAuth recognizes exports from over 20 popular 2FA apps and password managers. Parsing and decrypting encrypted backups happen **100% locally on your phone or computer**—backup passwords never leave your device.

> [!IMPORTANT]
> **Which Clients Support Bulk Import?**
> - **Supported**: **NodeAuth Mobile App** (`Data -> Import`) and **Self-Hosted Server (BYOS)** (`Data Management -> Import`).
> - **Not Supported**: The **Browser Extension** does not import bulk files. Import your accounts in the Mobile App or BYOS first and let Cloud Sync or BYOS populate the extension automatically (you can still add single tokens in the extension via webpage scan or manual entry).

---

## 📂 Supported Import Sources

### 1. NodeAuth & Spreadsheets
| Source | Formats | Notes |
| :--- | :--- | :--- |
| **NodeAuth Backup** | `.json` | Encrypted and plaintext exports |
| **CSV Spreadsheet** | `.csv` | Standard column-formatted secrets |

### 2. Mobile 2FA Authenticators
| Source | Formats | Notes |
| :--- | :--- | :--- |
| **Google Authenticator** | QR Code / Images | Scan via camera or upload multiple QR screenshots |
| **Microsoft Authenticator** | `PhoneFactor` | Rooted Android database file (`-wal` and `-shm` recommended) |
| **2FAS** | `.2fas` | Plaintext and password-encrypted |
| **Aegis** | `.json` / `.txt` | Plaintext and encrypted |
| **Bitwarden Authenticator** | `.json` / `.csv` | Official Bitwarden export format |
| **Proton Authenticator** | `.json` | Plaintext and encrypted |
| **Ente Auth** | `.txt` / encrypted | Decrypts encrypted exports locally |
| **LastPass Authenticator** | `.json` | Full account metadata |

### 3. Password Managers
| Source | Formats |
| :--- | :--- |
| **Bitwarden** | `.json` (including encrypted) / `.csv` |
| **1Password** | `.1pux` / `.csv` |
| **Proton Pass** | `.pgp` (local decryption with password) / `.csv` |
| **iCloud Keychain** | `.csv` |
| **KeePassXC / Enpass** | `.csv` |
| **NordPass / Keeper / RoboForm / Dashlane** | `.csv` |

### 4. Special & Standard Formats
- **Steam Guard**: `.maFile` / `.txt` (SDA) and `steam://` links.
- **Battle.net**: Dedicated restore tool using Serial, Restore Code, and SSO Token.
- **OTPAuth URI List**: `.txt` files with one `otpauth://` link per line.

---

## 📖 Special Platform Guides

### Google Authenticator
In GA, tap **Transfer accounts -> Export accounts**, then scan the QR code(s) or upload screenshots in NodeAuth.

### Microsoft Authenticator
On rooted Android devices, export `/data/data/com.azure.authenticator/databases/PhoneFactor` along with `-wal` and `-shm`.

### Steam Guard
Import your `.maFile` or `.txt` from Steam Desktop Authenticator (`maFiles` folder).

### Battle.net Authenticator
Open **Add -> Blizzard Restore** (Mobile App) or **Blizzard Restore Portal** (Self-Hosted Server / BYOS) and enter your **Serial**, **Restore Code**, and valid **Blizzard SSO Token**.

---

## ⚠️ Migration Tips
- **Automatic Deduplication**: Duplicate secrets and accounts are skipped automatically.
- **Local Decryption**: Encrypted backup passwords stay on your device.
- **Save a Fresh Backup**: Export an encrypted `.json` copy after big migrations ([Manual Export](./export)).
