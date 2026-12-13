---
description: "NodeAuth Self-Hosted Server (BYOS) features & settings: Trash, HOTP/Battle.net, Passkeys, PIN lock, Ghost Mode, Offline Mode, device sessions, and desktop installation."
---
# BYOS Features & Settings

This page covers management and security options inside your **Self-Hosted Server (BYOS)** web interface (Passkeys, tab-blur Ghost Mode, offline network blocking, and remote device sign-out are built into the BYOS Web UI).

---

## 👤 Account Management & Trash

- **Code Types**: Supports TOTP (6/8 digits, 30s/60s), HOTP (tap to step the counter), Steam 5-character codes, and Battle.net authenticator recovery.
- **Categories, Search & Drag Reorder**: Filter by custom categories, search in real time, toggle Standard/Compact cards, and drag cards to save your preferred order.
- **Trash Protection**: Deleted tokens move to Trash first (retain for `7 days`, `30 days`, or `Forever`, or toggle off). Restore or permanently purge entries anytime (*cannot be enabled together with Web Offline Mode*).

---

## 🔑 Passkeys

1. Register Touch ID, Face ID, Windows Hello, or hardware keys under `Settings -> Passkeys`.
2. Rename keys inline, check last-used timestamps, or remove lost devices.
3. On supported browsers, hardware key derivation can also unlock your local lock screen directly.

---

## 🔒 Web PIN Lock & Ghost Mode

- **6-Digit PIN**: Configurable auto-lock delays (`Immediate`, `30s`, `1m`, `5m`, `10m`) and cooldowns after failed tries (3 failures = 30s, 5+ = 300s).
- **Forgot PIN**: Click **Forgot PIN** at the bottom of the lock screen to clear local browser lock data and sign out cleanly.
- **Ghost Mode (Web Only)**: Automatically blurs the Web page whenever you switch browser tabs or windows.

---

## ❄️ Web Offline Mode

Before enabling **Offline Mode**, a quick check verifies that Web assets are cached locally. Once enabled, outgoing server requests are blocked so you can view and export codes strictly from browser cache until turned back off.

---

## 🖥️ Device & Session Management

Inspect all active sessions (distinguishing Web, Mobile App, and Browser Extension with masked user IDs and IPs) under `Settings -> Devices & Sessions`. Revoke any unfamiliar or old session to sign it out immediately and clear cached server tokens on that client.

---

## 👑 NodeAuth Pro License Management

Core Self-Hosted Server (BYOS) features are free to use. To unlock end-to-end encrypted sync with the Mobile App and Browser Extension, open the **NodeAuth Pro** entry at the **bottom of the desktop sidebar** or **top of mobile Settings**:
- **Online Activation**: Enter your `NA-XXXX-XXXX-XXXX` license key to bind your current access domain automatically—no server restart required.
- **Status & Unbinding**: View your masked license key (`NA-****-****-XXXX`) and bound domain, or click **Deactivate License** to free the domain slot (already connected devices remain unaffected).

---

## 📲 Install to Desktop / Home Screen & Appearance

Install the BYOS Web UI as a standalone window via Safari (**Add to Home Screen**) or Chrome/Edge (**Install App**). Switch light/dark/system themes and English/Chinese UI anytime; service icons cache locally for offline viewing.
