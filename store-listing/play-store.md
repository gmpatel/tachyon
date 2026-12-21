# Tachyon on Google Play: Listing Kit

Everything needed to fill in the Google Play Console for Tachyon. Each field is ready to paste, every graphic sits in
this folder at the size Play asks for, and the console steps that need your decision are flagged **DECIDE** or
**TODO**.

> Prepared 2026-10-09 for release **1.0.6** (screenshots recaptured from the 1.0.6 native app). Re-run
> `npm run store:graphics` after new captures (see [Regenerating](#regenerating-the-graphics)).

Account setup (before any of this): the **About you → Play Console and Android experience** text is in
[`play-console-about-you.md`](play-console-about-you.md). Fill in its bracketed parts before pasting it. The account's
**Trader status** (due 1 February 2027: Non-trader) is in [section 8](#8-trader-status-play-console--manage-account--account-details--about-you).

---

## 1. Which app goes to Play

| | Native app (recommended) | Capacitor app |
|---|---|---|
| Package name | `app.tachyon.android` | `app.tachyon.player` |
| Source | `android-native/` (Kotlin + Compose) | `android/` (WebView shell) |
| Release file today | `Tachyon-<ver>-<build>-android-native-universal.apk` | `Tachyon-<ver>-<build>-android-universal.apk` |
| Why | Lighter and faster on weak TV boxes. No WebView 111+ requirement, so old Android TVs work. | Same UI as desktop, but needs a modern WebView. |

**DECIDE:** the package name can never change once the app is published. This kit assumes the **native app,
`app.tachyon.android`**. If you pick the Capacitor app instead, only §2's package name changes.

---

## 2. Store settings (Play Console → Grow → Store presence → Main store listing / Store settings)

| Field | Value | Limit |
|---|---|---|
| **App name** | `Tachyon: Lightning-Fast IPTV` (live on Play; the website's home page title matches it, user 2026-10-19) | 30 chars (this is 28) |
| **Short description** | `IPTV player for Xtream Codes, M3U & Emby: live TV, EPG, movies on phone & TV` | 80 chars (this is 76) |
| **Default language** | English (Australia) – en-AU *(or en-US)* | |
| **App or game** | App | |
| **Free or paid** | Free *(can't be changed to paid later)* | |
| **Category** | Video Players & Editors | |
| **Tags** (pick up to 5) | Video player · Live TV · Media player · Streaming · TV & remote *(Play's own list: no free-text tags)* | |
| **Contact e-mail** | **TODO**: a public support address (e.g. `support@<your domain>`). Don't use a personal inbox. | required |
| **Website** | `https://gmpatel.github.io/tachyon/` (the public site: Manual, install help, privacy) | optional |
| **Phone** | leave empty | optional |
| **Privacy policy URL** | `https://gmpatel.github.io/tachyon/privacy.html` (the site's page, built from [`privacy-policy.md`](privacy-policy.md) and published with every release). Set it in Play Console → Policy → App content → Privacy policy. Until 2026-10-22 the console pointed to an old gist (https://gist.github.com/gmpatel/1b7787d815abad6ba2dcd07f7d3dc52c), which isn't updated any more | required |

### Full description (≤ 4000 chars; 3,917 used; rewritten 2026-10-16 with the search words)

```
Tachyon is a fast, modern IPTV player for the TV services you already have. Add your Xtream Codes account, M3U / M3U8 playlist or Emby server and watch live TV, movies and series on your phone, tablet and Android TV, with a real TV guide (EPG) and Chromecast.

TACHYON DOES NOT PROVIDE ANY CONTENT. It comes with no channels, playlists or subscriptions: you add the services you are entitled to use. A built-in offline demo lets you try every screen first.

EVERY KIND OF IPTV SERVICE
• Xtream Codes (Xtream API): log in with your server, user name and password.
• M3U and M3U8 playlists, by link or file, with per-channel headers (#EXTVLCOPT, #KODIPROP).
• Emby servers: live TV, movies, series and music.
• XMLTV guides (plain, .gz or .xz), several per service, matched to your channels.
• Add as many services as you like, switch in a tap, or browse them all merged into one library.

LIVE TV WITH A REAL GUIDE
• What's on now and next on every channel, and a full TV guide grid with categories and filters.
• Catch-up and Start Over where your provider keeps an archive, and reminders for shows you pick.
• Zap with up / down or the channel number, across every page of the list.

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

PHONE, TABLET AND ANDROID TV
• A 10-foot interface for the simplest remote: D-pad, OK and Back reach everything.
• Google TV's Continue Watching row, and start on your last channel if you like.
• Chromecast from your phone, Picture-in-Picture, and swipe gestures for volume, brightness and seeking.
• Volume Leveling, Deeper Buffer for slow connections, and stream details on screen.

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

> Website in the description (2026-10-12): Google Play's metadata policy has no rule against a website address
> in the full description (it bans misleading, irrelevant or excessive metadata, testimonials and price / ranking
> text). Play shows it as plain text, so it is also in **Store settings → Website**, where it is a link. It points to
> the Manual and guides; the Australian live TV guide is deliberately NOT named in the listing ("free channels"
> wording draws extra scrutiny for IPTV apps).
>
> Diagnostics: the switch is frozen on (SHARE_DIAGNOSTICS_LOCKED), so the description no longer says it can be
> turned off. The privacy policy, Data safety and the in-app texts still say it can: the user decides.
>
> Wording rules followed: "no ads in the interface" / "No UI Ads", **never "No Ads"** (video promos may come later).
> No "best", "#1" or "free channels" wording: Play rejects superlatives, and IPTV apps get extra scrutiny for
> anything that suggests free content.


### Search words (2026-10-16)

Google Play ranks a listing by the words in its **title, short description and full description** (there is no
keyword field). The words people search for an app like this, and where they sit:

| Search word | Title | Short | Full description |
|---|---|---|---|
| IPTV, IPTV player | ✓ | ✓ | ✓ (several times, naturally) |
| Xtream, Xtream Codes, Xtream API | ✓ | ✓ | ✓ |
| M3U, M3U8, playlist | ✓ | ✓ | ✓ |
| Emby | | ✓ | ✓ |
| EPG, TV guide, XMLTV | | ✓ | ✓ |
| live TV, movies, series, catch-up | | ✓ | ✓ |
| Android TV, Google TV, Chromecast | | (phone & TV) | ✓ |
| HLS, MPEG-TS, DASH, RTSP, UDP multicast, HEVC, 4K | | | ✓ |

Rules kept: no misspellings ("xtreme"), competitor names, "free channels", "best" or "#1" — Play treats those as
keyword stuffing or misleading metadata, and IPTV apps get extra review. Every protocol named is in the **Google Play
build**: no RTMP there (the Play bundle has no librtmp: 4 KB-page aligned). No Direct Update in the listing (Play copies update
through Play).

---

## 3. Graphics (Main store listing → Graphics)

| Asset | File | Play requirement | Status |
|---|---|---|---|
| **App icon** | [`graphics/icon-512.png`](graphics/icon-512.png) | 512 × 512 PNG, 32-bit, ≤ 1 MB, full square (Play rounds it) | ✅ 512 × 512 full-bleed |
| **Feature graphic** | [`graphics/feature-graphic-1024x500.png`](graphics/feature-graphic-1024x500.png) | 1024 × 500, JPEG or 24-bit PNG (no alpha) | ✅ 24-bit |
| **Android TV banner** | [`graphics/tv-banner-1280x720.png`](graphics/tv-banner-1280x720.png) | 1280 × 720, JPEG or 24-bit PNG | ✅ required for TV |
| Promo video | **https://youtu.be/it2DV9mWMSs** (Tachyon in 60 Seconds) · Feature Tour: https://youtu.be/C8krUnjtHsw | YouTube URL, public / unlisted, ads off ([video/youtube-upload.md](video/youtube-upload.md)) | Both live; paste the 60 s link into the listing's Video field |

**Screenshots (2026-10-20): four ready 8-slot sets.** Play takes at most 8 per device type, so
[`screenshots/`](screenshots/) holds exactly the set to upload for each slot — upload the folder's 8 files in their
order:

| Play slot | Folder | Size |
|---|---|---|
| Phone | [`screenshots/phone/`](screenshots/phone/) | 1080 × 1920 |
| Android TV | [`screenshots/tv/`](screenshots/tv/) | 1920 × 1080 (the UI full-bleed, as Play's TV guidelines ask) |
| Desktop (ChromeOS / PC) | [`screenshots/desktop/`](screenshots/desktop/) | 1920 × 1080 |
| Android XR | [`screenshots/xr/`](screenshots/xr/) | 1920 × 1080 |
| 7" / 10" tablet (optional) | the desktop set fits these slots too | 1920 × 1080 |

Every set, in order: **01** Every Service, Stream and Screen (services, streams, video, audio, subtitles, devices &
casting) · **02** Built for Watching (Live TV, movies & series, player, sound, any connection, private & free) — the
two designed info cards · **03** Home, Movies, Series and Live TV together · **04** the player · **05** the TV Guide ·
**06** a movie's page · **07** a series' page · **08** the channel list over a live channel. Phone: a caption over the
screen (the player cards show the phone turned sideways); desktop: the app in a window; XR: the app as floating panels
(a designed scene from real captures — no XR device here). The XR video field: the 60 s cut, https://youtu.be/it2DV9mWMSs.

`npm run store:graphics` remakes everything (`--set=phone|tv|desktop|xr` one set, `--features-only` just the cards).
Every render lands in `making/<set>/` first; `screenshots/<set>/` then gets only the final set, and the set it replaces
moves to `old/<date-time>-screenshots/<set>/`. Older kits are in [`old/`](old/).

Alternative layouts of the feature graphic and the TV banner sit in [`graphics/feature-graphic/`](graphics/feature-graphic/) and [`graphics/tv-banner/`](graphics/tv-banner/) (`column`, `grid`, `panel`, `lockup`); the main file is the first layout in `GRAPHICS` in `scripts/generate-store-listing.mjs` (feature graphic: `column`, TV banner: `ring` — the light launcher card since 2026-11-09). Swap one in by reordering that list. `node scripts/generate-store-listing.mjs --graphics-only` re-renders just these.

The in-app icons are already built and are not uploaded here:
- launcher icons: `android-native/app/src/main/res/mipmap-*/` (adaptive vectors in `assets/brand/android/vector/`)
- the TV launcher banner: `res/drawable-<density>/tv_banner.png`, 160 × 90 dp (xhdpi 320 × 180 px), one per TV density

The brand source SVGs are in `assets/brand/svg/` (`npm run brand`).

> **Why the demo service:** every screenshot uses the built-in "GDroid Fake" demo. Its posters, logos and channel
> names are generated, so the screenshots contain no real channels, brands or copyrighted artwork. Google Play
> removes IPTV listings whose screenshots show real channels or films, so keep it that way in future captures.

The raw device captures are in `raw/` (`phone` 1080 × 2400 — breaks Play's 2:1 limit; the player 2400 × 1080 · `tv`
1920 × 1080 · `large` 2560 × 1440, the tablet layout for the desktop and XR sets). Upload from `screenshots/`, never
from `raw/`.

---

## 4. App content (Play Console → Policy → App content)

| Section | Answer |
|---|---|
| **Privacy policy** | `https://gmpatel.github.io/tachyon/privacy.html` (the hosted [`privacy-policy.md`](privacy-policy.md)) |
| **Ads** | **No, my app does not contain ads.** (True today. If video promos are ever added, change this first.) |
| **App access** | **All functionality is available without special access.** Add a note for reviewers: *"No login needed. The app opens on the built-in offline demo service 'GDroid Fake' (Live TV, Movies, Series, Guide and playback all work offline). Reviewers can also add their own Xtream Codes / M3U / Emby service under Settings → Services."* |
| **Content rating** (IARC questionnaire) | Category: **All Other App Types**. Violence / sex / language / drugs / gambling: **No** (the app ships no content). User interaction / sharing: **No**. Shares location: **No**. Digital purchases: **No**. If asked about unrestricted access to web or third-party content: **Yes** (users stream their own services). Expected result: Everyone / PEGI 3 with an "unrestricted internet" note. |
| **Target audience** | **18 and over** only. This keeps the app out of the Families policy; IPTV services can carry adult categories, and the app has a parental PIN, not age gating. |
| **News app** | No |
| **COVID-19 tracing** | No |
| **Data safety** | See §5 |
| **Government app** | No |
| **Financial features** | None |
| **Health** | None |
| **Foreground service permissions** | **Declare Media playback** (from 1.4.6 — 1.4.5 had the service but its permissions were stripped by the build). Feature: **Offline Cast**. Description to paste: *"Tachyon lets the user cast a movie or episode they saved for offline viewing from their phone to their TV (Chromecast). While it casts, the phone serves the saved file to the TV over the home Wi-Fi. A media-playback foreground service (with a visible notification) keeps that serving running when the phone screen turns off or the user switches apps, so the TV playback is not cut. It runs only while an offline cast is playing and stops as soon as the cast ends."* Video (≤ 30 s, phone screen recording): Offline page → a saved copy → Cast → pick the TV → it plays on the TV → the notification shows → lock the phone → the TV keeps playing → stop the cast → the notification goes. The Amazon build (`-Pstore=amazon`) has no Cast and no foreground service. |

---

## 5. Data safety form

Tachyon has no sign-in, third-party analytics SDK, crash-reporting SDK or ads SDK. **But Share Diagnostics (on by
default, Settings can turn it off) sends the instance-info postback, crash reports, playback problem reports and
viewing statistics to the developer's own server** — so the answer is **Yes** (updated 2026-11-09):

| Question | Answer |
|---|---|
| Does your app collect or share any of the required user data types? | **Yes** |
| Is all of the user data collected by your app encrypted in transit? | **Yes** (sealed with ECIES, sent over HTTPS) |
| Which account creation methods? | **My app does not allow users to create an account** |
| Do you provide a way for users to request that their data is deleted? | **Yes** — by e-mail to the contact address (give the App ID shown in Settings → About) |

Data types to tick (each: **Collected** yes, **Shared** no, **Processed ephemerally** no, **Optional** **No** — the diagnostics are always on (part of how the app works; Settings → Data shows the switch on and locked), **Purpose: Analytics**; Location also **App functionality** for the weather):

| Category → type | What it is |
|---|---|
| **Location → Approximate location** | the public IP's city / region (external IP trace); the weather's place |
| **Personal info → User IDs** | the services' account user names in appServices |
| **App info and performance → Diagnostics** | app version / build, settings, service expiry and connection counts |
| **Device or other IDs → Device or other IDs** | the App ID, device IP addresses |
| **App info and performance → Crash logs** | crash reports (instance-crashes, all apps since 2026-11-09) |
| **App activity → App interactions** | viewing statistics: category picks; what was played and for how long (instance-trp) |
| **App activity → In-app search history** | viewing statistics: settled searches (instance-trp) |
| **App activity → Other actions** | viewing statistics: watches (channel / title, service, start / end, watched time) (instance-trp) |

> 2026-11-09: playback problem reports (instance-issues) fall under **Diagnostics** above; viewing statistics are
> declared **Purpose: Analytics**, **Shared: no**, used in aggregate per service / region (privacy policy "Viewing
> statistics"). Update the Play Console Data safety form with the three App activity rows + Crash logs before the
> build carrying them goes to production.

Why the rest stays off the device:
- **Services, logins, favorites, history:** stored only on the device. Passwords are encrypted with the Android Keystore. They are sent only to the service the user added, which is the user's own provider and app functionality, not collection by us.
- **Cast & crew and subtitle lookups:** when the user opens a title, its public title, year and person names go to TMDB / Wikipedia or the subtitle service the user configured. No identifiers, account or viewing history are sent. Cast lookups can be switched off (Settings → Data).
- **Weather on Landing (on by default, can be turned off in Settings → Appearance):** a place's coordinates go to Open-Meteo; Automatic first asks ipapi.co / ipwho.is for the connection's city. **DECIDE:** the conservative answer is to declare **Location → Approximate location**: collected, optional, processed ephemerally, purpose "App functionality", not shared. That turns the first question above into **Yes** (and then: encrypted in transit **Yes**, deletion **not applicable** — nothing is stored off the device).
- **Diagnostics log:** kept on the device for 7 days, with passwords and tokens masked. It leaves the device only if the user exports and sends it.

**DECIDE:** if the Play build ever turns on GDroid sign-in, declare **Personal info → Name, Email address**:
collected, optional, for "Account management", encrypted in transit, deletable on request.

---

## 6. Release (Play Console → Test and release)

1. **Testing first (new personal developer accounts):** Play requires a **closed test with at least 12 testers opted in for 14 days in a row** before you can apply for production. Create the closed track, add testers by e-mail list or Google Group, and share the opt-in link.
2. **Android App Bundle:** Play only accepts **.aab** for new apps.
   - **TODO** (code): add a `bundleRelease` step to `scripts/release.mjs` for `android-native/`, producing `Tachyon-<ver>-<build>-android-native.aab`.
3. **App signing:** **DECIDE.**
   - **Recommended:** Play App Signing with your **existing GDroid key** (Console → App integrity → "Use a different key" → upload the PEPK-encrypted export of `.signing/` `tachyon-release.jks`). Then the sideloaded APKs (GitHub releases) and the Play build share one signature, and users can switch between them without uninstalling.
   - **Alternative:** let Google generate the signing key. In that case sideloaded and Play builds can't update each other.
4. **16 KB page size:** apps targeting Android 15+ must ship native libraries aligned for 16 KB pages.
   - **TODO:** check the AAB with Console → App bundle explorer, or `zipalign -c -P 16 -v 4`.
   - Known risk: `librtmp-jni.so` from `io.antmedia:rtmp-client`. Rebuild it aligned, or drop RTMP from the Play build.
5. **Target API:** targetSdk 36 ✅ (Play's minimum is 35 for new apps in 2025–26).
6. **Countries:** all, or your choice. Some countries' Play reviewers are stricter on IPTV; you can exclude any later.
7. **Form factors:** Console → Advanced settings → Form factors → **Android TV: opt in**. The TV review checks:
   - D-pad navigation everywhere ✅
   - the leanback launcher intent ✅
   - `touchscreen required=false` ✅
   - the TV banner ✅
   - TV screenshots ✅
   - no phone-only features required ✅

### "What's new" for 1.0.5 (≤ 500 chars)

```
• Huge libraries (100,000+ titles) now load fast and smoothly, even on low-memory TV boxes. Channels appear first while movies and series keep loading.
• Faster start-up from the on-device library cache.
• TV guide loading fixed for large providers.
• Android TV: the side menu opens with one press of Left, the page you pick gets focus right away, and Back returns you to where you were.
```

---

## 7. Policy notes for IPTV apps (read before submitting)

Google Play removes IPTV players that look like piracy tools. This kit already does the following:
- The description says plainly that the app ships **no content** and is not affiliated with any provider.
- There are no preloaded playlists, no links to providers, and no "free channels" wording.
- The screenshots show only the generated demo service.
- The app's first run is the offline demo, so reviewers see a working app without any account.

Avoid later:
- adding provider recommendations, playlist URLs or "how to get channels" help;
- channel logos or film posters of real brands in store graphics.

If a review flags the "Xtream Codes" wording, change it to "Xtream-compatible accounts" in the name or description.

---

## 8. Trader status (Play Console → Manage account → Account details → About you)

Google emailed on 2026-11-05 ("Action Required: Declare your trader status"): every developer account must declare
**trader** or **non-trader** (EU Digital Services Act / UK rules) **by 1 February 2027**. If it isn't done, app updates
are blocked and later the developer profile and all its apps are removed from Google Play everywhere.

**Answer: Non-trader.** Tachyon is freeware. It has no paid download, no in-app purchases, no subscriptions and no ads
(no ad or analytics SDK; "No UI Ads"), and the account publishes as an individual (GDroid), not a business. Google
counts you as a trader when you earn money from your apps; a hobbyist / non-commercial developer declares non-trader,
whether or not the app is shown in the EEA / UK.

Steps:
1. Play Console → **Manage account → Account details → About you**.
2. Under **Trader status**, click **Declare your trader status** and choose **Non-trader**.
3. Check the profile details and click **Save**. A non-trader doesn't verify a phone number, and no phone number or
   address is shown on Google Play.

**Change it to Trader** (and re-check this section) as soon as any of these becomes true. The status covers the whole
account, every app in it:
- any app on this account earns money (paid, in-app purchases, subscriptions, ads);
- money is taken for anything tied to the app (selling Owner / Friend keys, paid support, in-app donation asks);
- the account publishes for a business.

A trader must verify a public phone number, and the phone number and address are then **shown publicly** on
Google Play. Each app also needs its trader status confirmed (a Terms of Service link is optional).

Status: ⏳ to do by the user (Claude can't sign in to Play Console).

---

## Regenerating the graphics

```sh
# captures: TV emulator 5660 (1920×1080) and the agent phone AVD 5662 (1080×2400), debug build, demo service
adb -s emulator-5660 shell am start -n app.tachyon.android.dev/app.tachyon.MainActivity -f 0x10200000 --es debugRoute movies
adb -s emulator-5660 exec-out screencap -p > store-listing/raw/tv/06-movies.png
#   routes: home · live · movies · series · guide · favorites · search · settings[:tab] · movie:<n> · show:<n>
# phone: SystemUI demo mode for a clean status bar (clock 9:30, full battery, no notification icons)
adb -s emulator-5662 shell settings put global sysui_demo_allowed 1
adb -s emulator-5662 shell am broadcast -a com.android.systemui.demo -e command enter
npm run store:graphics       # → graphics/, screenshots/tv, screenshots/phone
```

The generator is `scripts/generate-store-listing.mjs`; edit the phone captions and the TV picks there.
