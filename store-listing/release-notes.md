# Release Notes

One section per version, `## <version>`, with two parts:

- `### What's New`: the Google Play notes (pasted into Amazon too). Never another platform's or store's app there
  (user, 2026-11-06: "don't want Google Play or Amazon to hold or deny the releases" — e.g. the Vega OS app goes in
  Details only). One `- ` line per change, written for people using the app, with short
  plain words and no internals. Google Play allows **500 characters** per language, bullets and line breaks
  included.
- `### Details`: the comprehensive notes. `####` headings per area, then as much as is useful.

`scripts/release.mjs` (`android` / `all`) writes two files into `release/<version>-<build>/`, from the section of the
version it releases:

- `release_notes.xml`: What's New in Play Console's form (`<en-AU>…</en-AU>`). Paste it into Play Console → the
  release → **Release notes**.
- `release_notes.md`: the comprehensive notes. It has What's New, the Details, every change since the previous
  release (from git), and the release's files.

Write the next version's section **before** running the release. With no section, both files are drafts made from
the commit titles, and the release prints a warning. By hand: `node scripts/release-notes.mjs [version] [--out <dir>]`.
See docs/RELEASING.md.

**Public only (user, 2026-11-03):** this file is for everyone (Google Play, the Amazon Appstore, the website, the
uploaded `release_notes.md`): it never mentions a mode's features (Friend / Admin / Owner) — not even that they exist.
Everything, those included, goes in [release-notes-full.md](release-notes-full.md) (written into the release folder as
`release_notes-full.md`, never uploaded).

## 1.6.3

### What's New

- Picture in Picture (turn it on in Settings): watch two services at once, swap them, move and size the small one
- The player's Playback menu now holds all of Settings, the picture playing on
- Leaving the player switches the picture off like an old TV
- Clear words when a login has expired, a channel isn't in your plan or its server is down
- Movies on computers no longer reconnect every few minutes
- Fresh Hologram shows

### Details

#### Picture in Picture
- Picking something from another service while one plays offers to show it in a small box over the picture (Settings →
  Playback → Picture in Picture → Offer Picture in Picture — off until you turn it on). Each service keeps one
  connection.
- With both up, a double OK (computers: V or a click) selects the main or the small view: it takes the sound, OK opens
  its controls, and the next pick plays there. A pick from the other view's service makes the views change places.
- Swap Views (also a held OK), Close, and a Picture in Picture menu: Position, Size, Move (glide it anywhere with the
  arrows or drag it), See-Through, Frame, Frame Thickness (Default, Thin, Thinner), Shadow and Sound Mix — all
  remembered. Each view keeps its own volume and its own Pause.
- Closing fades the box away smoothly; exiting the big view lets the small one grow into its place.
- Back with the controls up hides them first instead of asking to exit; Back while a channel list is still opening
  cancels it.

#### Player
- The gear (Playback) menu ends with Settings: every setting as the player's own menus and switches, the picture
  playing on. Settings that need the whole screen open over the picture and come back to the menu.
- Leaving the player switches the picture off like an old TV, and the page behind fades in from the edges.
- Every channel wheel shows the same square logo tiles, coloured by the logo's own card.
- A quick OK then an arrow moves straight through the controls.

#### Live TV
- An expired or turned-off login says so, at sign-in and when a channel won't start.
- A channel your plan doesn't include says Channel Not Included at once, instead of reconnecting.
- A channel whose server answers with errors on every try for a minute stops and says the server is down, instead of
  spinning for ever.
- A provider that stops sending shows Not Sending, with Reconnect; a racing channel clock no longer blames the
  provider as slow.
- Android: a picture that never appears on the hardware decoder (some interlaced channels) is retried quietly, then
  plays with sound and a note suggesting the Software decoder.
- Android: homes with broken IPv6 connect at once.
- Computers: a channel the provider refuses says Login Refused.

#### Movies and Series
- Computers: converted movies (MKV and others) no longer stall and reconnect every few minutes, and ride out a short
  pause from the provider.
- Android: opening a title from a very large library no longer freezes the screen; the TV Guide waits for the library
  on small-memory devices.

#### Hologram
- 147 of the scene looks were redrawn so the disc grows out of the scene, and every show has new ways in and out.

#### Tachyon Lens
- Record (MP4), auto-saved Snapshots, Continuous Shots and a Sound Mix (microphone + levels). Closing while recording
  asks first, and a recording cut short by a crash is recovered. Files go to Videos and Pictures.

#### And
- Try Open Live TV: Free TV now has its own lists for Kazakhstan, Kenya, Lebanon, Mongolia, Nigeria and Turkmenistan.
- The Fire TV app (Vega OS) gets the player's Settings menu, the old-TV switch-off, the new Hologram shows and the
  clearer login words. Picture in Picture comes to it later.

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
- Easy Settings: the TV now shows that a phone is connected on every code.

## 1.5.9

### What's New

- Continue Watching starts at once: the part around where you stopped stays on your device
- Resume a Little Earlier: come back up to 60 s before where you left off (10 s by default)
- Continue Watching Cards: Last Frame Only, Last Frame + Poster or Wide Poster
- 175 Tachyon Hologram looks, each shown before any repeats
- Fixes for TV volume over HDMI and for TV boxes

### Details

#### Continue Watching
- A movie or episode you leave part-way keeps what was buffered around that point — about 90 seconds before and 3
  minutes after, sized by the title itself — so Resume starts straight away, a little earlier too. It goes when you
  finish the title, start it again, or it leaves Continue Watching (30 days at most), and it is the last thing cleared
  when space runs short.
- **Continue Watching Cards** (Settings) — three looks: **Last Frame Only** (the frame where you stopped,
  faded — the default), **Last Frame + Poster** (the small poster over it) or **Wide Poster**.
- **Resume a Little Earlier** (Settings): Exact Point, 5, 10 (default), 15, 20, 30, 45 or 60 seconds before
  where you paused or left, never before the start. The time shown is always the exact point.

#### Tachyon Hologram
- 175 looks (was 20): technology, space and aerospace, electronics, sport and more. Every look shows before any repeats,
  remembered on the device even after a restart, and never the same look twice in a row.
- Turned off, it still shows now and then: 5 minutes into playing, then every 50 minutes.

#### Smoother Playback on Computers
- How far ahead a movie is read into memory follows the computer's memory: more on a roomy computer, less on a small
  one (whose skips back come from the copy on disk).

#### TV Boxes
- A TV whose volume is set on the TV over HDMI is no longer left one step quieter each time the player opens.
- The TV's sound is let go while Tachyon is in the background, so the TV's own apps aren't kept silent.

## 1.5.8

### What's New

- Tachyon opens again after it was left in the background, with no need to force stop it
- A channel's volume and audio / subtitle choices stay when your provider renumbers its channels
- Refresh Library asks first when the library was updated in the last 3 hours; automatic updates stay at once a week
- Problem reports are sent even when the player was left in the background
- Fixes for TV boxes

### Details

#### Opening Tachyon Again
- Back from the TV's home screen or another app, Tachyon could stay closed until it was force stopped. It now notices
  when it is stuck and restarts by itself in a few seconds, back on the channel you were watching, and sends a report
  that names the cause.
- Desktop: a window whose page stopped answering starts its page again when you bring the window back.

#### Volume and Choices Follow Your Channels
- Some providers give their channels new numbers from time to time. Favourites and history already followed them; now a
  channel's own volume, its audio, subtitle and picture-size picks and its other choices do too, instead of starting
  again at 50 %.
- Live TV's Recently Watched keeps each channel's time after a renumber.

#### Library Updates
- A library is updated by itself only when its last update — automatic or yours — is a week old, however the app gets
  back to it (switching services, coming back from the background).
- Refresh Library within 3 hours of the last update asks first: **Refresh** updates it again, **Continue** (chosen by
  itself after a few seconds) keeps it as it is. Easy Settings' Refresh Libraries asks on the TV.

#### Problem Reports
- A player waiting in the background no longer holds the viewing journal and problem reports back.

#### Fire TV (Vega OS)
- The same library update rules and the Refresh Library question; reports sent when the app goes to the background.

## 1.5.7

### What's New

- Channel logos show at once in the player's channel list
- Service tiles count each title once, not every language or quality copy
- A title with no poster borrows one from another copy, and provider names are tidier
- Your library is kept per server: changing account or device never loads it again
- Playlists with relative links now play
- Fixes for problem reports and for TV boxes

### Details

#### Player
- The channel list (and every other wheel) shows its logos straight away: they come from the pictures the app already has, and the channels around the one playing are ready before the list opens — nothing extra is downloaded while you watch.
- A title's copies list the one you played first, then the others in your audio-language order.
- Closing a box from the player bar brings the focus straight back to that button.
- A problem report no longer says a title was stuck when it was only paused after a skip.

#### Libraries
- The numbers on a service's tile count each title once — a channel in SD, HD and FHD counts as one, a film in several languages as one. Shown after the library's next refresh.
- One library per server address, shared by every account and device on it: switching never re-fetches it.
- Movies and channels with no artwork take it from another copy of the same title; provider titles are tidied (file names, broken accents, extra spaces).
- M3U playlists whose links are relative to the playlist now play.

#### How To → Try Open Live TV
- Xumo, LG Channels, Vizio WatchFree+, Local Now and Distro TV are gone: the site that listed them has stopped answering.

#### Tachyon Lens (desktop)
- The top and bottom bars hide half a second after the mouse leaves the window.

## 1.5.6

### What's New

- Steady Start: movies and episodes wait a few seconds for a steady stream, then play without stops (Settings → Playback)
- The player's wheels follow the page you browse: a channel opens the Live TV page's list, a movie the Movies page
- Reporting a problem sends only when something went wrong, and a report that couldn't go out is kept and sent later
- Closing a box keeps the button you opened it from; hold Pin Stream Info to unpin
- Fixes for TV boxes with very large libraries

### Details

#### Steady Start (Movies & Series)

- New in Settings → Playback, on by default: **Steady Start for Movies & Series**. The first start of a movie or an
  episode (a resume too) waits until about 30 seconds are buffered ahead AND the provider sends faster than the title
  plays — then it starts at once. A card says how far it is ("Getting a Steady Stream").
- It never waits for ever: a fast provider starts in a few seconds; a slow one starts after 20 seconds at most (up to 30
  while the provider keeps up and the buffer is nearly there).
- Only that first start waits: a skip, a reconnect and a Catch-Up programme start as before; live channels are untouched.
  Turned off, the start is exactly as before.
- The same on TV boxes, phones and the computer app.

#### Player wheels

- Hold Back on a channel: the list is the Live TV page as you have it filtered — from Home, Search, the TV Guide or a
  title page too. A movie opens the Movies page's wheel (the one playing first when the filter doesn't hold it); an
  episode its series' episodes. The levels and the way back stay as they were.

#### Reporting a problem

- OK on what is already playing sends a report only when something went wrong in this play; otherwise the wheel just
  closes. While it sends, the wheel holds with a small animation, then a tick.
- A report that couldn't be sent (no internet, the server busy) is kept and the play's report goes on into it — it goes
  out later, never lost. Clean Up Storage never deletes a report that wasn't sent yet.
- The once-a-day tasks (sending reports, the automatic clean-up) now run together once a day, in the background.

#### Player controls

- Closing a box or a wheel opened from a button on the player's bar puts you back on that button (it used to go back to
  the first one). TV boxes, phones, the computer app.
- Hold OK (or Enter, or right-click) on **Pin Stream Info** to unpin it at once.

#### Fixes

- TV boxes with a very large library (tens of thousands of movies): the app could close at start, or stop responding
  when coming back to it from another app. Both fixed.
- Privacy: the About page says plainly that problem and crash reports are always sent.
- Try Open Live TV: Tubi is gone from Free Ad-Supported Channels — its list was taken down by the project that made it.

## 1.5.5

### What's New

- Report a problem in one press: hold Back, then OK on what is already playing — it keeps playing and the report is sent
- Live channels with a damaged stretch of picture come back in about a second instead of reconnecting
- Fixes across the player

### Details

#### Report a problem

- Something wrong with what you're watching? Hold Back to open the wheel, then press OK on the channel, episode or movie
  that is already playing. It keeps playing, and a report of this play is sent straight away (when Share Diagnostics is
  on), with a short "Issue Report Sent — Thank You". Back, picking something else or letting the wheel close sends nothing.
- The same in the TV, phone and computer apps; the controls pages list it.

#### Live TV

- TV boxes and phones: a live channel whose stream carries a damaged piece of picture data used to stop and reconnect,
  over and over. Tachyon now skips the damaged piece and carries on on the same connection, so the picture comes back
  at the next full frame, about a second later.

## 1.5.4

### What's New

- Wheels: picking the kind you came from (Live TV, Movies, Series) goes back to the wheel you started on — Back then closes it
- Sound Level now changes the sound at once, even while something plays, and on Dolby channels too
- Phones: the side menu's service list holds Add Shortcut
- Clean Up Storage never slows the app while it works
- Fixes across the player and the library

