# Release Notes — Full (Every Mode)

**Not for the public.** One section per version, `## <version>`: the public notes of
[release-notes.md](release-notes.md) **plus** every mode's features (Friend / Admin / Owner) — the parts the public
file never names. `scripts/release.mjs` writes it into the release folder as `release_notes-full.md` with every change
since the previous release (git) and the files; it is never uploaded (Dropbox / Google Drive / gdroid-home) or
published. Started 2026-11-03 (user: "release notes never include special features — a new full release md file with
everything"); earlier versions' notes stay as they were.

Modes: User < Friend < Admin < Owner (docs/OWNER-ADMIN-MODE.md).

## 1.6.3

### What's New

- Picture in Picture (turn it on in Settings): watch two services at once, swap them, move and size the small one
- The player's Playback menu now holds all of Settings, the picture playing on
- Leaving the player switches the picture off like an old TV
- Clear words when a login has expired, a channel isn't in your plan or its server is down
- Movies on computers no longer reconnect every few minutes
- Fresh Hologram shows

### Details

The public notes of 1.6.3 (store-listing/release-notes.md) — Picture in Picture, the player's Settings menu, the old-TV
switch-off, the live TV words, the movie fixes, Hologram, Tachyon Lens — plus:

#### Owner Mode
- Picture in Picture on the SAME service (Settings → Playback → Picture in Picture → Same Service, Owner only, off by
  default): a pick on the main's own service asks, and Yes opens the small view on ONE second connection (the freest
  login, read fresh; none free = No Free Connection, nothing changes). Never a third. It closes when Owner Mode ends or
  the switch goes off. The question is asked reliably — the switches are read live, also after Android restores the
  player on its own, and a connection count read a while ago no longer hides it.
- Each view keeps its own login when its content changes (no new scan); the account boxes and Account Selection follow
  the selected view and name it; a kept-login card shows on the changed view at its size.
- A channel the in-use login's package doesn't include moves to the next login that may have it (Moved: Channel Not
  in the Last One); none of them = Channel Not Included, naming how many logins were tried.

## 1.6.2

### What's New

- While a channel is spinning, Play / Pause becomes Reconnect Stream: one press gets it going again
- A channel that sends no sound now says so (No Sound)
- Channels whose clock keeps racing are left to play, without repeated blackouts
- A slow movie start is no longer reported as unplayable
- The channel wheel's bar is a little more see-through

### Details

#### Live TV
- While a live channel is reconnecting or loading, the player's Play / Pause button turns into Reconnect Stream (the
  reconnect arrow): one press reopens the channel instead of pausing a stream that isn't playing. Back to Pause once
  the picture moves. Same on the remote's ⏯ key.
- A channel whose stream carries no sound track at all now shows No Sound instead of
  looking like a sound problem on your side. On computers it no longer restarts the channel through the sound converter
  for nothing.
- Some providers' channels run their clock too fast. Tachyon reopens such a channel quietly once; if it races again
  within a minute of that, a fresh connection clearly doesn't cure it, so the channel is now left to play (and
  reported) instead of being reopened again and again, each time with a few seconds of black.

#### Movies and Series
- A movie that takes long to start (a slow server, its index at the end of the file) is no longer counted as
  unplayable in the playback report.

#### Offline Viewing (Friend Mode and above)
- Save Offline? now shows the title's video format (for example HEVC 10-bit · 1080p · E-AC-3 5.1) and whether it
  will play on this device. On network storage it also says the copy may play on your other devices that support it.
- An Emby title this device can't play is saved as the Emby server's converted copy (H.264, same size and frame rate)
  when it goes to this device — no question. To network storage you choose: Original or Converted?
