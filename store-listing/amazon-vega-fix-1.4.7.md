# Fixing the Rejected Vega Submission with 1.4.7

**Status (2026-11-11):** Amazon rejected the separate Vega app listing that was submitted with 1.4.6. The fix is to
put the Vega app on the **existing, live Fire OS listing** as a second file, using 1.4.7.

This guide replaces choice A in [vega-appstore.md](vega-appstore.md). Do not resubmit the rejected app.

---

## 1. Why it was rejected

Amazon's report: *"Your app does not add unique content to the Appstore or is a repetitive of other apps that are
already available"* (Minimum Functionality and Spam Policy).

- **What failed:** the listing only. Primary Validation passed, and Functionality Validation passed on 3 of 3 devices.
- **Why:** the rejected app had the same title ("Tachyon: Lightning-Fast IPTV"), texts and screenshots as the Fire OS
  listing, which is already live. Amazon treats a second listing like that as a duplicate.

## 2. What Amazon's docs say

From Amazon's [Vega app submission](https://developer.amazon.com/docs/vega/2.0/app-submission.html) page:

| Rule | Amazon's words / meaning |
|---|---|
| One listing is the recommended route | *"Although not recommended, you can also choose to submit your Vega OS binary as a new app submission."* |
| Same package name for both files | *"Your package name for both the Fire OS binary and Vega OS binary are the same."* |
| How to add the Vega file | open the existing app → **Add Upcoming Version** → upload the VPKG → **Target Your App → Edit supported devices → Amazon Fire TV tab → Amazon Vega TV** section |
| Version numbers | the APK's version code and the VPKG's build number are checked **separately**: each must be higher than the previous file **of its own kind** |
| Shared listing | title, descriptions, screenshots and pricing are entered once and shared by both files, and reviews are combined |
| Wording | *"Do not mention 'Vega' in any field."* |
| Manifest | the VPKG must register `com.amazon.category.main` (ours does: [vega/manifest.toml](../vega/manifest.toml)) |

## 3. Why the 1.4.7 Vega files can't be uploaded as they are

| | Package name |
|---|---|
| Fire OS app on the live listing | `app.tachyon.android` |
| Vega files in `release/1.4.7-2026.11.11.0742/` | `app.tachyon.vega` ✗ |

The package names differ, so the console won't attach those VPKGs to the Fire OS listing. The Vega app has to be
**rebuilt with the package name `app.tachyon.android`** first (Part A).

---

## Part A: rebuild the Vega 1.4.7 package (code work, done in this repo)

This is allowed now because the Vega app has never been public.

1. **Rename the package** from `app.tachyon.vega` to `app.tachyon.android`:
   - [vega/manifest.toml](../vega/manifest.toml): `id = "app.tachyon.android"` and the component
     `id = "app.tachyon.android.main"`;
   - [vega/app.json](../vega/app.json): `"name": "app.tachyon.android.main"`;
   - [vega/src/platform/index.ts](../vega/src/platform/index.ts): `PACKAGE` becomes `app.tachyon.android`. The App
     Store link (`amzn://apps/android?p=…`) then opens the shared listing.
   - the `tools/vega/*` scripts and docs that launch or find `app.tachyon.vega.main`.
2. **Keep the App ID the same.** The App ID seed strings keep the literal `app.tachyon.vega`
   (`vega:app.tachyon.vega:sn|mid|mac|rnd:…`), held in their own constant. Every device that already has an App ID
   keeps it ([app-id-frozen](../.claude/memory/app-id-frozen.md)).
3. Commit the change. Release packages are built only from a commit.
4. Rebuild the Vega packages of 1.4.7 in place: `npm run release:vega:last`. It builds them with version 1.4.7, build
   2026.11.11.0742 and a new higher `build-number` (the patch tag it makes is deleted: they simply REPLACE 1.4.7's Vega
   files). It writes
   `Tachyon-1.4.7-2026.11.11.0742-vega-armv7.vpkg` (plus `-aarch64` and `-x86_64`) and uploads them to the release's
   Dropbox folder. They are never linked publicly.