### Details

#### Player wheels

- Holding Back on a channel opens its channel list; holding Back again opens Watch Something Else (Live TV · Movies ·
  Series). Picking **Live TV** there now goes back to the SAME channel list you started from — never a second, different
  list — and Back then closes the wheels. The same for every kind: Movies goes back to the movies wheel of the movie
  playing, Series to the Series wheel, and the series that is playing goes back to its own episodes.
- A kind you did not come from still opens its own wheel, and Back walks back the way you came.
- Browsing another service on the Services wheel still shows that service's own lists.

#### Sound

- **Sound Level** (Settings → Playback, also on Easy Settings) changes the sound at once — even while a channel or title
  plays (it used to wait for the next play).
- On TV boxes that pass Dolby sound straight to the TV or an AV receiver, a Sound Level above or below 0 dB now reaches
  those channels too (the sound is decoded in Tachyon for it); at 0 dB and 100 % the sound still goes to the TV untouched,
  so surround stays as it was.
- At 100 %, Tachyon plays at the broadcast standard level, which is quieter than most streaming apps — Sound Level +6 or
  +9 dB matches them.

#### Phones

- The side menu's service list (tap the service) now holds **Add Shortcut** under the services, as the TV's Switch Service.

#### Storage

- Clean Up Storage (and its automatic run every 10 days) works in the background without holding the app — a large
  clean-up used to freeze the computer app's window for a while.

## 1.5.3

### What's New

- Search finds actors and directors: type part of a name, in any order, to see their movies and series
- Casting tells you when a channel's sound may not play on your TV, with Try on the TV Anyway
- A channel slow to start on the TV gets a full minute, then plays here
- Tachyon Hologram comes back after 2, 2, 4, 6, 10, 16 and 26 minutes; the minutes under it are now a setting
- Movies and episodes start faster when played again
- Fixes across casting and Tachyon Lens

### Details

#### Search by cast

- Search also looks for people: type at least four letters of an actor's or director's name — part of it ("Amitab"),
  surname first ("Bachchan Amitabh"), any spacing or accents — and a **With <name>** row shows them and their movies and
  series in your services. Tap their photo for their page. Titles that match the words still show as before.
- From TMDB, with Wikipedia as the fallback; off with Settings → Look Up Cast & Crew Online.
- People pages: names Wikipedia keeps in more than one language are found again (some directors showed no films).

#### Casting

- A channel the TV accepts but never starts gets up to 60 seconds, then plays on this device with the reason.
- The channel's sound counts: Dolby sound "may not play" on your TV (Try on the TV Anyway, also before a TV is
  connected); DTS, TrueHD, MP2 and AC-4 sound aren't sent.
- A channel the TV refused is skipped for a day (was a week), and only when the TV played something else fine shortly
  before — a TV that was failing on everything no longer blocks channels.
- Try on the TV Anyway is used up when it fails again (it asks again next time).
- Handing a title back from the TV waits a little longer, so one-connection services don't refuse this device.
- The casting bar drops a title the TV let go of.

#### Tachyon Hologram

- Gaps: 0, 2, 2, 4, 6, 10, 16 and 26 minutes, then every 26.
- New setting **Show Minutes Under the Hologram** (off by default): the small minutes line under each hologram.

#### Playback

- **Refresh Stream** (Player Options; R on a keyboard) now works like closing the player and starting the channel or title
  again, without leaving it: a fresh connection to the service, and the Tachyon Hologram starts its count again.
- Emby movies and episodes played again start from what this device kept of them, like every other service.
- A title left part-way keeps what was stored around where you stopped for 30 days, so Resume starts at once; starting it
  from the beginning lets that go straight away.
- 4K movies on Android keep less of what has already played in memory, so what plays next always has room.
- A title that changes on the service while it plays opens again from where you were, instead of stopping.

#### Clean Up Storage

- Settings → Data (Data & Storage on computers) → **Clean Up Storage** checks what Tachyon no longer uses on this device —
  temporary files, files from older versions, logs and reports older than 10 days — lists each kind with its size, and
  removes them when you say so.
- It also runs by itself when the app starts, if it hasn't run in the last 10 days; a small card in the corner shows it
  working and what it cleared.
- Subtitles fetched for a title are kept for 30 days after you last watched it, then cleared.

#### Tachyon Lens

- A little more room under source names and in the source picker.

## 1.5.2

### What's New

- Watching? A Services wheel above Live TV, Movies and Series lets you switch service right there
- Hold OK on a series in the wheel to play it; a short press shows its episodes
- Your line speed shows the real figure again
- Subtitles look the same size on every screen and window
- More stable 4K channels, smoother next episodes and faster starts on small boxes
- Casting keeps going after a channel the TV can't play
- Fixes across the player, wheels and reports

### Details

#### Player and wheels

- **Services wheel**: hold Back past Live TV · Movies · Series for the Services wheel (each service in its colour, All
  Services with the merged mark); a pick on another service closes the stream playing first, then opens the new one
  with a black player screen meanwhile. Sections with nothing to show are dimmed ("Nothing Here").
- Each wheel lists exactly what its page shows (filter and sort); an empty filter falls back to All.
- **Series**: a short OK / click / tap opens its episodes on the one to continue; held, it plays straight away.
- The bar's wheel button is always there (Channel List / Episodes / Movies); pressed again it goes up a level — phones
  get an Up button on every wheel. **Remember My Place in the Wheels** (Settings → Playback, off by default).
- The wheel gone with nothing played puts the service you were on back in view.
- The next episode in the same player starts clean (its own picture, subtitles and sound picks).

#### Streaming

- 4K / HEVC channels that send their picture late no longer go sound-only.
- Small boxes size their buffers after clearing memory (bigger buffers again).
- Emby: no line test before a channel starts; the line is measured less often.
- Desktop: a reconnect no longer stretches the stall limit.

#### Casting

- With a TV connected, the player's Cast button sends what plays to it; after a channel the TV refused, the next one
  still goes to the TV ("Try on the TV Anyway"). A replaced title never counts as refused; the TV's stream stops before
  the phone's opens.

#### Subtitles

- One size rule in every app (the player's shorter side): the desktop follows its window and the mini player; the gap
  above the controls is the same everywhere; Fire TV draws the chosen font.

#### Line speed

- Your Line uses smaller pieces from the speed server (it was being refused and showed a flat 96 Mb/s); a refusal
  keeps the last real figure.

#### Fixes

- Issue and crash reports never get stuck behind one the server refuses; watch times are exact (clock changes,
  screen-off sound, closing the app).
- The Landing backdrop is back to its original look.

## 1.5.1

### What's New

- Hold Back on a wheel while watching to go up: Live TV, Movies and Series, and a pick plays right there
- The next episode starts in the same player, on the same login
- Watched it before? Resume or Start Again
- Channels play at the app's own volume on more TVs, and Dolby channels never go silent
- Smoother picture on 4K TVs
- The update window fits every screen
- Fixes for a freeze and a crash on some TVs

### Details

#### Player

- **Nested wheels**: hold Back (Esc on a computer) on the channel list, the episodes or the movies wheel to go up a
  level — episodes → the series → **Watch Something Else** (Live TV · Movies · Series, with their icons and counts); a
  short Back goes back the way you came. A pick plays in this player, on the same connection and login: a series
  starts the episode you're on (else its first), and anything watched before asks **Resume or Start Again?** (Start
  Again on the left; Resume counts down and starts by itself). Phones and the mouse: an **Up** button on the wheel.
- Live TV ↔ movies and series switch inside the same player — the controls change to what plays, nothing closes.
- The next episode (the wheel, ⏮ ⏭, Up Next) starts in the same player with no new account check.
- Sound: on TVs that send Dolby to the amplifier, Tachyon's own volume works on every channel again (it stopped after
  the first two); a Dolby track this TV can't decode plays at the TV's volume instead of in silence.
- The Tachyon Hologram waits while the episodes / movies wheel is open (desktop).

#### Look

- The Landing's film grain is made to survive a 4K TV's upscaling (no colour rings).
- The update window keeps one size in every state and never scrolls — a small screen draws it smaller.

#### Fixes

- A crash on Android 14 when going from a series to a TV channel.
- "Sync Subtitle Services Too?" no longer asks again at every start after Use Main Device's.
- A Dolby channel this TV can't decode says so once, not again at every reconnect.
- Backups and Settings exports carry more of your setup.

## 1.5.0

### What's New

- Turn through a series' episodes or a page's movies in a wheel while watching
- Previous and next episode buttons, and Up Next near an episode's end
- TV Guide search finds titles and descriptions however the words are typed
- Live TV search shows matches from the TV Guide too
- Emby pictures your device can't decode are converted by the server
- Slow providers start playing sooner
- Fixes for channels that are gone and for pauses as a play opens

### Details

#### Watching

- **Episodes wheel**: while an episode plays, hold Back (TV), tap the title (phones) or press Episodes in the controls
  to turn through the series' episodes; each row shows the episode's own name, not the series' name repeated.
- **Movies wheel**: a movie started from a page or row (a category, Home, Search, Favorites, More Like This, a person's
  films) turns through every movie of that page.
- **⏮ ⏭** in the centre controls play the previous / next episode after a quick "Play the Next Episode?" question.
- **Up Next**: in an episode's last minute (20 seconds on a short one), a card shows the next episode — Play Now, or
  Cancel so nothing starts by itself at the end. With Autoplay Next on, it counts down and plays on.
- **Phones — sound with the screen off** is now two switches in Settings → Playback, both off by default: Keep Playing
  Sound (the same stream, only the picture rests) and Use a Lighter Stream (a lighter stream while the screen is off,
  changed over from what's already loaded so the sound never stops).
- Desktop: **Sound Only When Minimised** (Settings → Playback) keeps the sound going with the window minimised, without
  decoding the picture.

#### Search

- **TV Guide search**: upper / lower case and punctuation don't matter ("one day", "One-Day" and "One_Day" find the
  same), programme titles and descriptions are both read, from 2 hours ago to 6 hours ahead, closest words and soonest
  first.
- **Live TV search** shows a "From the TV Guide" row: channels whose guide matches your words.

#### Emby

- A 10-bit picture (HEVC, VP9 or AV1) your device can't decode is converted by the Emby server instead of failing.
- Auto quality measures your line now and then and asks Emby for a picture that fits it.

#### Fixes

- A slow provider's first refill plays on after 20 seconds with 10 seconds in hand, instead of waiting it out; Buffer
  Ahead ends early once the provider speeds up.
- A channel that never played and whose server refuses a secure connection, or whose playlist is gone, is tried once
  more and then says so, instead of retrying again and again.
- Google TV Streamer: no more "isn't responding" as a play opens with a big library.
- Tachyon's own volume works on live Dolby channels.
- Smoother colour gradients on big TVs (no banding rings).
- Vega OS: the episodes and movies wheels, ⏮ ⏭ and Up Next; Emby picks the right formats from the first play.
- Tachyon Lens (the separate viewer app) updates itself with Update Now.

## 1.4.9

### What's New

- Search finds channels by what's on the TV Guide now and soon
- Search shows the closest matches to your words first
- Browse By finds more regions and genres in provider names
- Keep listening with the screen off on phones
- Hide the picture to listen only, using far less data
- Save offline to a USB drive, removable or set up as storage
- Held skip presses speed up through long jumps
- Fixes for offline copies and playback

### Details

#### Search

- **TV Guide search**: after the channels whose name matches, Search lists the channels whose guide has your words
  in what's on now (even if it began earlier) or in what starts up to 3 hours after it ends. Each card shows the
  programme that matched, with its start time when it is still to come. From three letters, in every app.
- **Closest matches first**: a title that is exactly what you typed comes first, then titles starting with your words
  in that order, then those with the words in order later on, then those with every word in any order. "One Day"
  comes before "Day One" when you search "one day". A leading "The", tags like HD or (EN), punctuation and the word
  you are still typing don't count against a title, and a year you add ("matrix 1999") matches the year.

#### Browsing

- **Browse By → Regions** understands the three-letter country codes providers use ("IND Movies", "PAK | News",
  "GBR Sports") and an "INT-" (international) prefix, so a country's channels, movies and series are all found.
- **Browse By → Genres** understands short and misspelt words ("Ent", "Doc", "Documentry") and adds Adventure and
  Holiday; "Apple Original" is found under Apple TV+.

#### Watching

- **Keep Playing Sound With the Screen Off** (phones, Settings → Playback): a channel or movie goes on as sound when
  the screen turns off, with lock-screen controls; the picture comes back when you unlock.
- **Hide the Picture (Sound Only)** in Player Options: the picture stops decoding and, where the stream allows, a
  lighter stream is used while it's hidden (Emby: a sound-only stream; adaptive streams: their lowest quality), so
  listening uses far less data. The full picture returns with one press.
