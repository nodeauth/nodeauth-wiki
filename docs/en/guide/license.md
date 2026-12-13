---
description: "NodeAuth Pro License guide: how many devices one license covers, activation methods, QR push for browser extensions, and unbinding rules."
---
# Pro License & Device Management

All **core local features** in the NodeAuth Mobile App and **Self-Hosted Server (BYOS) deployment** (unlimited accounts, TOTP/HOTP, App Lock, 20+ importers, 9 open export formats, and built-in tools) are **free forever**.

**NodeAuth Pro** unlocks cross-device encrypted personal cloud sync, scheduled multi-cloud backups with historical version restore, one-click browser extension autofill (plus iOS system autofill), official HD service logos, and cross-device sync for your self-hosted BYOS node.

> [!NOTE]
> For current pricing and payment methods, please check the [NodeAuth Website](https://nodeauth.io/#pricing) or [License Center](https://license.nextmatrix.app/?product=nodeauth). Promo code `EARLYBIRD20` applies 20% off the **Lifetime License** only.

---

## 🎟️ How Many Devices Does One License Cover?

NodeAuth license codes use the format `NA-XXXX-XXXX-XXXX`. **One active Pro license covers:**

- **Up to 5 devices**: Mix and match **phones, tablets, and browser extensions** across iOS, Android, Chrome, Safari, Edge, and Firefox.
- **1 self-hosted BYOS domain**: Activate the same Pro license directly inside your deployed BYOS node to bind your current domain automatically and unlock cross-device sync.

*Note: NodeAuth licenses apply solely to NodeAuth apps and servers.*

---

## ⚡ Three Ways to Activate

### 1. Mobile App Store Purchase (iOS / Google Play)
Buy a plan or tap **Restore Purchases** directly in the App Store or Google Play version of the Mobile App. Once active, you can push Pro activation and sync config to your Browser Extension via QR scan from Pro settings.

### 2. Enter a License Code (`NA-XXXX-XXXX-XXXX`)
After obtaining a license code from [License Center](https://license.nextmatrix.app/?product=nodeauth):
- In the **Android Direct APK** or **Google Play app**: enter it under `Settings -> NodeAuth Pro`. *(Note: the iOS App Store build uses Apple In-App Purchase / Restore Purchases only and does not display a manual license code input field.)*
- In the **Browser Extension**: choose manual code entry on first launch.
- In **Self-Hosted Server (BYOS)**: open the **NodeAuth Pro** entry at the bottom of the desktop sidebar or top of mobile Settings, and enter your license key to activate and bind your current domain online (no env edits required).

### 3. Scan QR from Mobile App to Activate Extension (Fastest)
Skip typing long codes or re-entering cloud settings on desktop:
1. Open the newly installed Browser Extension to see its activation QR code.
2. Open your activated **NodeAuth Mobile App** (`Tools -> QR Parser` or device push) and scan the QR code.
3. The App securely transfers both your **Pro license** and **sync settings** to the extension (**macOS Safari supports Apple iCloud Drive**; Chrome, Edge, and Firefox support non-iCloud drives or BYOS).

> [!TIP]
> If all **5 device slots** are full, you can replace an older device slot when adding a new device.

---

## 👑 Managing Devices & Unbinding Rules

- **Primary Device**: The first device activating a license (or the device authenticated with the purchase receipt) holds management control; Apple Family Sharing members can use Pro normally but cannot deactivate other devices.
- **Removing Devices**: Only the primary managing device can remotely deactivate other bound phones or browser extensions.
- **BYOS Domain Changes**:
  - Two different licenses cannot claim the same public domain at once; re-fetching a certificate for your already-bound domain uses no extra quota.
  - To move to a new domain, click **Deactivate License** inside your BYOS node's **Pro License Status** dialog (or unbind from the primary managing device) before rebinding, limited to **1 unbind every 30 days**.

---

## 🛡️ What Happens When Offline?

- **Works offline**: Activated devices keep a signed offline credential cached locally so Pro features continue working without internet access.
- **No accidental data loss**: Temporary network drops never erase your tokens. Only an explicit expiration, revocation, or owner deactivation downgrades Pro (and the Mobile App reverts safely to free local mode with all accounts intact).
