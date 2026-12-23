import type { DhikrItem } from '../types/tadhkirah';

export const DHIKR_LIST: DhikrItem[] = [
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: { bn: 'সুবহানাল্লাহ', en: 'SubhanAllah' },
    meaning: { bn: 'আল্লাহ পবিত্র', en: 'Glory be to Allah' },
    target: 33,
  },
  {
    id: 'alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: { bn: 'আলহামদুলিল্লাহ', en: 'Alhamdulillah' },
    meaning: { bn: 'সকল প্রশংসা আল্লাহর', en: 'All praise is for Allah' },
    target: 33,
  },
  {
    id: 'allahu-akbar',
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: { bn: 'আল্লাহু আকবার', en: 'Allahu Akbar' },
    meaning: { bn: 'আল্লাহ সর্বশ্রেষ্ঠ', en: 'Allah is the Greatest' },
    target: 34,
  },
  {
    id: 'la-ilaha-illallah',
    arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    transliteration: { bn: 'লা ইলাহা ইল্লাল্লাহ', en: 'La ilaha illallah' },
    meaning: { bn: 'আল্লাহ ছাড়া কোনো সত্য উপাস্য নেই', en: 'None has the right to be worshipped but Allah' },
    target: 100,
  },
  {
    id: 'astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    transliteration: { bn: 'আস্তাগফিরুল্লাহ', en: 'Astaghfirullah' },
    meaning: { bn: 'আমি আল্লাহর কাছে ক্ষমা চাই', en: 'I seek forgiveness from Allah' },
    target: 100,
  },
  {
    id: 'ya-rahman-ya-rahim',
    arabic: 'يَا رَحْمَٰنُ يَا رَحِيمُ',
    transliteration: { bn: 'ইয়া রহমান ইয়া রহিম', en: 'Ya Rahman Ya Rahim' },
    meaning: { bn: 'হে পরম করুণাময়, হে অসীম দয়ালু', en: 'O Most Compassionate, O Most Merciful' },
    target: 33,
  },
  {
    id: 'subhanallahi-wa-bihamdihi',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    transliteration: { bn: 'সুবহানাল্লাহি ওয়া বিহামদিহি', en: 'SubhanAllahi wa bihamdihi' },
    meaning: { bn: 'আল্লাহ পবিত্র এবং তাঁরই প্রশংসা', en: 'Glory and praise be to Allah' },
    target: 100,
  },
];