- Skip ⏪ / ⏩ pressed again and again speeds up: 10 s steps, then 30 s, 60 s and 120 s, still one jump for the
  provider.
- **Tachyon Hologram**: after 21 minutes the gaps between shows grow in 21-minute steps.

#### Offline

- **USB drives**: a USB drive set up as removable storage or as device storage can hold offline copies; when the drive
  hasn't the room, a copy goes to the device instead. Taking the drive out mid-play says so and keeps your place.
- Offline lists, settings and play never wait on a sleeping USB disk.

#### Fixes

- A movie's recent buffer stays within the free space Tachyon always keeps.
- An offline copy that is incomplete or damaged says so ("Can't Play This Offline Copy") instead of reconnecting.
- Desktop: a live HLS channel with Dolby (AC-3) sound or HEVC video the browser can't play goes through Tachyon's
  converter at once instead of retrying.
- Vega OS: a live HLS channel the box can't decode moves to its next source or says so, instead of retrying.

## 1.4.8

### What's New

- Put a service's Live TV, Movies or Series on your home screen
- Switch service right from a page's header
- Stream Info shows where the server is and your route to it
- A channel that sends no picture plays its sound and says so
- Removing a service clears its favorites and history too
- 12 new Tachyon Hologram looks, 20 in all
- Fixes for empty Group filters, Stop Update and slow starts

### Details

#### Watching

- A live channel that declares a picture but only ever sends sound now plays its sound, with a **Sound Only** card
  (it stayed black and silent before).
- A movie slow to start shows **Slow Start** only after 20 seconds: providers often need that long to connect and
  buffer, so a normal start shows just the spinner.
- **Stream Info**: the Provider figure shows the server's country, and the Line figure takes turns with the speed of
  your route towards it. Measured again only while a stream struggles, from public test servers, never your provider.
- A Start Over that reaches the live edge goes back to the channel live.
- On TVs and phones, a notice card moves aside while Player Options is open.
- The Tachyon Hologram's count starts again with each new channel or title.
- **Tachyon Hologram**: 12 new looks (20 in all), and the gaps between shows stop growing at 21 minutes.
- Desktop: a channel that moves on to its next source keeps its sound (a Dolby channel could go silent after a
  failover).
- A stream that arrives but can't be read or decoded says **Can't Read This Stream** / **Can't Decode This Channel**
  instead of retrying for ever.

#### Browsing

- **Add to Home Screen** (TVs: the Tachyon row on the home screen; phones: a pinned shortcut): Live TV, Movies, Series
  or a service's Home, opening straight there.
- The service name in a page's header switches service, and you stay on the same page.
- A Group filter with nothing of the service in view goes back to All at once (it could get stuck on an empty Group).
- Favorites added or removed from a card say so.
- Live TV, Movies and Series open on Recently Watched / Continue Watching when it is there.

#### Services and Settings

- **Remove Service** clears that service's favorites, watch history, watched marks, recent channels and remembered
  categories; Clear Watch History and Clear Cache also tidy what earlier versions left of removed services.
- Switching Settings → Services between your main device's setup and this device's no longer costs the synced
  services their stored library or history.
- **Stop Update** goes back to the stored library at once.
- Read-only Settings cards can be reached with a remote, so long pages scroll to them.
- About and Privacy say exactly what stays on your device and what the diagnostics report holds.

#### Fixes

- A refreshed library's pages show its new lists straight away (an old count could stay).
- Search no longer says **No Results** while a big library is still being read back after a start.
- Desktop: the title bar shows this device's short id (as on the Landing screen), Tachyon Lens too.
- Desktop: a movie or episode file's own subtitles (MKV) are listed and shown.
- Android: Update Now isn't offered when this copy came from an app store (no download that can't install), and a
  finished download is never fetched twice.
- Android TV: the ⏪ / ⏩ buttons show their arrows again.

#### Vega OS (Fire TV)

- Dolby (AC-3 / E-AC-3) channels play on any sound output: through to a TV or home theatre that takes Dolby, else with
  their other sound (or the picture alone) and a notice.
- A file's own audio and subtitle tracks can be picked, also in offline copies.
- **Buffer Ahead** for slow providers, the live **Slow Provider** card, Skip Intro, Picture Size, Sound Only and the
  Stream Info line, as on Android.
- Language names in the track lists read in full ("English", not "EN").
- Home during a play no longer closes Tachyon: the stream is let go at once and picks up where it was on return.
- Movies and Series opened from the menu land on Continue Watching, not the sort bar.

#### Diagnostics

- With Share Diagnostics on, a play that never manages to play sends a short sample of the stream with its report, so
  more formats can be supported.
- Playback issue reports carry the stream's tags (format, codecs) and a separate kind for a play with no sound.

## 1.4.7

### What's New

- Tachyon Hologram: a see-through 3D disc drifts by now and then while you watch (Settings)
- Subtitles: the best one per language first, every other one under More
- Emby: pick a title's version; its external subtitles show on TVs and phones
- Browse By (languages, regions, genres) in the Filters on TVs and phones
- A live channel that reconnects no longer replays what you just saw
- The TV Guide opened from the player keeps your Live TV filter

### Details

#### Watching

- **Tachyon Hologram** (Settings, on by default): during pure watching a see-through 3D disc slides in at the right for
  a few seconds now and then — never over menus, questions or the controls. Turn it off in Settings.
- A live channel that drops and reconnects no longer plays again the seconds you already saw: the picture picks up just
  after where it left off.
- A channel whose provider restarts it (half a minute of silence) is waited for instead of being given up on.
- A live channel the provider cuts off mid-stream carries on in the same picture; a refused re-ask is asked again
  quietly for a few seconds while what's buffered plays, instead of a "connection limit" message.
- A live link that is really an HLS playlist plays as HLS straight away.
- A channel refused on every try says the subscription may have expired or the login changed, instead of asking for ever.
- Skipping back or forward inside what's already loaded keeps the buffer (no reload, no flicker on the bar).
- CH+ / CH− on a remote: next / previous channel. Terminate from the player goes straight to a black "Closing
  Tachyon…" screen.
- Desktop: a movie whose file is cut into thousands of small pieces starts at once (it never started before).

#### Subtitles

