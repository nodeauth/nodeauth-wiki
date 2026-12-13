---
description: "NodeAuth Browser Extension Privacy Policy: no personal info collected, no tracking, no plaintext hosting, and clear permission explanations."
---
# NodeAuth Browser Extension Privacy Policy
**Last Updated: November 27, 2026**

## 1. Introduction
The NodeAuth Browser Extension helps you manage 2FA/OTP codes and autofill them in your desktop browser. This policy explains what data the extension handles locally and why each browser permission is requested.

## 2. Information We Do Not Collect
*   **No Personal Information (PII)**: We never collect, store, or transmit your name, email address, phone number, or similar identifiers.
*   **No Tracking**: The extension contains zero analytics SDKs, tracking pixels, or browsing history telemetry.
*   **No Plaintext Hosting**: Your 2FA seeds, sync passwords, and account entries are never sent in plaintext to NodeAuth servers.

## 3. Local Processing
*   **Encrypted Local Storage**: Credentials are encrypted locally before being stored in browser storage and are only decrypted in memory while unlocked with your PIN.
*   **Cleared on Lock**: Temporary decryption credentials in session memory are wiped automatically when the extension locks or the browser closes.

## 4. Browser Permissions
*   **`storage`**: Saves your extension preferences, Pro license cache, and encrypted local tokens.
*   **`tabs` & `activeTab`**: Reads the active tab URL locally to match site tokens, show the badge count, and scan QR codes on the current tab when you click *Scan Current Webpage*.
*   **`scripting`**: Used only when pairing a user-configured BYOS server or rendering the isolated autofill menu when *Inline OTP Autofill* is enabled.
*   **`alarms`**: Runs auto-lock countdowns, pairing cleanup timers, and background sync scheduling.
*   **`notifications`**: Shows a prompt after BYOS pairing completes so you can set your local PIN.
*   **`identity` (Chrome / Edge / Firefox only)**: Launches the browser's OAuth dialog solely to connect your own Google Drive, OneDrive, or Dropbox account in Cloud Sync Mode (not requested by the Safari extension).
*   **Local Native Host Messaging (macOS Safari only)**: Used solely when you enable Apple iCloud Drive sync in the Safari extension to read and write your own local Apple iCloud container, with zero third-party server relay.
*   **Optional Website Permissions**: No broad site permissions are requested at install time. Origin permissions are requested only when you connect a BYOS/WebDAV/S3 server or turn on *Inline OTP Autofill* (`<all_urls>`), and are automatically removed when autofill is turned off.

## 5. Network Requests
*   **Pro License Verification (Required)**: Sends only your license key and an anonymous device ID to `https://license.nextmatrix.app` to verify license status and device slots—never any 2FA account data.
*   **Service Icons (Enabled by default, toggleable)**: When *Show Service Icons* is on, the extension fetches site logos from `https://icons.nextmatrix.app` (sending only the service domain, never your username or secret) and caches them locally for 30 days. Turn this off anytime in Settings.
*   **User-Configured Sync (Cloud / BYOS)**: Communicates only with the cloud drive (including local Apple iCloud Drive on macOS Safari) or BYOS server you configure, always sending locally encrypted payloads.

## 6. Contact
Questions about this policy or permissions? Email **support@nodeauth.io**.
