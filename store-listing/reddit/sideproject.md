# r/SideProject

https://www.reddit.com/r/SideProject — people sharing things they built. Developer posts are what it's for; they
like the story, the "why" and how it's built, and honest asks for feedback. Read [README.md](README.md) first (account
+ warm-up).

**When:** first post, after the warm-up week.
**Flair:** none needed (pick one like "Showcase" / "Feedback" if it's offered).
**Rules to check in the panel:** self-promotion is allowed here, but posts that are only an ad get removed — the story
and the feedback ask matter.

## Steps

1. https://www.reddit.com/r/SideProject → **Create Post** → **Text**.
2. Paste the title, switch the body to **Markdown**, paste the body.
3. **Post**, then answer every comment that day.

## Title

```
I built Tachyon, a fast live TV player for Android TV, Fire TV, phones and desktop — free, no UI ads
```

## Body

```
Hi all, I'm the developer of Tachyon. It started as a weekend fix for my own annoyance and turned into the thing I spend most evenings on, so I'd love some outside eyes on it.

**The problem:** every live TV player I tried with my own playlist did something badly with a big library. Slow loading with 15,000 channels, a guide that never finished, ads in the menus, or the app quietly opening a second connection and kicking my other TV off the plan.

**What Tachyon is:** a player for the TV services you already have. You add your own Xtream Codes login, M3U playlist or Emby server (it doesn't come with any channels), and it gives you live TV with a proper guide, catch-up, movies and series.

What I focused on:

- **Speed at real sizes.** Tested against libraries of ~15,000 channels and 130,000 movies. The library is kept on the device, so after the first load it opens straight away.
- **One connection per service, always.** Zapping, previews, catch-up, movies: the old stream closes before the next one opens, so it never eats a second slot of your plan.
- **Playback that fixes itself.** Stalls, broken timestamps and odd encodings are repaired on the fly instead of freezing.
- **TV first.** A native Android TV / Google TV / Fire TV app built for the remote, plus Easy Settings: scan a QR code on the TV and set it up from your phone.
- **Free, no UI ads, no account to make.** There's a demo library so you can try everything before adding your own.

**How it's built:** the Android / TV app is Kotlin + Jetpack Compose with its own Media3-based player; the desktop app (Windows, macOS, Linux) is Electron + React; and there's a Fire TV (Vega OS) version in React Native. The core logic is kept 1:1 between them, so a fix lands everywhere.

**Get it** (Google Play, Amazon Appstore and the desktop downloads are all here): https://gmpatel.github.io/tachyon/

I'd really value feedback: what feels slow, what's confusing, and what you'd miss compared with the player you use now. I'll answer everything here.
```

## Likely questions — ready answers

- **"Is it open source?"** → "Not at the moment. It's free with no UI ads, and the website has the privacy policy."
- **"How do you make money?"** → "I don't — it's a hobby project I use every day."
- **"What did you learn?"** → a real lesson: keeping one connection per service across zaps, previews and casting
  was the hardest part; big libraries needed a compact on-device store.