- The Subtitles lists (in the player and on a title's page) show the best subtitle per language — full subtitles before
  forced or SDH ones — from the title itself and from your subtitle services; every other one is one press away under
  **More**. Repeats are gone.
- Emby: subtitles kept beside the file on the server (external ones), and those of a converted stream, now show on TVs
  and phones; a subtitle picked on the title page plays exactly that one (not just one of its language).

#### Emby

- A title the server has in several versions (4K / 1080p, cuts) shows **Version** on its page on TVs and phones, as on
  the desktop; the version picked is the one that plays.

#### Browsing

- **Browse By** in the Filters on TVs and phones: languages, regions, platforms, genres and more, read from your
  providers' category names (the desktop had it already).
- Opening the TV Guide from the player shows every channel for that visit only — your Live TV filter is back next time.
- Home's cards follow Poster Size in every app.
- A saved library that can't be read says **Couldn't Load Your Library** with Retry — never an empty library.

#### Fixes

- A movie whose file changed on the provider while it played starts over at once instead of retrying.
- The in-app manual's Android notes match the Android app.
- Mac: when macOS keeps Tachyon off the local network, Cast To says where to switch it on.
- Network Storage: a share whose guest account is off says the login was refused.
- Network errors are worded plainly ("Network request failed" no more).
- Tachyon Lens: a capture card's colour bars show as **No Signal From the Source**.

#### Vega OS (Fire TV)

- Very big libraries (150 000+ titles) load and refresh smoothly.
- Tachyon lets go of memory in the background, so Fire TV no longer closes it — you come back where you were.
- Live channels sent in chunks play; refused channels stop asking after a few tries; a live channel cut off carries on.

#### Diagnostics

- With Share Diagnostics on, Tachyon also sends the developer, sealed: a report when a play has a problem (the service,
  the channel or title and what happened), a crash report after a crash, and a journal of what was watched and searched.

## 1.4.6

### What's New

- Tablets: upright like a phone, on its side like the TV app
- Subtitle sizes in 9 named steps, right on every screen
- Filters, sorts and layouts stay after updates and restarts
- Poster Size: Small, Small Plus, Medium and Large
- Big Emby movie libraries load on slow servers
- Updates are checked with the store the app came from
- A paused video lets the screen sleep
- A cleaner Amazon Appstore version for Fire devices

### Details

#### Fire TV on Vega OS

- Tachyon now comes for the newest Fire TV devices running Vega OS, through the Amazon Appstore: the TV app's screens
  and player — Landing, Home, Live TV with its layouts, Movies, Series, the Guide, Search, Favorites, title pages,
  Settings (with Easy Settings from your phone), subtitles and Stream Info.

#### Tablets and Phones

- Tablets turn freely: upright they use the phone layout, turned on their side the TV app's layout, by touch. The player
  always plays in landscape.
- Subtitles keep the same size on a tablet however it is held, and follow a tablet's screen, not the picture.
- Logins are typed exactly as written: no autocorrect or capitals added.

#### Browsing

- The category, sort and layout you picked on each page stay through updates, restarts, the app being closed and the
  device being switched off.
- Poster Size has four steps — Small, Small Plus, Medium and Large — each its own grid.
- The player's channel list stays in place while ▲ / ▼ is held.

#### Libraries

- Big Emby movie libraries on slow servers load in smaller pages instead of failing; when part of a library still
  can't load, the app says so with a Refresh button — never an empty page.
- A library refresh where the server misses one list keeps what you had, every time.
- A server address pasted over the example is saved clean.

#### Subtitles

- Text Size is nine named steps, the same in every app, sized by the screen.

#### Playback

- Pausing lets the device's screen saver come on; playing keeps the screen on as before.

#### Updates and Stores

- The update check asks the store the app was installed from (Google Play, the Amazon Appstore), else the website.
- The Amazon Appstore version for Fire devices is built without Google Play services or any ad, analytics or
  advertising-id library.
- A short download link: gmpatel.github.io/tachyon/apk.

## 1.4.5

### What's New

- Title pages: one clean row of icons in every app, with Play and Resume up front
- Resume asks: carry on, or start again
- A series keeps the audio language you picked for its next episodes
- Track lists show languages instead of uploaders' names
- Smoother starts: a short wait instead of an early stop
- Continue Watching shows a frame from where you stopped
- The app opens and browses without internet
- Fixes for Fire TV and for leaving the app completely

### Details

#### Title Pages

- One order in every app: Play / Resume, Cast, Favorite, Watched, Trailer (now on TV and phones too), Shuffle for
  series (now on phones and TV too), then Audio and Subtitles.
- Play and Resume are icons; Resume shows how far you watched as a ring. Pressing Resume asks **Continue Watching?** —
  Start Again, or Resume (it carries on by itself after a few seconds).
- Series: mark the next episode as watched from the title's row. The year shown is the title's own.

#### Audio and Subtitles

- The language you switch to on a series is that series' language from then on: each next episode tries it first,
  then your Audio Languages (now in Settings on the desktop too), then the file's default.
- A track's own title that is only a website stamp is ignored: the list shows the language.
- The desktop remembers a title's audio tracks once played, as the TV and phone do.

#### Playback

- The first stop right after a title starts is now a short, quiet wait; the Slow Provider card shows only when the
  provider really is slow.

#### Everywhere

- Continue Watching: wide pictures — a frame from where you stopped (Settings → Appearance, on by default).
- With no internet the app opens, browses the libraries kept on the device and says so when something can't play.
- Fixed: a crash on some Fire TV boxes when opening Movies; the title page flickering on the desktop.
- Desktop: closing the window quits the app on every system (the Mac too).

## 1.4.4

### What's New

- Big libraries open faster and use far less memory: titles stay on disk and load as you move
- Continuous Scrolling: one long page on Movies, Series and Live TV
- Movies: skipping back, and Resume after Exit, start at once from what was already downloaded
- Filters and sort are remembered per page and service again
- One icon set in every app, and sharper player question buttons on TV

### Details

#### Libraries (Windows, Mac, Linux, Android TV and phones)

- A library is kept on disk in one packed file, and only what is on screen is read from it: pages, Home rows, Search,
  Browse By, Recently Watched and programme search all answer from it. On a Fire TV class box a 100 000-title library
  takes about half the memory it did.
- **Continuous Scrolling** (Settings → Appearance, on by default): Movies, Series and Live TV are one long page that
  loads as you move. Turn it off for the pages of 100.
- Search shows the best matches first. Search and Home's rows show up to 60 titles. A search inside a filter shows the
  filter's matches first, then "More in Movies" (or Series, Live TV).
- More Like This works the same way in every app.

#### Movies and episodes

- What you watch is kept on the device around where you are, behind and ahead, for 3 hours. Skipping back, and Resume
  after Exit, start at once from it; only what is missing is downloaded. When room is needed, the oldest other titles
  go first, whole, so what is kept stays one run around your position.
- A file that changed at the provider is noticed, and the copy kept of it is cleared.

#### Browsing

- Filters and sort are remembered per page and per service again, and a picked category stays across service switches
  and restarts.
- TV: ← pressed right after picking a service opens the side menu at once; held ◀ ▶ on Home stop at a row's first and
  last card.

#### Look

- Android uses the same icons as the desktop app everywhere (Movies: a clapperboard, Series: an episode stack).
- TV: the player's question cards (Exit / Continue and the others) have sharp labels, with the focus shown by the white
  fill.
- Fire TV: How To → Install With Downloader says Tachyon has applied to the Amazon Appstore, and how to switch over.

#### Fixes

- A channel picked while another was still starting no longer ends up playing the earlier one.
- Android: a crash opening some Settings tabs, and a stall on very long channel lists, are fixed.
- Desktop: Landing's service tiles show the number of albums.

## 1.4.3

### What's New

- Libraries load only when you pick a service to watch, and only that one stays in memory — smoother on every TV
- All Services works with up to 2 Xtream Codes / M3U services
- Synced services show their expiry and connections
- Landing starts on the service you used last
- More providers load: damaged lists are repaired, and older secure servers connect
- Clearer messages when a device runs out of memory or its date is wrong

### Details

#### Libraries (Windows, Mac, Linux, Android TV and phones)

- A library loads only when you pick its service to watch. Adding, editing, importing or syncing a service only checks
  its login, so nothing loads in the background. A picked library still updates only when it is older than 7 days, or
  when you press Refresh.
- Only the library you are watching stays in memory. Switching services, going back to Landing, or removing or turning
  off a service frees it.
- All Services works with up to 2 Xtream Codes and M3U services switched on (Emby and the demo don't count). With more,
  it says **Too Much to Load Together** and asks you to pick one service.
- Changing a service's server, login or playlist puts its old library away, and the new one loads when you watch it.
- On TV, opening Settings, About, Manage Services or Easy Settings from Landing no longer loads any library.

#### Services

- Synced services (and services you aren't watching) show their expiry and connections in Settings → Services.
- Owner Mode: a service with Additional Accounts shows how many it has, the connections of every working account
  together, and the farthest expiry.

#### Landing

- Landing starts on the service you used last. If that service is gone (a sync changed the list), it starts on the one
  in the same place.

#### Providers and connections

- A provider list with broken JSON (for example a missing quote) is repaired as it is read. An entry that is still
  unreadable is skipped on its own, and the rest of the library loads.
- Android: the Let's Encrypt root certificates are built in, so older boxes trust more secure servers. TLS 1.0 to 1.3 is
  offered, so old panels connect too.
- Clearer messages: running out of memory, and a secure connection refused (most often a wrong date and time on the
  device).

## 1.4.2

### What's New

- Service Sync improvements behind the scenes: your synced services are fetched more reliably when the app starts

### Details

#### Service Sync (Windows, Mac, Linux, Android TV and phones)

- Every sync request now tells the server which mode the app is in (User, Owner or Admin). On the desktop it is read
  after the app's start-up key check (at most 5 seconds), as on Android, so the first fetch after a start uses the
  right mode.
- Nothing else changes for syncing: the main device's code alone still works while one device has it, and the full ID
  is asked for only when two devices share a code.

## 1.4.1

### What's New

- Subtitles always follow your Subtitle Look: size, font and colours, whatever the file says
- The subtitle size no longer shrinks while the controls show
- Pick subtitles from your subtitle services while watching, even when the title has its own

### Details

#### Subtitles (Android TV and phones)

- Every subtitle is drawn in your Subtitle Look: a file's own sizes, colours, backgrounds, fonts and placement (ASS /
  SSA in MKV files and downloads, TTML, WebVTT, TV captions) no longer override it. Italic, bold and underline stay
  with Italic & Bold From File; lines the file puts at the top stay at the top. Picture subtitles show as they are.
- Size fixed: Small to Extra Large now always apply, and the text keeps its size while the controls show and in
  picture-in-picture.
- While watching a movie or an episode, Subtitles lists From Subtitle Services under the title's own tracks: a pick
  downloads (saved for next time) and plays at once, and Resume brings it back.

## 1.4.0

### What's New

- Sound & Subtitle Timing while watching, kept per channel and title
- Subtitle services: clearer set-up, logins and keys checked before they're saved
- Linked devices share subtitle services too
- When syncing stops, your own setup comes back
- New subtitle default: Noto Serif, Small
- New accents: Stardust, Lunar, Silver, Titanium, Champagne, Pearl
- Mac: in-app updates no longer blocked on restart

### Details

#### Player

- Sound & Subtitle Timing (from Audio and from Subtitles while watching): Sound Later / Earlier in 50 ms steps and
  Subtitles Later / Earlier in 0.1 s steps, each saying in plain words what it fixes ("the voice comes before the lips
  move"), with Back in Sync. Kept for that channel or title only. Tunneled playback says why the sound can't move.
- The subtitle Font list shows each font in its own face.

#### Subtitles

- Subtitle service cards rethought: what is set up shows as tiles (Account, API Key, Languages — keys as dots), each
  opening its own popup. Save checks a login or key with the service first and turns the service on when it works; a
  failed check says why and offers Save Anyway. Languages are picked in order (the first is the most wanted), each pick
  kept at once.
- New default look: Noto Serif, Small — moved over once where the look was never changed.
- "Load Subtitle File" wording.

#### Linked Devices (Service Sync) and Backups

- Subtitle services follow the main device too (read only, logins and keys never shown). Linking a device with no
  subtitle services of its own syncs them at once; with its own set up, it asks first.
- Your own services and subtitle services are never forgotten while syncing: when the main device stops sharing, the
  device goes back to them by itself (the main device's code is kept — syncing again is one step).
- Every backup and sync from every app now holds the device's full setup, with what is synced flagged and where it
  comes from.
- Lighter on the network: a synced device asks for changes at start only when its last sync is over an hour old.

#### Look and Settings

- New accents Stardust and Lunar (in place of Solar and Quasar) and four sober ones: Silver, Titanium, Champagne, Pearl.
- The start-up screen: the tagline as wide as the name, and Release · Build · Device as a quiet line at the bottom.
- Settings: Show Poster Size Switch on Movies & Series sits with Poster Size; Navigation has its own card; the "|"
  after Clear hides with the navigation shortcuts.
- Easy Settings on your phone: typed fields save themselves.
- Desktop Live TV: the Preview switch is remembered per service.

#### Desktop

- Mac: Update Now installs and restarts without macOS blocking the new copy.

## 1.3.9

### What's New

- TV volume now works on every box, Chromecast with Google TV included
- Volume kept per service, or per channel and title
- Hold an arrow to run through cards, rows and pages
- Easy Settings while watching, from Player Options
- Settings opens where you were; a press on the side bar lists every section
- New layout options for Live TV, posters and shortcuts

### Details

#### Sound

- TV boxes: Tachyon's volume is applied to the sound itself, so it steps evenly on every HDMI output (Chromecast with
  Google TV, Google TV Streamer, Shield, Fire TV, Mi Box). A device volume the TV controls shows frozen at 100 %.
- Every service keeps its own volume (50 % to start); Remember Volume Per Channel & Title keeps one per channel and
  title instead. A new channel starts at its own volume before it plays.

#### Player

- Player Options → Easy Settings shows the QR at the side while the picture plays; Back closes it.
- All Channels: 6 columns on TV, 7 on phones, cleaner tiles with a TV mark where a logo is missing.
- The channel wheel's bar stays steady; the account line under the spinner is two lines and always goes.
- Account Selection: two columns on TV with a list of every account; the play-time check is one row that follows the
  answers. Switching channel keeps your account unless another is freer.
- Subtitle Look has Font; every player box has icons.

#### Navigation

- Holding ◀ ▶ ▲ ▼ on cards runs through rows and pages, keeps its column, and stops at a section's end; a fresh press
  leaves.
- The side bar's Settings lists every section (Easy Settings first); holding it opens Settings where you left it.
- Content pages open at once when you come back.

#### Settings

- Live TV Layout, Show Layout Switch on Live TV, Show Size Switch on Movies & Series, Show Navigation Shortcuts.
- Poster Size changes the phone grids too.

#### Services

- Services are added from Manage Services only. A synced device never shows passwords, and says what was removed
  when the main device stops sharing.

## 1.3.8

### What's New

- Live TV: up to 5 columns, from channel bars to logo tiles, kept per service
- Player channel list turns like a wheel; hold OK for All Channels
- Badges sit on the "on now" line; shorter counts on phones
- Scrolling keeps up when you hold an arrow
- Accounts: keeps working when one has ended, asks before playing when all are full
- New Google Drive Downloader code 2162618 (Dropbox 7607080 first)

### Details

#### Live TV

- Layout tabs after Recently Watched and All: 1 to 5 columns (bars, half bars, logo tiles), remembered per section and
  per service; only as many tabs as fit.
- Channel bars: the quality / catch-up badges moved onto what's on, one line that glides when long.
- Phone width: the counts show numbers only.

#### Player

- The channel list is a wheel: the picked channel biggest, the others smaller further out, turning as you move; TV
  shows 3 above and 3 below, phones 2 and 2. Hold OK (a long press on touch) for All Channels, a 4-column grid with
  pages of 100.
- Account Selection: focus starts on the reason line, which fades at its end; every account shows its count at the
  pick and its count now; the chosen account's tile spins a moment before the stream opens.

#### Owner accounts

- When the main account has ended and an added one works, the library, TV Guide, details and plays go through the
  working account; the service card still says the main one ended.
- When every working account is full, a new play asks first: Start on the best one, or Cancel.

#### Navigation

- Holding an arrow keeps the list scrolling with the selection (TV and desktop); on TV a held Left stops at the page's
  edge and a fresh press opens the side bar.

#### Downloads

- Downloader: the Google Drive code is now 2162618 (direct download); the Dropbox code 7607080 is the first choice
  everywhere.

## 1.3.7

### What's New

- Account Selection: the reason fits one line, tap it to read it all
- Player boxes scroll back to the top with the remote, as they opened
- Question buttons have their labels in the middle
- Switching account from Account Selection is more reliable

### Details

#### Player (TV, phone, computer)
- **Account Selection:** the reason the account in use was chosen shows on one line with "…" and an arrow; OK / a tap /
  a click opens it whole. On a TV, Up from the tiles goes to it and the box scrolls fully back to its top; Down goes on
  to the tiles and Close.
- **Player Options and Episodes:** back on the first row, the list scrolls fully up again, so a note above it shows too.
- The question cards' buttons (Switch Account, Cancel, Exit…) have their icon and label in the true middle.
- The computer's Account Selection never shows the previous box while the new one loads, so a pick always asks first.

## 1.3.6

### What's New

- Synced services keep every password hidden as dots until you tap its eye
- Owner Mode: Nick Names for accounts, shown everywhere as ACC 01 | NAME
- Owner Mode: switch account from Account Selection, checked fresh first
- Owner Mode: asked again while an account stays full (new setting, on)
- Clearer account check and switch cards
- A device syncing its services no longer asks to bring over an old setup
- The website has a blog: quick how-to articles for every feature

### Details

#### Owner Mode accounts (all apps)
- Each added account can have a **Nick Name** (empty: its user name). Every account shows as **ACC 00 | DEFAULT**,
  **ACC 01 | NAME**… — the badge, the check, Account Selection, the Account Full flag, the switch card, Test
  Connection and Easy Settings. Log lines keep only the number.
- **Account Selection** shows the account in use with its streams, end date and why it was chosen; the other accounts
  are tiles in a row that scrolls. Picking one asks **Switch Account?** (Cancel counts down), checks every account
  again and switches only if it is still as shown — otherwise it says the accounts changed and shows them fresh.
- **Settings → Ask Again While Still Full** (on): after **Stay**, the account is checked every 15 seconds and you are
  asked again while it is still full; once it has room, the asking and the Account Full notice stop.
- The account check before a play shows for at least 1.5 seconds, as tabs: number, name and streams per account.
  The check line no longer shows under the player's spinner.

#### Service Sync
- A synced service shows every password — the login's, a playlist or guide link's, each added account's — as dots,
  with an eye to show it.
- The computer app no longer offers **Bring Over Your Setup?** while it syncs its services from a main device.

#### Website
- A new Blog with 30 short articles (Getting Started, Your Devices, Settings, The Player, Watching, Help), plus search
  basics: page descriptions, a sitemap, a feed and structured data.

## 1.3.5

### What's New

- Service Sync: set your services up once and use them on your TV, phone and computer, encrypted
- Smoother live channels: less "Low Buffer", late pieces asked again instead of reconnecting
- Casting says why a channel can't go to the TV
- Clearer account check in Owner Mode; tap the account badge to see why it was chosen
- The new start-up screen on Android too
- Easy Settings pages have their own links

### Details

#### Service Sync (all apps)
- Settings → Services has two sides: **Set Up On This Device** and **Sync From Main Device**. The main device shares
  its services under its Sync Code (**Use My Services on Other Devices**, on by default); another device types that code
  and uses those services, read only (passwords shown). Its own services stay saved and come back with Set Up On This
  Device.
- Everything is encrypted on the device before it is sent and kept sealed on the server; each device also keeps its
  setup there as a backup. The Full ID is only asked for when two devices share a code, and is kept after the first sync.
- Changes arrive when Settings opens, at start, back from the background, every hour and with **Sync Now**; a check
  with nothing new costs a few bytes, everyday settings (volume, filters) never cause a new copy, and a sync never
  reloads a library that is still fresh.
- Turning sharing off asks first; the devices syncing from it then lose its services and are offered their own or
  another main device — turned on again, they come back by themselves.
- Owner Additional Accounts travel with the services but are used only on a device in Owner Mode.
- The setup is saved on the device and checked on every way out of Settings.

#### Live TV and casting
- Native live HLS keeps the playlist's own distance from the live edge (3 segments, as the computer app): no more
  swinging buffer and "Low Buffer" on channels with long segments.
- A live segment that isn't published yet is asked for again instead of reconnecting.
- Live HEVC / MPEG-2 channels and channels a TV refused aren't offered for casting; when a cast fails, the player says why.
- Cast To connects one device at a time.

#### Owner Mode
- The account picker prefers the account with the most free streams.
- The check shows each account as a chip (in use of allowed); the account badge is in capitals and opens Account
  Selection (tap, click or OK on the remote).

#### Look and feel
- Android shows the start-up screen on a cold start (never when coming back from the background).
- The computer's start-up line now grows from the middle across nearly the whole window.
- Library Update overlay has more room on the computer; versions read without the "v".
- Easy Settings: every page and section has its own address to share; a crash from an earlier release is labelled in About.

## 1.3.4

### What's New

- Casting to a Chromecast is much more reliable, channels included
- Smoother live TV: fewer reconnects and no false "Slow Provider"
- A phone call pauses playback and it plays on after
- The pop-out window works from Home and for movies too
- Removing from Continue Watching is instant
- Easier side menu with Favorites up top, and a Manage Services tile
- Bigger, easier-to-read text on phones and TVs
- Update Now on the TV works again

### Details

#### Casting (phones, TVs, computer)
- Sending a second channel or title to the TV no longer ends the cast; a one-connection service that still counted the
  last stream gets one more try after 3 seconds instead of "couldn't play on the TV".
- Owner Mode: live channels go to the TV on the account in use. The computer app logs what it sends to the TV and how
  the TV answers (no addresses or titles).

#### Streaming
- A phone call pauses the player (full screen or pop-out) and it plays on when the call ends.
- A player left in the background never reconnects without its picture; the HLS retry never opens behind your back.
- The app's own memory hold no longer reads as a slow provider; a movie resting on a full buffer never shows a red
  speed bar. The computer app no longer tidies memory while something plays.

#### Pop-out window (phones)
- Works from Home, after the screen goes off and on, and for movies and series — not only live channels.

#### Faster screens
- Removing from Continue Watching or Recently Watched is instant: only your own rows are worked out again, not the
  whole library.
- Titles without a poster show their initials instead of a TV icon.

#### Side menu and Landing (phones and TVs)
- TV side menu like the computer app: Search, Landing, the service, Favorites with its count, the sections, Refresh,
  Settings, then Terminate.
- Phone side menu: the service in view opens into the list to change it; Favorites, Library, Refresh, Settings and
  Terminate in their own groups.
- A Manage Services tile on Landing (all apps) goes straight to Settings → Services.
- Text a little bigger on phones and TVs; the channel list never cuts its last row.

#### Owner Mode
- A new play checks your accounts with a one-line status (what each account says, then which was chosen); Player
  Options → Account Selection explains why, with every account's status. Changing channel checks during the
  1-second gap, so it opens about a second sooner.

#### Computer app
- Your saved settings and sign-ins are encrypted with Tachyon's own key — no more Mac keychain prompts.
- Windows: Update Now really replaces the portable app. The start-up screen stays a moment and fades into Landing.

#### Fixes
- Direct Update from inside the TV / phone app works again (1.3.0 – 1.3.3 need one update by hand).

## 1.3.3

### What's New

- A fresh look: new icon, cards with details inside, softer names and titles
- Popular Channels on Home for every service
- Phones: video pops out into a small window when you leave the app
- Volume above 100 % is now a setting (off by default)
- Live TV can hide channels Tachyon can't play (YouTube links)
- Terminate closes Tachyon completely
- The computer app uses far less memory

### Details

#### New look (all apps)
- New icon everywhere: the brand-gradient disc with a white play mark (apps, website, store graphics, start-up screen).
- Home, Movies and Series cards carry their details inside the picture, like Continue Watching; the service shows as a
  small dot in the top-right corner, merged with the rating / watched / versions marks into one pill.
- Card names have a softer satin finish; section headings are less bright; page titles use the accent gradient; the
  TACHYON name shines gently (off with Reduce Motion).
- Live TV bars read "# | Name"; On Now cards show the channel, what's on and its progress bar; channel tiles on Home
  show the logo only.
- Pages show the service in view next to their title (phones: in the search bar). Phone header buttons are icon only.
- Android: text a step smaller, page titles aligned like the computer app.
- Rows shorter than the screen show quiet outlines where future cards will go.
- New start-screen scenes: Aurora and Neon Horizon.

#### Home and Live TV
- Popular Channels: a Home row for every service (last by default; Settings → Home Rows moves or hides it), the best
  known channels of your country first.
- Live TV → Filters → Hide Channels That Can't Play hides YouTube links per service; the player offers to open them on
  YouTube.

#### Player
- Phones: Auto Pop-Out (on by default) — leaving the app while a video plays opens it in a small window instead of
  stopping it.
- Allow Volume Above 100 % (off by default): off keeps every volume control at 0–100 %.
- Android: Tachyon's Own Volume (on by default); off = the player's volume controls move the device volume.

#### Start screen
- Terminate is always the last card: it closes Tachyon completely and frees its memory.
- Easy Settings: leaving the About page asks first while a phone is connected.

#### Owner Mode
- Additional accounts: the freest account is picked for every new play (in use ÷ allowed, ties go to the one higher
  in the list), with a fresh check each time; when an account fills up while watching, Tachyon switches with a notice
  first, or only asks (Settings → When an Account Is Full).
- Each account's allowed streams come from its server, are kept up to date and are shown in the service form and the
  account list. Test Connection tests every account.
- Turning Owner Mode off takes effect at once: everything goes back to the service's own login.

#### Computer app
- Much lower memory use: TV guides keep only your channels, the background worker ends when idle, and idle memory is
  given back; the start screen's animations no longer pile up memory while it sits idle.

#### Fixes
- A free list that fails to load asks "Remove it?" only when the list is really gone — never when you're offline or the
  server is busy.
- Paid M3U playlists no longer give up early with a "free channels" message when the server is still counting the last
  stream; a paused stream stays paused when Owner Mode ends.
- Android: links without a file type are read as HLS only when they really are playlists.
- Easy Settings works on TVs set to Arabic or Persian.

## 1.3.2

### What's New

- Try Open Live TV: free playlists from around the world to try, added in one tap (About → How To)
- Fixed a crash at start-up on some Android TV boxes
- Subtitles: change their look while you watch; sizes a touch smaller and steady when the controls show
- Casting from a phone pauses at once and says where it's going
- A disabled service is never refreshed
- Easy Settings: turn on Owner or Admin Mode from your phone

### Details

#### Try Open Live TV (About → How To, all apps)
- Example free playlists kept by independent projects, not recommendations: Free TV (your country, all countries or
  news in English), World News, Kiwi Live (New Zealand connections only), the free ad-supported channels of apps like
  Pluto TV, Samsung TV Plus and Plex, and iptv-org. Lists not made by the channels' owners are marked Risky.
- Add puts one in as an M3U service with a clear name (Free TV UK, Open TV World …), with its TV guide where the list
  names one. Every link is checked with each release.

#### Fixes
- Android TV: a crash at start-up on slower boxes (a Mi Box) when connection counts started before the app was ready.
- Subtitles: the text no longer shrinks while the player's controls show; your subtitle look now applies even when the
  system's Captions setting is on; every size is 15 % smaller.
- Disabling a service no longer reloads its library: it is put away until you enable it again (Settings → Services
  shows no Refresh for it).
- Computer app: casting to a Chromecast from the Mac no longer stays on "Buffering…".

#### Player
- Android: Player Options → Subtitles → Subtitle Look (Size, Text Colour, Background, Edge Style, Distance From Bottom),
  kept for everything you watch. The computer app's subtitle panel has the same set.
- Phones: picking a TV to cast to pauses here with "Moving to <TV>…" and carries on here if the TV doesn't connect.
- Phones: the swipe-to-skip ring shows on the right, like the remote's.

#### TV and phone
- TV About: long sections (System, Disclaimer, Cast & Crew Data) are short cards; OK opens the whole section in a
  popup you scroll with the remote.
- Phones: on narrow screens the bottom bar scrolls instead of squeezing its tabs.
- Easy Settings: a new Access tab turns on Owner or Admin Mode with its key, or revokes it; the tab bar scrolls.
- Revoke Owner / Admin asks with Revoke first and a Cancel that counts down (all apps).

## 1.3.1

### What's New

- Easy Settings: scan the code on the TV's About page and change every setting from your phone
- Back up and restore your settings on phones and TVs too
- A settings file from another version now brings in all it can and lists what it left out
- Volume above 100 % now works when surround sound goes to your receiver
- The computer app opens where you left it, with a new start screen

### Details

#### Easy Settings (TV)
- Settings → About shows a QR code: your phone (or computer) on the same network opens a page with the TV's full
  settings — the same tabs as the TV (Appearance, Data, Parental, Playback, Services, Subtitles), saved straight to
  the TV. A short code (the same all day) is in the link; it works only while About is on screen, only on your home
  network, and a device that keeps guessing is shut out.
- Services can be added, edited, reordered and removed; passwords show only when you tap the eye. App Lock can be set
  or changed; showing adult categories or hidden categories again asks for the App Lock PIN.
- Backup: export a full encrypted settings file to the phone, or import one (the parts listed, all ticked).

#### Backup & Transfer
- Phones and TVs: Settings → Data → Backup & Transfer — the same encrypted file as the computer app.
- Importing a file from an older or newer version takes everything it can read and lists what it skipped (all apps).

#### Sound
- With Surround Passthrough on (TVs), turning the volume past 100 % now decodes the sound in the app so the boost works.

#### Computer
- The window opens at Landing's size and place every time (the saved place is written safely); a new start screen.
- The player shows the "tv" mark while a channel has no logo, as on the TV.

#### Owner Mode
- More logins per service: every new play starts on the login with the most free streams and a full one hands over
  to one with room — one stream at a time. Nothing changes outside Owner Mode.

#### Reliability
- One-connection plans: the computer's quick-start of a movie waits while the page plays from that account; phones and
  TVs close idle connections after a library update and wait for a stream to close before a download starts.

## 1.3.0

### What's New

- TV remote: ▲▼ volume, ◀▶ channel list, OK shows the controls, hold OK pauses
- Volume up to 250 % that really boosts, with a stop at every 25 %
- Remembers volume, audio, subtitles, picture size and speed per channel or title
- Episodes list in the player
- Music and other apps pause when you start watching
- Neater player bar, Cast at the top, a Remote / Keyboard Mapping page

### Details

#### Player keys (TV remote · desktop Enter)

- Controls hidden: OK shows them (never pauses), OK OK opens Player Options, holding OK pauses at once; ▲ ▼ set
  Tachyon's own volume (hold to glide); ◀ ▶ open the channel list on the channel playing, then ▲◀ / ▼▶ move and OK
  plays; movies and episodes: ◀ ▶ skip.
- Paused: the controls stay up (a tap no longer hides them); Back asks Exit Playback?, and Continue puts the focus back
  on Play.
- Player Options → Remote Mapping (TV), Touch Gestures (phones), Keyboard Mapping (desktop): every key in one place.

#### Sound

- Volume past 100 % now boosts the sound itself on every device (some TV boxes ignored the old boost).
- Stops at 100, 125, 150, 175, 200 and 225 %: a held key or a scroll stops at each, taps rest there a moment, a new
  press goes on.
- Settings → Playback → Remember Volume Per Channel & Title (off by default).
- Android: music and podcast apps pause when you start watching; they don't come back by themselves.

#### Remembered per channel / title / service

- Audio, Subtitles, Picture Size and Speed picked in the player are kept for that channel / movie / series and its
  service; something new starts with its service's last picks.
- A movie's or episode's own picks go once it is played; picks for channels / titles a full library refresh no longer
  lists go too (never favorites or history).

#### Player look

- Volume and skip show the same ring on the right in both apps (skip in green, brightness in yellow).
- Bar order everywhere: Audio, Subtitles, Volume, Stream Info; Audio and Subtitles only when there is something to
  choose; Download (Owner Mode) moved into Player Options; Picture Size into the gear's Playback page.
- Cast sits left of Exit at the top; the Cast To box lost its extra Close button.
- Android: an Episodes list beside the picture for a series with 2 or more episodes.
- A new Picture-in-Picture icon.

#### Desktop

- Update Now reads the newest release straight away; the Windows portable app is replaced in place under its own
  name (pinned shortcuts keep working) and restarts.
- Landing's Fit to 16:9 keeps the long edge again.
- Tachyon Lens: Sound From / Play On as popup selects, the bar buttons in one order with dividers, the volume stops.

## 1.2.9

### What's New

- Filters: put categories together in a Group, hide the ones you never use
- Browse By: languages, regions, platforms and more, read from your provider
- Search remembers your last 10 searches for each service and page
- One menu for each card everywhere: Remove, Resume Playing, Go to Details
- TV: channel rows get ♥, TV Guide and Play buttons
- The version you pick of a title opens first next time

### Details

#### Browse and filters (both apps)

- Filters: Show All / Favorites / Group; build a Group from several categories (＋ / ✓), hide a category, Recently
  Used with ✕ and Clear, a Hidden fold to bring them back. The desktop's Filters pane now works like the native one.
- Browse By (the provider's category names read as Languages, Regions, Platforms, Networks, Genres, Quality, Years,
  Collections) is now in the native core too.
- Search in This List remembers the last 10 searches per service and page, newest first, shown when the search opens.
- Live TV: the search button comes first, then the TV Guide and Filters.

#### Cards and menus (both apps)

- One menu per card everywhere: Remove · Mark as Watched · Favorites · Go to Details · Resume Playing / Play; a
  channel: Remove · Favorites · TV Guide · Watch Fullscreen. Home's Continue Watching has the same menu.
- Desktop: a long press opens the same menu as a right click, and tiles have a ⋯ button (posters and Continue
  Watching keep only it; a favourite shows a small ♥).
- A channel's menu offers Remove only from a Recently Watched row (not from On Now or a category).
- Channel rows: ♥, TV Guide, Cast (phones and desktop) and Play; Recently Watched rows a ✕. On TV the row and its
  buttons are one bar: → onto a button, ↓ keeps the same button on the next row.

#### Title pages (both apps)

- Available In: the version in view comes first; the one picked opens next time (desktop now remembers it too).
- Available In and the description are as wide as the action bar; series show the watched / left line for the
  episode Resume continues.
- Series: the seasons sit over the Play bar as one bar of tabs; the episodes, then cast & crew, run the full width
  under the poster and header.

#### Desktop

- Home as on the TV: On Now lists every channel with a programme on now (favourites, then recently watched, then the
  rest) — it was hidden for guides without programme categories; Favorite and Recently Watched Channels are logo tiles,
  and so are the Favorites page's channels. Only the Live TV page's long channel rows carry ♥ / Guide / Cast / Play;
  everywhere else a channel card has just ⋯ (and right click / long press). Next Up's menu reads Remove like the rest.

- Landing: smaller tiles and text on big windows; four tiles always fill the row (placeholders when fewer); Landing
  and the service pages keep their own window size and place.
- Switching service on a title page goes to the new service's Home; the Switch Service pop-up looks like the TV's.
- The update box: only the buttons that apply, two columns, the progress line in place from the start.
- Player: the volume card no longer flickers while a slider moves; it fades out when the change ends.
- Chromecast: TVs are found on every home network adapter (a VPN no longer hides them); a cast that was playing
  when the app closed is joined again on the next start.
- A second launch brings the open window forward with a note; the rail shows the service's colour dot; S · M · L
  poster size is remembered per service; row dots beside the grids.
- Tachyon Lens: the volume slider really changes the sound (to 250 %), and the Sound Stabilizer is there too.

## 1.2.8

### What's New

- One set of Player Options in every app: quality, audio, subtitles, speed, volume, sleep timer and more
- Volume up to 250 %, pausing at 100 % first; Android gets a Volume button, phones a Brightness one
- A title you just watched starts again at once: what was loaded is kept for 3 hours
- Emby channels: change channel while watching
- Libraries update by themselves every 7 days; Refresh updates at once
- Chromecast lets go of your connection when a film ends

### Details

#### Player (both apps)

- Player Options share one set: Start Over / Back to Live, Quality, Audio, Subtitles, Speed, Picture Size, Volume,
  Sleep Timer and Refresh Stream. Android adds Brightness (phones) and keeps Decoder; the desktop keeps its sound
  shaping, picture, buffering and stats.
- Volume is Tachyon's own, 0–250 %, on the ear's curve (low steps are quiet now). A scroll or key run stops at 100 %;
  a new run goes past it, more slowly. Android: a Volume button (mute / sound back) beside CC, Brightness on phones.
- "Exit Playback?", "Go to TV Guide?" and "Library May Be Out of Date" show alone: everything else steps aside.
- Android: pressing a title or channel holds the app behind an Opening card until the player is on screen.
- Android: Emby channels are in the channel list and channel up / down; each opens its own server session.
- The pinned Stream Info line keeps the live strip across its full width; no placeholder dots over the header line.

#### Movies and episodes (both apps)

- Recent buffer: what arrived (ahead or behind) is kept per title for 3 hours, the oldest cleared first when space is
  short — a restart or a jump back plays from the device.
- The header shows the series poster for an episode when its own picture is missing.

#### Libraries (both apps)

- Libraries update by themselves only when 7 days old, each on its own. Refresh Library updates the service in view
  (every service under All Services) at once, ahead of any automatic update waiting.

#### Chromecast

- The TV lets go of the stream (and the provider connection) when a film or the last episode ends, or Up Next is
  cancelled. The Cast button is white when a TV is there, grey only when none can be used, blinking while it looks.

#### Look and feel

- Details page: the description is two lines and opens in full on a click; actors first in Cast & Crew; the action bar
  wraps cleanly; on TV, Up at the top brings the page back to its top.
- Every "Clear …?" question: Clear first, Cancel counting down like the Exit card. Timed buttons share that edge fill.
- Settings rows have icons on the desktop too; shorter Movie Index Cache choices (All Titles · Slow Starts · Off).
- Desktop player: a floating title bar (its Close returns to the page), smaller controls, volume as a slim slider,
  notices on the right.
- Fixed: Landing tiles on phones sometimes ignored taps.

#### Settings and data (desktop)

- Import Settings lets you pick what to bring in: Services, Settings, Favorites, Watch History, Reminders, Subtitle
  Services, App Lock — the export still holds everything.
- Clear Watch History asks first, as on Android.

#### Releases

- Every release lands in full on both Dropbox and Google Drive (Releases/Tachyon/<version>-<build>/), with every
  package's latest copy in latest-for-downloader on both.

## 1.2.7

### What's New

- The player's channel list now says what you're browsing and how many channels
- Chromecast looks for TVs only on Wi-Fi, and far less often (every 10 minutes when none is found, or at once when you press Cast)
- Computers: Update Now installs new releases from the developer's signed source
- A new website with downloads for every device
- Launch Day comes up less often, with less smoke

### Details

#### Player (both apps)

- The channel list (a sideways swipe on a phone, ↑ / ↓ on a TV or keyboard) has a title saying what it scrolls through
  and how many: All 24 Channels, News · 8 Channels, Recently Watched · 5 Channels, Favorites · 3 Channels.

#### Chromecast (phones and desktop)

- New setting Settings → Network → Cast Only on Wi-Fi, on by default. Off Wi-Fi nothing is looked for: the Cast button
  stays dimmed and still, and pressing it checks the network again, then says to connect to Wi-Fi. On a computer, a
  home network cable counts too. Off: Cast looks on any connection, as before.
- Looking for devices is lighter: a 10-second look, then — with a TV found — quiet listening, and with none found
  nothing until the next look 10 minutes later. Pressing Cast always looks again at once (and the device list keeps
  looking while it is open).
- The Cast button blinks only while a look runs, not every time a page or row appears.

#### Desktop

- Update Now: when Tachyon shows New Release, Update Now downloads the new version from the developer's signed source
  (Dropbox, Google Drive as the backup), checks its signature, installs it over this copy and restarts — on macOS,
  Windows and Linux. Downloaded by the app itself, it isn't blocked by Gatekeeper or SmartScreen again.
- Start-up: the window shows a start-up line at once (the logo and how far it is); on Windows, the portable app shows
  its splash while it unpacks.
- The 1.2.6 Mac app stopped at start with "Cannot find module 'multicast-dns'": every package is now built into the
  app, and the release checks it can't happen again.

#### Website

- A new, cleaner website: screenshots of the TV, phone, player and desktop apps, and a Download page for every device
  (Google TV / Android TV, Fire TV, Android phones, Windows, macOS, Linux) with the latest downloads, a backup link for
  each, what to do if your system blocks the app, and how updating works.

#### Start screen

- Launch Day is now a less frequent pick among the scenes, and its rockets make much less smoke.

## 1.2.6

### What's New

- App Lock on Android: an optional 4-digit PIN when the app starts, with fingerprint unlock on phones
- The service you pick on the start screen now opens on the first press, even on a slow start
- The Tachyon logo gently glows
- Download says why when a title can't be downloaded

### Details

#### App Lock (both apps)

- Android now has App Lock (Settings → Parental), off until you set a PIN: the PIN at start, Change / Remove PIN,
  five free tries then a wait, Forgot PIN through the device's screen lock (a TV without one can erase and start
  fresh), and the PIN before showing adult or hidden categories. The same PIN record as the desktop's.
- Fingerprint: with a PIN set, the lock screen asks for the fingerprint straight away where the device has one —
  the phone's fingerprint (Android 10+), Touch ID on a Mac, Windows Hello on Windows. The PIN always works;
  "Unlock With …" in App Lock settings turns it off.

#### Start screen

- On a slow start (a cold TV box, the first launch after an update) the window gets the remote's focus seconds after
  the start screen shows; the Last Used card now takes focus from that moment, so the first OK opens it.
- The Tachyon logo (start screen, side panes, About, lock screen) breathes a soft glow off the background.
- Desktop: the start screen's scene fades in once the app has settled, over the gradient (no frozen first frames);
  the Still sky scene is native's galaxy; side panes have native's glow.

#### Downloads

- Android: a Download button that can't download is dimmed and, when pressed, says why (as the Chromecast button
  does).
- Desktop (Owner Mode): downloads as on Android — to this computer or a network folder the app reaches itself (no
  drive mapping, SMB with signing where the share requires it), one at a time, carried on after a stop, never while
  that service's stream plays.

#### Desktop player and Chromecast

- The desktop player now has the TV app's layout: the header with the bandwidth line and its bar, the LIVE strip,
  the time bar with "Ends …", the ring spinner, notices, zap / channel-number / seek cards, Pin Stream Info, the
  channel list on ↑ / ↓, Player Options, and Exit / TV Guide questions. Desktop extras stay.
- Desktop Chromecast: find TVs on the network, play to them, control from the casting bar; dimmed with the reason
  when a title can't be cast.
- Copy Stream URL works again on the desktop.

## 1.2.5

### What's New

- The connections badge updates as soon as you open a title, so a stream playing on another device shows straight away
- The buffered part of the seek bar always shows past the playhead, even when only a little is buffered

### Details

#### Connections (Owner Mode)

- A title's page asks its service for the connections in use right away (not at the next minute's check), and a
  refused download on the phone does too: a stream playing on another device with the same login shows at once. One
  small account call, at most every 10 seconds per service, never while the app is in the background.