5. **Check the file** before uploading it (in WSL; `vpt` can't read a `/mnt/c/…` path, so copy it first):
   `source ~/vega/env && cp <path>/Tachyon-1.4.7-2026.11.11.0742-vega-armv7.vpkg /tmp/t.vpkg && vega exec vpt info /tmp/t.vpkg --json`
   → **`id` = `app.tachyon.android`**, `version` = `1.4.7`. If it still says `app.tachyon.vega`, it is the old file:
   don't upload it. (`tools/vega/build.sh` now refuses to ship a package whose id isn't the manifest's.)

   **✅ DONE 2026-11-11:** the 1.4.7 Vega packages were rebuilt from commit 40df973 and REPLACE the old ones (no patch,
   no patch tag), build number **3609177**, `id` `app.tachyon.android` checked, store check clean. The old `app.tachyon.vega` files were overwritten,
   both in `release/1.4.7-2026.11.11.0742/` and in Dropbox `/Releases/Tachyon/1.4.7-2026.11.11.0742/`, and the
   SHA256SUMS were re-signed. Vega files are never on Google Drive.
6. **Check it on the stick:** uninstall the old copy (`app.tachyon.vega`; it is a different app now), install the new
   `.vpkg`, then test: Landing → demo → Home, Live TV, a channel plays, a movie plays, Back from every screen, Back on the
   first screen leaves the app, Settings → About shows the same App ID as before.

---

## Part B: Developer Console (your steps)

### B1. The rejected app

Leave it alone and **don't resubmit it**. It isn't published anywhere, and its package (`app.tachyon.vega`) is not the
new one, so it can't clash with the shared listing. The console has no delete option for it (checked 2026-11-11). To
have it removed anyway (optional): **Contact Us → Appstore → "Content Policy and Test Results"**, and ask Amazon to
remove the rejected app with SKU `app.tachyon.vega`, because the Vega file now goes on the existing listing.

### B2. Check the Fire OS listing's state first

Console → **My Apps → Tachyon: Lightning-Fast IPTV** (the live one, package `app.tachyon.android`).

| What you see | What to do |
|---|---|
| An upcoming version is **not submitted yet** (a draft, e.g. the 1.4.7 Fire OS update) | add the Vega file to **that** version (B3, from step 2) |
| An upcoming version is **Submitted / Under Review** | wait until it is live, then do B3. Or use **Cancel review**, add the Vega file, and submit both together. |
| No upcoming version | B3 from step 1 |

### B3. Add the Vega file

1. **Add Upcoming Version** (top of the app's page).
2. **Upload Your App File:**
   - **Fire OS file:** once the 1.4.7 Fire OS update is live, its file carries over into the new upcoming version.
     **Leave it there; don't remove or re-upload it.** (Only if 1.4.7 isn't on the listing at all, upload
     `Tachyon-1.4.7-2026.11.11.0742-android-native-amazon.aab`, never the `-play.aab`.)
   - **Add the Vega file:** `Tachyon-1.4.7-2026.11.11.0742-vega-armv7.vpkg` **from Part A** (package
     `app.tachyon.android`). Add the `-aarch64.vpkg` only if the console asks for it. Never upload `-x86_64`.
   - DRM: **No**. Export compliance: ticked.
   - **Release notes:** the 1.4.7 What's New from [release-notes.md](release-notes.md) (the six `- ` lines under
     `## 1.4.7 → ### What's New`). They don't name Vega.
3. **Target Your App → Edit supported devices → Amazon Fire TV tab:**
   - **Amazon Vega TV:** tick every device for the Vega file.
   - Keep every Fire OS Fire TV device (and the Fire tablets, if they were ticked) on the APK, as before.
   - Watch for a **"Reduced device support"** warning. Fire OS devices must not drop off.
