# Tachyon on the Amazon Appstore: Listing Kit + Release Steps

Everything needed to list Tachyon on the Amazon Appstore (Fire TV and Fire tablets) and release it, step by step,
screen by screen of the Amazon Developer Console. Each text field is ready to paste and each graphic is in this folder
at the size Amazon asks for. Decisions that are yours are marked **DECIDE**; one-time checks are marked **CHECK**.

> Prepared 2026-10-30 for release **1.4.3** (build 2026.10.27.1533). Amazon's own pages are the authority if anything
> here differs: [Appstore details](https://developer.amazon.com/docs/app-submission/appstore-details.html),
> [Target your app](https://developer.amazon.com/docs/app-submission/target-app.html),
> [Understanding submission](https://developer.amazon.com/docs/app-submission/understanding-submission.html),
> [Review & submit](https://developer.amazon.com/docs/app-submission/review-submit.html).

**Where the Amazon Appstore runs (2026):** Fire TV, Fire tablets, and Fire TV built-in TVs only. The Appstore for
other Android phones and tablets closed on 20 August 2025, so the listing targets Fire devices alone.

---

## 0. Before you start: four decisions

### 0.1 Amazon re-signs the app (DECIDE how to handle existing Fire TV users)

Amazon removes your signature and re-signs the app with **Amazon's key for your developer account**. The Amazon copy
and the sideloaded copy (the GitHub / Dropbox APK and the Downloader codes 7607080 / 2162618) share the package name
`app.tachyon.android` but **not** the signature. As a result:

- a Fire TV that already has the sideloaded Tachyon **can't install the Amazon copy over it**. The user first has to
  uninstall it, which also removes its settings. **Settings → Backup & Restore → Export** first, then import after
  installing the Amazon copy;
- an Amazon copy can't be updated by a sideloaded APK either. The store updates it.

Recommended: accept this, and add one line to the release notes and the site (the Amazon copy is the easy way for
new Fire TV users; current users can move over with a settings export). After the first upload, the console shows
**Appstore Certificate Hashes** (Upload Your App File screen); keep them noted if a service ever needs them.

### 0.2 The "Install With Downloader" How To (DECIDE)

Settings → About → How To has an **Install With Downloader** topic. It explains how to turn on Developer Options and
"Install Unknown Apps" on a Fire TV to sideload Tachyon. Downloader itself is in the Amazon Appstore, so this is not
forbidden as such. Still, an Amazon app that teaches users to sideload its own outside copy invites a reviewer question,
and after 0.1 it would give Amazon users a copy that can't update theirs. **Recommended:** hide that one topic in the
store builds (the `-Pplay` build already drops Direct Update the same way: `BuildConfig.DIRECT_UPDATE`). This is a
code change (both apps' How To is shared wording), so it's yours to OK: it would ship in the next release.

### 0.3 The How To playlist examples (DECIDE; same risk as on Google Play)

How To → Try Open Live TV lists public playlists (Free TV, World News, iptv-org …) with one-tap Add. Amazon reviews
IPTV players for piracy the same way Google does. These lists are legal, public and clearly labelled, but "free
channels inside the app" is the single biggest review risk for an IPTV player. Same choice as recorded for Play
(`production-access.md`): keep them (they passed Google's production review) or hide them in store builds.

### 0.4 Which file to upload

Amazon accepts an **APK or an app bundle (.aab)**. **From 1.4.6, upload the Amazon bundle** every release makes:
`release/<version>-<build>/Tachyon-<version>-<build>-android-native-amazon.aab` (also in the Dropbox / Google Drive /
gdroid-home latest folders as `Tachyon-latest-android-native-amazon.aab`; never linked anywhere public). Never the
Play bundle again, and never the universal APK (1.4.3 – 1.4.5 went up as the `-android-native-play.aab`):

- it is built with `-Pstore=amazon` (android-native/store-excludes.json): **no Google Play services at all** — Amazon
  refused 1.4.5 twice (2026-11-03 / 11-04) for "ad network libraries" although no ad SDK was inside; the only Google
  ad-adjacent code was the Cast SDK's Play services + datatransport logger. Fire devices have no Play services, so Cast
  never worked there: nothing is lost. `tools/dev/store-check.mjs` proves each one clean at release;
- like the Play bundle it has **no Direct Update** button and no install-packages permission. An app that updates
  itself from outside the store breaks Amazon's policy. The universal APK has both;
- same code, version and versionCode as every other package of the release (Amazon re-signs it);
- it has no RTMP library (Play's 16 KB rule). RTMP links say "can't play on this device", and nothing else changes.

If the console ever refuses the bundle, build the same build as an APK:
`cd android-native && JAVA_HOME=<jdk21> ./gradlew.bat :app:assembleRelease -Pplay`. The file is
`android-native/app/build/outputs/apk/release/app-release.apk`. Its signature doesn't matter, because Amazon re-signs it.

**CHECK once, before the first submission:** install that build on a Fire TV (or the API 25 emulator) and open
Landing, Home, a demo channel and a demo movie. Cast stays hidden on Fire devices (no Google Play services: the app
already checks for them, `cast/Casting.kt`).

---

## 1. New App Submission (the first screen)

Console → **Apps & Services → My Apps → Add New App → Android** (Fire OS). This opens the form you have open.

| Field | Value |
|---|---|
| **App title** | `Tachyon: Lightning-Fast IPTV` (the same name as on Google Play and the website; 28 characters, 200 allowed) |
| **App SKU** (optional) | `app.tachyon.android` (your own reference only; customers never see it) |
| **App category** | **Movies & TV** if the list has it, otherwise **Entertainment**. Don't use Lifestyle (the default). |
| **Sub-category** (optional) | Leave empty unless one fits a media player (e.g. a "Streaming" / "Video" entry). |
| **Customer support contact** | **DECIDE:** the default (`gmpat4u@gmail.com`) is shown to customers. A separate support address is better if you have one. |
| **Customer support phone** | leave empty |
| **Customer support website** | `https://gmpatel.github.io/tachyon/` |

**Save**. The app is now a draft with the tabs below. Each tab saves on its own, and you can come back to any of them.

---

## 2. Upload Your App File

| Field | Value |
|---|---|
| **App file** | drag in the `-android-native-play.aab` from 0.4 |
| **Allow Amazon to apply DRM?** | **No**. Tachyon is free; DRM only stops copies from running for people who didn't get the app from Amazon. Amazon wraps the app either way. |
| **Release notes** (asked on updates) | the release's **What's New** from [`release-notes.md`](release-notes.md), plain text. Amazon allows more than Play's 500 characters, but keep the same text. |
| **Language support** | English |
| **Export compliance** | tick the box: the app uses only standard encryption (HTTPS, the encrypted backup, the Keystore). |

After the upload the console reads the manifest and lists:

- **the devices it supports.** minSdk 24 = Fire OS 6 or later. This covers every Fire TV from the Fire TV Stick 4K
  (1st gen) up, Fire TV built-in TVs and Fire tablets on Fire OS 6 / 7 / 8. Older Fire OS 5 devices drop out by
  themselves;
- warnings, if any. **CHECK:** none about `android.hardware.touchscreen` (it is `required="false"`) or about 64-bit
  (the bundle carries `arm64-v8a` and `armeabi-v7a`).

---

## 3. Target Your App

### Supported devices

- **Amazon Fire TV:** keep every device the console offers. **Vega TV** devices (Amazon's new non-Android OS) show as
  unsupported until a Vega file is on the listing. **Since 2026-11-11 the Vega OS app shares THIS listing** (same package
  `app.tachyon.android`; its own listing was refused as a duplicate): each version carries the `-android-native-amazon.aab`
  AND the `-vega-armv7.vpkg`, Amazon Vega TV devices ticked — [amazon-vega-fix-1.4.7.md](amazon-vega-fix-1.4.7.md).
- **Amazon Fire Tablets:** keep them. Tachyon runs its phone / tablet layout there. **DECIDE:** untick the tablets if you
  want Fire TV only (then tablet screenshots aren't needed).
- **Amazon Automotive:** untick (Android Auto is off in every build).
- **Rules:** none needed. (Optional: RAM ≥ 1 GB. Tachyon already runs light on the 1.5 GB Fire TV Stick 4K.)

### Availability

All countries (the default), or untick any you choose. Not every Fire device is sold everywhere; the console handles
that.

### Target audience

**Not designed for children (ages 16 and above).** This keeps the app out of Amazon's child-directed (COPPA) rules,
the same as Play's 18+. IPTV services can carry adult categories; the app has Hide Adult and a parental PIN, not age
gating.

### Content rating

Subject matter: **None** for every topic (Violence, Cartoon Violence, Drugs, Nudity, Sex, Intolerance, Profanity,
Academic). Tachyon ships no content; the built-in demo uses only generated art and names.

Additional information:

| Question | Answer | Why |
|---|---|---|
| Account creation or other personal information collected | **Yes** | Share Diagnostics (locked on) sends the services' user names, the device's IP address and approximate location to the developer. Same as Play's Data safety form. |
| Advertisements | **No** | no ads in the interface, no ad SDK |
| Gambling | **No** | |
| Location detection or location-based services | **Yes** | the weather on Landing uses the connection's approximate city (on by default, can be turned off), and diagnostics include approximate location |
| User-generated content or user-to-user communication | **No** | |

### User data privacy

- **Does the app collect user data or transfer it to third parties?** **Yes** (diagnostics, as above).
- **Privacy policy URL:** `https://gmpatel.github.io/tachyon/privacy.html` (built from [`privacy-policy.md`](privacy-policy.md), published with every release).
- **Privacy questionnaire:** answer it as Play's Data safety form ([`play-store.md`](play-store.md) §5):
  - **collected:** approximate location, user IDs (the services' user names), diagnostics (app version, settings,
    expiry / connection counts), device IDs (App ID, IP addresses); **from 1.4.7 also** crash logs (crash reports),
    app activity — what is played and for how long, search history, categories opened (the viewing statistics) — and
    playback problem reports, all under Share Diagnostics (same as Play's Data safety form, play-store.md §5; privacy
    policy "Viewing statistics"). This applies to the Android listing AND the Vega app's listing (Vega 1.4.7 sends all
    three: vega-inbox 13–15);
  - **purpose:** analytics / app diagnostics; location also for app functionality (the weather);
  - **not sold, not shared** with third parties for advertising;
  - **encrypted in transit:** yes;
  - **deletion:** on request by e-mail with the App ID from Settings → About;
  - **optional?** No — always on (Share Diagnostics is locked on; privacy-wording.md, 2026-11-23).

---

## 4. Appstore Details

All text fields are **plain text** (no HTML, no Markdown). Fire TV shows **only the short description**, and only
its **first ~200 characters**, so the first sentence carries the whole pitch. The long description shows on the
Appstore website and on Fire tablets.

**Wording rules for Amazon** (on top of Play's rules: no "best", "#1", "free channels" or competitor names):

- **no Google words.** No Google Play, Google TV, Chromecast or "Watch Next row" in any Amazon text or image. Amazon
  rejects listings that point to another store, and those features don't exist on Fire devices;
- "no ads in the interface" / "No UI Ads", **never "No Ads"**.

### Display title

`Tachyon: Lightning-Fast IPTV`

### Short description (≤ 1,200 characters; 1,011 used; the first two sentences = 195 characters — what Fire TV shows, the no-content line included)

```
Fast IPTV player for Fire TV: add your own Xtream Codes account, M3U playlist or Emby server and watch live TV with a full TV guide, plus movies and series. Tachyon brings no channels of its own. Built for the Fire TV remote: up, down, OK and Back reach everything, and zapping is instant across the whole channel list. Huge libraries of 100,000+ titles stay fast, even on a Fire TV Stick. The player handles what providers really send: HLS, MPEG-TS, DASH, RTSP and multicast streams; H.264, HEVC and 4K 10-bit video; AAC, Dolby and DTS sound. Stalls and broken broadcasts recover by themselves. Continue Watching, Next Up, catch-up and Start Over, reminders, audio and subtitle languages remembered, Sound Stabilizer and volume up to 250 %. No account needed, no UI ads, no tracking SDKs: your services stay on your device. Freeware forever. Try every screen first with the built-in offline demo. Tachyon is a media player only and is not affiliated with any provider: use it with services you are entitled to.
```

### Long description (≤ 4,000 characters; 3,990 used)

```
Tachyon is a fast, modern IPTV player for the TV services you already have. Add your Xtream Codes account, M3U / M3U8 playlist or Emby server and watch live TV, movies and series on your Fire TV and Fire tablet, with a real TV guide (EPG).

TACHYON DOES NOT PROVIDE ANY CONTENT. It comes with no channels, playlists or subscriptions: you add the services you are entitled to use. A built-in offline demo lets you try every screen first.

EVERY KIND OF IPTV SERVICE
• Xtream Codes (Xtream API): log in with your server, user name and password.
• M3U and M3U8 playlists, by link or file, with per-channel headers.
• Emby servers: live TV, movies, series and music.
• XMLTV guides (plain, .gz or .xz), several per service, matched to your channels.
• Add as many services as you like and switch in a click.

LIVE TV WITH A REAL GUIDE
• What's on now and next on every channel, and a full TV guide grid with categories and filters.
• Catch-up and Start Over where your provider keeps an archive, and reminders for shows you pick.
• Zap with up / down or the channel number; hold OK for the All Channels grid.
• Live TV in one to five columns, your way.

MOVIES AND SERIES
• Posters, ratings, cast and crew, seasons and episodes.
• Continue Watching and Next Up, so you pick up where you stopped.
• Choose audio and subtitle languages before you press Play; online subtitle search (OpenSubtitles, SubDL, Podnapisi).
• Copies of the same title are grouped into one card. Sort by date added, A–Z, year or rating; search by title or year.
• Libraries of 100,000+ titles stay fast: they load in the background and open from a compact on-device cache.

PLAYS WHAT YOUR PROVIDER SENDS
• Streams: HLS (M3U8, incl. AES-128), MPEG-TS, MPEG-DASH, RTSP, UDP / RTP multicast, and MP4, MKV and AVI files.
• Video: H.264, HEVC / H.265 (4K, 10-bit), MPEG-2, and AV1 where the device decodes it.
• Audio: AAC, AC-3, E-AC-3, DTS, TrueHD, MP3 and MP2, with a software decoder when the device has none.
• Subtitles: WebVTT, CEA-608 closed captions and DVB.
• Self-healing playback: stalls, frozen pictures and network drops recover by themselves; picture repair for broken broadcasts.
• One stream per service: Tachyon never opens a second connection, so shared and single-connection plans keep working.

MADE FOR THE FIRE TV REMOTE
• A 10-foot interface where up, down, left, right, OK and Back reach everything.
• Start on your last channel if you like; Back always takes you where you were.
• Sound Stabilizer for even loudness, Sound Level ±12 dB and volume up to 250 %.
• Deeper Buffer for slow connections, and stream details on screen.
• Light on older Fire TV Sticks: only the service you are watching stays in memory.
• On Fire tablets: touch gestures for volume, brightness and seeking.

PRIVATE BY DESIGN
• No account needed. No ad SDKs or third-party trackers.
• Favorites and history stay on your device; saved logins are encrypted there. Service Sync keeps a sealed copy of your setup for your other devices — decrypted only inside Tachyon, never on our server.
• The app talks directly to the services you add: there is no Tachyon server between you and your streams.
• Small, encrypted reports — always on — help us find and fix playback problems: your device and settings, the services you use and how plays went. Never anything secret, never sold or shared.
• Optional App Lock PIN, a parental PIN for adult categories, and an encrypted settings backup to move to a new device.

FREEWARE FOREVER
• No subscriptions, nothing to unlock, and no ads in the interface.
• Manual and step-by-step guides: gmpatel.github.io/tachyon

Important: Tachyon is a media player only. It does not provide, host, sell or recommend any channels, movies or other content, and it is not affiliated with any IPTV provider. Use it only with services and content you are legally entitled to access. Xtream Codes, Emby and other names are trademarks of their respective owners and are used only to describe compatibility.
```

### Product feature bullets (3 to 5, one per line)

```
Xtream Codes, M3U / M3U8 playlists and Emby servers: many services, one app
Live TV with a full TV guide (EPG), catch-up, Start Over and reminders
Movies and series with Continue Watching, Next Up and your audio and subtitle languages
Plays HLS, MPEG-TS, DASH, HEVC / 4K, Dolby and DTS, and recovers from stalls by itself
No account, no UI ads, no tracking: freeware made for the Fire TV remote
```

### Keywords (comma-separated)

```
IPTV, IPTV player, Xtream, Xtream Codes, Xtream API, M3U, M3U8, playlist, EPG, TV guide, XMLTV, live TV, catch-up, Emby, HLS, media player, video player, Fire TV, streaming player
```

The same rules as Play: no misspellings ("xtreme"), no competitor app names, no "free", "channels free" or "best".

### Images (Tablet + Fire TV tabs)

| Asset | File | Amazon asks for |
|---|---|---|
| **Small icon** | [`graphics/icon-114.png`](graphics/icon-114.png) | 114 × 114 PNG (transparency allowed) |
| **Large icon** | [`graphics/icon-512.png`](graphics/icon-512.png) | 512 × 512 PNG |
| **Fire TV app icon** | [`graphics/fire-tv-icon-1280x720.png`](graphics/fire-tv-icon-1280x720.png) | 1280 × 720 PNG, no transparency, subject in the 882 × 448 safe area |
| **Fire TV background** | [`graphics/fire-tv-background-1920x1080.png`](graphics/fire-tv-background-1920x1080.png) | 1920 × 1080, 24-bit PNG / JPG, no transparency, subject in the 1214 × 830 safe area |
| **Promotional image** (optional) | [`graphics/feature-graphic-1024x500.png`](graphics/feature-graphic-1024x500.png) | 1024 × 500 landscape |
| **Fire TV screenshots** (3–10) | [`screenshots/tv/`](screenshots/tv/) **02 → 08** (7 files, in order) | 1920 × 1080, 24-bit, no transparency |
| **Tablet screenshots** (3–10) | [`screenshots/phone/`](screenshots/phone/) **02 → 08** (1080 × 1920); if the console wants landscape, [`screenshots/desktop/`](screenshots/desktop/) 02 → 08 | one of 800×480 … 2560×1600, either way round |
| **Videos** (optional) | **skip for now** | |

Leave out screenshot **01** ("Every Service, Stream and Screen") from both sets. Its chips name Google TV, Chromecast
and the Watch Next row, which don't belong on Amazon (see the wording rules above). Card **02** ("Built for
Watching") and the six app screens are clean: the demo service only, with generated names and art.

Skip the videos because both promo videos end on "On Google Play" and show Chromecast. Amazon also takes video
**files**, not YouTube links (≤ 262 MB, ≥ 1200 kbps, H.264 MP4 is fine). An Amazon cut is a `tools/video/` job for
later: the 60 s cut without the phone / Chromecast scene and the Play end card.

The four new Amazon graphics (small icon, Fire TV icon, Fire TV background) come from the same generator as the Play
ones: `npm run store:graphics` (or `node scripts/generate-store-listing.mjs --graphics-only`). Alternative background
layouts are in [`graphics/fire-tv-background/`](graphics/fire-tv-background/).

---

## 5. Review & Submit

| Field | Value |
|---|---|
| **When would you like publishing to start?** | leave empty (it goes live a few hours after it passes testing), or pick a date |
| **Testing instructions** | paste the block below |

```
No sign-in is needed. Tachyon is a media player only: it ships no channels or content. On first start it opens on Landing with the built-in offline demo service "GDroid Fake", whose channels, movies, series, posters and TV guide are all generated, so Live TV, Movies, Series, the TV Guide, Search and playback can be tested without any account or network content. Select the demo service tile, then OK.

Remote: up / down / left / right, OK and Back reach every screen. In the player, up / down changes channel, OK shows the controls, holding OK opens the All Channels grid, Back exits. Settings → About → How To explains every feature.

Reviewers can also add their own Xtream Codes, M3U or Emby service under Settings → Services → Add Service. Tachyon only plays services the user adds and opens one stream connection per service.
```

Then **Submit App**.

---

## 6. After you submit

Amazon e-mails each status change.

1. **Submitted.** Nothing can be edited now (you can still **Cancel review**).
2. **Under Review.** Amazon tests on real Fire devices: install, launch, remote navigation, Back / Home, a crash or ANR
   check, the listing's claims, and the content policy. Usually a few days; after six days you can ask through
   **Contact Us**.
3. **Approved → Live.** The app goes live a few hours after the publishing start time.
   **Pending** = Amazon e-mailed you an issue: fix it, upload a new file if needed, resubmit.
   **Rejected** = make a new upcoming version (§7) that fixes what the report names.

Common Fire TV test failures and where Tachyon stands:

| Test | Tachyon |
|---|---|
| Every screen reachable with the remote, focus always visible | ✅ D-pad everywhere, 2 dp focus ring (the Android TV review checks the same) |
| Back goes back; Back on the first screen leaves the app | ✅ |
| Media keys (play / pause, rewind / fast-forward) work in the player | **CHECK** on a Fire TV remote before the first submission |
| No crash without network / with a bad service | ✅ friendly errors; the demo is offline |
| No touch-only controls on Fire TV | ✅ |
| The listing's claims match the app | ✅ no Chromecast / Google words in the Amazon texts |
| Content policy (piracy) | no content shipped, demo-only screenshots; see 0.3 for the How To playlists |

**When it's live:**

- Add an **Amazon Appstore** button to the website's Download page (`scripts/build-site.mjs`, beside Google Play) and
  publish the site. Use the "Get it on Amazon" badge from Amazon's marketing page, unchanged.
- Note the live date and the Appstore link in `.claude/memory/play-store-listing.md` (the store listings' memory).
- Fire TV How To / release notes: tell sideload users how to move over (0.1).

---

## 7. Every release after this (updates)

1. Make the release as usual (`/release`). It writes the `-android-native-amazon.aab` (its store check passed, or the
   release would have stopped) and the What's New.
2. Console → **My Apps → Tachyon → Add upcoming version** (top of the app's page).
3. **Upload Your App File:** remove the old files and add the new **`-android-native-amazon.aab`** (never the
   `-play.aab`) **and the new `-vega-armv7.vpkg`** (the Vega OS app shares this listing since 2026-11-11 — same package
   `app.tachyon.android`). The versionCode must be higher, as it always is (the release script derives it from the build stamp).
   Paste the What's New into **Release notes**. **Testing instructions** field: *"No ad SDKs or ad network libraries.
   This build contains no Google Play services and no Google libraries besides AndroidX / Media3. The app opens on a
   built-in offline demo service, so no login is needed."*
   Refused for a library again → ask for the portal's detailed report (it names the library), add its group to
   `amazon.groups` in android-native/store-excludes.json, release again.
4. Other tabs: they carry over. Change them only if the listing changed: new screenshots, wording, or new data
   collected (then also the privacy answers).
5. **Review & Submit → Submit App.** Updates go through the same review, usually faster.

Watch for a **"Reduced device support"** warning on upload. It means the new build dropped devices, for example a
minSdk raise, which would cut off Fire OS 6. That must never happen: Fire TV must keep working, Fire OS 6 / API 25.

---

## 8. Policy notes for IPTV players on Amazon

Amazon removes IPTV apps that look like piracy tools, and most review failures are content policy. The kit already:

- states plainly, in the short description too (the only text Fire TV shows), that Tachyon ships **no content** and
  is **not affiliated** with any provider;
- shows only the generated demo in every image;
- opens on the offline demo, so reviewers see a working app with no account;
- makes no "free channels" claims and names no providers.

If a reviewer flags "Xtream Codes", change it to "Xtream-compatible accounts" in the texts. If a reviewer asks about a
trademark (Xtream Codes, Emby), reply that the names only describe compatibility; no licence is claimed or needed for
that.
