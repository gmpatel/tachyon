# Tachyon Promo Videos: Plan and Script

Built 2026-10-20 by `tools/video/` ([video.md](../../tools/video/video.md)). Every line below is spoken by the
voice-over, and the build times every callout to its word. To change the video, edit the text in
`tools/video/make_video.py` and re-run it. For titles, descriptions, chapters and the upload steps, see
[youtube-upload.md](youtube-upload.md).

## What's Made

| File | What | Where it goes |
|---|---|---|
| `tachyon-feature-tour-1080p.mp4` | The Feature Tour, about 3½ min, 1920 × 1080, 30 fps | YouTube (main video) |
| `tachyon-60s-1080p.mp4` | Tachyon in 60 Seconds, 1920 × 1080, with captions burned in | YouTube, unlisted or public: its link goes in Play Console → Main store listing → Video, and in the XR "Non-spatial XR video" field |
| `tachyon-short-vertical-1080x1920.mp4` | The same 60 seconds, vertical, with big captions | YouTube Shorts |
| `*.en.srt` | English captions for each video | Upload with each one in YouTube Studio |
| `tachyon-thumbnail-1280x720.png` | Thumbnail | YouTube |

**What Play needs from the video:**
- It's a YouTube link, public or unlisted.
- Ads / monetisation are off, and the video isn't age-restricted.
- Play has no required length. Google suggests 30 s – 2 min, with the point made in the first seconds, so the 60 s cut goes there.

**The voice and the music:**
- **Voice:** `en-AU-NatashaNeural` (Microsoft neural, through edge-tts), a young Australian female voice, slightly up-tempo, in Australian English.
- **Music:** synthesised in the repo, so there's no licence. It's 120 BPM electronic, and it ducks under the voice.

### Rules the videos keep
- **Demo only:** only the built-in GDroid Fake demo is ever on screen. A line at the start and the end says: *"Tachyon doesn't provide channels or content. Shown: the app's built-in demo."*
- **Ranking claims:** the tour's opening calls Tachyon "the best IPTV player around right now" as our honest opinion. The Play cut says it as our aim, because Play's listing rules allow no ranking claims.
- **Ads wording:** "No UI Ads" / "no ads in the interface", never "No Ads" or "ad-free", because providers' own streams can carry adverts.
- **Privacy wording:** never "nothing leaves your device". Share Diagnostics sends a report to the developer (see play-store.md §5). What the videos say holds: no account, no ad or tracking SDKs, history and favourites only on the device, passwords encrypted and sent only to the user's own provider.
- **Labels:** Title Case on every label, and only what the Play build does.

## The Feature Tour

The tour's twelve scenes are below. Transitions are zoom-through, push with motion blur, light sweep and flash.

1. **Opening.** The light streaks go to warp speed, the mark lands with a flash, then the wordmark. Home glides in on a floating screen. *Presentation · Performance · Watching Experience* pop up on their words, then *Phone · Tablet · Android TV*.
   > "G'day, and welcome to Tachyon! We honestly reckon it's the best IPTV player around right now — built from the ground up for presentation, for performance, and for the watching experience. On your phone, your tablet and your TV. One video can't show you everything it does — but let us give you the best brief we can!"
2. **Bring Your Own** (Settings → Services). Callouts: *Xtream Codes · M3U · M3U8 + XMLTV Guides · Emby Servers · All Services, One Library*.
   > "Bring your own services — Xtream Codes logins, M3U playlists with their XMLTV guides, and Emby servers. Add as many as you like, and watch them one at a time, or all together as one library."
3. **Home, Movies & Series.** Home → Movies → a series page → a movie's Audio and Subtitles pickers.
   > "Home shows what's on now, what you were watching, and what's up next. Movies and series come with posters, ratings and cast — every copy of a title grouped into one card. And you choose your audio and subtitles before you even press Play."
4. **Channels & TV Guide.** Live TV, then the guide. Callouts: *Now & Next · Catch-Up & Start Over · Reminders*.
   > "Live TV comes with a proper guide — what's on now and next, catch-up and Start Over where your provider keeps an archive, and reminders for the shows you love."
