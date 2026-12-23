import { Preferences } from '@capacitor/preferences';
import type {
  AppSettings,
  BookmarkMap,
  IlmCardData,
  Language,
  TasbihMap,
} from '../types/tadhkirah';

export const STORAGE_KEYS = {
  settings: 'tadhkirah_settings_v1',
  bookmarks: 'tadhkirah_bookmarks_v1',
  tasbih: 'tadhkirah_tasbih_v1',
} as const;

export const DEFAULT_SETTINGS: AppSettings = {
  language: 'bn',
  theme: 'dark',
  soundEnabled: true,
  showTransliteration: true,
  arabicFont: 'amiri',
  arabicSize: 'md',
};

function safeGetStorage(key: string): string | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeSetStorage(key: string, value: string): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, value);
    }
  } catch {
    // Ignore quota/privacy errors
  }
}

export function loadSettings(): AppSettings {
  const raw = safeGetStorage(STORAGE_KEYS.settings);
  if (!raw) return { ...DEFAULT_SETTINGS };
  try {
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      language: parsed.language === 'en' || parsed.language === 'bn' ? parsed.language : DEFAULT_SETTINGS.language,
      theme: parsed.theme === 'light' || parsed.theme === 'dark' ? parsed.theme : DEFAULT_SETTINGS.theme,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : DEFAULT_SETTINGS.soundEnabled,
      showTransliteration:
        typeof parsed.showTransliteration === 'boolean'
          ? parsed.showTransliteration
          : DEFAULT_SETTINGS.showTransliteration,
      arabicFont:
        parsed.arabicFont === 'scheherazade' || parsed.arabicFont === 'amiri'
          ? parsed.arabicFont
          : DEFAULT_SETTINGS.arabicFont,
      arabicSize:
        parsed.arabicSize === 'sm' || parsed.arabicSize === 'md' || parsed.arabicSize === 'lg'
          ? parsed.arabicSize
          : DEFAULT_SETTINGS.arabicSize,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: AppSettings): void {
  safeSetStorage(STORAGE_KEYS.settings, JSON.stringify(settings));
}

export function loadBookmarks(): BookmarkMap {
  const raw = safeGetStorage(STORAGE_KEYS.bookmarks);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: BookmarkMap = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (val === 'learning' || val === 'memorized') {
        clean[key] = val;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveBookmarks(bookmarks: BookmarkMap): void {
  safeSetStorage(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
}

export function loadTasbih(): TasbihMap {
  const raw = safeGetStorage(STORAGE_KEYS.tasbih);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: TasbihMap = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (typeof val === 'number' && Number.isFinite(val) && val >= 0) {
        clean[key] = Math.floor(val);
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveTasbih(tasbih: TasbihMap): void {
  safeSetStorage(STORAGE_KEYS.tasbih, JSON.stringify(tasbih));
}

export function applySettingsToDocument(settings: AppSettings): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.lang = settings.language;
  root.setAttribute('data-theme', settings.theme);
  root.setAttribute('data-arabic-font', settings.arabicFont);
  root.setAttribute('data-arabic-size', settings.arabicSize);
  if (settings.theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export async function syncWidgetCard(card: IlmCardData, language: Language): Promise<void> {
  const entries: Array<[string, string]> = [
    ['widget_category', card.category],
    ['widget_title_bn', card.title.bn],
    ['widget_title_en', card.title.en],
    ['widget_arabic', card.arabic ?? ''],
    ['widget_meaning_bn', card.meaning.bn],
    ['widget_meaning_en', card.meaning.en],
    ['widget_reference', language === 'bn' ? card.reference.bn : card.reference.en],
    ['widget_lang', language],
  ];

  try {
    await Promise.all(entries.map(([key, value]) => Preferences.set({ key, value })));
  } catch {
    // Web / non-Capacitor safe fallback
  }
}
