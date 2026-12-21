# Tachyon for Vega OS Fire TVs: Amazon Appstore Release

The short path from a release to a live listing for the Vega OS app (`vega/`, package `app.tachyon.android` since 2026-11-11, the Fire OS app's). Fields that
are the same as the Fire OS listing point to [amazon-appstore.md](amazon-appstore.md) rather than repeating them.
**DECIDE** = your call; **CHECK** = do once before the first submission.

> Written 2026-11-09 for **1.4.7**. Amazon's pages win if anything here differs:
> [Vega app submission](https://developer.amazon.com/docs/vega/2.0/app-submission),
> [Submit your app](https://developer.amazon.com/docs/app-submission/submitting-apps-to-amazon-appstore.html).

---

## 1. Before you upload

| # | Step | How |
|---|---|---|
| 1 | Vega is release-ready | the release worksheet's Phase 1 (Vega the same as native) is ticked — docs/RELEASE-1.4.7-WORKSHEET.md for 1.4.7 |
| 2 | Make the release with Vega in it | `/release` (every full release builds the Vega packages since 2026-11-09; a Vega patch of the current release: `npm run release:vega:last`) |
| 3 | Find the file | `release/<version>-<build>/Tachyon-<version>-<build>-vega-armv7.vpkg` (also in the release's Dropbox folder; never on a public link) |
| 4 | Check its version + build | in WSL: `source ~/vega/env && vega exec vpt info <path-to>.vpkg --json` → `version` = the release, `build-number` higher than any Vega upload before |
| 5 | **CHECK** on the stick | uninstall the debug copy, install the release `.vpkg` (tools/vega/device.md), then: Landing → demo → Home, Live TV, a channel plays, a movie plays, Back from every screen, Back on the first screen leaves the app, Settings → About |

The release already ran `tools/vega/store-check.sh` on the package (no ad / analytics SDK, no Google code). A hit stops
the release, so a `.vpkg` in the release folder has passed.

---

## 2. One decision: its own listing, or the Fire OS one

Amazon puts a Vega app on the **same listing** as the Fire OS app only when both have the **same package name**. Ours
differ (`app.tachyon.android` vs `app.tachyon.vega`).

| Choice | What it takes | Trade-off |
|---|---|---|
| ~~A. Its own listing~~ — **REJECTED by Amazon** | upload as a new app | Amazon refused it as a duplicate (see below). Do not use. |
| **B. Share the Fire OS listing (the only path)** | rename the Vega package to `app.tachyon.android` (allowed: the Vega app has never been public). Keep the literal `app.tachyon.vega` inside the App ID seed strings (vega/src/platform/index.ts) so the App ID formula doesn't change. | one listing and one set of reviews; the shared texts must be true for both apps (today's Fire OS texts claim RTSP / multicast streams, Fire tablets and reminders, which the Vega app lacks) and never say "Vega". |

> **⚠ Choice A was REJECTED (2026-11-11).** The 1.4.6 Vega submission as its own app ("Tachyon: Lightning-Fast IPTV",
> SKU `app.tachyon.vega`) failed **Amazon Content Policy**: *"Your app does not add unique content to the Appstore or is
> a repetitive of other apps that are already available"* (Minimum Functionality and Spam Policy). Primary Validation
> and Functionality Validation (3/3 devices) passed — only the second listing was the problem. A second listing with
> the same title and texts as the live Fire OS listing is treated as spam. **Use B: follow
> [amazon-vega-fix-1.4.7.md](amazon-vega-fix-1.4.7.md).** Sections 3 onward still describe A; don't follow them for a
> submission.

---

## 3. Developer Console, screen by screen

### 3.1 New app

**Apps & Services → My Apps → Add New App.** Same values as [amazon-appstore.md §1](amazon-appstore.md#1-new-app-submission-the-first-screen),
with one change:

| Field | Value |
|---|---|
| App title | `Tachyon: Lightning-Fast IPTV` |
| App SKU | `app.tachyon.vega` |
| Category | Movies & TV (else Entertainment) |
| Support e-mail / website | same as the Fire OS listing; website `https://gmpatel.github.io/tachyon/` |

### 3.2 Upload Your App File

| Field | Value |
|---|---|
| App file | `Tachyon-<v>-<b>-vega-armv7.vpkg` (the armv7 package is the one Amazon's docs name for submission). Add `-aarch64.vpkg` only if the console asks for it. Never `-x86_64` (that one is for the emulator). |
| DRM | **No** |
| Language | English |
| Export compliance | tick (standard encryption only) |

The console reads the package: the manifest already registers `com.amazon.category.main`, which the Fire TV launcher
needs, so no warning should appear for it.

### 3.3 Target Your App

- **Edit supported devices → Amazon Fire TV tab → Amazon Vega TV:** tick every Vega device. Leave everything else unticked
  (Fire OS devices get the Fire OS listing; no tablets, no Automotive).
- **Availability, target audience, content rating, privacy questionnaire, privacy URL:** the same answers as
  [amazon-appstore.md §3](amazon-appstore.md#3-target-your-app). From 1.4.7 the Vega app sends crash reports,
  playback problem reports and the viewing statistics too, so answer the privacy questions with the 1.4.7 list there.

### 3.4 Appstore Details

**Wording rules:** never "Vega", never Google / Android / Google TV / Chromecast / Play, "No UI Ads" never "No Ads",
no "free channels", "best" or provider names. Plain text only.

**Short description** (Fire TV shows only the first ~200 characters; the first two sentences fit inside that):

```
Fast IPTV player for Fire TV: add your own Xtream Codes account, M3U playlist or Emby server and watch live TV with a full TV guide, plus movies and series. Tachyon brings no channels of its own. Built for the Fire TV remote: up, down, OK and Back reach everything, and zapping is quick across the whole channel list. Huge libraries of 100,000+ titles stay fast. The player handles HLS, MPEG-TS, DASH, MP4 and MKV, with H.264 and HEVC video. Stalls and dropped connections recover by themselves. Continue Watching, Next Up, catch-up and Start Over, audio and subtitle languages remembered, online subtitle search. No account needed, no UI ads, no tracking SDKs: your services stay on your device. Freeware forever. Try every screen first with the built-in offline demo. Tachyon is a media player only and is not affiliated with any provider: use it with services you are entitled to.
```

**Long description:**

```
Tachyon is a fast, modern IPTV player for the TV services you already have. Add your Xtream Codes account, M3U / M3U8 playlist or Emby server and watch live TV, movies and series on your Fire TV, with a real TV guide (EPG).

TACHYON DOES NOT PROVIDE ANY CONTENT. It comes with no channels, playlists or subscriptions: you add the services you are entitled to use. A built-in offline demo lets you try every screen first.

EVERY KIND OF IPTV SERVICE
• Xtream Codes (Xtream API): log in with your server, user name and password.
• M3U and M3U8 playlists with per-channel headers.
• Emby servers: live TV, movies and series.
• XMLTV guides, matched to your channels.
• Add as many services as you like and switch in a click.

LIVE TV WITH A REAL GUIDE
• What's on now and next on every channel, and a full TV guide grid with categories and filters.
• Catch-up and Start Over where your provider keeps an archive.
• Zap with up / down; hold OK for the All Channels grid.
• Live TV in one to five columns, your way.

MOVIES AND SERIES
• Posters, ratings, cast and crew, seasons and episodes.
• Continue Watching and Next Up, so you pick up where you stopped.
• Choose audio and subtitle languages before you press Play; online subtitle search.
• Copies of the same title are grouped into one card. Sort by date added, A–Z, year or rating; search by title or year.
• Libraries of 100,000+ titles stay fast: they open from a compact on-device cache.

PLAYS WHAT YOUR PROVIDER SENDS
• Streams: HLS (M3U8), MPEG-TS, MPEG-DASH, and MP4 and MKV files.
• Video: H.264 and HEVC / H.265.
• Self-healing playback: stalls and network drops recover by themselves.
• One stream per service: Tachyon never opens a second connection, so shared and single-connection plans keep working.

MADE FOR THE FIRE TV REMOTE
• A 10-foot interface where up, down, left, right, OK and Back reach everything.
• Back always takes you where you were.
• Set up the TV from your phone: scan the QR code in Settings → About and change every setting from your phone's browser.
• Stream details on screen.

PRIVATE BY DESIGN
• No account needed. No ad SDKs or third-party trackers.
• Favorites and history stay on your device; saved logins are encrypted there. Service Sync keeps a sealed copy of your setup for your other devices — decrypted only inside Tachyon, never on our server.
• The app talks directly to the services you add: there is no Tachyon server between you and your streams.
• Small, encrypted reports — always on — help us find and fix playback problems: your device and settings, the services you use and how plays went. Never anything secret, never sold or shared. Settings → About explains it all.
• Optional App Lock PIN, a parental PIN for adult categories, and an encrypted settings backup.

FREEWARE FOREVER
• No subscriptions, nothing to unlock, and no ads in the interface.
• Guides: gmpatel.github.io/tachyon

Important: Tachyon is a media player only. It does not provide, host, sell or recommend any channels, movies or other content, and it is not affiliated with any IPTV provider. Use it only with services and content you are legally entitled to access. Xtream Codes, Emby and other names are trademarks of their respective owners and are used only to describe compatibility.
```

**Feature bullets:**

```
Xtream Codes, M3U / M3U8 playlists and Emby servers: many services, one app
Live TV with a full TV guide (EPG), catch-up and Start Over
Movies and series with Continue Watching, Next Up and your audio and subtitle languages
Plays HLS, MPEG-TS, DASH and HEVC, and recovers from stalls by itself
No account, no UI ads, no tracking: freeware made for the Fire TV remote
```

**Keywords:** the same line as [amazon-appstore.md §4](amazon-appstore.md#keywords-comma-separated).

**Images:**

| Asset | File |
|---|---|
| Small icon 114 × 114 | [`graphics/icon-114.png`](graphics/icon-114.png) |
| Large icon 512 × 512 | [`graphics/icon-512.png`](graphics/icon-512.png) |
| Fire TV app icon 1280 × 720 | [`graphics/fire-tv-icon-1280x720.png`](graphics/fire-tv-icon-1280x720.png) |
| Fire TV background 1920 × 1080 | [`graphics/fire-tv-background-1920x1080.png`](graphics/fire-tv-background-1920x1080.png) |
| Fire TV screenshots (3–10, 1920 × 1080) | **CHECK:** take them from the Vega app on the stick (`tools/vega/stick-shot.sh`, demo service only: Landing, Home, Live TV, TV Guide, a movie's page, the player, Settings). The Fire OS set [`screenshots/tv/`](screenshots/tv/) 02 → 08 looks the same and works as a fallback, but Amazon checks that screenshots show the real app. |
| Videos | skip |

**Release notes** (asked on updates): the release's What's New from [`release-notes.md`](release-notes.md), the same
text as the Fire OS update. It never names another platform's app and never says "Vega".

### 3.5 Review & Submit

**Testing instructions** (paste):

```
No sign-in is needed and the app contains no ad SDKs or ad network libraries. Tachyon is a media player only: it ships no channels or content. On first start it opens on Landing with the built-in offline demo service "GDroid Fake", whose channels, movies, series, posters and TV guide are all generated, so Live TV, Movies, Series, the TV Guide, Search and playback can be tested without any account. Select the demo service tile, then OK.

Remote: up / down / left / right, OK and Back reach every screen. In the player, up / down changes channel, OK shows the controls, holding OK opens the All Channels grid, Back exits. Settings → About → How To explains every feature.

Reviewers can also add their own Xtream Codes, M3U or Emby service under Settings → Services. Tachyon only plays services the user adds and opens one stream connection per service.
```

Then **Submit App**. Statuses and common Fire TV test failures: [amazon-appstore.md §6](amazon-appstore.md#6-after-you-submit).

---

## 4. Every later release (ONE listing, since 2026-11-11)

1. `/release`: every full release builds the `-android-native-amazon.aab` AND the `-vega-*.vpkg`s, both with the package
   `app.tachyon.android` (release.mjs stops if the Vega id ever differs from the Fire OS app's).
2. Console → **Tachyon: Lightning-Fast IPTV** (the one live app) → **Add Upcoming Version**.
3. **Upload Your App File:** replace the old `.aab` with the new `-android-native-amazon.aab` AND the old `.vpkg` with the
   new `-vega-armv7.vpkg` (both files in the SAME version). Each needs a higher number than its own kind's last
   upload (versionCode for the `.aab`, build-number for the `.vpkg`); the release sets both.
4. Paste the What's New into **Release notes** and the testing note.
5. Other tabs carry over (Amazon Vega TV devices stay ticked). **Submit App.**

---

## 5. Good to know

- **Amazon re-signs the package.** A copy installed by hand (debug or release `.vpkg`) can't be updated by the Appstore
  copy or the other way round: uninstall first. The App ID stays the same after an uninstall (app-id-frozen.md).
- **Updates come only from the Appstore.** The app's update check already opens the Appstore, never a download.
- **Still to see on the stick** (not a blocker for the upload): a live channel recovering from a REAL dry stall
  (vega-inbox 12 — proven on the emulator, can't be provoked on purpose).
- **Coming back to a cold start after the screensaver (FAQ, 2026-11-11):** Vega keeps a limited number of apps in the
  background. When the screensaver comes up over the Fire TV home and is then left with Back, it joins Tachyon in the
  background, and the system ends the older app (Tachyon), whatever its memory (`LRUDepthMaintenance`). The next start
  is then a cold start (Splash, then the Start On page in Settings). Neither Vega's docs nor the device's lifecycle tool
  (`vlcm`) offers an app setting to stay. Tachyon kept in front while the screensaver comes up resumes in place. FAQ
  answer: "Fire TV closes apps left in the background when another app joins them; Tachyon starts again in a few
  seconds with your services and settings as they were."
- **When it's live:** note the date + the Appstore link in `.claude/memory/amazon-appstore-listing.md`, and turn the
  site's Vega "coming soon" into the Amazon Appstore button (`scripts/build-site.mjs`).