- Desktop: the connection check pauses while the window is minimised or hidden.

#### Player

- The seek bar's buffered-ahead part always reaches a little past the playhead (TV / phone: past the pill marker;
  desktop: 10 px), so a minute or two buffered on a long film no longer hides behind the marker. The Buffered figure
  and the player itself use the real numbers.

## 1.2.4

### What's New

- A new look: the Orbit Ring icon, the same on every launcher, TV banner and splash
- Smoother on older TV boxes like the Fire TV Stick and Mi Box: Lite Mode turns on by itself, less memory used
- A disabled service is out of the way until you turn it back on
- Fire TV shows a proper banner tile
- Desktop: very large libraries open again

### Details

#### Look

- **Orbit Ring:** the play symbol inside a gradient ring — the app icon on phones (round, squircle, themed), Android 7,
  the TV banner on Google TV, Mi Box, Android TV and Fire TV (the ring and the name, centred), the splash (the ring, never
  cropped) and the desktop apps (the Mac icon now sits the size of every other Dock icon).

#### Older TV boxes

- **Lite Mode turns on by itself** on boxes like the Fire TV Stick 4K (1st gen) as well — Android 7, smaller memory or
  RAM — not only the weakest ones. Settings → Appearance → Lite Mode still sets it by hand.
- **Less memory** for a very large library (130 000 movies): repeated details are kept once.

