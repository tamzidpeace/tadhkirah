import type { CardCategory, CardGrade, Language } from '../types/tadhkirah';

export interface UIStrings {
  appName: string;
  brandBn: string;
  splashMeaning: string;
  splashStart: string;
  navCards: string;
  navDecks: string;
  navMemorize: string;
  navWidgets: string;
  filterAll: string;
  filterDua: string;
  filterAyah: string;
  filterHadith: string;
  clearDeck: string;
  save: string;
  learning: string;
  memorized: string;
  virtues: string;
  recallToggle: string;
  revealHint: string;
  share: string;
  whenToRead: string;
  fazilatTitle: string;
  referenceTitle: string;
  copyText: string;
  downloadPoster: string;
  copiedToast: string;
  sharedToast: string;
  downloadedToast: string;
  savedToast: string;
  learningToast: string;
  memorizedToast: string;
  removedToast: string;
  noArabicHadithBadge: string;
  kbdHint: string;
  swipeNextHint: string;
  swipePrevHint: string;
  shortcutsTitle: string;
  shortcutNav: string;
  shortcutVirtues: string;
  shortcutRecall: string;
  shortcutBookmark: string;
  shortcutSettings: string;
  shortcutTasbih: string;
  shortcutHelp: string;
  shortcutEsc: string;
  settingsTitle: string;
  langLabel: string;
  themeLabel: string;
  themeDark: string;
  themeLight: string;
  sfxLabel: string;
  sfxOn: string;
  sfxOff: string;
  translitLabel: string;
  translitShow: string;
  translitHide: string;
  arabicFontLabel: string;
  arabicSizeLabel: string;
  sizeSm: string;
  sizeMd: string;
  sizeLg: string;
  replaySplash: string;
  sadaqahTitle: string;
  sadaqahBody: string;
  decksTitle: string;
  decksSubtitle: string;
  cardsCountSuffix: string;
  tasbihTitle: string;
  tasbihSubtitle: string;
  tasbihReset: string;
  tasbihTapHint: string;
  tasbihTargetReached: string;
  memorizeTitle: string;
  memorizeSubtitle: string;
  memAll: string;
  memLearning: string;
  memDone: string;
  memEmptyTitle: string;
  memEmptyDesc: string;
  browseCards: string;
  practiceRecall: string;
  markMemorized: string;
  markLearning: string;
  removeBookmark: string;
  widgetsTitle: string;
  widgetsSubtitle: string;
  widget42Label: string;
  widget22Label: string;
  widgetSyncNote: string;
  pwaInstallTitle: string;
  pwaInstallDesc: string;
  pwaInstallBtn: string;
  pwaInstalled: string;
  pwaManualNote: string;
  offlineBadge: string;
  close: string;
  recallShort: string;
  undo: string;
  rotate: string;
  rotateHint: string;
  rotateDone: string;
  tasbihResetToast: string;
  swipeHint: string;
}

