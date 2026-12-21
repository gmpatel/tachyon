# Amazon Appstore: resubmitting as 1.4.5 (fixing the 1.4.4 refusal)

On 2 Nov 2026 Amazon refused 1.4.4 under Content Policy. Primary and Functionality validation passed. It raised two issues.

## 1. "Promotional image / background image resembles third-party content owned by Android"

The promotional image we uploaded is the Google Play feature graphic. Its text says **"Android TV"** and names
other products (Xtream Codes, Emby). The app code doesn't need to change; only the images do.

**Do:**

1. Developer Portal → **Tachyon** → the new **1.4.5** version → **Images & Multimedia**.
2. **Promotional image:** replace it with [`graphics/amazon-promo-1024x500.png`](graphics/amazon-promo-1024x500.png).
   It has the same design, with only our own words: "Your Playlists · Media Servers", "TV · Phone · Tablet", "Freeware
   Forever", "No UI Ads · No Tracking".
3. **Fire TV background:** [`graphics/fire-tv-background-1920x1080.png`](graphics/fire-tv-background-1920x1080.png) —
   only our own logo and name. NEVER the variants in `graphics/fire-tv-background/` (the `-grid` / `-column` / `-panel`
   ones carry the line "Phone · Tablet · Android TV" and "Xtream Codes · M3U · Emby": exactly what was refused).
4. **Screenshots:** real app screens only, never a logo / feature-graphic lockup (those carry the same "Android TV"
   line):
   - Fire TV: `screenshots/tv/` 02–08 (1920 × 1080).
   - Tablet: `screenshots/tv/` 03–08 too (the tablet slot refuses the 1080 × 1920 phone shots; done 2026-11-03).
   Don't use any shot that shows an Android or Google TV home screen, a Google logo, or the word "Chromecast".
5. **Texts:** check that the short and long descriptions have no Android, Google, Google TV, Chromecast or Play wording.
   Our names are fine, and so are the plain words "TV", "phone", "tablet" and "Fire TV".

**Only if they flag the same image again:** open a case at https://developer.amazon.com/support/cases/new.
- Type: **Appstore**.
- Category: **App Submission and Certification**.
- Topic: **App Content Policy Review Results**.
- Message: *"All images are our own original artwork (Tachyon logo and wordmark, designed by GDroid). No third-party
  content is used. The earlier promotional image mentioned 'Android TV' as text; it has been replaced."*

## 2. "Incorrectly categorized as Movies & TV instead of Photos & Video"

**Do:** Developer Portal → **My Apps** → **Tachyon** → the **App Information** tab → **App category** (just under the App
ID) → set it to **Photos & Video**, then save.

## Then

1. Upload the 1.4.5 `Tachyon-1.4.5-<build>-android-native-play.aab` (as before: DRM **No**, 18+, all countries).
2. **Submit App**.
3. After approval, note the date in `.claude/memory/amazon-appstore-listing.md`.

Regenerate the image: `node scripts/generate-store-listing.mjs --graphics-only` (the `amazon-promo` entry in GRAPHICS,
`AMAZON_POINTS`).