4. **User data privacy:** answer the questionnaire with the **1.4.7 list**: crash logs, app activity (viewing
   statistics, search history, categories opened) and playback problem reports, on top of the earlier answers. The list
   is in [amazon-appstore.md §3](amazon-appstore.md#user-data-privacy). Both apps send the same data in 1.4.7.
5. **Appstore Details:** the texts are now shared, so every claim must be true for **both** apps. Replace the Fire OS
   texts with the versions in [vega-appstore.md §3.4](vega-appstore.md#34-appstore-details) (short description, long
   description, feature bullets). Those are true for both apps. They leave out what only the Fire OS app has: RTSP /
   multicast streams, AV1, Dolby / DTS decoding, reminders, 250 % volume and tablet gestures.
   - The Vega texts say "on your Fire TV". If Fire tablets stay ticked, that still holds; you can add "and Fire tablet"
     in the first long-description line.
   - Keywords, icons and the Fire TV background stay as they are.
   - Screenshots: keep the current Fire OS set ([screenshots/tv/](screenshots/tv/) 02 → 08). Both apps share the same
     screens.
   - No "Vega" anywhere, and no Google / Android / Chromecast / Play words.
6. **Review & Submit → Testing instructions** (paste):

   ```
   This version adds a build for Fire TV devices on the new Fire TV OS to the existing app; the package name is the same. No sign-in is needed and neither build contains ad SDKs or ad network libraries. Tachyon is a media player only: it ships no channels or content. On first start it opens on Landing with the built-in offline demo service "GDroid Fake", whose channels, movies, series, posters and TV guide are all generated, so Live TV, Movies, Series, the TV Guide, Search and playback can be tested without any account. Select the demo service tile, then OK.

   Remote: up / down / left / right, OK and Back reach every screen. In the player, up / down changes channel, OK shows the controls, holding OK opens the All Channels grid, Back exits. Settings → About → How To explains every feature.
   ```

   The testing notes are seen only by the reviewer. They still avoid the word "Vega" to stay on the safe side of
   Amazon's rule.
7. **Submit App.**

### B4. If Amazon rejects it again

- **The report names the Vega file**, for example a crash: fix it, run `npm run release:vega:last` again (it makes a
  higher build number), add an upcoming version and swap in the new `.vpkg`.
- **The report says "repetitive" again on the shared listing:** use **Contact Us → Appstore → "Content Policy and Test
  Results"**. Say that this is one app listing carrying a Fire OS APK and a Fire TV (new OS) VPKG with the same package
  name, as the Vega submission docs recommend.

---

## Part C: after it's live

- From now on, **every release updates ONE listing**: Add Upcoming Version → the new `-android-native-amazon.aab`
  **and** the new `-vega-armv7.vpkg` → What's New → Submit. Every full release builds both with the right package name:
  `scripts/release.mjs` stops before building anything when `vega/manifest.toml`'s id isn't android-native's
  `applicationId` (or the `.main` component / `vega/app.json` name don't match), and `tools/vega/build.sh` refuses a
  `.vpkg` whose id isn't the manifest's. A full release's Vega build number = its versionCode, always above 3609177.
- The site's Vega "coming soon" becomes the same Amazon link as Fire OS:
  `https://www.amazon.com/gp/mas/dl/android?p=app.tachyon.android` (`scripts/build-site.mjs`).
- Note the live date in `.claude/memory/amazon-appstore-listing.md`.
- [vega-appstore.md](vega-appstore.md) §3 onward and [amazon-appstore.md](amazon-appstore.md) §3 ("The Vega OS app has
  its own listing") are rewritten for the shared listing.

Sources: [Amazon: Vega app submission](https://developer.amazon.com/docs/vega/2.0/app-submission.html) ·
[Amazon: Cloud App Program, migrating to Vega OS](https://developer.amazon.com/docs/cloud-app-program/amazon-cap-migrate-vega-os.html)
