# Apply for Access to Production (Google Play)

Play Console → **Dashboard → Apply for access to production**. New personal developer accounts must answer this form
after the closed test. Google reviews the answers, usually within 7 days. If it says no, run the closed test again and
apply again.

The answers below are written for the Google reviewer, ready to paste. They follow the form as of 2026-10-24: three
steps, and **every text box takes at most 300 characters**. Each answer below is under 300 characters as written. Before
you send them, replace every `[[…]]` with your real numbers and feedback, and keep the answer under 300 characters.
Keep the answers specific and true: vague or copied answers are the main reason Google refuses.

---

## 0. Before you click Apply

| ✓ | Check | Where |
|---|---|---|
| ☐ | **At least 12 testers opted in for the last 14 days in a row.** The button stays grey until then. Testers who leave the list reset the count. | Test and release → Closed testing → Testers |
| ☐ | The latest Play bundle is on the closed track: **1.3.5** (`release/1.3.5-2026.10.23.1817/…-android-native-play.aab`), with no Android Auto in its manifest. | Closed testing → Releases |
| ☐ | **Data safety updated for Service Sync.** Since 1.3.5, Service Sync is on by default and sends the services, logins included, to our server, sealed on the device first. Add the purpose **App functionality** to **Personal info → User IDs** (already ticked for diagnostics), and declare **Personal info → Other info** (service addresses and passwords) as collected, encrypted in transit, Optional = yes (it can be turned off), Purpose = **App functionality**, not shared. Keep deletion = Yes (by e-mail, with the App ID). A Data safety form that doesn't match the privacy policy is a common reason for refusal. | Policy → App content → Data safety |
| ☐ | Privacy policy URL = **https://gmpatel.github.io/tachyon/privacy.html** (the old gist is no longer updated). | App content → Privacy policy |
| ☐ | **DECIDE: the How To playlist examples.** The Play bundle still has About → How To → **Try Open Live TV** (Free TV, iptv-org, Pluto TV / Samsung TV Plus lists…) and the Australian live TV links. §7 of `play-store.md` says to avoid "playlist URLs or how to get channels help" in the Play build. This is the biggest IPTV-policy risk for the production review. **Safest:** hide these links in `-Pplay` builds, as Direct Update already is (ask Claude), and upload a new AAB before you apply. | android-native `-Pplay` |
| ☐ | Pre-launch report: no crashes, no blocking accessibility errors. | Test and release → Pre-launch report |
| ☐ | Device catalog shows TVs (Android TV / Google TV) and phones as supported. | Reach and devices → Device catalog |
| ☐ | Store listing, graphics, 8 screenshots per device type and the promo video (https://youtu.be/it2DV9mWMSs) are all filled in. | Main store listing (see `play-store.md`) |

---

## 1. About your closed test

### How did you recruit users for your closed test? For example, did you ask friends and family or use a paid testing provider? (≤ 300)

```
I asked friends, family and colleagues who already watch IPTV or run an Emby server at home, plus a few people from local tech and home-theatre groups. Each got the opt-in link by e-mail. No paid testing service was used.
```

Change it to how you really found them. If you used a paid testing service or a tester-swap group, say so: Google
allows it, but it checks whether the testers really used the app.

### How easy was it to recruit testers for your app?

Choose one: Very difficult · Difficult · Neither difficult nor easy · Easy · Very easy.

**Suggested:** *Difficult*, or *Neither*, whichever is true. An IPTV player needs testers who already have a provider
account or an Emby server, which narrows who can test it.

### Describe the engagement you received from testers during your closed test (≤ 300)

```
[[12+]] testers used it daily as their main TV player on Android TV, Fire TV, Mi Box and phones, with their own IPTV or Emby services (one with 130,000+ titles). Others tried the offline demo. We shipped new builds almost daily and testers updated and reported back.
```

### Provide a summary of the feedback you received from testers, and how you collected it (≤ 300)

```
Collected by [[e-mail / chat]], the app's optional crash reports and Play pre-launch reports. Main points: crashes on older TV boxes and huge libraries, live buffering, slow typing with a remote, small text, casting errors, and wanting one setup on TV, phone and PC.
```

---

## 2. About your app

### Who is the intended audience of your app? (≤ 300)

```
Adults (18+) who already pay an IPTV provider (Xtream Codes or M3U) or run their own Emby server, and want a fast, remote-friendly player on Android TV, Google TV, Fire TV or a phone. Tachyon provides no content: users bring their own legal service.
```

### Describe how your app provides value to users (≤ 300)

```
A free player with no UI ads that turns a provider's playlist or Emby server into a TV-style app: live TV with a full guide, catch-up, movies and series, subtitles, Chromecast. Fast with 100,000+ titles, works on Android 7 TV boxes, and has an offline demo.
```

### How many installs do you expect your app to have in its first year?

Choose a range (0–10K · 10K–100K · 100K–1M · 1M–10M · 10M+). **Suggested: 0–10K.** It is honest for a new,
unadvertised app, and a modest number raises no questions.

---

## 3. Your production readiness

### What changes did you make to your app based on what you learned during your closed test? (≤ 300)

```
~30 test builds (1.0.6 to 1.3.5): fixed crashes on Fire TV Stick, Mi Box and huge libraries; smoother live buffering; reliable casting; bigger text; set up the TV from a phone; one setup synced across devices; remote keys for volume and channels; pause on phone calls.
```

### How did you decide that your app is ready for production? (≤ 300)

```
No new crashes in the last [[N]] days and clean pre-launch reports. Every build passes our automated tests, runs on Android 7 to the latest on TV and phone emulators, and is checked on a Fire TV Stick, Mi Box, phones and a Chromecast. Listing, privacy and Data safety match the app.
```

For `[[N]]`, use the crash-free days in **Android vitals**. If a crash did show up recently, write
"No crashes since the [[date]] fix" instead.

---

## 4. After Google says yes

1. **Test and release → Production → Create new release:** add the same AAB that is on the closed track (or newer),
   and paste `release_notes.xml` from the release folder (What's New, ≤ 500 characters).
2. **Countries:** the same 177 as the closed test, or fewer. Leaving out countries with strict IPTV rules is fine.
3. **Staged rollout:** start at 20 %, watch Android vitals (crash and ANR rates) for 2–3 days, then go to 100 %.
4. **Form factors:** confirm the Android TV opt-in. The TV quality review runs separately and can take a few more days.
5. Keep the closed track for future test builds.

## 5. If Google refuses

The reply says which part was weak. The usual causes:

- too few testers who actually used the app;
- feedback that wasn't specific;
- no changes between test builds.

Keep the testers opted in, ship another closed-test build, and gather written feedback, such as a short form you send
to testers. Apply again after another 14 days.
