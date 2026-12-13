---
description: "NodeAuth Mobile App accounts guide: TOTP, HOTP, Steam Guard, Battle.net, 4 ways to add tokens, sorting, icons, and Trash."
---
# Account Management & Protocols

Manage all your 2FA accounts in the **Accounts** tab.

---

## 🔐 Supported Code Types

- **Standard TOTP**: 6- or 8-digit codes refreshing every 30s or 60s (`SHA1`, `SHA256`, `SHA512`).
- **Counter-Based HOTP**: Tap the refresh button on the card to generate the next code.
- **Steam Guard**: 5-character Steam codes, `steam://` links, and `.maFile` imports.
- **Battle.net**: 8-digit Blizzard authenticators with built-in serial/restore-code recovery.

---

## ➕ 4 Ways to Add Tokens

Tap **`+`** on the Accounts tab:
1. **Camera Scan**: Scan setup QR codes or Google Authenticator batch export QR codes.
2. **Photo Library**: Pick a saved QR screenshot from your photos.
3. **Manual Entry / Blizzard Restore**: Paste a secret key or switch to the Battle.net restore tab.
4. **Web `otpauth://` Links**: Tapping setup links in mobile browsers opens NodeAuth directly to save.

---

## ⚡ Everyday Features

- **Tap to Copy**: Tap any card to copy its code (auto-cleared based on your security timer).
- **Search & Categories**: Filter instantly by keyword or custom category tags.
- **Card Density**: Toggle between **Standard** and **Compact** list layouts.
- **Swipe Left**: Edit names/categories, export a single token's QR/URI, or move it to Trash.
- **Batch Edit & Drag-and-Drop**: Multi-select to categorize/delete, or drag cards to reorder.
- **Official Icons (Pro)**: Matches service logos automatically and caches them locally for offline use.
- **Trash Protection**: Deleted accounts go to `Settings -> Trash` first so mistakes can be restored.