- Other services: a copy that won't play here asks first — Save Anyway or Cancel.
- Every saved copy is read back once it's done: an unknown format is learnt, and a copy that arrived damaged is saved
  again once (twice damaged = Couldn't Save).
- A saved copy whose picture fails to play is marked Won't Play Here on the Offline page, with Convert for Emby titles.
- Copies on network storage no longer hang after a long pause.

#### App Mode
- Player Options shows the App Mode row (Friend / Admin / Owner) right after Sleep Timer.

#### And
- The channel wheel's bar is a little more see-through, so more of the picture shows behind it.
- Playback reports now list the device's video decoders, so a picture that won't decode can be traced to the device.
- The Fire TV app (Vega OS) gets all of the above.

## 1.6.1

### What's New

- Skip Back and Skip Forward: choose how far one press goes, 5 to 90 seconds (Settings → Playback)
- Pressed again and again or held, skips speed up, from the player's buttons as well as the remote
- Minimal player: the skip labels sit right in the middle, and a pinned Stream Info line shows in its top bar
- The remote moves along the Minimal player's top buttons as expected
- The Subtitles button stays available while subtitles play

### Details

#### Skip Back / Skip Forward
- Two new rows in Settings → Playback: how far one press of Skip Back and of Skip Forward goes — 5, 10, 15, 20, 30, 45,
  60 or 90 seconds. Each app keeps what its buttons showed before as the default (computers 10 / 10, Android and Fire
  TV 5 back / 15 ahead). The player's buttons show the number you picked; Easy Settings on your phone has both rows.
- One press of the player's buttons, the remote's ◀ ▶ / ⏪ ⏩ or the keyboard skips that far. Pressed again and again or
  held, the skips speed up — 30 s from the 5th press, 1 minute from the 10th, 2 minutes from the 15th — and still land
  as one jump at the provider. The player's buttons now speed up exactly like the remote (before, each press of the
  on-screen buttons was its own jump).

#### Minimal Player Overlay
- The 5 / 15 inside the skip arrows sit right in the middle of the ring, a touch smaller.
- With Stream Info pinned, the top bar shows the Stream Info line under the title while the controls are up (no
  badges); not pinned, the top bar stays as it was.
- On a TV remote: ↑ from the playback row goes to the time bar, then Exit; → goes to Terminate and the row's ends hold.

#### Owner Mode
- Minimal Player Overlay: from Exit, ← goes to the account chip (the login in use) and → to Terminate.

#### And
- The Subtitles button is no longer greyed out while a title's subtitles play (some Emby subtitles are marked in a way
  the player's own list skipped).
- Tachyon Lens: a dark scene (a night shot) is no longer taken for a black picture. The "No Picture From the Source"
  notice is now a choice in Lens's panel — Black Picture Notice, off by default, remembered across updates.
- The Fire TV app (Vega OS) gets all of the above.

## 1.6.0

### What's New

- Minimal Player Overlay: a lighter player look that keeps the picture clear (Settings → Playback)
- Movies read ahead onto storage, so slow providers stop less often
- Steadier live TV on computers: fewer false warnings, quicker recovery
- 50 new origami Tachyon Hologram looks (225 in all)
- Your Line speed and the stream's route both shown again, plus many fixes

### Details

#### Minimal Player Overlay
- A switch in Settings → Playback (off by default — the usual player stays as it is). On: no shade over the picture, a
  slim top bar (the title with its service and, for a movie or episode, when it ends; the clock; Exit) and ONE bottom
  row with the playback buttons, the time or LIVE, and the usual buttons. Same buttons, keys, remote and focus as the
  usual look. In every app.

#### Smoother Movies on Slow Providers
- When the memory read-ahead is full, the same connection keeps reading the movie onto storage (sized from the free
  space, cleared by the daily clean-up), so a slow provider stops the picture far less often and a skip forward into
  what was read plays at once. Still one connection, nothing fetched twice.

#### Steadier Live TV
- Computers now play live channels as steadily as the TV app: "picture is breaking up" is judged where the picture
  plays and no longer flaps; a provider that goes silent mid-stream is asked again quietly; a channel whose provider
  stopped reconnects without waiting the whole stall time; stream labels settle instead of flickering.
- Channels whose sound is timed by a frame counter (some sports feeds) keep the sound in step with the picture exactly.
- A channel whose clock races (a provider switching its sound mid-stream) is reopened quietly instead of draining.