#### Services

- **Disabled means disabled:** a disabled service leaves Landing and every page, and its library is never loaded or
  refreshed until it is enabled again. Settings → Services still lists it, with Enable. With every service disabled,
  Landing says so and opens Settings.

#### Desktop

- **Very large libraries:** a service with more than ~100 000 titles left the window blank after it was picked — fixed.
- **Lighter in the background:** the Landing animations pause while the window is minimised or hidden.

## 1.2.3

### What's New

- Chromecast finds your TV reliably: after the phone sleeps, when Wi-Fi comes back and right after start
- Runs on older Fire TV Sticks (Android 7) and on TVs with Ethernet only
- Movie menus have Go to Details
- Terminate in Settings closes Tachyon completely
- Desktop: the TV app's new look, and Tachyon Lens opens from Landing

### Details

#### Chromecast (phones)

- **Finds the TV:** Cast is set up again whenever it didn't start (a Google Play services update overnight used to
  leave it off until the app was closed), and the phone looks again when you come back to the app or Wi-Fi comes up.
  Pages already open get their Cast button as soon as Cast is ready.
- **Clearer:** a speaker on its own no longer lights the Cast button (only TVs and Chromecasts do), and a device that
  doesn't take the connection says so instead of "Connecting…" forever.

#### Devices

