# Tachyon on the Apple App Store — setup details

Everything needed to list Tachyon's Apple app in **your** Apple Developer account and App Store Connect. Gunjan has no
Apple Developer account, so the Apple app is published under yours. Everything else stays with Gunjan on his own
accounts: Google Play (Android phones / TVs), the Amazon Appstore (Fire TV) and the Vega OS app. Nothing there changes.
Only the Apple listing is in your account. The Apple app (iPhone and iPad, plus
Apple TV from the same project) is a native Swift / SwiftUI port of the Android app. It runs on the simulators today and
is not yet signed or uploaded.

**The listing itself — every App Store Connect field ready to paste, the graphics and the screenshot spec — is in
[apple-app-store-listing.md](apple-app-store-listing.md)** (public: also on the website's Store Listing Kit page,
https://gmpatel.github.io/tachyon/store-listing.html). Where the two differ, the listing kit wins.

## 1. Links

| What | Link |
|---|---|
| Website | https://gmpatel.github.io/tachyon/ |
| Android app on Google Play | https://play.google.com/store/apps/details?id=app.tachyon.android |
| Privacy policy | https://gmpatel.github.io/tachyon/privacy.html |
| Support / marketing URL | https://gmpatel.github.io/tachyon/ |
| Contact e-mail (support, data deletion requests) | gmpat4u@gmail.com |
| Promo video (60 s) | https://youtu.be/it2DV9mWMSs |
| Feature tour video | https://youtu.be/C8krUnjtHsw |

## 2. Identifiers

| Item | Value | Note |
|---|---|---|
| Android package name | `app.tachyon.android` | Play + Amazon |
| Apple bundle ID in the Xcode project today | `app.tachyon.ios` | Gunjan picked this on 2026-12-20 |
| Bundle ID to register | **`app.tachyon.ios`** (or `app.tachyon.android` to match Android exactly — Gunjan to confirm) | One explicit App ID. Changing it later means a new App Store record, so decide once. |
| App name (App Store, ≤ 30 chars) | `Tachyon: Lightning-Fast IPTV` | Same as Google Play (28 chars) |
| Name under the icon | `Tachyon` | |
| SKU (internal, anything unique) | `TACHYON-APPLE-001` | Suggestion |
| Primary language | English (Australia) or English (U.S.) | |
| Version / build | `1.6.3` / `1` | Matches the Android release it was ported from |

**One bundle ID covers all three devices.** The iPhone / iPad app and the Apple TV app share `app.tachyon.ios` (two
targets, one record — "Universal Purchase"). In App Store Connect, add the **iOS** platform and the **tvOS** platform
to the same app.

## 3. Platforms and requirements

| | |
|---|---|
| Devices | iPhone, iPad, Apple TV |
| Minimum OS | iOS 16.0, iPadOS 16.0, tvOS 16.0 |
| Architecture | arm64 |
| Appearance | Dark only |
| Orientation | Phone: portrait for screens, landscape for the player; iPad: all; Apple TV: n/a |
| Built with | Xcode 26.3, Swift / SwiftUI, an in-app FFmpeg engine (LGPL build) with VideoToolbox hardware decoding |

## 4. Capabilities and Info.plist permissions (App ID → Capabilities)

| Capability / key | Why the app uses it | User-facing text |
|---|---|---|
| Background Modes → **Audio** | sound keeps playing when the phone locks or the app goes to the background (an optional setting) | — |
| Local network (`NSLocalNetworkUsageDescription`) | finds the TV for Easy Settings (set up the Apple TV from a phone), Chromecast and network storage on the home network | "Tachyon finds your TV, Chromecast and network storage on this network." |
| Face ID (`NSFaceIDUsageDescription`, iPhone / iPad) | optional App Lock | "Unlock Tachyon with Face ID." |
| Keychain | keeps the app's own install ID and keys on the device | — |
| File sharing (`UIFileSharingEnabled`) | saved copies are visible in the Files app | — |
| App Transport Security: arbitrary loads allowed | IPTV providers often serve plain `http://` streams the user adds themselves; the app can't know their hosts in advance | Explain this in the review notes if asked |

No push notifications, no Sign in with Apple, no in-app purchases, no ads, no third-party SDKs (no analytics, crash or
ad SDK).

## 5. App Store Connect — app information

- **Category:** Primary **Entertainment**, secondary **Photo & Video**. Google Play uses "Video Players & Editors";
  Apple has no such category.
- **Price:** Free, all territories. "Freeware Forever": no in-app purchases and no ads ("No UI Ads").
- **Age rating questionnaire:** every content question **None / No** (the app ships no content). Unrestricted web
  access: **No**. The answers alone give 4+; **recommended:** raise it to the highest rating offered, matching Google
  Play's 18+ audience (user-added services can carry adult categories) — see the listing kit §4.
- **Subtitle, promotional text, description, keywords, What's New, review notes:** ready to paste in
  [apple-app-store-listing.md](apple-app-store-listing.md) §1–§2 and §7 (limits checked by
  `node tools/site/apple-store-kit.mjs --check`).

## 6. App Privacy ("nutrition labels")

The answers are in [apple-app-store-listing.md](apple-app-store-listing.md) §5 — the same facts as the Google Play Data
safety form. Note (2026-12-22): every data type is declared **Linked to the user: Yes** (the reports carry the App ID
and device IDs, which Apple counts as linked even without an account); **Tracking: No**. Data deletion: by e-mail to
the contact address above, quoting the App ID shown in Settings → About.

## 7. Export compliance (encryption)

The app uses encryption: HTTPS (Apple's networking), Apple CryptoKit (AES-GCM, P-256), and PBKDF2 for the optional
App Lock PIN. All are standard algorithms, used for the app's own data and transport, with nothing proprietary. This
normally qualifies for the **mass-market exemption**: answer "Yes, uses encryption" → "qualifies for an exemption".
Then set `ITSAppUsesNonExemptEncryption = NO` in Info.plist so later uploads skip the question. Whoever holds the
account should confirm this against Apple's current export-compliance guidance.

## 8. Notes for App Review (copy into "App Review Information → Notes")

> Tachyon is a media player for IPTV services the user is already subscribed to (Xtream Codes, M3U playlists and Emby
> servers). It does not provide, host, sell or link to any channels, films or other content, and it is not affiliated
> with any provider. No sign-in is needed: on first launch the app opens a built-in offline demo service ("GDroid
> Fake") with sample channels, a TV guide, movies and series, so every screen can be reviewed without an account. Plain
> http:// streams are allowed because many user-added providers don't serve https.

- **Demo account:** none needed (the offline demo above).
- **Contact for review:** Gunjan Patel, gmpat4u@gmail.com.
- Apple rejects IPTV apps that look like piracy tools. The listing therefore keeps the same rules as on Google Play:
  - no preloaded playlists, provider links or "free channels" wording;
  - screenshots show only the generated demo service;
  - no real channel logos or film posters in store graphics.

## 9. Graphics

Made: the 1024 icon, the Apple TV layered icons and the Top Shelf images in `graphics/apple/` (from the app's own icons —
`node tools/site/apple-store-kit.mjs`). Still to take: the iPhone 6.9", iPad 13" and Apple TV screenshots from the
Apple app on the demo service once the build is signed — spec and folders in
[apple-app-store-listing.md](apple-app-store-listing.md) §3.

## 10. What's needed from you (the account holder)

1. Choose how builds get to App Store Connect:
   - **Recommended:** add Gunjan to your team in App Store Connect → Users and Access as **App Manager** (or Admin), plus
     the Developer role on the developer account. He can then sign and upload builds from Xcode himself, and you keep
     ownership of the app and the account.
   - **Or:** you build and upload from the source he shares, and he sends updates.
2. Send the **Team ID** (10 characters, Membership details). It goes into the project's `DEVELOPMENT_TEAM` setting.
3. Register the App ID (bundle ID in §2) with the capabilities in §4.
4. Create the App Store Connect record with the details above: the **iOS** platform, and **tvOS** too if the Apple TV
   app should go out (it can be added to the same record later).
5. The store shows **your** name, or your organisation's, as the seller. Check that's fine, and fill in the EU trader
   (DSA) contact if the app is offered in the EU.
6. Agree who answers App Review messages. Gunjan can, if he has App Manager access.
