---
description: "NodeAuth BYOS initial setup: startup safety check, first sign-in, saving your Recovery Kit PDF, and pairing Mobile App and Browser Extension."
---
# Initial Setup & Pairing

After deploying your server, follow these four steps on your first visit.

---

## 🚶 Step 1: Startup Safety Check

On first visit, NodeAuth checks that required security variables are present and long enough. If anything is missing or weak, it blocks access and shows what to fix:
- **`ENCRYPTION_KEY`** & **`JWT_SECRET`**: 32+ character random strings.
- **`OAUTH_ALLOWED_USERS`**: Comma-separated allowlist of emails, prefixed `telegram:` / `twitter:` IDs, phone numbers, or wallet addresses.
- **Login Provider**: At least one third-party login method configured.

---

## 🚶 Step 2: First Sign-In & Recovery Kit PDF (Important)

1. Sign in with an allowlisted account.
2. Generate and save the **Recovery Kit PDF** (which backs up your core `ENCRYPTION_KEY` offline).
3. Keep the PDF offline on a USB drive or printed copy.
4. Enter the **last 4 characters of `ENCRYPTION_KEY`** to confirm and open your account list.

---

## 🚶 Step 3: Turn On Web Security Protections

Under `Settings -> Security & Access`, we recommend turning on:
1. **Passkey**: Bind Windows Hello, Touch ID, or a hardware security key so future logins skip third-party OAuth redirects.
2. **6-Digit PIN**: Add a local lock screen in your browser.
3. **Ghost Mode**: Blur the Web page automatically when switching tabs or apps.

---

## 📱 Step 4: Activate Pro & Connect Mobile App / Browser Extension

Your Self-Hosted Server (BYOS) is free to use on its own. To unlock end-to-end encrypted sync with the **Mobile App** or **Browser Extension**, activate **NodeAuth Pro** inside your node first, then pair your clients:

### 0. Activate NodeAuth Pro Inside Your Node
1. Open the Pro entry in your BYOS node (**bottom of the left sidebar on desktop**, or **top of Settings on mobile**) and enter your `NA-XXXX-XXXX-XXXX` license key ([Get Pro License](https://license.nextmatrix.app/?product=nodeauth); existing Pro keys can be reused).
2. Your current access domain is locked and bound automatically—click **Activate Now** without editing environment variables or restarting the server.
3. Once active, open the same entry anytime to view your masked key (`NA-****-****-XXXX`), bound domain, or click **Deactivate License** to release the domain slot.

### 1. Connect Mobile App
1. In the Web console, go to `Security Settings -> Pair Mobile Device` to view a pairing QR code (valid for 5 minutes) and a **6-digit pairing PIN**.
2. In [NodeAuth Mobile App](../app/), go to `Data -> Sync Hub -> Private Node (BYOS)`.
3. Scan the QR code and enter the 6-digit PIN to start syncing.

### 2. Connect Browser Extension
1. Open the Pro-activated [NodeAuth Browser Extension](../extension/) and pick **Private Node (BYOS)**.
2. Enter your server URL, grant site access, and click **Start Pairing**—a browser tab opens your BYOS node (sign in first if prompted).
3. An explicit **Browser Extension Pairing Authorization** dialog appears showing the requesting device fingerprint and encryption protocol. Verify it and click **Confirm Authorization** *(if Pro is not yet active on your node, you can activate it directly in this dialog)*.
4. Return to the extension and set a local 6-digit PIN to finish.
