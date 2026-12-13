---
description: "Three recommended NodeAuth setups: free offline mobile, mobile + browser extension with cloud sync, and full self-hosted BYOS."
---
# Recommended Usage Scenarios

Choose the setup that best fits how many devices you use and whether you want to manage a server.

---

## 📱 Scenario 1: Phone Only, Free & Offline

**Best for**: People who only check 2FA codes on one phone and want zero cloud setup.

1. Download [NodeAuth Mobile App](../app/) from App Store, Google Play, or GitHub Releases.
2. Keep the default **Local Storage Mode**—no account needed. Scan QR codes or [import](../data/import) from your old authenticator.
3. Under `Settings -> App Security`, enable a **6-digit PIN** and **Face ID / fingerprint unlock**.
4. Save an **encrypted `.json` export** to a USB drive or safe folder whenever you add important accounts.

---

## ☁️ Scenario 2: Phone + Browser Extension with Cloud Sync (No Server)

**Best for**: Pro users who want browser autofill on desktop without running their own server.

1. **Set up the Mobile App**:
   - Activate **NodeAuth Pro**.
   - Go to `Data -> Sync Hub` and switch to **Cloud Sync Mode**.
   - Choose a cloud drive and set a sync password:
     - **Apple Ecosystem (iPhone / iPad + macOS Safari Extension)**: Use **Apple iCloud Drive** directly for native zero-config sync;
     - **Cross-platform or Chrome / Edge / Firefox**: Choose **Google Drive, OneDrive, Dropbox, WebDAV, or S3/R2** (*non-Safari browser extensions cannot access iCloud*).
2. **Connect the Browser Extension**:
   - Install [NodeAuth Browser Extension](../extension/) on Chrome, Safari, Edge, or Firefox.
   - Scan the extension's QR code with your Mobile App to transfer your license and cloud setup, then set a 6-digit PIN.
3. **Turn on conveniences**:
   - On iPhone/iPad, enable [iOS System Autofill](../app/autofill).
   - On desktop, enable **Inline OTP Autofill** in extension settings (on shared/work PCs, set Auto-Lock to `1 minute` and Clipboard Clear to `30 seconds`).

---

## 🛠️ Scenario 3: Full Self-Hosted Server (BYOS)

**Best for**: Users with their own domain or VPS/NAS who want a Web interface, enterprise OAuth logins, and full control over the backend.

1. **Deploy BYOS for Free**:
   - Deploy directly on [Cloudflare Worker](../deploy/cf-worker) or [Docker](../deploy/docker).
2. **Initialize**:
   - Open your domain, pass the startup check, sign in, and save your **Recovery Kit PDF** ([Initial Setup](../deploy/setup)). If you only need the Web vault, you can use it free right away.
3. **Activate Pro & Connect Mobile App / Extension**:
   - **Activate Pro**: Open the **NodeAuth Pro** entry in your BYOS node and enter your license key to bind your domain and unlock cross-device sync.
   - **Mobile App**: Open `Security Settings -> Pair Mobile Device` in your BYOS node, switch the App to **BYOS Mode**, scan the QR, and enter the 6-digit pairing PIN.
   - **Browser Extension**: Choose **BYOS Mode**, enter your server URL, verify the device fingerprint in the opened BYOS tab, and click **Confirm Authorization**.