export const UI_STRINGS: Record<Language, UIStrings> = {
  bn: {
    appName: 'Tadhkirah',
    brandBn: 'তাযকিরাহ',
    splashMeaning: 'পরম করুণাময়, অসীম দয়ালু আল্লাহর নামে',
    splashStart: 'শুরু করুন',
    navCards: 'কার্ড',
    navDecks: 'সংকলন',
    navMemorize: 'মুখস্থ',
    navWidgets: 'উইজেট',
    filterAll: 'সব',
    filterDua: 'দোয়া',
    filterAyah: 'আয়াত',
    filterHadith: 'হাদিস',
    clearDeck: 'ফিল্টার সরান',
    save: 'সংরক্ষণ',
    learning: 'অনুশীলনে',
    memorized: 'মুখস্থ',
    virtues: 'ফজিলত',
    recallToggle: 'অনুশীলন মোড',
    revealHint: 'অর্থ দেখতে ট্যাপ করুন',
    share: 'শেয়ার',
    whenToRead: 'কখন পড়বেন',
    fazilatTitle: 'ফজিলত ও শিক্ষা',
    referenceTitle: 'সূত্র ও মান',
    copyText: 'টেক্সট কপি',
    downloadPoster: 'পোস্টার সেভ',
    copiedToast: 'টেক্সট কপি করা হয়েছে',
    sharedToast: 'কার্ড শেয়ার করা হয়েছে',
    downloadedToast: 'পোস্টার ডাউনলোড হয়েছে',
    savedToast: 'অনুশীলন তালিকায় যুক্ত হয়েছে',
    learningToast: 'অনুশীলনে রাখা হয়েছে',
    memorizedToast: 'মাশাআল্লাহ! মুখস্থ চিহ্নিত হয়েছে',
    removedToast: 'তালিকা থেকে সরানো হয়েছে',
    noArabicHadithBadge: 'সহীহ হাদিস',
    kbdHint: 'কার্ড বদলান · ফজিলত · অনুশীলন · সংরক্ষণ',
    swipeNextHint: 'পরের কার্ড',
    swipePrevHint: 'আগের কার্ড',
    shortcutsTitle: 'কীবোর্ড শর্টকাট',
    shortcutNav: 'আগের / পরের কার্ড',
    shortcutVirtues: 'ফজিলত প্যানেল খুলুন/বন্ধ করুন',
    shortcutRecall: 'অনুশীলন (অর্থ লুকানো) মোড',
    shortcutBookmark: 'সংরক্ষণ / মুখস্থ অবস্থা বদলান',
    shortcutSettings: 'সেটিংস খুলুন/বন্ধ করুন',
    shortcutTasbih: 'তাসবিহ গণনা (সংকলন ট্যাবে)',
    shortcutHelp: 'শর্টকাট তালিকা',
    shortcutEsc: 'খোলা প্যানেল বন্ধ করুন',
    settingsTitle: 'সেটিংস',
    langLabel: 'ভাষা',
    themeLabel: 'থিম',
    themeDark: 'কসমিক রাত',
    themeLight: 'ফজরের আলো',
    sfxLabel: 'সাউন্ড ইফেক্ট',
    sfxOn: 'চালু',
    sfxOff: 'বন্ধ',
    translitLabel: 'উচ্চারণ (বাংলা/ইংরেজি)',
    translitShow: 'দেখান',
    translitHide: 'লুকান',
    arabicFontLabel: 'আরবি ফন্ট',
    arabicSizeLabel: 'আরবি অক্ষরের আকার',
    sizeSm: 'ছোট',
    sizeMd: 'মাঝারি',
    sizeLg: 'বড়',
    replaySplash: 'বিসমিল্লাহ সূচনা আবার দেখুন',
    sadaqahTitle: 'সাদাকায়ে জারিয়া',
    sadaqahBody:
      'বিজ্ঞাপনমুক্ত, ট্র্যাকারমুক্ত ও ১০০% অফলাইন। কোনো সার্ভার বা ডেটা সংগ্রহ নেই—শুধু আল্লাহর সন্তুষ্টি ও উপকারী ইলম ছড়িয়ে দেওয়ার নিয়তে নির্মিত।',
    decksTitle: 'সংকলন ও তাসবিহ',
    decksSubtitle: 'যিকির গণনা করুন অথবা বিষয়ভিত্তিক কার্ড সংকলন বেছে নিন',
    cardsCountSuffix: 'টি কার্ড',
    tasbihTitle: 'দৈনন্দিন তাসবিহ',
    tasbihSubtitle: 'ট্যাপ করুন অথবা স্পেস চাপুন',
    tasbihReset: 'রিসেট',
    tasbihTapHint: 'গণনা করতে ট্যাপ করুন',
    tasbihTargetReached: 'মাশাআল্লাহ! লক্ষ্য পূর্ণ',
    memorizeTitle: 'মুখস্থ ও অনুশীলন',
    memorizeSubtitle: 'সংরক্ষিত দোয়া, আয়াত ও হাদিসগুলো শান্তভাবে চর্চা করুন',
    memAll: 'সবগুলো',
    memLearning: 'অনুশীলনে',
    memDone: 'মুখস্থ',
    memEmptyTitle: 'এখনও কোনো কার্ড সংরক্ষিত নেই',
    memEmptyDesc: 'যেকোনো কার্ডের ওপরে “সংরক্ষণ” বোতামে ট্যাপ করলে সেটি এখানে জমা থাকবে।',
    browseCards: 'কার্ড দেখুন',
    practiceRecall: 'অনুশীলনে খুলুন',
    markMemorized: 'মুখস্থ হয়েছে',
    markLearning: 'অনুশীলনে রাখুন',
    removeBookmark: 'সরান',
    widgetsTitle: 'উইজেট ও PWA অ্যাপ',
    widgetsSubtitle: 'হোম স্ক্রিন উইজেট প্রিভিউ এবং অফলাইন ইনস্টলেশন',
    widget42Label: 'অ্যান্ড্রয়েড উইজেট (৪×২)',
    widget22Label: 'কমপ্যাক্ট উইজেট (২×২)',
    widgetSyncNote: 'বর্তমানে খোলা কার্ডটি স্বয়ংক্রিয়ভাবে উইজেটে সিঙ্ক হয় (ক্যাপাসিটর স্টোরেজের মাধ্যমে)।',
    pwaInstallTitle: 'অফলাইন অ্যাপ হিসেবে ইনস্টল করুন',
    pwaInstallDesc: 'ইন্টারনেট ছাড়াই ফোন, ট্যাব বা ল্যাপটপ থেকে দ্রুত খুলুন—একদম বিজ্ঞাপনমুক্ত।',
    pwaInstallBtn: 'Tadhkirah ইনস্টল করুন',
    pwaInstalled: 'ইতিমধ্যেই ইনস্টল করা আছে',
    pwaManualNote: 'ব্রাউজার মেনু থেকে “Add to Home Screen” অথবা “Install App” নির্বাচন করুন।',
    offlineBadge: '১০০% অফলাইন প্রস্তুত',
    close: 'বন্ধ করুন',
    recallShort: 'অনুশীলন',
    undo: 'ফিরিয়ে আনুন',
    rotate: 'ঘুরান',
    rotateHint: 'যেকোনো দিকে টেনে ঘুরান',
    rotateDone: 'সামনে আনুন',
    tasbihResetToast: 'গণনা শূন্য করা হয়েছে',
    swipeHint: 'কার্ড বদলাতে ডানে বা বাঁয়ে টানুন',
  },
  en: {
    appName: 'Tadhkirah',
    brandBn: 'তাযকিরাহ',
    splashMeaning: 'In the name of Allah, the Most Compassionate, Most Merciful',
    splashStart: 'Begin',
    navCards: 'Cards',
    navDecks: 'Decks',
    navMemorize: 'Memorize',
    navWidgets: 'Widgets',
    filterAll: 'All',
    filterDua: 'Dua',
    filterAyah: 'Ayah',
    filterHadith: 'Hadith',
    clearDeck: 'Clear filter',
    save: 'Save',
    learning: 'Learning',
    memorized: 'Memorized',
    virtues: 'Virtues',
    recallToggle: 'Recall Mode',
    revealHint: 'Tap to reveal meaning',
    share: 'Share',
    whenToRead: 'When to Read',
    fazilatTitle: 'Virtues & Reflection',
    referenceTitle: 'Reference & Grade',
    copyText: 'Copy Text',
    downloadPoster: 'Save Poster',
    copiedToast: 'Text copied to clipboard',
    sharedToast: 'Card shared',
    downloadedToast: 'Poster image downloaded',
    savedToast: 'Added to learning list',
    learningToast: 'Moved to learning',
    memorizedToast: 'MashaAllah! Marked as memorized',
    removedToast: 'Removed from saved list',
    noArabicHadithBadge: 'Authentic Hadith',
    kbdHint: 'Navigate · Virtues · Recall · Save',
    swipeNextHint: 'Next',
    swipePrevHint: 'Previous',
    shortcutsTitle: 'Keyboard Shortcuts',
    shortcutNav: 'Previous / Next card',
    shortcutVirtues: 'Toggle Virtues drawer',
    shortcutRecall: 'Toggle Recall (blur meaning) mode',
    shortcutBookmark: 'Save / toggle memorize status',
    shortcutSettings: 'Toggle Settings drawer',
    shortcutTasbih: 'Increment Tasbih (on Decks tab)',
    shortcutHelp: 'Show shortcuts list',
    shortcutEsc: 'Close open drawer or modal',
    settingsTitle: 'Settings',
    langLabel: 'Language',
    themeLabel: 'Theme',
    themeDark: 'Cosmic Night',
    themeLight: 'Fajr Dawn',
    sfxLabel: 'Sound Effects',
    sfxOn: 'On',
    sfxOff: 'Off',
    translitLabel: 'Transliteration',
    translitShow: 'Show',
    translitHide: 'Hide',
    arabicFontLabel: 'Arabic Font',
    arabicSizeLabel: 'Arabic Size',
    sizeSm: 'Small',
    sizeMd: 'Medium',
    sizeLg: 'Large',
    replaySplash: 'Replay Bismillah Splash',
    sadaqahTitle: 'Sadaqah Jariyah',
    sadaqahBody:
      'Ad-free, tracker-free, and 100% offline. No backend or data collection—built purely for Allah’s pleasure and beneficial remembrance.',
    decksTitle: 'Decks & Tasbih',
    decksSubtitle: 'Count daily Dhikr or explore curated topic collections',
    cardsCountSuffix: 'cards',
    tasbihTitle: 'Daily Tasbih',
    tasbihSubtitle: 'Tap the counter or press Space',
    tasbihReset: 'Reset',
    tasbihTapHint: 'Tap to count',
    tasbihTargetReached: 'MashaAllah! Target reached',
    memorizeTitle: 'Memorize & Review',
    memorizeSubtitle: 'Practice your saved Duas, Ayahs, and Hadiths calmly at your own pace',
    memAll: 'All',
    memLearning: 'Learning',
    memDone: 'Memorized',
    memEmptyTitle: 'No saved cards yet',
    memEmptyDesc: 'Tap “Save” on any card to keep it here for quiet review and memorization.',
    browseCards: 'Browse Cards',
    practiceRecall: 'Open in Recall Mode',
    markMemorized: 'Mark Memorized',
    markLearning: 'Move to Learning',
    removeBookmark: 'Remove',
    widgetsTitle: 'Widgets & PWA App',
    widgetsSubtitle: 'Home screen widget previews and offline app installation',
    widget42Label: 'Android Widget (4×2)',
    widget22Label: 'Compact Widget (2×2)',
    widgetSyncNote: 'Your active card stays synced locally for native Android home screen widgets via Capacitor storage.',
    pwaInstallTitle: 'Install as Offline App',
    pwaInstallDesc: 'Launch Tadhkirah instantaneously on mobile, tablet, or laptop—offline and distraction-free.',
    pwaInstallBtn: 'Install Tadhkirah',
    pwaInstalled: 'Already installed',
    pwaManualNote: 'Use your browser menu and choose “Add to Home Screen” or “Install App”.',
    offlineBadge: '100% Offline Ready',
    close: 'Close',
    recallShort: 'Recall',
    undo: 'Undo',
    rotate: 'Rotate',
    rotateHint: 'Drag in any direction to turn it',
    rotateDone: 'Back to front',
    tasbihResetToast: 'Count reset to zero',
    swipeHint: 'Swipe left or right to change cards',
  },
};

export function formatNumber(value: number, lang: Language): string {
  return value.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US', { useGrouping: false });
}

export function getCategoryLabel(category: CardCategory, lang: Language): string {
  const t = UI_STRINGS[lang];
  if (category === 'dua') return t.filterDua;
  if (category === 'ayah') return t.filterAyah;
  return t.filterHadith;
}

export function getGradeLabel(grade: CardGrade, lang: Language): string {
  if (lang === 'bn') {
    if (grade === 'Quran') return 'কোরআন';
    if (grade === 'Sahih') return 'সহীহ';
    return 'হাসান';
  }
  return grade;
}
