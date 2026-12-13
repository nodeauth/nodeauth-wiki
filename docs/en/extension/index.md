---
title: "Browser Extension Install & Usage"
description: "NodeAuth Browser Extension guide: install from stores, activate Pro, connect Cloud or BYOS sync, scan webpage QR codes, and autofill 2FA codes."
---
# 🧩 Installation, Activation & Usage

The NodeAuth Browser Extension works on **Chrome, Apple Safari, Microsoft Edge, and Firefox**. With **NodeAuth Pro**, it connects to your **personal cloud drive** or **self-hosted BYOS server** so you can look up and autofill 2FA codes directly in your desktop browser.

---

## 1. Install the Extension

### Recommended: Official Browser Stores
- 👉 **[Chrome Web Store](https://chromewebstore.google.com/detail/nodeauth/ejknfokfdojopelcbidgchnopeapnjgd)** (Compatible with Google Chrome, Brave, Arc, Vivaldi, Opera, etc.)
- 👉 **[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/nodeauth/bclpbakllopgjhelikbhccpjkgbmfpgd)** (Microsoft Edge)
- 👉 **[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/nodeauth/)** (Firefox 140.0+)
- 👉 **[Apple Safari (`macOS .dmg`)](https://release.nextmatrix.app/nodeauth/safari/latest/NodeAuth-Safari.dmg)** (Official notarized installer for macOS 13.3+ / Safari 16.4+ with native Apple iCloud Drive sync)

### Installing & Enabling on macOS Safari
The Safari extension is distributed as a signed and notarized macOS app (`.dmg`):
1. Download and open `NodeAuth-Safari.dmg`, drag **NodeAuth** into your **Applications** folder, and launch the host app once.
2. Open **Safari**, go to **`Safari -> Settings -> Extensions`**, and check **NodeAuth** to enable it.
3. Grant website access when prompted by Safari to use inline autofill or connect your sync backend.

### Alternative: Manual Install from GitHub
Download the matching package from [GitHub Releases](https://github.com/nodeauth/nodeauth-browser-extension/releases) (`-chrome.zip` or `-firefox.zip`; avoid `nodeauth-source-*.zip`):
- **Chrome / Edge**: Unzip `-chrome.zip`, open `chrome://extensions/`, enable **Developer mode**, and click **Load unpacked**.
- **Firefox**: Open `about:debugging` -> **This Firefox** -> **Load Temporary Add-on...** and pick `-firefox.zip` (temporary add-ons reset on restart; use Firefox Add-ons for daily use).

---

## 2. Activate NodeAuth Pro

Opening the extension for the first time shows the **Pro Activation screen**:

1. **Scan QR with Mobile App (Fastest)**:
   - Open your Pro-activated [NodeAuth Mobile App](../app/), go to `Tools -> QR Parser`, and scan the QR code shown in the extension.
   - Your **Pro license** and **sync settings** transfer automatically (**macOS Safari supports Apple iCloud Drive transfer**; Chrome, Edge, and Firefox support non-iCloud drives or BYOS).
2. **Enter License Code Manually**:
   - Switch to manual entry and paste your `NA-XXXX-XXXX-XXXX` code.

---

## 3. Connect Sync & Set a 6-Digit PIN

### Option A: Personal Cloud Sync (No Server Needed)
- Supports **Apple iCloud Drive (exclusive to macOS Safari extension for seamless sync with iPhone & iPad)**, **Google Drive, Microsoft OneDrive, Dropbox, WebDAV, and S3 / R2 / MinIO** (*Chrome, Edge, and Firefox extensions cannot access iCloud Drive due to Apple platform restrictions*).
- Pick Apple iCloud (on Safari), sign in to your cloud drive, or enter WebDAV/S3 details, plus the same **sync password** used on your phone.

### Option B: Self-Hosted Server (BYOS)
- Enter your BYOS URL (e.g., `https://2fa.yourdomain.com`), approve the browser permission prompt, and click **Start Pairing**.
- Your browser opens the BYOS node (sign in first if prompted) and displays the **Browser Extension Pairing Authorization** dialog. Verify the requesting device fingerprint and encryption protocol, then click **Confirm Authorization** *(requires **NodeAuth Pro** active on the node; if not yet activated, the dialog guides you to activate inline)*.

### Set Local 6-Digit PIN
Enter a **6-digit PIN** and click **Save & Continue** to open your token list right away.
- **5 wrong attempts** trigger a **30-second cooldown**.
- Forgot your PIN? Click **Forgot Unlock PIN** on the lock screen to reset local extension data without touching your cloud or server tokens.

---

## 4. Add & Manage Tokens

Supports **TOTP, HOTP (tap to increment), Steam Guard, and Battle.net**:
- **Scan Current Tab (Handy)**: Click `+` -> **Scan Current Webpage** to capture and read 2FA QR codes straight from the open tab.
- **Upload Image / Manual Entry**: Pick a saved QR screenshot or type a secret key manually.
- **Edit, Trash & Single Export**: Rename entries, move them to Trash, or export a single token's QR code / secret / URI.
- **Manual Sync**: Pull down in the list or click **Sync Now** in Settings.

> [!NOTE]
> The Browser Extension focuses on quick desktop lookup and autofill—it does **not** support bulk file import or full account export. Do bulk migrations and backups in the [Mobile App](../app/) or [Self-Hosted Server (BYOS)](../deploy/) and let sync update your browser.

---

## 5. Webpage One-Click Autofill

1. Open **Settings** in the extension and turn on **Inline OTP Autofill** (off by default; turning it off removes website access permissions automatically).
2. Open any login page asking for a 2FA code.
3. When a matching token exists, a **NodeAuth shield icon 🛡️** appears next to the input box (and the extension icon shows a match count badge):
   - Click the shield and pick your account to insert the code;
   - If the extension is locked, unlock it with your 6-digit PIN first.
4. Built-in spacing automatically avoids overlapping other password managers.

---

## 6. Recommended Settings

In **Settings**, adjust language, light/dark theme, compact/standard layout, and service icons:
- **Personal PC**: Turn on **Inline OTP Autofill** and **Suggestion Badge**; keep **Auto-Lock Delay** at `5 minutes` (default) or `Until browser closes`; set **Clipboard Auto-Clear** to `Never` (default) or `60 seconds`.
- **Work / Shared PC**: Set **Auto-Lock Delay** to `1 minute` or `Immediate`; set **Clipboard Auto-Clear** to `30 seconds`; click **Sign Out** or **Reset Extension** before leaving.