- **Older Fire TV Sticks:** Android 7 / Fire OS 6 (the Fire TV Stick 4K, 1st generation) no longer closes at start.
- **Ethernet-only TVs and boxes** are no longer filtered out on Google Play (Wi-Fi isn't required).

#### Browsing

- **Go to Details** on a movie's hold-OK menu (and the desktop's right-click menu), before Play.

#### Settings

- **Terminate:** the red Power button next to Sections asks, then closes Tachyon completely: playback, casting and
  downloads stop (a download carries on next time) and every connection to your services is closed.

#### Desktop

- **The TV app's look:** the rail, Landing (glass cards, the rotating speed scenes, Your Line), Home, Live TV channel
  cards, Movies / Series posters and pages, the TV Guide, Settings (About first, Terminate), Favorites, Search, Music
  and every popup now match the Android TV app.
- **Your Line** under the clock on Landing, Home and About: the line's speed, measured every few minutes while shown,
  never while something plays.
- **Tachyon Lens inside Tachyon:** a Lens card after Settings on Landing opens the video-in viewer (HDMI capture cards,
  webcams); Back returns to Tachyon. The standalone Tachyon Lens app is unchanged.

## 1.2.2

### What's New

- Chromecast: cast straight from a title's page, a clearer device list, and a note saying why when something can't be cast
- More can be cast: MKV movies, more live channels, and subtitles on the TV
- Grouped titles remember the copy you picked
- After a library update, Continue Watching and filters let go of what's gone
- Settings opens on About; on TV your service sits under Landing

### Details

#### Chromecast (phones)

- **Always there:** the Cast button shows on the title page, on Live TV channel rows and in the player. It blinks
  while it checks, then stays lit (castable) or dimmed. A dimmed one can still be pressed: a box says why it can't be
  cast and offers Watch Here.
- **Cast from the page:** pressing Cast on a title's page connects and starts it on the TV. A Cast device list in the
  app's own look: TVs first, speakers dimmed (audio only), "Looking…" then tips when nothing is found, Stop Casting.
- **More castable:** MKV / WebM movies (the TV fetches the file itself; the phone carries nothing), Xtream live as HLS,
  M3U channels from Xtream panels as their HLS link, movies whose link has no file type (the start of the file already
  saved is read), Emby text subtitles shown on the TV. DTS / TrueHD audio and MPEG-2 / VC-1 video are said not to play.
- **Fixes:** the player found no Cast device while one was there (it now looks actively); the page's device list
  didn't open.

#### Library

- **Grouped titles:** the copy you picked (or played) is the one its page opens on next time.
- **After a library update:** Continue Watching, Recently Watched and favorites follow the new library (an episode
  follows its series; a gone series takes its episodes). A gone category leaves Recently Used; a selected category that
  is gone switches to All; a group stays while at least one of its categories is left.

#### Settings and navigation

- Every Settings button opens About, the first tab. Manage Services / Edit Service still open Services.
- TV menu: your service (Switch Service) right under Landing Screen, with the services icon.

#### Owner Mode

- **Downloads:** the original file of a movie, an episode or a whole series (into a folder of its name) — from the
  title's page, episode rows and the player bar (a progress ring). Asked first (Download?, then Already Downloaded when
  a file of that name is on this device or the network folder; Cancel counts down 10 s), Cancel Download? while it
  runs. One at a time; never on a service's one connection while it plays (Play asks Keep Downloading / Stop & Play).
- **Where:** this device's Download/Tachyon folder, or a network folder (SMB, Settings → Downloads) when it can be
  reached; a network download resumes from where it was after a stop or a restart. Dropped or slow connections are
  tried again with growing gaps (the network download from where it was); the notification shows speed and time left.
- **Play on a downloading service:** Stop the Download? shows the live %, and Go to Download opens that title's page.
  A second download while one is on says so and joins the queue.

#### Tachyon Lens (desktop)

- TV Frame and Pin on by default for every source (each remembered per source), the window size remembered per
  source and for the home screen, move the window by holding the picture, sources can be reordered, no Maximise /
  Full Screen buttons.

## 1.2.1

### What's New

- Behind-the-scenes release work: the Android app is the same as 1.2.0
- New on the computer: Tachyon Lens, a small viewer for HDMI capture cards and cameras

### Details

#### Tachyon Lens (new desktop app)

- **What it is:** a separate, lightweight viewer for video-in sources: an HDMI / USB capture card (a Google TV, a
  console), a webcam or a virtual camera. Pick a source and the window becomes just the picture.
- **Sources:** each one is checked on the home screen. One that can't be opened (busy in another app, a virtual
  camera not started, unplugged) is shown dimmed with the reason and can't be picked; it's checked again when you come
  back to the window. Sources can be renamed inside the app (the device keeps its own name).
- **Sound:** the source's own sound by default, or any input; played on any speaker or headset, with volume and mute.
- **Window:** frameless, keeps the picture's shape, moved by holding the picture anywhere. Floating glass top and
  control bars that fade away. Pin on Top (both bars, remembered), a TV Frame (a narrow bezel; the picture shrinks
  inside it, never cut), full screen, snapshot. No maximise. Each source keeps its own window size; the home keeps
  its own; the app opens in the size it was closed in.
- **Packages:** `TachyonLens-<version>-<build>-windows-x64.exe` (one signed portable exe) with every release; on the
  Mac one dmg per architecture (x64, arm64) and the Linux AppImages. In SHA256SUMS; not copied to Dropbox / Drive.

#### Releases

- **The Mac half, any time later:** `npm run release:last` (`release.mjs desktop --last-release`) builds the desktop
  apps of the last release exactly, even when main has moved on: it checks the release tag's commit out for the build
  and switches back. `--tag=tachyon/<version>/<build>` picks an older one.
- **macOS:** Tachyon and Tachyon Lens are built as one dmg per architecture (`-macos-x64.dmg`, `-macos-arm64.dmg`),
  never a universal app.

## 1.2.0

### What's New

- Latest / Get Latest in the side menu and About
- TV Guide from Live TV and channel menus
- Redesigned player menus
- A picked channel stays lit a moment in the player
- Pop-out player asks before switching
- Remove titles the library no longer has
- Animations off switch with a still night sky
- Settings in the phone bottom bar; tidier lists and tabs

### Details

#### Updates

- **Direct Update** (the APK from the website, not the Google Play copy): How to Update downloads the newest release
  from the developer's own links (Dropbox, then Google Drive), checks it is Tachyon, signed like the installed copy and
  newer, then hands it to Android's installer. Google Play stays the first choice; the right side lists the Downloader
  codes. The check for a new release runs every hour while the app is open. Latest / Get Latest also shows in the
  side menu and in About.

#### Live TV and the Guide

- The TV Guide opens from Live TV's header (phones too), from a channel's long-press menu and from the quick buttons on
  phone channel rows (♥, Guide, Watch Fullscreen, and ✕ in Recently Watched). The Guide uses Live TV's filter, starts
  with Recently Watched, has a Live TV link back and a new time bar (Earlier · Now · Later with a ruler and the now line).
- Pages: a "previous page" pill at the top as well as the bottom; the line under each page title says
  "Page # of # | Item # of # | filter".

#### Playback

- Player Options, the gear (Speed, Audio) and CC (Subtitles) open one redesigned panel on the right; Pinned Stream
  Info and Picture Size choices show on the right with icons.
- TV Guide from the player asks first (Go to Guide / Continue, which goes on by itself).
- Picking a channel from the in-player list: the rest fades, the picked row keeps an accent outline a moment, then
  dissolves; a swipe (or ↑ ↓ on TV) right after reopens the list on it. No zap card for a pick from the list.
- The no-logo box draws a hollow "tv" that fills diagonally in a new colour each round.
- While a title plays in the pop-out window, picking another asks Switch / Continue.

#### Home and Landing

- A Continue Watching or Next Up title the library no longer has: a popup offers to remove it.
- Landing's 11th dot turns the animations off (remembered across updates): a still night sky with twinkling stars,
  a soft galaxy and passing planets, also behind About. Switching crossfades.
- Phone bottom bar: Landing, Home, Live TV, Movies, Series, Settings. New icons for Live TV and the Guide.

#### Look

- One height for tabs, rows and buttons; TV focus is an outline in the button's own colour, white when focused.
- Side menu and right panes have a soft gradient and the Freeware Forever bar (folded each time they open).
- Colour dots sized to the screen; About redesigned (Your Line, a reworked disclaimer, Admin details on one line).

#### Android app

- The Capacitor (web) Android app is retired; the native app is the one Android and Android TV app.

## 1.1.9

### What's New

- Available on many more TVs and devices again
- New look for zap, channel number and seek notices
- Pin Stream Info remembered per service and per kind of content
- Row dots beside Movies and Series show where you are
- New Launch Day backdrop; Warp, Speed Lines and more reworked
- Landing and Home links beside section titles
- Fix: cast and crew photos that showed only initials

### Details

#### Devices

- 1.1.8 asked Google Play for a portrait screen, which hid the app from most TVs and many boxes. The Cast remote now
  keeps itself upright on phones instead, so every device that could install 1.1.7 can install the app again.

#### Playback

- Every notice on the picture is the same glass card: a zap shows the channel's number, logo, name, service and
  what's on; typed digits show the number so far and the channel it matches ("No Such Channel" when none does); a
  seek shows the jump, the time and a thin progress line; Start Over and Back to Live name the programme or channel.
- **Pin Stream Info** is remembered per service and per kind (TV, movies, series), so it can stay on only for the
  service where the trouble usually is. A zap into another service's channel uses that service's pin.

#### Landing and Home

- **Launch Day** replaces Sonic Boom: rockets lift off from the night side of the Earth in waves, stage, and set their
  satellites on orbit. Speed Lines, Warp, Hyper Tunnel and Jet Squadron are richer. The service tiles are slightly
  see-through.
- **Your Line** sits right under the date, and also under the clock on TV Home. Its fibers now send light back out,
  coloured by how fast your upload is.
- TV Home shows the update tag (Latest / Get Latest) at the top left; press it for How to Update.
- **Landing** and **Home** links beside section titles (on Home, Landing only).
- Loading screens: a bigger animation without words — a poster shelf filling up while a library loads.

#### Browse and Filters

- **Row dots** beside the Movies and Series grid: one dot per row of the page, the row you're on lit (on phones the
  rows in view). Settings → Appearance → **Show Row Dots** turns them off.
- Filter rows with buttons are one bar, the buttons inside it. On a TV, Up and Down go row to row; Clear sits quietly
  in the heading and is reached with Right, then Down.

#### Fixes

- Cast and crew photos from Wikimedia sometimes stayed as initials: the app now names itself properly to Wikimedia
  and asks for its standard picture sizes. A picture that fails to load is tried again twice.

## 1.1.8

### What's New

- Cast movies and channels to a Chromecast from your phone
- Your internet speed on the TV home screen: press it to check again
- Filters: one category, Recently Used and your own Display Group
- Choose up to three audio languages in Settings
- Pin Stream Info on the picture; clearer speed facts while playing
- Fixes: resumed movies show their speeds, lists wrap top to bottom

### Details

#### Playback

- **Chromecast** (phones): the Cast button appears where a Chromecast is on your network. Movies, episodes and
  channels the Chromecast can play go to the TV. A title it can't open plays on your phone instead.
