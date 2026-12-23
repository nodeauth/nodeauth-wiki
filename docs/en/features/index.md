---
description: "Product overview: explore NodeAuth Mobile Apps, Browser Extensions, Self-Hosted Server (BYOS), and official download links."
---
# Product Overview & Downloads

**NodeAuth** is a **private, cross-platform two-factor authentication (2FA) authenticator** by [NextMatrix](https://nextmatrix.app) for securely managing TOTP and HOTP verification codes across devices.

Unlike authenticators that require an official account and store secrets on company servers, NodeAuth gives you full control over how your credentials are stored:

- **No Registration, Offline Ready**: Start adding accounts immediately in the Always-Free Mobile App with 20+ importers and 9 open exports—no internet connection required.
- **Cross-Device Sync & Backups (Pro)**: Upgrade to Pro to sync encrypted tokens across personal cloud drives, schedule multi-cloud backups with historical version restore, or connect a self-hosted BYOS server.
- **One-Click Browser Autofill & HD Logos**: Use the Browser Extension for one-click OTP autofill and in-tab QR capture, plus official HD service logos (and iOS system autofill).

---

## 📱 1. Mobile Apps

Ready to use out of the box with no sign-up—your tokens stay encrypted on your phone by default.

| Platform / Channel | Download | Details |
| :--- | :--- | :--- |
| **iOS / iPadOS** | <img src="/icons/app-store.svg" width="16" height="16" alt="App Store icon" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[App Store](https://apps.apple.com/app/id6820337516)** | Compatible with iPhone and iPad; Pro unlocks Face ID system autofill |
| **Android (Google Play)** | <img src="/icons/google-play.svg" width="16" height="16" alt="Google Play icon" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[Google Play](https://play.google.com/store/apps/details?id=com.nextmatrix.nodeauth)** | Official release on Google Play Store |
| **Android (Direct APK)** | <img src="/icons/android.svg" width="16" height="16" alt="Android APK icon" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[NodeAuth.apk](https://release.nextmatrix.app/nodeauth/android/latest/NodeAuth.apk)** | Official standalone APK (free offline; activate Pro via license code when needed) |

> Full guide: [Mobile App Documentation](../app/)

---

## 🧩 2. Browser Extensions

Activated with **NodeAuth Pro**. Connects to your personal cloud drive or self-hosted BYOS server so you can scan QR codes off webpages and enjoy one-click browser extension OTP autofill.

| Browser | Install | Compatibility |
| :--- | :--- | :--- |
| **Chromium Browsers** | <img src="/icons/chrome.svg" width="16" height="16" alt="Chrome Web Store icon" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[Chrome Web Store](https://chromewebstore.google.com/detail/nodeauth/ejknfokfdojopelcbidgchnopeapnjgd)** | Compatible with Google Chrome, Brave, Arc, Vivaldi, Opera, etc. |
| **Microsoft Edge** | <img src="/icons/edge.svg" width="16" height="16" alt="Edge Add-ons icon" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/nodeauth/bclpbakllopgjhelikbhccpjkgbmfpgd)** | Official Microsoft Edge Add-ons |
| **Mozilla Firefox** | <img src="/icons/firefox.svg" width="16" height="16" alt="Firefox Add-ons icon" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/nodeauth/)** | Official Firefox Add-ons (Firefox 140.0+) |
| **Apple Safari** | <img src="/icons/safari.svg" width="16" height="16" alt="Apple Safari icon" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[macOS (`.dmg`)](https://release.nextmatrix.app/nodeauth/safari/latest/NodeAuth-Safari.dmg)** | Official Safari Web Extension for macOS (Standalone DMG) |

> Full guide: [Browser Extension Documentation](../extension/)

---

## 🛠️ 3. Self-Hosted Server (BYOS)

If you prefer hosting the interface and database on your own infrastructure, you can deploy **Self-Hosted Server (BYOS)** for free (activate Pro inside your node whenever you want cross-device sync with the Mobile App or Browser Extension):

| Component / Site | Link | Description |
| :--- | :--- | :--- |
| **BYOS Repository** | <img src="/icons/github.svg" width="16" height="16" alt="GitHub icon" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[nodeauth-byos](https://github.com/nodeauth/nodeauth-byos)** | Self-hosted 2FA backend & Web interface for Cloudflare Workers and Docker |
| **Live Demo** | <img src="/icons/demo.svg" width="16" height="16" alt="Live Demo icon" style="display:inline-block;vertical-align:middle;margin-right:6px;" /> **[demo.nodeauth.io](https://demo.nodeauth.io)** | Online interactive demo to preview the Self-Hosted Server (BYOS) Web UI |
| **3-Minute Deploy Wizard** | **[tools.nodeauth.io](https://tools.nodeauth.io/)** | Guided Cloudflare Workers deployment wizard plus local key & env encryption tools |

> Full guide: [BYOS Deployment Overview](../deploy/)

---

## 💡 Ways to Get Started

- **Free on one phone**: Download the **NodeAuth Mobile App**, add tokens by scanning QR codes, or import from your previous authenticator—no account or cloud drive needed.
- **Sync phone + browser without a server**: Activate Pro in the Mobile App, pick a cloud drive (Google Drive, OneDrive, Dropbox, WebDAV, or S3/R2), and scan the Browser Extension QR code to connect.
- **Host everything yourself (BYOS)**: Deploy the server on Cloudflare Workers (free tier) or Docker, then connect both your Mobile App and Browser Extension to your own domain.

---

## ➡️ Next Steps

- Buy a code or check device limits: [Pro License & Device Management](../guide/license) (or visit the [License Center](https://license.nextmatrix.app/?product=nodeauth))
- Compare common setups: [Recommended Scenarios](./scenarios)
- Self-host your own server: [BYOS Deployment Overview](../deploy/)
