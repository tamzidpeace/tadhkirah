export type CardCategory = 'dua' | 'ayah' | 'hadith';
export type CategoryFilter = 'all' | CardCategory;
export type MemorizeStatus = 'learning' | 'memorized';
export type Language = 'bn' | 'en';
export type ThemeMode = 'dark' | 'light';
export type ArabicFont = 'amiri' | 'scheherazade';
export type ArabicSize = 'sm' | 'md' | 'lg';
export type AppTab = 'cards' | 'decks' | 'memorize' | 'widgets';
export type CardGrade = 'Quran' | 'Sahih' | 'Hasan';

export interface LocalizedText {
  bn: string;
  en: string;
}

export interface IlmCardData {
  id: string;
  category: CardCategory;
  title: LocalizedText;
  arabic?: string;
  transliteration?: LocalizedText;
  meaning: LocalizedText;
  fazilat: LocalizedText;
  whenToRead: LocalizedText;
  reference: LocalizedText;
  grade: CardGrade;
  deckIds: string[];
}

export interface DeckItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  icon: 'sunrise' | 'heart' | 'book' | 'sparkles' | 'star' | 'compass';
  accent: 'emerald' | 'gold' | 'sky';
}

export interface DhikrItem {
  id: string;
  arabic: string;
  transliteration: LocalizedText;
  meaning: LocalizedText;
  target: number;
}

export interface AppSettings {
  language: Language;
  theme: ThemeMode;
  soundEnabled: boolean;
  showTransliteration: boolean;
  arabicFont: ArabicFont;
  arabicSize: ArabicSize;
}

export type BookmarkMap = Record<string, MemorizeStatus>;
export type TasbihMap = Record<string, number>;
