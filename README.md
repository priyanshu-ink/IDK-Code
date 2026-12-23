# IDK Kode — Single Repo (Web + PWA + Capacitor APK)

**I Don't Know Code** — 100% offline-first mobile code editor backed by IndexedDB.

## Repo Structure
- `www/index.html` — Single-file IDK Kode IDE
- `www/icon.svg` — Custom IDK Kode SVG logo (`#0B0912` / `#F5F1FF` / `#A879FF`)
- `www/manifest.json` — Installable PWA manifest
- `www/sw.js` — Offline-first Service Worker
- `capacitor.config.json` & `package.json` — Capacitor 6 Android config
- `.github/workflows/build-apk.yml` — Auto-builds Android APK + generates launcher icons from `www/icon.svg`
- `.github/workflows/deploy-web.yml` — Auto-deploys Web + PWA to GitHub Pages

## Quick Setup
1. Push this repo to GitHub (`main` branch).
2. **Web + PWA:** Go to *Repo Settings → Pages → Source: GitHub Actions*. Your PWA goes live automatically.
   *(Or deploy `www/` on Vercel with Output Directory = `www`.)*
3. **Android APK:** Open the **Actions** tab → **Build Web + APK (Capacitor)** → Download `IDK-Kode-debug-apk`.