- **Stream Info** can be pinned on the picture (the pin button in the bottom bar).
- The speed line while playing shows Needs, Provider, Arriving, Buffered and your Line. Line alternates between your
  own internet and the route toward the country the stream comes from. Nothing pops up while it measures.
- A movie resumed from what this device kept says **From Storage**, and a full buffer says **Buffer Full**, instead
  of "Paused" while the picture plays. Needs and Provider show for it too.
- Resume plays the audio and subtitles you last watched with, unless you changed them on the title's page since.

#### TV Home

- **Your Line** under the clock: your internet speed, checked every 5 minutes while the app is open (not on mobile
  data). Press it to check now.

#### Browse and Filters

- The filter pane shows one category at a time, a **Recently Used** list (remove one, or Clear) and a **Display
  Group** of categories you put together; the Filters button then reads "Group #2". Search looks inside what the
  filter shows.
- Hiding a category keeps your place. Favorites include titles from hidden categories.
- Every popup and page list wraps from the last item to the first, and back. A long press on a list item jumps to it
  without opening it.
- When a provider renames categories that have no fixed id, their old hidden / pinned settings are cleared; renamed
  categories with ids keep them.

#### Titles

- The resume line shows the total length ("22% Watched · 85 Min Total · 66 Min Left") above a full-width progress bar.
- Format badges have icons. **Settings → Playback → Audio Languages**: up to three, tried in order.

#### Fixes

- Saved subtitles are swept without reading every file each time (lighter on small TVs).
- The TV keyboard no longer covers text fields in popups.

## 1.1.7

### What's New

- Fixed: channels and movies that couldn't connect on some home networks ("Can't reach the stream")
- Multi-audio titles play English first, then Hindi, then Gujarati — or pick a language on the title's page
- Titles no longer show file endings like ".mkv"
- Emby live channels play, and a new loading animation

### Details

#### Playback

- Streams now connect to a provider's IPv4 address first. On home networks whose IPv6 doesn't reach the internet,
  every stream could fail with "Can't reach the stream" while the library still loaded and other players worked.
- A title or channel with several audio tracks plays English when it has it, then Hindi, then Gujarati, otherwise its
  own default. Emby keeps the track your server picks for you.

#### Titles

- On a movie or episode page of an Xtream or M3U service, **Audio** now opens a language list (Automatic, English,
  Hindi, Gujarati, Tamil, Telugu, Malayalam, Kannada, Marathi, Bengali, Punjabi, Urdu): the title plays that language
  when it has it.
- A provider's title ending in a file extension ("Blan.mkv") shows without it, for movies, series and episodes.

#### Emby

- Emby live channels now play: Tachyon asks your server to open the channel, keeps it open while you watch and closes
  it when you stop. A channel only fails when the server itself can't open it, and the server's reason is shown.

#### Look and Feel

- A new loading animation everywhere: a comet orbiting a ring around Tachyon's play mark, instead of the sliding bar
  and the spinners.

## 1.1.6

### What's New

- Channels: the player's top bar opens at its full size, with every value pulsing until it loads — no more jumping
- Small fixes for test devices and the update check

### Details

#### Player

- A channel started from the app now shows the speed line (Stream Needs, Provider, Arriving, Buffered) from the first
  moment, with pulsing placeholders, so the top bar and the channel logo keep their size as the values arrive. Movies
  and switching channels inside the player already worked this way.
- On Android emulators, a change of picture quality no longer leaves a small picture over a frozen frame.

#### Updates

- Test builds of Tachyon now compare their version with the newest release like any other copy.

## 1.1.5

### What's New

- Fixed: after pressing Home while watching, nothing would play when you came back
- The keyboard no longer covers what you type, on phones and on TV
- All and Favorites buttons right on the current category
- Select Latest on Landing to check for a new release at once
- Tidier messages: centred on phones, no more width jump

### Details

#### Playback

- Pressing Home during playback and then opening Tachyon again could stack a second copy of the app over the paused
  player: nothing played after that, or "The player isn't ready yet" showed. Opening Tachyon now always brings back
  the one copy (the player comes back and plays on); a Continue Watching row or a search goes to it too.
- Picking something new while a player waits in the background closes that player first (it already let go of its
  connection) and then opens the new one, so there is still only one stream per service. A movie's resume point is
  kept.

#### Typing

- Phones: the screen moves up for the keyboard, so a field near the bottom (a service's Password) stays in sight.
- TV: the TV keyboard covers the bottom half of the screen; while you type, the form scrolls the field up above it.

#### Categories

- The current category's row in Filters (and in the category list) has two small buttons in its own background: back
  to **All**, and over to **Favorites**.

#### Updates

- **Latest** on Landing shows at once and can be selected: it checks the website and Google Play right away. A newer
  release fades in as **New Release**; otherwise a message says you have the newest.
- The automatic check runs at most every 12 hours (was 4).

#### Look and Feel

- Messages (toasts) open at their final width instead of starting wide and shrinking; on phones they sit in the middle.
- The Latest mark has more room around it, so the TV focus ring looks right.

## 1.1.4

### What's New

- Smoother, quicker scrolling on TV boxes, and a fix for crashes on TVs with little memory (like Chromecast)
- Landing shows when a new release is out, and how to update for the way you installed Tachyon
- Pick any colour for a service: set colours or a colour gradient
- Tidier buttons across the app, a new Last Used badge, and time icons in the player

### Details

#### Stability

- Fixed an out-of-memory crash while playing on TVs with a small memory (a Chromecast with Google TV): the player's
  buffer now also fits the memory that is free when it starts, and loading waits for a moment when memory runs low
  instead of the app being closed. On weak boxes the posters' pictures make room while the player is open.
- After an unexpected close, the next start sends one detailed crash report (with Share Diagnostics on) so the cause
  can be found — never your logins, links or titles.

#### Updates

- Landing shows **New Release** with the newest version when one is out, or a small **Latest** mark when you have it.
  Tachyon checks the website and Google Play at start and when you come back, at most every 4 hours.
- Selecting New Release explains how to update for the way this copy was installed: Google Play, Downloader (with
  the codes), a browser download, a file manager or ADB. Tachyon never updates itself.
- Desktop: the same check and tag on Landing.

#### Services

- The add / edit service form has a **Color** row under the name: two full rows of set colours, and a gradient that
  picks any colour (with a hex code). It colours the service's dot, avatar and tag.
- Landing marks the service you used last with a small round badge that rewinds now and then (phones and TVs).

#### TV

- Moving through Home, Movies, Series and a title's page is quicker and steadier: the focused row stays in place and
  the content moves under it, posters lift more gently, pictures already loaded show at once, and the spotlight
  changes once you stop on a card.
- Landing: cards cut by the screen's edge fade out, and ↑ from the cards reaches the New Release tag.

#### Look and Feel

- Every popup's and page's buttons at the foot have an icon, are centred and are the same size.
- Player (Android): icons before the elapsed and total times, icons on Exit and Continue, and the format badges show
  pulsing placeholders until all of them are known.

## 1.1.3

### What's New

- Clear Continue Watching and Recently Watched in one go, or remove a single title or channel from its menu
- Playing a service whose subscription has ended now asks first, with Try Anyway
- Favorites and history follow your titles when the provider changes its links
- A new live strip in the player with a buffer meter, and a clearer stream details line
- Poster Size now sizes every card on phones and TVs, and pages end on full rows

### Details

#### Your Lists

- **Clear** sits next to the Continue Watching and Recently Watched titles on Home, Movies, Series and Live TV. It
  asks first, and watched marks and favorites stay.
- A title under way has **Remove from Continue Watching** in its menu; a recently watched channel has **Remove from
  Recently Watched**.
- After a library update, favorites, Continue Watching, Recently Watched and watched marks follow titles whose links
  changed (matched by kind and name, only when there is exactly one match). Titles the provider dropped are removed,
  and the rest show their latest name and picture. Nothing is removed when most items would go at once (a provider
  hiccup, not a change).

#### Expired Subscriptions

- When the app knows a service's subscription has ended, playing asks first: **Try Anyway** (checks the account again;
  renewed, and it plays), **Edit Service**, or **Cancel**, which closes the question by itself after 10 seconds.
- An expired service is no longer updated by itself; its library stays to browse and Refresh Library still works.
- Android: when the provider no longer has a link and the library is older than 30 minutes, the player offers
  **Library May Be Out of Date → Refresh Library**.

#### Player (Android)

- The live badge is one strip: the status, an equaliser-style buffer meter, and "N s Buffered".
- The stream details line reads Needs · Provider · Arriving · Buffered, each with an icon, with a bar comparing what
  the provider gives with what the stream needs.
- A channel's programme sits beside its name on the top line. The logo or poster box always shows, with a small
  loading TV while the picture loads or when there is none.
- The format badges appear together once the tracks are known.
- Movies show an "Ends" chip with the time left.
- The Exit Playback card is lighter and see-through. The gesture rings show at once and stay clear on bright pictures.
- On live TV, swiping up or down moves through the channel list while it is open.

#### Streaming

- Radio channels (an MPEG-TS stream with sound and no picture) start at once; they used to wait until about 1 MB
  had arrived (25–65 seconds) before playing. Desktop and Android.
- Android: a movie resumed from where you stopped no longer over-counts the memory behind it, so the buffer ahead
  stays within its limits.
- Android: the connection count and the stream details line do no work while the player is in the background or the
  controls are hidden.

#### Browsing

- Poster Size now sizes the row cards too (Continue Watching, channel tiles, On Now) on phones and TVs. Medium is
  the old Small.
- Movie and series pages hold whole rows (for example, 102 titles at 6 across), so a page never ends on a half row.
- Phones: pull up past the end of a page to go to the next one.
- The Go to Page list moves a whole row at a time.
- TV: hold OK on a service in Switch Service to refresh its library first. Long popups keep clear of the screen edges.
  The last row of a page is no longer cut off.
- Category panes: Last Used stays at the top; a long press goes to that category in the list.

#### Landing and Settings

- Landing tiles have the service name in a badge with an icon for its type. The full App ID moved off Landing
  (it is in About); the tiles are a little taller.
- Native app: Settings choices open as tiles with icons, and Settings sections are in A–Z order.
- TV: About's header can be reached and read with the remote.

## 1.1.2

### What's New

- About → How To: add Australian live TV (ABC, SBS, Seven, Nine, 10) for your city in one tap, plus Downloader codes and phone gestures, with copy buttons
- Search by title or year, and search inside any list
- New sort bar and numbered pages for Movies, Series and Live TV
- A clearer live badge, and new rings for volume, brightness and skipping on phones
- Weather on Landing shows a flag for every country

### Details

#### About → How To (New)

- A new **How To** card is the first thing in About, before What Makes Tachyon Different. Each topic opens a
  popup, and every link and code in it has a small copy button, on TVs too.
- **Watch Australian Live TV:**
  - The free-to-air channels (ABC, SBS, Seven, Nine and 10, with the TV guide) for your capital city, from a free
    community playlist.
  - The city is picked from your internet connection, with your time zone as the fallback, and you can change it.
  - **Add Aussie Live** adds the city's channels as an M3U service in one tap. It is offered everywhere; outside
    Australia a note says the channels need an Australian connection.
- **Install With Downloader:** both Downloader codes (Dropbox and Google Drive), their aftv.news links, the steps
  for Fire TV and Google TV, and how to update.
- **Use Gestures on Your Phone:** volume, brightness, skipping and channel browsing, each with a screenshot from
  the player.

#### Finding Things

- Search matches every word anywhere in a title, or a year ("2019"), in the Search screen and on the content pages.
- Movies, Series and Live TV can be searched inside the list you are browsing (search, then sort, then pages).

#### Browsing Movies, Series and Live TV

- **Sort bar** across the page:
  - Provider, Added, A–Z, Year and Rating; Live TV has Channel Number.
  - Pressing the same switch again reverses the order.
  - Your choice is remembered per page.
- **Pages of 100** keep big libraries fast on low-cost TV boxes:
  - A title line shows the range ("201–300 of 1,281 Titles").
  - A pager has numbered pages and a **Go to Page** list with each page's first and last title.
  - The end of a page shows a slim line.
- On a TV, ↓ past the last row turns the page.

#### Player (Android)

- **Live badge** in the bottom bar:
  - A green **Live** means the channel is coming in smoothly; an orange **Live** means it plays but is a closer
    call.
  - Red names the trouble: Buffering, Slow Provider, Low Buffer, No Signal, Reconnecting or Off Air.
  - **Paused** shows at once, and a level bar shows how much is buffered ahead.
- **Phone gestures** are redrawn as clean ring gauges: brightness on the left, volume on the right, skips in the
  middle. On live TV, a sideways swipe browses the channel list.

#### Landing

- The weather card's flag takes turns with two animals and two birds the country is known for, for every country.

#### Website

- Tachyon has a public website at https://gmpatel.github.io/tachyon/, with features, screenshots, install help,
  the full Manual and a guide to Australian live TV. Every release updates it with the same version and build.
