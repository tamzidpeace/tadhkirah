# Tadhkirah (تَذْكِرَة — তাযকিরাহ) — Responsive PWA Implementation Plan

> **Scope:** Build and fully verify the production Responsive PWA first. Do NOT run `npx cap add android` or build Android native code until the user reviews the verified PWA.

**Spec:** `docs/superpowers/specs/2026-12-23-tadhkirah-pwa-design.md`

## Checklist
- [x] Task 1: Save Superpowers Spec & Plan Docs
- [ ] Task 2: Dependencies, PWA Icons, Manifest & Boot Config
- [ ] Task 3: Types, Verified 36-Card Dataset, Decks, Dhikr & i18n (TDD)
- [ ] Task 4: Offline Utilities (Storage + Widget Sync, SFX, Haptics, Share PNG) & Tests
- [ ] Task 5: Global Styles & Cosmic Theme (`src/index.css`)
- [ ] Task 6: Modular Responsive UI Components & App Assembly
- [ ] Task 7: Verification — Unit Tests, Production Build & Live Browser Verification

## Task Details
1. **Task 1:** Spec & plan saved under `docs/superpowers/`.
2. **Task 2:** Install npm runtime/dev deps, add `"test": "vitest run"`, generate `pwa-512x512.png`, `pwa-192x192.png`, `apple-touch-icon.png` from `public/icon.svg`, update `vite.config.ts` (`#06110E`, remove portrait lock), add `vitest.config.ts`, update `index.html` defaults & FOUC script.
3. **Task 3:** Create `src/types/tadhkirah.ts`, `src/data/cards.ts` (36 verified cards: 12 dua, 12 ayah, 12 hadith), `src/data/decks.ts` (6 decks), `src/data/dhikr.ts` (7 adhkar), `src/i18n/ui.ts`, and `src/data/__tests__/cards.test.ts`.
4. **Task 4:** Create `src/utils/storage.ts`, `src/utils/sfx.ts`, `src/utils/haptics.ts`, `src/utils/shareCardImage.ts`, and `src/utils/__tests__/storage.test.ts`.
5. **Task 5:** Create `src/index.css` matching Cosmic Emerald Night & Fajr Dawn tokens, responsive card sizing, non-clipping flex scroll rules, calm 2D float animation, and reduced-motion guards.
6. **Task 6:** Build `CosmosCanvas`, `BismillahSplash`, `Navigation`, `TopBar`, `IlmCard`, `CardStage`, `VirtuesDrawer`, `SettingsDrawer`, `DecksView`, `MemorizeView`, `WidgetsView`, `ShortcutsModal`, `src/App.tsx`, and `src/main.tsx`.
7. **Task 7:** Run `npm test`, `npm run build`, verify `dist/sw.js` + `dist/manifest.webmanifest`, run `vite preview`, verify Desktop + Mobile in browser subagent, stop preview daemon, and report to user.