5. **The Player: Movies & Series.** A title card, then the player:
   - The controls glide in.
   - A close-up of the **stream details bar** with labels: *Stream Needs · Arriving · Buffered*.
   - Skip rings, zoomed.
   - Player Options (Audio, Speed, Subtitles pages).
   > "Now — the player. This is where Tachyon really shines. Press OK and the controls glide in, with every detail of the stream right there: what it needs, how it's arriving, and how much is buffered. Skip with a tap, and a ring shows you exactly how far. Audio, subtitles, speed and picture size are one press away — and Tachyon remembers your picks for every title. Finish an episode, and the next one's ready to roll."
6. **The Player: Live Channels.** A title card, then:
   - ◀ opens the channel list over the picture, and the zap.
   - The LIVE buffer strip, zoomed.
   - The volume ring.
   > "On live channels, press left and the channel list opens right over the picture, with what's on now — so you can zap without ever leaving the show. The live strip shows your buffer at a glance. Volume goes all the way up to two hundred and fifty percent, just for Tachyon, and Sound Stabiliser evens out loud ads and quiet channels."
7. **The Stream Details Bar** (troubleshooting). A zoom into the bar; each part gets a label on its word: *Stream Needs · Provider · Arriving · Buffered · Your Line*. Then the callouts *Green: Your Provider Keeps Up · Amber or Red: Upstream, Not Your Wi-Fi · Pin It*.
   > "And when something stutters, you'll know why. The stream details bar shows what the stream needs, what your provider's sending, what's actually arriving, how many seconds are buffered, and your own line speed. Green means your provider's keeping up. Amber or red means the slowdown is upstream — not your Wi-Fi. You can even pin it on the picture while you watch."
8. **Plays What Providers Really Send.** The player blurred behind three chip panels: Streams, Video and Audio.
   - Callouts: *Hardware First, Software Fallback · Broken Streams Repaired · Stalls Recover by Themselves*.
   - The note: "\* Where the device has the decoder."
   > "Under the hood, Tachyon plays what providers really send: HLS, MPEG-TS, DASH, RTSP and multicast; H.264, HEVC and 4K ten-bit video; AAC, Dolby and DTS sound. Hardware decoding comes first, with a software fallback. Broken broadcast streams get repaired on the fly, and stalls recover all by themselves."
9. **Buffering That Adapts.** The live player and an animated *Safety Cushion* meter that grows with each hiccup, then eases back to live. Then Settings → Playback.
   > "Buffering adapts to your connection. On live channels, every hiccup grows the safety cushion — then it gently catches back up to live. Movies read well ahead, and Deeper Buffer steadies slow links. And Tachyon only ever opens one stream per service, so it never eats up your plan's connections."
10. **Remote Mapping and Phones.** Player Options → Remote Mapping, then two phone captures slide up in phone frames, with the *Chromecast From Phones* callout.
    > "Every remote key and touch gesture is mapped and explained, right inside the player. And on phones, send any castable title to your Chromecast in one tap."
11. **It's Yours** (Private & Free). Eight lines build up, one per spoken point: *No Account Needed · No UI Ads · No Ad or Tracking SDKs · Watch History Stays on Your Device · Passwords Encrypted, Sent Only to Your Provider · App Lock & Parental PIN · Encrypted Backup to a New Device · Freeware Forever*.
    > "And it's yours. There's no account to make, no ads in the interface, and no ad or tracking kits inside. What you watch, your history and your favourites stay on your device, and your service passwords are encrypted there — they only ever go to your own provider. Lock the app with a PIN, keep adult categories behind a parental PIN, and move everything to a new device with an encrypted backup. Tachyon is freeware — and it stays free."
12. **Closing.** The mark, the wordmark, *Freeware Forever · No UI Ads · Private*, "Phone · Tablet · Android TV · On Google Play", and the demo line.
    > "Tachyon. Built with heart, for watching — private, and free, forever."

## The 60-Second Cut and the Vertical Short

Both use the same six lines. The captions are burned in, with the brand words in the gradient, because many people watch muted.

1. > "G'day! This is Tachyon — the IPTV player we set out to make the best around. Built for presentation, performance, and the watching experience."
2. > "Bring your Xtream Codes, M3U and Emby services — movies, series and live TV, with a proper guide."
3. > "And the player's the star: controls that glide in, skips you can see, and the channel list right over the picture."
4. > "When something stutters, the stream details bar shows you why — your provider, or your own line."
5. > "No account. No ads in the interface. No tracking kits. Your history stays on your device."
6. > "Tachyon. Built with heart, for watching — and free, forever."

**How the vertical Short differs:**
- The browse part uses the phone captures, full height.
- The player and the stream details bar are cropped from the TV footage.
