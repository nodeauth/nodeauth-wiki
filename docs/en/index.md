---
layout: home
title: "NodeAuth Docs – 2FA / TOTP App, Browser Extension & Self-Hosting"
titleTemplate: false
description: "NodeAuth Official Docs – Private 2FA/TOTP authenticator across iOS/Android Mobile App, Browser Extension, and Cloudflare Worker / Docker self-hosted server."

hero:
  name: NodeAuth
  tagline: Simple, private 2FA/TOTP authenticator across iOS/Android Mobile App, Browser Extension, and Self-Hosted Server
  actions:
    - theme: brand
      text: Download App
      link: /app/
    - theme: alt
      text: Browser Extension
      link: /extension/
    - theme: alt
      text: Self-Host (BYOS)
      link: /deploy/
    - theme: alt
      text: Live Demo
      link: https://demo.nodeauth.io

features:
  - icon: 📱
    title: Ready-to-Use Mobile App
    details: Works out of the box on iOS and Android with no account registration—your tokens stay encrypted on your device by default.
  - icon: 🧩
    title: One-Click Browser Extension Autofill
    details: Available for Chrome, Safari, Edge, and Firefox—scan QR codes on webpages and autofill 2FA codes in one click.
  - icon: 🌍
    title: Self-Hosted Server (BYOS)
    details: Deploy free on Cloudflare Workers in 3 minutes, or run with Docker on your own VPS / NAS.
  - icon: ☁️
    title: Cross-Device Cloud Sync & HD Logos
    details: Sync encrypted tokens across devices via personal cloud drives, schedule multi-cloud backups with version restore, and match official HD logos.
  - icon: 📦
    title: 20+ Importers & 9 Open Exports
    details: Mobile App and Self-Hosted Server (BYOS) import locally from Google Auth, Microsoft Auth, Bitwarden, 1Password, 2FAS, Aegis, and export freely anytime.
  - icon: 🎟️
    title: Free Locally. One Pro License Across Devices
    details: One Pro license covers up to 5 devices (phones, tablets, and browser extensions) plus 1 self-hosted BYOS server domain.
---

<style>
.VPHome {
  margin-bottom: 50px !important;
}

.VPFeature {
  display: flex !important;
  flex-direction: column !important;
  align-items: flex-start !important;
  height: 100% !important;
  padding: 0 !important;
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  transition: border-color 0.25s;
}

.VPFeature:hover {
  border-color: var(--vp-c-brand);
  padding: 0 !important;
}

.VPFeature .box {
  display: grid !important;
  grid-template-columns: auto 1fr !important;
  grid-template-rows: auto auto !important;
  grid-template-areas: 
    "icon title"
    "details details" !important;
  column-gap: 0.5rem !important;
  align-items: center !important;
  width: 100% !important;
  padding: 12px 20px !important;
}

/** Homepage Feature Area: Responsive 3-Column Layout (2 Rows × 3 Cols) **/
.VPFeatures .items {
  display: flex !important;
  flex-wrap: wrap !important;
  justify-content: flex-start !important; /* Force left alignment */
  gap: 16px !important;
  max-width: none !important;
}

@media (max-width: 639px) {
  .VPFeatures .item {
    width: 100% !important;
    max-width: 100% !important;
  }
}

@media (min-width: 640px) and (max-width: 959px) {
  .VPFeatures .item {
    width: calc((100% - 16px) / 2) !important;
    max-width: calc((100% - 16px) / 2) !important;
  }
}

@media (min-width: 960px) {
  .VPFeatures .item {
    width: calc((100% - 32px) / 3) !important;
    max-width: calc((100% - 32px) / 3) !important;
  }
}

.VPFeature .icon {
  grid-area: icon !important;
  margin-bottom: 0 !important;
  font-size: 1.35rem !important;
  line-height: 1 !important;
  background: transparent !important;
  width: auto !important;
  height: auto !important;
  display: flex !important;
  align-items: center !important;
}

.VPFeature .title {
  grid-area: title !important;
  margin-bottom: 0 !important;
  line-height: 1.3 !important;
  font-size: 1rem !important;
  font-weight: 600 !important;
}

.VPFeature .details {
  grid-area: details !important;
  margin-top: 8px !important;
  line-height: 1.5 !important;
  font-size: 0.875rem !important;
  color: var(--vp-c-text-2);
}

.VPSocialLink {
  margin-right: 12px !important;
}
</style>

## Quick Navigation

| What You Want to Do | Recommended Guide | Details |
| :--- | :--- | :--- |
| **Use 2FA on your phone for free** | [Download Mobile App](/app/) | iOS & Android, works offline with no account sign-up |
| **Sync mobile & browser via your cloud drive** | [Three Sync Modes](/app/sync-modes) | Supports iCloud, Google Drive, OneDrive, Dropbox, WebDAV, and S3/R2 |
| **Autofill 2FA codes in Chrome, Safari, Edge, or Firefox** | [Browser Extension Guide](/extension/) | Scan webpage QR codes and autofill OTP inputs in one click |
| **Host your own Self-Hosted Server (BYOS)** | [Self-Hosted BYOS Guide](/deploy/) | Deploy free on Cloudflare Workers or privately with Docker |
| **Move from Google Auth, Authy, or Bitwarden** | [Universal Import Guide](/data/import) | Import from 20+ authenticators and password managers locally |

## Frequently Asked Questions

### Do I have to self-host a server to use NodeAuth?
No. [NodeAuth Mobile App](/app/) works out of the box for free on your phone with local encrypted storage. Pro users can also sync across devices using their own cloud drive—self-hosting is completely optional.

### Which 2FA token formats are supported?
NodeAuth supports standard 6/8-digit TOTP, counter-based HOTP, Steam Guard (including `.maFile` imports), and Battle.net authenticators.

### How do I migrate from another 2FA app?
Use the built-in [Universal Data Import](/data/import) in Mobile App or Self-Hosted Server (BYOS) to import Google Authenticator QR codes, 2FAS, Aegis, Bitwarden, 1Password, Proton Pass, and more.

