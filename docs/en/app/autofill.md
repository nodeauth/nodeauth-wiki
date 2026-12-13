---
description: "Turn on iOS System Autofill in NodeAuth Mobile App to fill 2FA codes with Face ID in Safari and apps."
---
# iOS System Autofill

On iPhone and iPad (iOS / iPadOS 15.1+), **NodeAuth Pro** integrates with Apple's built-in verification code autofill. Once turned on, matching 2FA codes appear right above your keyboard in Safari, Chrome, and apps—insert them with a quick Face ID or Touch ID check.

---

## ⚙️ How to Enable

1. Make sure **NodeAuth Pro** is active in the Mobile App.
2. Check `Settings -> System Autofill` inside NodeAuth.
3. Open iOS **Settings** -> **Passwords -> Password Options** (or **General -> AutoFill & Passwords** on iOS 18+).
4. Enable **AutoFill Passwords and Passkeys**, and check **NodeAuth** under **Verification Codes / Set Up Codes In**.

---

## ✨ Everyday Experience

- **Automatic Website Matching**: Suggests matching tokens above the keyboard when signing in.
- **Biometric Confirmation**: Requires Face ID, Touch ID, or device passcode before inserting codes.
- **Direct QR Link Handling**: Tapping verification setup links routes directly into NodeAuth.

---

## 🤖 Note for Android Users

Android support for standalone OTP-only autofill varies widely across OEMs. On Android, tap any card in NodeAuth to copy the code (protected by a 30s default clipboard auto-clear), and pair with the [Browser Extension](../extension/) on desktop.
