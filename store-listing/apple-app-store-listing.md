# Tachyon on the Apple App Store: Listing Kit

Everything App Store Connect asks for, ready to paste — for the one listing that carries the **iPhone, iPad and Apple
TV** app (one bundle ID, the iOS and tvOS platforms on the same app record). The account set-up, identifiers,
capabilities and contacts are in the private set-up notes next to this file; this kit holds only what is public anyway
(it is also published on the website's Store Listing Kit page — so: no names, addresses, contacts, keys or accounts here).

Check the texts: `node tools/site/apple-store-kit.mjs --check` (every limit below, words Apple refuses, the graphics'
sizes and alpha). Make the graphics: `node tools/site/apple-store-kit.mjs`.

Rules this kit keeps (the same as the Google Play kit):

- The app ships **no content**: no playlists, provider links, "free channels" wording, real channel logos or posters —
  screenshots show only the built-in demo service (generated art).
- Never "No Ads": the words are **No UI Ads** / "no ads in the interface". No "best", "#1" or other superlatives.
- No other platform or store is named anywhere in the Apple metadata (App Review Guideline 2.3.10) — no Android,
  Google, Fire TV, Chromecast or Windows words.
- Only features every user has: nothing that needs a key or a special mode.
- Privacy wording: the reports are **always on** — never "anonymous", "nothing leaves your device" or "end-to-end".

## 1. App information (App Store Connect → App Information)

| Field | Value | Limit |
|---|---|---|
| **Name** | see below (28) | 30 |
| **Subtitle** | see below | 30 |
| **Primary category** | **Entertainment** | |
| **Secondary category** | **Photo & Video** | optional |
| **Content rights** | "Does your app contain, show, or access third-party content?" **Yes** — the user's own services; the app has the rights it needs because it ships none and plays only what the user adds | |
| **Age rating** | see §4 | |
| **Copyright** | `2026 GDroid` (the developer name the apps are signed with; the account holder may put their own) | |
| **Price** | **Free** (Tier 0), every territory. No in-app purchases, no subscriptions | |

<!-- field:name max:30 -->
```
Tachyon: Lightning-Fast IPTV
```

<!-- field:subtitle max:30 -->
```
Xtream, M3U & Emby TV Player
```

## 2. Version information

App Store Connect → the app → the iOS version and the tvOS version: each has its own copy of these fields — paste the
same text into both.

### Promotional text

Can change any time, without a review.

<!-- field:promotional max:170 -->
```
The Xtream Codes, M3U and Emby services you already have — live TV with a real guide, movies and series — on iPhone, iPad and Apple TV. No account. No UI ads.
```

### Description

<!-- field:description max:4000 -->
```
Tachyon is a fast, modern IPTV player for the TV services you already have. Add your Xtream Codes account, M3U / M3U8 playlist or Emby server and watch live TV, movies and series on iPhone, iPad and Apple TV, with a real TV guide (EPG).

TACHYON DOES NOT PROVIDE ANY CONTENT. It comes with no channels, playlists or subscriptions: you add the services you are entitled to use. A built-in demo service lets you try every screen first.

EVERY KIND OF IPTV SERVICE
• Xtream Codes (Xtream API): sign in with your server, user name and password.
• M3U and M3U8 playlists by link, with per-channel headers.
• Emby servers: live TV, movies and series.
• XMLTV guides, several per service, matched to your channels.
• Add as many services as you like and switch in a tap.

LIVE TV WITH A REAL GUIDE
• What's on now and next on every channel, and a full TV guide grid with categories and filters.
• Catch-up and Start Over where your provider keeps an archive.
• Zap up and down the list, or open every channel at once in a grid.

MOVIES AND SERIES
• Posters, ratings, cast and crew, seasons and episodes.
• Continue Watching and Next Up, so you pick up where you stopped.
• Audio and subtitle languages remembered; online subtitle search.
• Copies of the same title grouped into one card. Sort by date added, A–Z, year or rating; search by title or year.
• Big libraries stay fast: they load in the background and open from a compact cache on your device.

PLAYS WHAT YOUR PROVIDER SENDS
• Its own playback engine: H.264 and HEVC (4K, 10-bit) on Apple's hardware decoder; MPEG-2 and other formats in software.
• Streams: HLS (including AES-128), MPEG-TS, and MP4, MKV and AVI files.
• Audio: AAC, AC-3, E-AC-3, DTS, TrueHD, MP3 and MP2 — volume up to 250 % and a Sound Stabilizer for loud ads and quiet dialogue.
• Subtitles: WebVTT, closed captions, DVB and SRT, sized for the screen.
• Self-healing playback: stalls, frozen pictures and network drops recover by themselves; picture repair for broken broadcasts.
• One stream per service: Tachyon never opens a second connection, so single-connection plans keep working.

MADE FOR EVERY SCREEN
• Apple TV: a calm 10-foot interface built for the Siri Remote, with Match Frame Rate.
• iPhone and iPad: touch gestures for volume, brightness and seeking, Picture in Picture, and sound that can keep playing in the background.
• Set up the Apple TV from your phone: scan a code and change its settings on a web page on your home network.
• Stream details on screen, Skip Back / Skip Forward steps you choose, a Sleep Timer and a Deeper Buffer for slow connections.

PRIVATE BY DESIGN
• No account needed. No ad SDKs or third-party trackers.
• Favorites and history stay on your device; saved logins are encrypted there. Service Sync keeps a sealed copy of your setup for your other devices — decrypted only inside Tachyon, never on our server.
• The app talks directly to the services you add: there is no Tachyon server between you and your streams.
• Small, encrypted reports — always on — help us find and fix playback problems: your device and settings, the services you use and how plays went. Never anything secret, never sold or shared.
• Optional App Lock with Face ID or Touch ID, a parental PIN for adult categories, and an encrypted settings backup to move to a new device.

FREEWARE FOREVER
• No subscriptions, nothing to unlock, and no ads in the interface.
• Manual and step-by-step guides: gmpatel.github.io/tachyon

Important: Tachyon is a media player only. It does not provide, host, sell or recommend any channels, movies or other content, and it is not affiliated with any IPTV provider. Use it only with services and content you are legally entitled to access. Xtream Codes, Emby and other names are trademarks of their respective owners and are used only to describe compatibility.
```

> Every line above must hold for the **Apple build that is submitted**: before the first submission, check each one in
> the build on both simulators / devices (the Apple app is a 1:1 port of the 1.6.3 TV and phone app, still being
> finished — anything not in that build yet comes out of the text first).

### Keywords

Comma separated, no spaces after the commas (they count); words already in the name or subtitle are left out — Apple
indexes those anyway.

<!-- field:keywords max:100 -->
```
m3u8,live tv,epg,tv guide,catch up,xmltv,playlist,subtitles,video player,media player,streams
```

### What's New in This Version

The first version needs none (App Store Connect hides the field for 1.0 of a new app record). From the second version
on, paste the public What's New of the matching release from [release-notes.md](release-notes.md) — the public
section only, rewritten without any other platform's or store's name.

<!-- field:whatsnew max:4000 -->
```
The first release of Tachyon for iPhone, iPad and Apple TV — the same fast player, guide and library as on the big screen, built natively for Apple devices.
```

### URLs

| Field | Value |
|---|---|
| **Support URL** (required) | `https://gmpatel.github.io/tachyon/install.html#troubleshooting` |
| **Marketing URL** | `https://gmpatel.github.io/tachyon/` |
| **Privacy Policy URL** (required, App Privacy) | `https://gmpatel.github.io/tachyon/privacy.html` (built from [privacy-policy.md](privacy-policy.md), published with every release — the same page Google Play uses) |
| **Privacy Choices URL** | leave empty |

## 3. Graphics and screenshots

Made by `node tools/site/apple-store-kit.mjs` into `store-listing/graphics/apple/` from the Apple app's own asset
catalog (the icons that ship in the build — Apple wants the store icon and the app's icon to match), which
`tools/ios/icons.sh` makes from `assets/brand` (the same Solid Disc as every other app — the rebrand rule).

| File (`store-listing/graphics/apple/`) | Size | What for |
|---|---|---|
| `app-icon-1024.png` | 1024 × 1024, RGB, **no alpha**, square corners (Apple rounds it) | the App Store icon (iPhone / iPad) — also inside the build |
| `apple-tv-app-icon-1280x768.png` | 1280 × 768, flattened preview | what the Apple TV App Store icon looks like |
| `apple-tv-app-icon-1280x768-back.png` · `-front.png` | 1280 × 768, back opaque, front with alpha | the layered App Store icon (2 layers; inside the build's brand assets) |
| `apple-tv-home-icon-400x240.png` · `-800x480.png` (+ `-back` / `-front`) | 400 × 240 @1x, 800 × 480 @2x | the Apple TV Home Screen icon layers |
| `apple-tv-top-shelf-1920x720.png` · `-3840x1440.png` | 1920 × 720 @1x, 3840 × 1440 @2x | Top Shelf image |
| `apple-tv-top-shelf-wide-2320x720.png` · `-4640x1440.png` | 2320 × 720 @1x, 4640 × 1440 @2x | Top Shelf image (wide) |

App Store Connect takes no separate icon upload any more: the icon comes from the build. The files are here for the
listing record, the website and reviews.

### Screenshots — TAKEN 2026-12-22 (the Apple app, demo service only)

Real captures of the Apple app on the simulators (or devices), on the built-in **GDroid Fake** demo service only (a
fresh install, demo picked, no real service ever added). Never Android captures or mock-ups dressed as an iPhone: Apple
wants the app itself. Taken with `tools/ios/store-shots.sh iphone|ipad|tv` on fresh "Tachyon Shots" simulators (the
Debug build's switches open each screen; flattened to RGB); `--check` checks every size and that no file has alpha. The
set: 01 Home · 02 Live TV · 03 Movies · 04 Series · 05 TV Guide · 06 the player on a live demo channel · 07 the player on
a demo movie · 08 Settings — iPhone 6.9″ 1320 × 2868 (the two player shots landscape 2868 × 1320), iPad 13″ 2064 × 2752
(upright = the phone layout), Apple TV 1920 × 1080. A retake: `ONLY=<name> tools/ios/store-shots.sh <set>`.

| Folder (`store-listing/screenshots/`) | Device to capture on | Size (portrait unless noted) | How many |
|---|---|---|---|
| `iphone-6.9/` | iPhone 16 / 17 Pro Max simulator | **1320 × 2868** (or 1290 × 2796) — screens portrait, the player landscape 2868 × 1320 | 3 – 10 (required) |
| `iphone-6.5/` | iPhone 11 Pro Max / XS Max simulator | 1242 × 2688 (or 1284 × 2778) | optional — Apple scales the 6.9" set down when this is missing |
| `ipad-13/` | iPad Pro 13-inch (M4) simulator | **2064 × 2752** (or 2048 × 2732), on its side 2752 × 2064 = the TV layout | 3 – 10 (required, the app runs on iPad) |
| `apple-tv/` | Apple TV 4K simulator | **1920 × 1080** or 3840 × 2160 | 1 – 10 (required for tvOS) |

The same 8 screens as the Google Play sets, in this order: 1 Home · 2 Live TV · 3 Movies · 4 the player (a demo movie)
· 5 TV Guide · 6 a movie's page · 7 a series' page · 8 Player Options over a live demo channel. Captions or frames may
be added later (a designed card is fine as long as the app's own screen fills most of it).

App preview videos (optional, 15–30 s, per device size): not planned for 1.0.

## 4. Age rating (App Store Connect → App Information → Age Rating)

The app ships no content; what plays comes only from services the user adds.

| Question | Answer |
|---|---|
| Violence (cartoon / realistic / prolonged / graphic), sexual content or nudity, profanity, horror, mature / suggestive themes, alcohol / tobacco / drugs, medical, gambling / simulated gambling, contests | **None** for every one |
| Unrestricted web access (a web browser in the app) | **No** |
| User-generated content / messaging and chat | **No** |
| Advertising | **No** |
| Parental controls | **Yes** — a parental PIN for adult categories |
| Age assurance | **No** |

The answers alone give the lowest rating. **Recommended:** raise it to the **highest age rating** App Store Connect
offers for this app — the same audience as Google Play (18 and over), because services users add can carry adult
categories (the app hides them behind the parental PIN, but it doesn't age-gate). Apple has refused low-rated IPTV
players for exactly this.

## 5. App Privacy (App Store Connect → App Privacy) — the "nutrition label"

Facts (the same as the Google Play Data safety form and the [privacy policy](privacy-policy.md)): no sign-in, no
third-party analytics / crash / ad SDK, no tracking. The app always sends small, encrypted reports to the developer's
own server: the install's info (App ID, device IDs, version, settings, the services' user names and connection counts,
the public IP's city), crash reports, playback problem reports and viewing statistics. Service Sync (on by default)
uploads a sealed copy of the setup for the user's other devices.

**Do you or your third-party partners collect data from this app?** **Yes.**

| Data type (Apple's names) | Collected | Linked to the user | Used for tracking | Purposes |
|---|---|---|---|---|
| Location → **Coarse Location** (the public IP's city / region; the weather's place) | Yes | Yes | No | App Functionality, Analytics |
| Identifiers → **User ID** (the user name of each service the user adds) | Yes | Yes | No | App Functionality, Analytics |
| Identifiers → **Device ID** (the app's own install ID; device IP addresses — not the IDFA) | Yes | Yes | No | App Functionality, Analytics |
| User Content → **Other User Content** (Service Sync's sealed copy of the setup: services and how to sign in to them) | Yes | Yes | No | App Functionality |
| Usage Data → **Product Interaction** (what was played and for how long, category picks) | Yes | Yes | No | Analytics |
| Search History (searches made in the app) | Yes | Yes | No | Analytics |
| Diagnostics → **Crash Data** | Yes | Yes | No | App Functionality |
| Diagnostics → **Performance Data** (playback problem reports) | Yes | Yes | No | App Functionality |
| Diagnostics → **Other Diagnostic Data** (version, settings, connection counts) | Yes | Yes | No | Analytics |

- **Linked: Yes** for every row: the reports carry the App ID and device IDs, so Apple counts them as linked to the
  device — even with no account, name or e-mail. Declaring "not linked" would not be true.
- **Tracking: No** for every row — nothing is combined with other companies' data, shared with data brokers or used
  for ads; no App Tracking Transparency prompt (no IDFA).
- Not collected: Contact Info, Health, Financial, Contacts, Browsing History, Purchases, Sensitive Info, Photos, Audio.
  Cast & crew / subtitle lookups send a title's public name to the lookup service only (no identifiers) and the
  weather a place's coordinates — the user's own choices, not collection by us.
- **Data deletion:** on request, quoting the App ID shown in Settings → About (the privacy policy says how).

## 6. Export compliance (encryption)

The app uses only standard encryption: HTTPS (Apple's networking), Apple CryptoKit (AES-GCM, P-256) for its own sealed
reports and secrets, and PBKDF2 for the optional App Lock PIN — nothing proprietary, nothing that encrypts data for
the user beyond the app's own protection and transport. This normally qualifies for the **exemption**:

| Question | Answer |
|---|---|
| Does your app use encryption? | **Yes** |
| Does it qualify for any of the exemptions (Category 5, Part 2)? | **Yes** — standard encryption for the app's own data and transport (mass market) |
| Does it implement proprietary or non-standard encryption algorithms? | **No** |
| `ITSAppUsesNonExemptEncryption` in Info.plist | **NO** — later uploads skip the question |

The account holder confirms this against Apple's current export compliance guidance before the first upload (France
distribution may ask for its own declaration).

## 7. App Review Information

**Sign-in required:** No (leave the demo account empty).

**Notes** (paste as is):

<!-- field:reviewnotes max:4000 -->
```
Tachyon is a media player for IPTV services the user is already subscribed to (Xtream Codes, M3U playlists and Emby servers). It does not provide, host, sell or link to any channels, films or other content, and it is not affiliated with any provider.

No sign-in is needed. On first launch the app opens a built-in offline demo service ("GDroid Fake") with sample channels, a TV guide, movies and series made of generated art and clips, so every screen and the player can be reviewed without an account or a network. A reviewer can also add their own Xtream Codes / M3U / Emby service under Settings > Services.

Plain http:// streams are allowed (NSAllowsArbitraryLoads) because the services users add often serve http only and their hosts can't be known in advance. The local network permission is used to set up an Apple TV from a phone on the same network. Background audio is an optional setting that keeps a stream's sound playing when the phone locks.

The app sends small, encrypted diagnostic reports (crashes, playback problems, usage statistics) to the developer's own server, as the privacy policy and the App Privacy answers say. There is no tracking, no advertising and no third-party SDK.
```

**Contact information:** the account holder's (or the app manager's) name, phone and e-mail — filled in App Store
Connect, never in this kit.

## 8. Checklist before "Submit for Review"

- [ ] Bundle ID decided once (`app.tachyon.ios` today) and the App ID registered — see the private set-up notes.
- [ ] Build signed with the account's team, uploaded (iOS + tvOS), export compliance answered.
- [ ] Every description line checked against that build (§2 note).
- [x] Screenshots taken on the demo service: iPhone 6.9", iPad 13", Apple TV (§3), `--check` clean (2026-12-22).
- [ ] Age rating (§4), App Privacy (§5), content rights, price, territories filled.
- [ ] Review notes (§7) pasted, contact filled.
- [ ] The website: swap the Apple "Coming Soon" box for the App Store link the day the listing is live
  (`scripts/build-site.mjs`, the `apple` platform).
