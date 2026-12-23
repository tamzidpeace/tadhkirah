import type { DeckItem } from '../types/tadhkirah';

export const DECKS: DeckItem[] = [
  {
    id: 'morning-evening',
    title: { bn: 'সকাল ও সন্ধ্যা', en: 'Morning & Evening' },
    subtitle: {
      bn: 'দিনের শুরু ও শেষে সুরক্ষা ও বরকতের দোয়া',
      en: 'Protection & blessings to begin and end your day',
    },
    icon: 'sunrise',
    accent: 'gold',
  },
  {
    id: 'anxiety-peace',
    title: { bn: 'দুশ্চিন্তা ও প্রশান্তি', en: 'Anxiety & Peace' },
    subtitle: {
      bn: 'কষ্ট, ভয় ও অস্থির হৃদয়ের জন্য সান্ত্বনা',
      en: 'Comfort and calm for anxious or heavy hearts',
    },
    icon: 'heart',
    accent: 'emerald',
  },
  {
    id: 'knowledge-guidance',
    title: { bn: 'ইলম ও হেদায়াত', en: 'Knowledge & Guidance' },
    subtitle: {
      bn: 'উপকারী জ্ঞান ও সত্য পথে অবিচল থাকার শিক্ষা',
      en: 'Seeking beneficial knowledge and steady guidance',
    },
    icon: 'book',
    accent: 'sky',
  },
  {
    id: 'gratitude-patience',
    title: { bn: 'শোকর ও সবর', en: 'Gratitude & Patience' },
    subtitle: {
      bn: 'কৃতজ্ঞতা, ধৈর্য ও আল্লাহর ওপর তাওয়াক্কুল',
      en: 'Thankfulness, perseverance, and reliance on Allah',
    },
    icon: 'sparkles',
    accent: 'gold',
  },
  {
    id: 'quranic-gems',
    title: { bn: 'কোরআনের রত্ন', en: 'Quranic Gems' },
    subtitle: {
      bn: 'ছোট, গভীর অর্থবহ ও মুখস্থযোগ্য আয়াতসমূহ',
      en: 'Short, timeless verses easy to ponder and memorize',
    },
    icon: 'star',
    accent: 'gold',
  },
  {
    id: 'prophetic-character',
    title: { bn: 'নবীজীর আখলাক', en: 'Prophetic Character' },
    subtitle: {
      bn: 'দৈনন্দিন জীবনে সুন্দর চরিত্র ও আমলের সহীহ হাদিস',
      en: 'Authentic Hadiths on sincere character and daily deeds',
    },
    icon: 'compass',
    accent: 'emerald',
  },
];