#### Tachyon Hologram
- 50 new origami looks — animals, paper planes and folded shapes — 225 in all, every one shown before any repeats.
- OK on what is already playing in the channel or episodes wheel shows one too (when the Hologram is on); a show due
  soon after moves on by 30 seconds.

#### And
- The Stream Info line alternates your own line speed with the stream's route again ("34 Mb/s → US").
- On computers, the top bar and the player's controls hide quickly once the mouse leaves them (as Tachyon Lens).
- Weather on Landing finds your city even when one lookup service is busy.
- The Fire TV app (Vega OS) gets everything since 1.5.8, with a fix for a crash on the first Hologram of a play.
- Playback reports: a channel that never started is no longer called unplayable, and a deliberate Steady Start wait is
  no longer reported as a slow start.
- Easy Settings: the TV now shows that a phone is connected on every code (the Owner's standing code too).

#### Owner Mode
- Parallel Play is asked inside the player too (a zap, the next episode in place, a pick from a wheel) — on every new
  play, never automatic; outside Owner Mode always ONE connection on the Default login.
- The side-tracked transfer gives way to the play (paced while it plays, at once full speed when it ends) and never runs
  at full speed beside a running stream.
- Pick the Top Account When Equally Free (Settings → Playback, off): ties between equally free logins go to the upper one.
- Minimal Player Overlay: the account chip with the full login name and two inner badges (allowed streams, live
  connections); Account Selection shows the service too.

## 1.5.9

### Public

Everything in [release-notes.md](release-notes.md) `## 1.5.9`.

### Friend Mode and up — Offline viewing

- An offline copy asks **Resume or Start Over?** like any other title, shows its progress ring, and Resume a Little
  Earlier applies. A copy on network storage keeps its place in a small file beside it, so another device resumes it
  too; Convert / Delete remove that file, and Clean Up Storage collects leftovers.

### Owner Mode — Parallel Play

- While an offline copy or a download holds a service's one connection, the Stop Saving / Still Saving boxes offer
  **Parallel Play** — first and selected: the transfer keeps its connection, and the play starts on another of your
  logins with a free stream (the freest, checked fresh). One watching + one transfer connection at most; the transfer's
  connection is let go the moment its queue ends. No account is picked before the box — only when Parallel Play is chosen.
- The play comes first: while it plays, the transfer is slowed (to a share of your line, almost paused while the play is
  starting or buffering) so it never takes the play's bandwidth; once the player closes, the transfer is back to full
  speed. All apps.
- Owner Mode ending mid-transfer moves the play back to the Default login at once.

## 1.5.8

### Public

Everything in [release-notes.md](release-notes.md) `## 1.5.8`.

### Owner Mode — Additional Accounts

- A play right after the app starts or comes back (Start Last Channel, a restored player, a shortcut) waits a moment for
  Owner Mode to be read, so it gets the freest added login — it used to go to the Default login, which a 1-connection
  plan shared with other devices then cut a few seconds in. All apps.

### Owner Mode — Service Sync (Vega OS)

- The main devices list no longer crashes the Service Sync screen, and adding a main device that works says
  "Main device added" instead of an error.

## 1.5.7

### Public

Everything in [release-notes.md](release-notes.md) .

### Friend Mode and up — Offline viewing + Network Storage

- An offline copy's provider subtitles stay inside its one .tachyon1 file (checked: it is always one file).

### Owner Mode — Convert to Plain File

- Convert runs in the background, one copy at a time, with its progress on the copy's row and a corner card; it carries on by itself after a crash, quit or power cut (from what it had written, never from the start), and waits for a network storage that went away.
- Desktop: a copy's saved provider subtitles (Emby) go INSIDE the plain file — one .mkv with every original track and chapter; if that can't be done, the original file with .srt beside it (said). Android and Vega keep the original file byte for byte with .srt beside it.
- Android: a plain file made in the app's private folder (older Android / Fire TV) is no longer deleted at the next start.

### Owner Mode — Several Main Devices

- Switching main device keeps the other device's libraries, favourites and history on this device (a switch back loads nothing again); removing the device in use switches to the next one at once; Change Code replaces the device in use; a sync that answers after a switch never brings the old device back; Sync Now says when the device in use couldn't be reached; backups list every main device.
- The Main Device tile and switching exist only in the app's real Owner Mode; anywhere else the app has one device (Owner revoked: the last one stays). The App Mode tile shows when the real mode is above User.

## 1.5.6

### Public

Everything in [release-notes.md](release-notes.md) `## 1.5.6`.

### Friend Mode and up — Offline viewing + Network Storage

- An offline copy playing, with its service's library in view and an internet connection, gets the same wheels as an
  online play (the Movies page, the series' episodes) and goes up / back the same way; otherwise its Offline wheel as
  before.

## 1.5.5

### Public

Everything in [release-notes.md](release-notes.md) `## 1.5.5`.

### Friend Mode and up — Offline viewing + Network Storage

- The player's line for an offline copy shows where it is stored and its size (the save day is gone).
- Reporting a problem works on the Offline wheel too: OK on the copy playing.

### Owner Mode

- **Phones and tablets: Convert to Plain File is off by default** — a phone can go to sleep half-way and lose the
  network storage. The button shows dimmed and says to use the TV or computer app; Settings → Downloads → **Turn Off
  Convert on Phones & Tablets** (on by default) brings it back on that phone. TVs and the computer app have no such
  setting: Convert is always there.
- **Computer app: Convert to Plain File never fails on a drop** — the computer is kept awake while it runs, and a dropped
  connection to the network storage carries on from where it stopped (up to 6 tries, a few seconds apart, growing),
  each stop written to the app's log.
- A failed Convert on Android writes its whole cause to the log (home network addresses hidden).

## 1.5.4

### Public

Everything in [release-notes.md](release-notes.md) `## 1.5.4`.

### Friend Mode and up — Offline viewing + Network Storage

- **An offline copy playing has its own wheel:** hold Back for **Offline · N Copies** — every saved copy that can play
  now, the one playing marked; pick another to play it. With internet, holding Back again goes on to Watch Something Else
  (online content, as from any play); without internet the wheel stays on your offline copies.
- **Posters everywhere:** each copy shows the poster saved inside it — in the Offline list, its details and the player —
  also for a copy found from another device and with no internet.
- **Open** goes to the title's page when the service's library has it, else to the copy's own saved page (poster, plot,
  cast, Play). The Details button is folded into it.
- The Offline row is one bar like the title page: Play, then icons (Open, Delete; Resume / Stop / Move while saving).
- The player's line for an offline copy shows where it is stored, its size and the day it was saved.
- Phones: **Offline** is in the side menu, after Favorites, as on TV.

### Owner Mode

- Convert to Plain File stays Owner-only everywhere (the Offline row — right after Play — the title page and the player).
- The path of each copy is ONE line that glides to its end and back (faded edges), never wrapped.
- Phones: **Accounts Information** is in the side menu's service list (under Add Shortcut), as the TV's Switch Service.
- Converting a copy on the network storage keeps the device awake and its Wi-Fi up until it's done; a copy the storage
  won't let go of after the plain file is whole no longer reports a failure.

## 1.5.3

### Public

Everything in [release-notes.md](release-notes.md) `## 1.5.3`.

### Friend Mode and up — Offline viewing + Network Storage

- Each offline copy is now one file. A copy saved on your network storage shows as saved, plays and can be removed on
  every device in your home that uses the same network storage and service — no Service Sync needed.
- With network storage set, Save asks **Network Storage** or **Device Storage** only when this device has room for the
  copy (a series asks once); without room it goes straight to the network storage. A copy kept on the device stays there;
  if the device runs out of room it stops and says so.
- The same title on this device (or its USB storage) and on the network storage: the copy here is the one shown and
  played.
- The folder is now **tachyon-offline** everywhere (this device, USB storage, network storage); copies in the old
  "offline" folder are moved there by themselves and keep playing.
- Offline really is offline: the app starts without internet and plays every saved copy, whether the service's library
  is loaded or not.
- **Subtitles from the service** (Emby's own subtitle files) are saved with the copy and show offline like any other
  subtitle.
- Copies saved by an earlier version are updated the first time they play (Updating Copy · N%), then play as before;
  removing one removes its old files straight away.
- Each episode row has its own Offline button (TV: reachable with the remote; OK on the row still plays).
- Clean Up Storage also covers offline leftovers on this device and its USB storage: half-made files and what was already
  moved out of the old offline folder go at once; a saved copy is never removed by it (only Remove does). The network
  storage is never touched.
- Every device on the same network storage should be updated: one still on an earlier version doesn't see the copies
  moved into "tachyon-offline" until it is (nothing is lost).

### Owner Mode

- **Convert to Plain File** (Offline page row, movie page next to Offline, each episode row, and the series dock for every
  finished episode with one question): a finished copy becomes the provider's original video file in the same place —
  `{title}.{ext}`, episodes `{series title}/{series title}-S01E001.{ext}` (" (2)" when taken) — and leaves the Offline
  list. Android: a copy in the app's private storage goes to Download › Tachyon (Android 10+); on older Android it stays
  in Tachyon's storage and Clean Up Storage lists it (Converted Plain Files).
- Owner copies are now locked like everyone's (one file per copy); the title-page **Download** buttons are gone —
  Convert to Plain File replaces them. Downloads already queued still finish (Downloads page / Download Location stay).
- Convert to Plain File also writes the copy's saved service subtitles beside the video, as `{name}.{language}.srt`.
- Convert works on any copy on the network storage, whichever device saved it.

## 1.5.2

### Public

Everything in [release-notes.md](release-notes.md) `## 1.5.2`.

### Owner Mode

- **Accounts Information** in the Switch Service popup: every login of the service with what the player shows (status,
  Playing / Browsing / Next Play, streams in use / allowed, end date, when checked, why it would be picked), the
  service's summary and the last pick; refreshed every minute while open.
- Outside Owner Mode nothing touches an Additional Account after a revoke (the car, offline copies, a count round).
- The test setup (639EFE) keeps every login ever found, from the reports and the shared setups (Additional Accounts
  included).

### Friend Mode and up

- Network Storage stays Friend+ only (visible and used); a main device's share keeps syncing.

## 1.5.1

### Public

Everything in [release-notes.md](release-notes.md) `## 1.5.1`.

### Friend Mode and up — Offline viewing + Network Storage

- **Network storage set = only there**: while a network storage is set and on, offline copies go ONLY to it; when it
  can't be reached they wait for it (looked at every minute) and you're told — never this device. **Enable / Disable**
  beside Remove and Save & Test: disabled = as if none were set (this device or USB storage), its details kept.
- **Service Sync carries the network storage**: a device that syncs from a main device uses the main device's network
  storage by default, or its own (a switch over the Network Storage card and in Easy Settings — own not set = none in
  use). On top, **Synced From …** with the main device's code and **Sync Now**; below, the main device's settings read
  only (the password never shown). It's in every backup too, and an import part **Network Storage** (Merge keeps this
  device's own).
- **Series**: one **Offline** button — Save Offline? with the terms, then every episode goes on the queue.
- Offline checks run in the background and never hold the app (a slow share froze a Chromecast with Google TV); a check
  that fails means "not saved" and the title plays online.

## 1.5.0

### Public

Everything in [release-notes.md](release-notes.md) `## 1.5.0`.

### Friend Mode and up — Offline viewing

- **Shared copies on network storage**: a copy saved to the network storage plays on every Tachyon in the home — the
  same title is never saved twice (a copy another device saved is found and used, "Saved on Another Device"), and two
  devices never save it at once (a claim on the share). Copies on the storage are never counted in this device's 20.
- **The storage is the truth**: the Offline page reads the storage — copies other devices saved turn up by themselves,
  copies removed elsewhere go; network storage that doesn't answer shows "Network Storage Away" and keeps its copies.
- **Save for Offline** on a series: Save Whole Series / This Season (every episode not saved yet, in order).
- Offline page: Move Up / Move Down in the queue, waits explained (space, another device saving it, the network),
  **Details** = the title's saved page (plot, cast, poster) even when the provider no longer has it.
- Up to 20 copies per device; the "For Tachyon Only" terms explain where a copy plays.

### Owner Mode

- Owner Mode plain copies on the network storage are found by every device by their server folder and file name.

### Release

- The Android Auto packages are checked to be the universal APK / Play bundle with Android Auto on top, nothing else
  different.

## 1.4.9

### Public

Everything in [release-notes.md](release-notes.md) `## 1.4.9`.

### Owner Mode

- **All Accounts Full**: shown only when no other login has a single free stream (one login with one free is not
  full); a calm card that dims after 8 s, the header's count box turns red, and the other logins are looked at again
  one at a time — after 30 s, 1, 2 and 4 minutes, then every 5 minutes (never while paused, in the background or
  casting). Cleared the moment any login has room.
- Account Selection: each login's status follows its latest answer; the full card waits under the Account Selection
  box.
- Library fallback: when the Default has ended or is refused, the library loads through the added logins in turn; an
  added login in use is passed over only when its own account says it ended or is refused — an outage is reported as
  it is, never every login asked in turn.

### Android Auto (separate build, not in the store apps)

- `Tachyon-<v>-<b>-android-native-auto.apk` / `.aab`: the car screen (Automotive launcher → the car app), channel
  bars, posters sized as on the phone, All / Favorites / the phone's Group filter, offline copies on the phone played
  from the phone, and Music (Emby) with the car's media controls. Uploaded to the release folders only, never linked.

### Release

- Packages go up to Dropbox and Google Drive as each one is built, held unpublished until the release commits them.

## 1.4.8

### Public

Everything in [release-notes.md](release-notes.md) `## 1.4.8`.

### Owner Mode

- The account badge and its allowed count in the player show in Owner Mode only, and keep the count the app already
  holds instead of an empty box; a revoke while a read is out removes the badge at once.
- A service's expiry (Landing tiles, Settings → Services) with Additional Accounts = the farthest of every working login
  (none when one never ends), with the total allowed / occupied connections; each login's last answer is kept on the
  device so the cards show it at once after a start (no extra calls).
- The connections count badge stays (with its last count) when a login answers slowly once, instead of vanishing for
  minutes; a refused login is asked again next round.
- Player Options → Account Selection and Why This Account show their value at the row's end.

### Friend Mode

- Easy Settings (the phone page): a Friend key turns Friend Mode on and says so (it said "Key Not Accepted").

### Vega OS App

- Everything above that a TV has. Its `.vpkg` packages stay in the release's Dropbox folder only (VEGA_PUBLIC = false);
  one Amazon listing with the Fire OS app (package app.tachyon.android).

## 1.4.7

### Public

Everything in [release-notes.md](release-notes.md) `## 1.4.7`.

### Owner Mode

- Player Options → **Why This Account** (under Account Selection): why this play's login was chosen, in a few words
  (it had the most room, the only login, moved when the last one was full, you chose it…); it opens Account Selection.
- Each login's own live formats: a live channel played on an added login uses a format that login is allowed (its
  allowed_output_formats) — the Default's were used for every login before.

### Diagnostics

- The instance-info postbacks (Share Diagnostics) go from the start, Landing included: the daily one, a Landing visit
  and leaving Settings with a change — the 2nd and later ones in a session were dropped on the desktop.

### Vega OS App

- Same as Android for everything above that a TV has (subtitles' More, Emby Version + external subtitles, Browse By, the
  Guide filter, Why This Account, the live reconnect repeat trim in its relay, the live failure paths). Tonight's
  Vega fixes (2026-11-10): big libraries streamed into the pack (Zooomm 156k titles), the streamed refresh keeping every
  title, the background let-go (no more background-quota kills), Login Refused / Channel Refused, chunked live answers,
  friendly network wording, the Couldn't Load card. Left for 1.4.8: docs/RELEASE-1.4.7-WORKSHEET.md "1.4.8".
  Its `.vpkg` packages stay in the release's Dropbox folder only (VEGA_PUBLIC = false).

## 1.4.6

### Public

Everything in [release-notes.md](release-notes.md) `## 1.4.6`.

### Friend Mode

- **Network Storage** (Settings → Network Storage — was Owner-only as "Downloads"): a shared folder on the network (SMB:
  a NAS or a computer). When it answers as a save starts, offline copies go to its `offline` folder instead of the
  device (made for TVs and sticks with little room); else the device, as before. Its free space is checked like the
  device's (750 MB always left free). Copies there play over the home network, stay locked to the device that saved
  them, and Delete removes them from the storage. A copy whose storage is away says so; Play on its title then plays
  online.
- Offline cast from a phone keeps going with the screen off (its foreground service stays up for the whole cast).
- Desktop: offline copies now live in Downloads › Tachyon › offline (moved there once, at start-up).

### Owner Mode

- Owner downloads to network storage go to its `downloads` folder and stay there (deleted on the storage itself);
  the desktop's own default is Downloads › Tachyon › downloads (the save dialog starts there).
- Where every offline copy and download is (its path) is shown in Owner Mode only — the Offline page, Already
  Downloaded, the settings cards; no other mode sees a path.
- Desktop: network shares that require signed connections (Windows 11 24H2, many NAS boxes) now work — signing was
  never applied before; a share given without a folder no longer counts as reachable when its server is off.

### Vega OS App

- In the public notes. Its signed `.vpkg` packages are in the release's Dropbox folder only — for the Amazon Appstore
  upload by hand (never a latest folder, Drive, the site or a link: `VEGA_PUBLIC = false`).

## 1.4.5

### Public

Everything in [release-notes.md](release-notes.md) `## 1.4.5`.

### Friend Mode (new)

- A new mode between User and Admin: the friend key in About → It's Me! (and Easy Settings → Access on a TV). Its
  badge: a 3D volleyball, a yellow or a red cricket ball (spinning all round), two linked hearts or three smiling friends —
  the volleyball served, the cricket balls bowled, the hearts beating, the friends jumping together, changing into each other
  at random.
- **Offline viewing moves to Friend Mode and up** (was every user): Offline on a title's page and an episode's menu,
  the Offline page (side rail / nav, Landing card), the saving bar, Play and Cast from a saved copy, the manual's
  Offline Viewing article. A User sees none of it; dropping below Friend pauses saves under way.
- Offline copies: locked to the device (encrypted, play only in Tachyon) for Friends and Admins; up to 10 per device;
  ~750 MB kept free (never under 600 MB); the Not Enough Space box with the storage bar, also once a copy's real size is
  known; Agree terms card; delete asks (Delete picked, Cancel counts down); saved = a green check badge on the icon,
  saving = a meter; one-word Offline page buttons (Resume / Retry / Open).
- Saving uses the freshest account (Owner Additional Accounts) and closes the connection whatever happens.
- Phones: fixed — saves never started (the queue asked the Cast SDK off the main thread).
- Casting a saved copy from a phone or the desktop (served on the home network for that cast; made castable on Yes).
- The player while watching a saved copy: Offline Viewing on the link line, no provider connection and no internet at all
  (no account polls, no line checks; aeroplane mode plays and seeks on; an episode never rolls on to an online one),
  screenshots blocked for a locked copy (Android: black; Windows: the window left out of captures), the link line's bar
  sweeps in the accent while it reads from the device, Terminate. Title pages: Offline sits after Play / Resume (icon).

### Owner Mode

- Offline copies stay the plain original file (its own name and format, watchable outside Tachyon) with the path on
  the Offline page; screenshots aren't blocked for it.
- Downloads: to network storage when it is set up and answers (3 s), else the desktop's save dialog (Save As / a folder
  for a series) or the device's shared Download folder (TV / phone); too big → the Not Enough Space box; Cancel no
  longer presses itself after Start.
- Copy Stream URL: Owner Mode only now (it carries the login), and on TV / phones too.

### Admin Mode

- Everything of Friend Mode (the ladder).
