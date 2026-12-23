import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_SETTINGS,
  STORAGE_KEYS,
  applySettingsToDocument,
  loadBookmarks,
  loadSettings,
  loadTasbih,
  saveBookmarks,
  saveSettings,
  saveTasbih,
} from '../storage';

describe('Tadhkirah offline storage utilities', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
    document.documentElement.lang = 'bn';
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-arabic-font');
    document.documentElement.removeAttribute('data-arabic-size');
  });

  it('returns default Cosmic Night Bangla settings when storage is empty', () => {
    expect(loadSettings()).toEqual(DEFAULT_SETTINGS);
    expect(DEFAULT_SETTINGS.theme).toBe('dark');
    expect(DEFAULT_SETTINGS.language).toBe('bn');
  });

  it('recovers gracefully from corrupt JSON in localStorage', () => {
    localStorage.setItem(STORAGE_KEYS.settings, '{invalid json');
    localStorage.setItem(STORAGE_KEYS.bookmarks, 'not-json');
    localStorage.setItem(STORAGE_KEYS.tasbih, '[]');

    expect(loadSettings()).toEqual(DEFAULT_SETTINGS);
    expect(loadBookmarks()).toEqual({});
    expect(loadTasbih()).toEqual({});
  });

  it('persists settings, bookmarks, and tasbih counts accurately', () => {
    const updated = {
      ...DEFAULT_SETTINGS,
      language: 'en' as const,
      theme: 'light' as const,
      arabicFont: 'scheherazade' as const,
      arabicSize: 'lg' as const,
    };
    saveSettings(updated);
    expect(loadSettings()).toEqual(updated);

    saveBookmarks({ 'dua-anxiety-01': 'learning', 'ayah-inshirah-01': 'memorized' });
    expect(loadBookmarks()).toEqual({
      'dua-anxiety-01': 'learning',
      'ayah-inshirah-01': 'memorized',
    });

    saveTasbih({ subhanallah: 33, alhamdulillah: 12 });
    expect(loadTasbih()).toEqual({ subhanallah: 33, alhamdulillah: 12 });
  });

  it('filters invalid bookmark statuses and negative tasbih values', () => {
    localStorage.setItem(
      STORAGE_KEYS.bookmarks,
      JSON.stringify({ valid: 'memorized', bad: 'unknown' }),
    );
    localStorage.setItem(
      STORAGE_KEYS.tasbih,
      JSON.stringify({ ok: 5.8, neg: -3, nan: 'NaN' }),
    );

    expect(loadBookmarks()).toEqual({ valid: 'memorized' });
    expect(loadTasbih()).toEqual({ ok: 5 });
  });

  it('syncs settings onto documentElement attributes and .dark class', () => {
    applySettingsToDocument(DEFAULT_SETTINGS);
    expect(document.documentElement.lang).toBe('bn');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.documentElement.getAttribute('data-arabic-font')).toBe('amiri');
    expect(document.documentElement.getAttribute('data-arabic-size')).toBe('md');

    applySettingsToDocument({
      ...DEFAULT_SETTINGS,
      language: 'en',
      theme: 'light',
      arabicFont: 'scheherazade',
      arabicSize: 'lg',
    });
    expect(document.documentElement.lang).toBe('en');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(document.documentElement.getAttribute('data-arabic-font')).toBe('scheherazade');
    expect(document.documentElement.getAttribute('data-arabic-size')).toBe('lg');
  });
});
