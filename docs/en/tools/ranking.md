---
description: "Compare 11 mainstream 2FA apps, explore built-in NodeAuth utilities, and learn about tools.nodeauth.io."
---
# 2FA Toolbox & App Ranking

When picking an authenticator for important accounts, check four things: **is it open-source, can you freely export your keys, how safely does it sync, and does it work offline?**

---

## 🏆 11 Mainstream 2FA Apps Compared

| App | Rating | Strengths | Things to Watch Out For |
| :--- | :--- | :--- | :--- |
| **NodeAuth** | ⭐ **Top Pick** | Mobile App + Browser Extension + Free Open-Source Self-Hosted Server (BYOS), encrypted before upload, 20+ imports & open exports | Cloud sync, Extension & BYOS cross-device sync require Pro (mobile local mode & BYOS self-hosting are free) |
| **2FAS Auth** | 5.0 🏅 | Open-source, local-first, encrypted iCloud / Google Drive sync | No standalone desktop app; browser extension pairs via phone |
| **Ente Auth** | 4.8 🏅 | Open-source, encrypted cloud sync, native desktop & web apps | Designed around cloud accounts |
| **Aegis Authenticator** | 4.8 🏅 | Open-source, strong local encryption & exports | Android only |
| **Proton Authenticator** | 4.5 | Tight integration with Proton privacy suite | Tied closely to Proton accounts |
| **Bitwarden Authenticator** | 4.2 | Open-source, free, clean UI | Basic standalone feature set |
| **Google Authenticator** | 4.0 | Lightweight, easy QR batch export | Closed-source, no desktop app or extension |
| **FreeOTP** | 3.0 | Open-source by Red Hat | Dated UI and minimal updates |
| **Microsoft Authenticator** | 2.0 ⚠️ | Convenient Microsoft passwordless login | **No standard secret export**, cloud backups don't transfer across iOS/Android |
| **Authy** | 1.5 ⚠️ | Early multi-device sync pioneer | Closed-source, phone-number lock-in, **blocks secret export**, desktop app retired, past Twilio incident |
| **LastPass Auth** | 1.5 ⚠️ | Convenient for LastPass users | Closed-source cloud, past major LastPass security breaches |
| **Raivo OTP** | 1.0 ⚠️ | Formerly popular iOS open-source app | Acquisition & closed-source controversy caused loss of trust |

> [!TIP]
> Still stuck in **Authy**, **Microsoft Authenticator**, or **LastPass Auth**? Use our [Universal Data Import Guide](../data/import) to move your accounts to open formats.

---

## 🧰 Built-in NodeAuth Utilities

Available offline inside **NodeAuth Mobile App (`Tools` tab)** and **Self-Hosted Server (BYOS) (`Utility Tools`)**:
1. **OTP Debugger**: Convert secrets across `Base32`, `Hex`, `ASCII`, and `Base64`, simulate TOTP/HOTP/Steam/Battle.net, test clock offsets, and save straight to your account list.
2. **Password Generator**: Create strong local passwords (up to 128 characters).
3. **QR Parser**: Decode `otpauth://` QR codes from camera or images (plus Extension activation QR codes in the App).
4. **Time Sync Check**: Check clock drift to troubleshoot "invalid code" errors.

---

## 🌐 BYOS Setup Helper: `tools.nodeauth.io`

For **BYOS self-hosters**, **[tools.nodeauth.io](https://tools.nodeauth.io/)** provides two toolsets:
- **3-Minute Cloudflare Workers Deploy Wizard**: Automates repository forking, D1 database provisioning, security key injection, custom domain binding, and GitHub OAuth setup (tokens stay strictly in browser memory and pass through a stateless proxy with zero storage or logging).
- **100% Browser-Local Crypto Utilities (Zero Uploads)**: Generate 32/64/128-character keys and encode/encrypt environment variables (`base64:`, `hex:`, `aes:`) offline before pasting them into Docker or manual configs.
