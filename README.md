# Tadhkirah — تَذْكِرَة — তাযকিরাহ

![Version](https://img.shields.io/badge/version-v0.1.0--beta.2-E2BA66?style=flat-square)
![Status](https://img.shields.io/badge/status-beta-0E5A45?style=flat-square)
![Offline](https://img.shields.io/badge/offline-100%25%20PWA-38C998?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

An open-source, **100% offline-first**, ad-free, tracker-free Islamic micro-ilm card app for **daily Duas**, **short Quranic Ayahs**, and **Authentic Hadiths** — built purely as **Sadaqah Jariyah** to replace idle doomscrolling with calm, authentic remembrance.

> **Website:** https://tamzidpeace.github.io/tadhkirah/
>
> **Live Beta PWA:** https://tamzidpeace.github.io/tadhkirah/app/
>
> *Note: Tadhkirah is currently in **Beta (`v0.1.0-beta.2`)** while testing PWA UX, offline caching, and content accuracy across mobile and desktop devices.*

---

## Install as a Mobile or Desktop App (PWA)

- **Android (Chrome):** Open https://tamzidpeace.github.io/tadhkirah/app/ → tap menu (`⋮`) → **Install app** / **Add to Home screen**.
- **iOS (Safari):** Open https://tamzidpeace.github.io/tadhkirah/app/ → tap **Share** → **Add to Home Screen**.
- **Desktop (Chrome / Edge):** Click the install icon in the address bar (or open the **Widgets** tab inside the app).

---

## Features

- **36 Verified Authentic Cards** (bilingual Bangla default + English toggle):
  - **12 Daily Duas** — Arabic text + toggleable transliteration + meaning + Fazilat + when to read + reference & grade.
  - **12 Short Quranic Ayahs** — Arabic text + toggleable transliteration + meaning + reflection + reference (`Quran`).
  - **12 Authentic Hadiths** — Bangla & English text + reflection + context + reference & grade (`Sahih` / `Hasan`).
- **Content-First Zen UX (85–90% Reading Focus):**
  - Desktop (`>= 1024px`): ultra-slim `76px` Left Zen Rail, centered Hero Card, flanking Prev/Next arrows, and Right Slide-Over Drawers.
  - Tablet & Mobile: swipe-first 2D card reader, compact `54px` floating Bottom Dock, and Bottom Sheets.
- **Two Celestial Themes:** **Cosmic Emerald Night** (default dark with twinkling starfield & subtle astrolabe) and **Fajr Dawn** (warm ivory light).
- **Calm 60fps 2D Motion:** Gentle vertical idle float that freezes on hover, touch, or focus — respects `prefers-reduced-motion`.
- **Bismillah Splash & Offline SFX:** Synthesized Web Audio API sounds (water drops, wooden tasbih beads, moving air while a card swipes or turns; no bells or melodies) — zero external audio files.
- **Memorization & Recall Mode (`R`):** Blur meanings for active self-testing, bookmark cards as *Learning* or *Memorized* (zero guilt streaks).
- **Decks & Interactive Tasbih:** 6 curated topic collections + 7 authentic Adhkar tap-to-count Tasbih (with `Space` key support on desktop).
- **Shareable PNG Poster:** Export any card as a 1080×1350 Cosmic Emerald PNG via Web Share API or direct download.
- **Zero Backend, Zero Tracking:** Everything lives locally in `localStorage` and Capacitor `Preferences`.

### Desktop Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `←` / `→` | Previous / Next card |
| `V` | Toggle Virtues (`ফজিলত`) drawer |
| `R` | Toggle Recall mode (blur/reveal meaning) |
| `B` | Save / toggle memorize status |
| `S` | Toggle Settings drawer |
| `Space` | Increment Tasbih counter (on Decks tab) |
| `?` | Show shortcuts list |
| `Esc` | Close active drawer, modal, or splash |

---

## Tech Stack

- **UI & Build:** React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, `lucide-react`
- **Offline / PWA:** `vite-plugin-pwa` (Workbox `autoUpdate`, precaching, `CacheFirst` fonts)
- **Native Bridge (Next Phase):** Capacitor (`@capacitor/core`, `@capacitor/haptics`, `@capacitor/preferences`, `@capacitor/share`, `@capacitor/android`)
- **Testing:** Vitest, jsdom, Testing Library

---

## Local Development

```bash
npm install
npm run dev       # Start local dev server
npm test          # Run Vitest unit tests
npm run build     # Type-check & build production PWA into dist/
npm run preview   # Preview production build locally
```

GitHub Pages serves the public website (`site/`) at `/tadhkirah/` and the PWA at `/tadhkirah/app/`. To build and preview both locally:

```bash
npm run build:site     # Writes dist-site/
npm run preview:site
```

---

## Roadmap

- [x] **v0.1.0-beta.2:** Smooth Tinder-style 1:1 swipe physics & live stacked card reveal
- [x] **v0.1.0-beta.1:** Responsive Offline PWA (Mobile, Tablet, Laptop, Desktop) deployed on GitHub Pages
- [ ] Beta feedback, card verification, and UX refinement
- [ ] **Phase 5:** Native Android APK via Capacitor + Native `4×2` & `2×2` Home Screen Widgets reading synced `CapacitorStorage`
- [ ] **v1.0.0:** Public stable release

---

## Contributing Verified Cards

Every card in Tadhkirah must be authentic and verifiable. To propose a new Dua, Ayah, or Hadith via Pull Request:

1. Add the entry to `src/data/cards.ts` with a unique `id`.
2. **Duas & Ayahs** must include accurate vocalized `arabic`, `transliteration` (`bn` & `en`), `meaning` (`bn` & `en`), `fazilat` (`bn` & `en`), `whenToRead` (`bn` & `en`), and `reference` (`bn` & `en`).
3. **Hadiths** must omit `arabic` and `transliteration`, provide accurate `bn` & `en` translation, and carry a verified `Sahih` or `Hasan` reference.
4. Assign at least one valid `deckIds` entry from `src/data/decks.ts`.
5. Run `npm test && npm run build` and ensure all checks pass before opening the PR.

---

## Sadaqah Jariyah & License

Built purely for the pleasure of Allah with zero ads, zero monetization, and zero analytics.
Licensed under the [MIT License](LICENSE).
