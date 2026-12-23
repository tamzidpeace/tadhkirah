# Tadhkirah (تَذْكِرَة — তাযকিরাহ) Responsive PWA Design Spec

- **Date:** 2026-12-23
- **Status:** Approved for implementation (PWA first; Android + Native Widget in Phase 5 after user review)
- **Workspace:** `/Users/user/Development/opensource-projects/x-card`
- **Reference Prototype:** `prototype/tadhkirah-desktop-prototype.html`

## 1. Mission & Non-Negotiable Principles (Sadaqah Jariyah)
- Build an open-source, 100% offline-first Islamic micro-ilm card application for daily Duas, short Quranic Ayahs, and Authentic Hadiths.
- Zero ads, zero analytics/trackers, zero monetization, zero guilt streaks, zero backend calls.
- Every single card must carry a verified authentic reference (`Quran`, `Sahih`, or `Hasan`).

## 2. Tech Stack
- **Runtime:** React, TypeScript, Vite, Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion, `lucide-react`, `@capacitor/core`, `@capacitor/haptics`, `@capacitor/preferences`, `@capacitor/share`.
- **PWA:** `vite-plugin-pwa` (Workbox `autoUpdate`, offline asset precaching, Google Fonts `CacheFirst` runtime caching).
- **Testing:** Vitest + jsdom + `@testing-library/react` + `@testing-library/jest-dom`.
- **Future Native Phase (Phase 5):** Capacitor Android (`@capacitor/android`) + Native Home Screen Widget reading from `CapacitorStorage` `SharedPreferences`.

## 3. Visual Tokens & Motion System
- **Default Theme:** Cosmic Emerald Night (`data-theme="dark"` + `.dark` class, `#06110E` background).
- **Secondary Theme:** Fajr Dawn (`data-theme="light"`, `#F5EFE2` warm ivory parchment background).
- **Default Language:** Bangla (`bn`) with instant English (`en`) toggle.
- **Typography:**
  - Arabic: `Amiri` (default) or `Scheherazade New`, scalable (`sm` 0.88×, `md` 1×, `lg` 1.15×).
  - Bangla: `Hind Siliguri` (UI) & `Noto Serif Bengali` (editorial/meaning).
  - English: `Plus Jakarta Sans` (UI) & `Cormorant Garamond` (editorial/brand).
- **Calm 2D Motion:**
  - Gentle vertical idle float (`translate3d(0, 0, 0)` ↔ `translate3d(0, -5px, 0)`) that freezes on hover, pointerDown, focusWithin, or drag.
  - Smooth 2D horizontal swipe/slide (`drag="x"`, threshold `75px`).
  - Strictly NO 3D hover tilt, NO `rotateY(180deg)` card flip, NO 360° rotating `conic-gradient`, NO `backdrop-filter` + `preserve-3d`.
  - Respects `prefers-reduced-motion: reduce`.

## 4. Responsive Layout (Content-First Zen UX — 85–90% Reading Focus)
- **Desktop (`>= 1024px`):**
  - `76px` Left Zen Rail (`কার্ড`, `সংকলন`, `মুখস্থ`, `উইজেট`, `?` shortcuts, Settings).
  - `56px` slim top bar (`Tadhkirah تَذْكِرَة` on left; Category Filter pill + Settings button on right).
  - Centered Hero Card: `width: min(680px, 100%)`, `height: min(820px, calc(100% - 8px))` with flanking circular Prev/Next ghost buttons and a single quiet keyboard hint line below.
  - `400px` Right Slide-Over Drawers for Virtues (`ফজিলত`) and Settings.
- **Tablet (`768px–1023px`):**
  - Left rail hidden; slim top bar; centered Hero Card (`width: min(580px, 100%)`, `height: calc(100% - 8px)`).
  - Centered floating `54px` Bottom Dock (`max-width: 420px`).
  - Bottom Sheets for Virtues and Settings.
- **Mobile (`< 768px`):**
  - `48px` slim header; full-width 85–90% Hero Card; swipe-first (flanking arrows hidden); `54px` Bottom Dock; Bottom Sheets.
- **Non-Clipping Scroll Rule:**
  - `.card-center` uses `overflow-y: auto; flex: 1; min-height: 0; display: flex; flex-direction: column;`.
  - `.card-center-inner` uses `margin: auto 0; gap: 14px;` (never `justify-content: center` on an `overflow-y: auto` container).

## 5. Content Schema & Dataset (36 Verified Cards)
- `dua` (12 cards): `arabic` + toggleable `transliteration` (`bn`/`en`) + `meaning` (`bn`/`en`) + `fazilat` (`bn`/`en`) + `whenToRead` (`bn`/`en`) + `reference` (`bn`/`en`) + `grade`.
- `ayah` (12 cards): same required fields as `dua`.
- `hadith` (12 cards): `meaning` (`bn`/`en`) + `fazilat` (`bn`/`en`) + `whenToRead` (`bn`/`en`) + `reference` (`bn`/`en`) + `grade` (`Sahih` / `Hasan`), with NO `arabic` and NO `transliteration`.
- 6 Curated Decks (`morning-evening`, `anxiety-peace`, `knowledge-guidance`, `gratitude-patience`, `quranic-gems`, `prophetic-character`).
- 7 Authentic Adhkar for the interactive Tasbih counter on the Decks tab.

## 6. Offline Persistence, SFX & Android Widget Sync Contract
- `localStorage` keys: `tadhkirah_settings_v1`, `tadhkirah_bookmarks_v1`, `tadhkirah_tasbih_v1`.
- Widget sync via `@capacitor/preferences` (`CapacitorStorage` on Android): `widget_category`, `widget_title_bn`, `widget_title_en`, `widget_arabic`, `widget_meaning_bn`, `widget_meaning_en`, `widget_reference`, `widget_lang`.
- Offline Web Audio API synthesized SFX (`playClick`, `playSwipe`, `playSwitch`, `playTasbih`, `playWelcome`), default ON, toggleable in Settings.
- Exportable 1080×1350 Cosmic Emerald PNG poster via HTML5 `<canvas>` with Web Share API + download fallback.

## 7. Keyboard Shortcuts (Desktop)
- `←` / `→`: Previous / Next card
- `V`: Toggle Virtues drawer
- `R`: Toggle Recall (blur/reveal meaning) mode
- `B`: Bookmark / toggle memorize status for active card
- `S`: Toggle Settings drawer
- `Space`: Increment Tasbih counter (when on Decks tab)
- `?`: Open/close Keyboard Shortcuts modal
- `Escape`: Close active drawer/dropdown/modal/splash
