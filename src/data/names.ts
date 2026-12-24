import type { Language } from '../types/tadhkirah';
import { formatNumber } from '../i18n/ui';

/**
 * 99 names gathered from Qur'an verses and sahih hadith, each with the text it occurs in.
 * This is not the well-known list in Tirmidhi 3507, which hadith scholars grade as weak.
 */
type Text = Record<Language, string>;

const COLLECTIONS = {
  quran: { bn: 'কুরআন', en: 'Qur’an' },
  bukhari: { bn: 'সহীহ বুখারী', en: 'Sahih al-Bukhari' },
  muslim: { bn: 'সহীহ মুসলিম', en: 'Sahih Muslim' },
  abudawud: { bn: 'সুনান আবু দাউদ', en: 'Sunan Abi Dawud' },
  tirmidhi: { bn: 'জামে তিরমিযী', en: 'Jami` at-Tirmidhi' },
  nasai: { bn: 'সুনান নাসাঈ', en: 'Sunan an-Nasa’i' },
} as const;

/** e.g. "quran 59:23" or "muslim 2713" */
export type Source = `${keyof typeof COLLECTIONS} ${string}`;

/** What the Prophet ﷺ said or did with the name. Only from hadith graded sahih or hasan. */
export interface NamePractice {
  text: Text;
  source: Source;
}

export interface DivineName {
  arabic: string;
  transliteration: Text;
  meaning: Text;
  source: Source;
  practice?: NamePractice;
}

export function formatSource(source: Source, language: Language): string {
  const [collection, number] = source.split(' ') as [keyof typeof COLLECTIONS, string];
  const digits = number.replace(/\d+/g, (d) => formatNumber(Number(d), language));
  return `${COLLECTIONS[collection][language]} ${digits}`;
}

const REPENTANCE: NamePractice = {
  text: {
    bn: 'নবী ﷺ এক মজলিসে ১০০ বার বলতেন: “রাব্বিগফির লী ওয়া তুব ‘আলাইয়্যা, ইন্নাকা আনতাত তাওয়াবুল গাফূর।”',
    en: 'The Prophet ﷺ would say 100 times in one sitting: “Rabbighfir li wa tub ‘alayya, innaka Antat-Tawwabul-Ghafur.”',
  },
  source: 'tirmidhi 3434',
};
const AFTER_WITR: NamePractice = {
  text: {
    bn: 'বিতর সালাত শেষে নবী ﷺ ৩ বার বলতেন: “সুবহানাল মালিকিল কুদ্দূস।”',
    en: 'On finishing witr the Prophet ﷺ would say 3 times: “Subhanal-Malikil-Quddus.”',
  },
  source: 'nasai 1699',
};
const GREATEST_NAME_MANNAN: NamePractice = {
  text: {
    bn: 'এক ব্যক্তি এই নামসহ দোয়া করলে নবী ﷺ বলেন, সে আল্লাহর মহান নামে ডেকেছে, যে নামে ডাকলে তিনি সাড়া দেন, চাইলে দান করেন।',
    en: 'A man made du‘a with words that include this name. The Prophet ﷺ said he had called on Allah by His Greatest Name, by which He answers when called and gives when asked.',
  },
  source: 'abudawud 1495',
};
const GREATEST_NAME_AHAD: NamePractice = { ...GREATEST_NAME_MANNAN, source: 'abudawud 1493' };
const BEFORE_SLEEP: NamePractice = {
  text: {
    bn: 'নবী ﷺ থেকে বর্ণিত ঘুমের আগের দোয়ায় আল্লাহকে আল-আউয়াল, আল-আখির, আয-যাহির ও আল-বাতিন নামে ডেকে ঋণ ও অভাব থেকে মুক্তি চাওয়া হয়।',
    en: 'The du‘a before sleep narrated from the Prophet ﷺ calls on Allah as al-Awwal, al-Akhir, az-Zahir and al-Batin, asking for relief from debt and poverty.',
  },
  source: 'muslim 2713',
};
const NIGHT_PRAYER: NamePractice = {
  text: {
    bn: 'রাতের সালাতের দোয়ায় ক্ষমা চেয়ে নবী ﷺ বলতেন: “আনতাল মুকাদ্দিমু ওয়া আনতাল মুআখখির।”',
    en: 'Asking forgiveness in his night prayer, the Prophet ﷺ would say: “Antal-Muqaddimu wa Antal-Mu’akhkhir.”',
  },
  source: 'bukhari 1120',
};

const name = (
  arabic: string,
  trBn: string,
  trEn: string,
  bn: string,
  en: string,
  source: Source,
  practice?: NamePractice,
): DivineName => ({
  arabic,
  transliteration: { bn: trBn, en: trEn },
  meaning: { bn, en },
  source,
  practice,
});

export const DIVINE_NAMES: DivineName[] = [
  // Qur'an
  name('اللَّهُ', 'আল্লাহ', 'Allah', 'আল্লাহ, একমাত্র সত্য ইলাহ', 'Allah, the only true God', 'quran 1:1'),
  name('الْأَحَدُ', 'আল-আহাদ', 'Al-Ahad', 'এক-অদ্বিতীয়', 'The One, the Unique', 'quran 112:1', GREATEST_NAME_AHAD),
  name('الْأَعْلَى', 'আল-আ‘লা', 'Al-A‘la', 'সর্বোচ্চ, সুমহান', 'The Most High', 'quran 87:1', {
    text: {
      bn: 'সিজদায় নবী ﷺ বলতেন: “সুবহানা রাব্বিয়াল আ‘লা।”',
      en: 'In prostration the Prophet ﷺ would say: “Subhana Rabbiyal-A‘la.”',
    },
    source: 'muslim 772',
  }),
  name('الْأَكْرَمُ', 'আল-আকরাম', 'Al-Akram', 'মহামহিমান্বিত, সবচেয়ে দানশীল', 'The Most Generous', 'quran 96:3'),
  name('الْإِلَٰهُ', 'আল-ইলাহ', 'Al-Ilah', 'একমাত্র সত্য উপাস্য', 'The One worthy of worship', 'quran 2:163'),
  name('الْأَوَّلُ', 'আল-আউয়াল', 'Al-Awwal', 'প্রথম, যাঁর আগে কিছুই নেই', 'The First, before whom there is nothing', 'quran 57:3', BEFORE_SLEEP),
  name('الْآخِرُ', 'আল-আখির', 'Al-Akhir', 'শেষ, যাঁর পরে কিছুই নেই', 'The Last, after whom there is nothing', 'quran 57:3', BEFORE_SLEEP),
  name('الظَّاهِرُ', 'আয-যাহির', 'Az-Zahir', 'প্রকাশ্য, যাঁর উপরে কিছুই নেই', 'The Manifest, above whom there is nothing', 'quran 57:3', BEFORE_SLEEP),
  name('الْبَاطِنُ', 'আল-বাতিন', 'Al-Batin', 'গোপন, যাঁর চেয়ে নিকটে কিছুই নেই', 'The Hidden, nearer than whom there is nothing', 'quran 57:3', BEFORE_SLEEP),
  name('الْبَارِئُ', 'আল-বারি', 'Al-Bari’', 'উদ্ভাবনকর্তা', 'The Originator', 'quran 59:24'),
  name('الْبَرُّ', 'আল-বার্‌র', 'Al-Barr', 'কৃপাময়', 'The Most Kind', 'quran 52:28'),
  name('الْبَصِيرُ', 'আল-বাসীর', 'Al-Basir', 'সর্বদ্রষ্টা', 'The All-Seeing', 'quran 42:11'),
  name('التَّوَّابُ', 'আত-তাওয়াব', 'At-Tawwab', 'তাওবা কবুলকারী', 'The Accepter of repentance', 'quran 2:37', REPENTANCE),
  name('الْجَبَّارُ', 'আল-জাব্বার', 'Al-Jabbar', 'প্রবল', 'The Compeller', 'quran 59:23'),
  name('الْحَافِظُ', 'আল-হাফিয', 'Al-Hāfiz', 'রক্ষণাবেক্ষণকারী', 'The Guardian', 'quran 12:64'),
  name('الْحَسِيبُ', 'আল-হাসীব', 'Al-Hasib', 'হিসাব গ্রহণকারী', 'The Reckoner', 'quran 4:86'),
  name('الْحَفِيظُ', 'আল-হাফীয', 'Al-Hafīz', 'সবকিছুর সংরক্ষণকারী', 'The Preserver', 'quran 11:57'),
  name('الْحَفِيُّ', 'আল-হাফিয়্য', 'Al-Hafiyy', 'অতি অনুগ্রহশীল', 'The Ever Gracious', 'quran 19:47'),
  name('الْحَقُّ', 'আল-হাক্ক', 'Al-Haqq', 'পরম সত্য', 'The Truth', 'quran 22:6'),
  name('الْمُبِينُ', 'আল-মুবীন', 'Al-Mubin', 'সুস্পষ্ট', 'The Clear, the Manifest', 'quran 24:25'),
  name('الْحَكِيمُ', 'আল-হাকীম', 'Al-Hakim', 'প্রজ্ঞাময়', 'The All-Wise', 'quran 2:32'),
  name('الْحَلِيمُ', 'আল-হালীম', 'Al-Halim', 'পরম সহিষ্ণু', 'The Most Forbearing', 'quran 2:225'),
  name('الْحَمِيدُ', 'আল-হামীদ', 'Al-Hamid', 'প্রশংসিত', 'The Praiseworthy', 'quran 14:1'),
  name('الْحَيُّ', 'আল-হাইয়্য', 'Al-Hayy', 'চিরঞ্জীব', 'The Ever-Living', 'quran 2:255', GREATEST_NAME_MANNAN),
  name('الْقَيُّومُ', 'আল-কাইয়্যূম', 'Al-Qayyum', 'সর্বসত্তার ধারক', 'The Sustainer of all', 'quran 2:255', GREATEST_NAME_MANNAN),
  name('الْخَبِيرُ', 'আল-খাবীর', 'Al-Khabir', 'সম্যক অবহিত', 'The All-Aware', 'quran 6:18'),
  name('الْخَالِقُ', 'আল-খালিক', 'Al-Khaliq', 'সৃজনকর্তা', 'The Creator', 'quran 59:24'),
  name('الْخَلَّاقُ', 'আল-খাল্লাক', 'Al-Khallaq', 'মহাস্রষ্টা', 'The Supreme Creator', 'quran 15:86'),
  name('الرَّءُوفُ', 'আর-রাঊফ', 'Ar-Ra’uf', 'অতি সহানুভূতিশীল', 'The Most Compassionate', 'quran 2:143'),
  name('الرَّحْمَٰنُ', 'আর-রাহমান', 'Ar-Rahman', 'দয়াময়', 'The Entirely Merciful', 'quran 1:3'),
  name('الرَّحِيمُ', 'আর-রাহীম', 'Ar-Rahim', 'পরম দয়ালু', 'The Especially Merciful', 'quran 1:3'),
  name('الرَّزَّاقُ', 'আর-রায্‌যাক', 'Ar-Razzaq', 'রিযিকদাতা', 'The Provider', 'quran 51:58'),
  name('الرَّقِيبُ', 'আর-রাকীব', 'Ar-Raqib', 'তত্ত্বাবধায়ক', 'The Watchful', 'quran 5:117'),
  name('السَّلَامُ', 'আস-সালাম', 'As-Salam', 'ত্রুটিমুক্ত, শান্তিদাতা', 'The Perfect, the Source of peace', 'quran 59:23', {
    text: {
      bn: 'সালাত শেষে নবী ﷺ ৩ বার ইস্তিগফার করে বলতেন: “আল্লাহুম্মা আনতাস সালাম, ওয়া মিনকাস সালাম, তাবারাকতা যাল জালালি ওয়াল ইকরাম।”',
      en: 'After the prayer the Prophet ﷺ sought forgiveness 3 times, then said: “Allahumma Antas-Salam wa minkas-salam, tabarakta Dhal-Jalali wal-Ikram.”',
    },
    source: 'muslim 591',
  }),
  name('السَّمِيعُ', 'আস-সামী‘', 'As-Sami‘', 'সর্বশ্রোতা', 'The All-Hearing', 'quran 2:127'),
  name('الشَّاكِرُ', 'আশ-শাকির', 'Ash-Shakir', 'উত্তম পুরস্কারদাতা', 'The Appreciative', 'quran 2:158'),
  name('الشَّكُورُ', 'আশ-শাকূর', 'Ash-Shakur', 'গুণগ্রাহী', 'The Most Appreciative', 'quran 64:17'),
  name('الشَّهِيدُ', 'আশ-শাহীদ', 'Ash-Shahid', 'সবকিছুর সাক্ষী', 'The Witness over all things', 'quran 22:17'),
  name('الصَّمَدُ', 'আস-সামাদ', 'As-Samad', 'অমুখাপেক্ষী, সবাই যাঁর মুখাপেক্ষী', 'The One all depend on, who depends on none', 'quran 112:2', GREATEST_NAME_AHAD),
  name('الْعَالِمُ', 'আল-‘আলিম', 'Al-‘Ālim', 'গায়েব ও উপস্থিত বিষয়ের জ্ঞানী', 'The Knower of the unseen and the seen', 'quran 59:22'),
  name('الْعَزِيزُ', 'আল-‘আযীয', 'Al-‘Aziz', 'পরাক্রমশালী', 'The Almighty', 'quran 59:23'),
  name('الْعَظِيمُ', 'আল-‘আযীম', 'Al-‘Azim', 'সুমহান', 'The Magnificent', 'quran 2:255', {
    text: {
      bn: 'দুটি বাক্য জিহ্বায় হালকা, মীযানে ভারী, দয়াময়ের কাছে প্রিয়: “সুবহানাল্লাহিল ‘আযীম, সুবহানাল্লাহি ওয়া বিহামদিহী।”',
      en: 'Two phrases light on the tongue, heavy on the scale and dear to the Most Merciful: “Subhanallahil-‘Azim, subhanallahi wa bihamdih.”',
    },
    source: 'bukhari 6406',
  }),
  name('الْعَفُوُّ', 'আল-‘আফুউ', 'Al-‘Afuww', 'গুনাহ মার্জনাকারী', 'The Pardoner', 'quran 4:149', {
    text: {
      bn: 'লাইলাতুল কদরে পড়তে নবী ﷺ শিখিয়েছেন: “আল্লাহুম্মা ইন্নাকা ‘আফুউউন কারীমুন তুহিব্বুল ‘আফওয়া ফা‘ফু ‘আন্নী।”',
      en: 'For Laylatul-Qadr the Prophet ﷺ taught: “Allahumma innaka ‘Afuwwun Karimun tuhibbul-‘afwa fa‘fu ‘anni.”',
    },
    source: 'tirmidhi 3513',
  }),
  name('الْعَلِيمُ', 'আল-‘আলীম', 'Al-‘Alīm', 'সর্বজ্ঞ', 'The All-Knowing', 'quran 2:32'),
  name('الْعَلِيُّ', 'আল-‘আলিয়্য', 'Al-‘Aliyy', 'সুউচ্চ', 'The High, the Exalted', 'quran 2:255'),
  name('الْغَفَّارُ', 'আল-গাফফার', 'Al-Ghaffar', 'মহাক্ষমাশীল', 'The Perpetual Forgiver', 'quran 38:66'),
  name('الْغَفُورُ', 'আল-গাফূর', 'Al-Ghafur', 'পরম ক্ষমাশীল', 'The Most Forgiving', 'quran 15:49', REPENTANCE),
  name('الْغَنِيُّ', 'আল-গানিয়্য', 'Al-Ghaniyy', 'অভাবমুক্ত', 'The Free of need', 'quran 35:15'),
  name('الْفَتَّاحُ', 'আল-ফাত্তাহ', 'Al-Fattah', 'শ্রেষ্ঠ ফয়সালাকারী', 'The Supreme Judge', 'quran 34:26'),
  name('الْقَادِرُ', 'আল-কাদির', 'Al-Qādir', 'সক্ষম', 'The Able', 'quran 6:65'),
  name('الْقَاهِرُ', 'আল-কাহির', 'Al-Qahir', 'বান্দাদের উপর পূর্ণ নিয়ন্ত্রণকারী', 'The Subduer over His servants', 'quran 6:18'),
  name('الْقُدُّوسُ', 'আল-কুদ্দূস', 'Al-Quddus', 'মহাপবিত্র', 'The Most Holy', 'quran 59:23', AFTER_WITR),
  name('الْقَدِيرُ', 'আল-কাদীর', 'Al-Qadīr', 'সর্বশক্তিমান', 'The All-Powerful', 'quran 30:54'),
  name('الْقَرِيبُ', 'আল-কারীব', 'Al-Qarib', 'অতি নিকটবর্তী', 'The Near', 'quran 2:186'),
  name('الْقَوِيُّ', 'আল-কাবিয়্য', 'Al-Qawiyy', 'মহাশক্তিমান', 'The All-Strong', 'quran 11:66'),
  name('الْقَهَّارُ', 'আল-কাহহার', 'Al-Qahhar', 'মহাপ্রতাপশালী', 'The Prevailing', 'quran 12:39'),
  name('الْكَبِيرُ', 'আল-কাবীর', 'Al-Kabir', 'মহান', 'The Great', 'quran 13:9'),
  name('الْكَرِيمُ', 'আল-কারীম', 'Al-Karim', 'মহানুভব, দানশীল', 'The Generous', 'quran 82:6'),
  name('اللَّطِيفُ', 'আল-লাতীফ', 'Al-Latif', 'সূক্ষ্মদর্শী', 'The Subtle', 'quran 6:103'),
  name('الْمُؤْمِنُ', 'আল-মুমিন', 'Al-Mu’min', 'নিরাপত্তা বিধায়ক', 'The Giver of security', 'quran 59:23'),
  name('الْمُتَعَالِ', 'আল-মুতা‘আল', 'Al-Muta‘al', 'সর্বোচ্চ মর্যাদাবান', 'The Supremely Exalted', 'quran 13:9'),
  name('الْمُتَكَبِّرُ', 'আল-মুতাকাব্বির', 'Al-Mutakabbir', 'অতীব মহিমান্বিত', 'The Supreme in greatness', 'quran 59:23'),
  name('الْمَتِينُ', 'আল-মাতীন', 'Al-Matin', 'সুদৃঢ়', 'The Firm', 'quran 51:58'),
  name('الْمُجِيبُ', 'আল-মুজীব', 'Al-Mujib', 'ডাকে সাড়াদানকারী', 'The Responsive', 'quran 11:61'),
  name('الْمَجِيدُ', 'আল-মাজীদ', 'Al-Majid', 'অত্যন্ত সম্মানিত', 'The Glorious', 'quran 11:73'),
  name('الْمُحِيطُ', 'আল-মুহীত', 'Al-Muhit', 'সবকিছুকে পরিবেষ্টনকারী', 'The All-Encompassing', 'quran 41:54'),
  name('الْمُصَوِّرُ', 'আল-মুসাউয়ির', 'Al-Musawwir', 'আকৃতিদাতা', 'The Fashioner of forms', 'quran 59:24'),
  name('الْمُقْتَدِرُ', 'আল-মুকতাদির', 'Al-Muqtadir', 'পূর্ণ ক্ষমতার অধিকারী', 'The Perfect in ability', 'quran 54:55'),
  name('الْمُقِيتُ', 'আল-মুকীত', 'Al-Muqit', 'সবকিছুর উপর নজর রক্ষাকারী', 'The Keeper over all things', 'quran 4:85'),
  name('الْمَلِكُ', 'আল-মালিক', 'Al-Malik', 'অধিপতি', 'The King', 'quran 59:23', AFTER_WITR),
  name('الْمَلِيكُ', 'আল-মালীক', 'Al-Malīk', 'মহাঅধিপতি', 'The Sovereign', 'quran 54:55'),
  name('الْمَوْلَى', 'আল-মাওলা', 'Al-Mawla', 'উত্তম অভিভাবক', 'The Protector', 'quran 8:40'),
  name('الْمُهَيْمِنُ', 'আল-মুহাইমিন', 'Al-Muhaymin', 'রক্ষক', 'The Overseer', 'quran 59:23'),
  name('النَّصِيرُ', 'আন-নাসীর', 'An-Nasir', 'উত্তম সাহায্যকারী', 'The Helper', 'quran 8:40'),
  name('الْوَاحِدُ', 'আল-ওয়াহিদ', 'Al-Wahid', 'এক', 'The One', 'quran 12:39'),
  name('الْوَارِثُ', 'আল-ওয়ারিস', 'Al-Warith', 'চূড়ান্ত মালিকানার অধিকারী', 'The Inheritor', 'quran 15:23'),
  name('الْوَاسِعُ', 'আল-ওয়াসি‘', 'Al-Wasi‘', 'প্রাচুর্যময়', 'The All-Embracing', 'quran 2:115'),
  name('الْوَدُودُ', 'আল-ওয়াদূদ', 'Al-Wadud', 'অতি স্নেহময়', 'The Most Loving', 'quran 85:14'),
  name('الْوَكِيلُ', 'আল-ওয়াকীল', 'Al-Wakil', 'উত্তম কর্মবিধায়ক', 'The Disposer of affairs', 'quran 3:173'),
  name('الْوَلِيُّ', 'আল-ওয়ালিয়্য', 'Al-Waliyy', 'অভিভাবক', 'The Guardian Ally', 'quran 42:28'),
  name('الْوَهَّابُ', 'আল-ওয়াহহাব', 'Al-Wahhab', 'মহাদাতা', 'The Bestower', 'quran 3:8'),
  name('ذُو الْجَلَالِ وَالْإِكْرَامِ', 'যুল জালালি ওয়াল ইকরাম', 'Dhul-Jalali wal-Ikram', 'মহিমাময়, মহানুভব', 'Possessor of majesty and honour', 'quran 55:27', GREATEST_NAME_MANNAN),
  name('مَالِكُ الْمُلْكِ', 'মালিকুল মুলক', 'Malikul-Mulk', 'সার্বভৌম শক্তির মালিক', 'Owner of all sovereignty', 'quran 3:26'),

  // Sahih hadith
  name('الْجَمِيلُ', 'আল-জামীল', 'Al-Jamil', 'সুন্দর, যিনি সৌন্দর্য ভালোবাসেন', 'The Beautiful, who loves beauty', 'muslim 91'),
  name('الْحَكَمُ', 'আল-হাকাম', 'Al-Hakam', 'চূড়ান্ত বিচারক', 'The Judge', 'abudawud 4955'),
  name('الْحَيِيُّ', 'আল-হায়িয়্য', 'Al-Hayiyy', 'লজ্জাশীল, যিনি লজ্জাশীলতা ভালোবাসেন', 'The Modest, who loves modesty', 'abudawud 4012'),
  name('الرَّبُّ', 'আর-রাব্ব', 'Ar-Rabb', 'প্রতিপালক', 'The Lord', 'muslim 479'),
  name('الرَّفِيقُ', 'আর-রাফীক', 'Ar-Rafiq', 'কোমল, যিনি কোমলতা ভালোবাসেন', 'The Gentle, who loves gentleness', 'muslim 2593'),
  name('السُّبُّوحُ', 'আস-সুব্বূহ', 'As-Subbuh', 'সকল ত্রুটি থেকে পবিত্র', 'The One free of every flaw', 'muslim 487', {
    text: {
      bn: 'রুকু ও সিজদায় নবী ﷺ বলতেন: “সুব্বূহুন কুদ্দূসুন রাব্বুল মালাইকাতি ওয়ার রূহ।”',
      en: 'In bowing and prostration the Prophet ﷺ would say: “Subbuhun Quddusun Rabbul-mala’ikati war-ruh.”',
    },
    source: 'muslim 487',
  }),
  name('السَّيِّدُ', 'আস-সাইয়্যিদ', 'As-Sayyid', 'পরম নেতা ও প্রভু', 'The Master', 'abudawud 4806'),
  name('الشَّافِي', 'আশ-শাফী', 'Ash-Shafi', 'আরোগ্যদাতা', 'The Healer', 'bukhari 5743', {
    text: {
      bn: 'পরিবারের অসুস্থ কারও গায়ে ডান হাত বুলিয়ে নবী ﷺ দোয়া করতেন: “…ইশফিহি ওয়া আনতাশ শাফী, লা শিফাআ ইল্লা শিফাউক…”',
      en: 'Passing his right hand over a sick member of his family, the Prophet ﷺ would pray: “…ishfihi wa Antash-Shafi, la shifa’a illa shifa’uk…”',
    },
    source: 'bukhari 5743',
  }),
  name('الطَّيِّبُ', 'আত-তাইয়্যিব', 'At-Tayyib', 'পবিত্র, যিনি শুধু পবিত্রটাই কবুল করেন', 'The Pure, who accepts only what is pure', 'muslim 1015'),
  name('الْقَابِضُ', 'আল-কাবিদ', 'Al-Qabid', 'রিযিক সংকুচিতকারী', 'The Withholder', 'abudawud 3451'),
  name('الْبَاسِطُ', 'আল-বাসিত', 'Al-Basit', 'রিযিক প্রশস্তকারী', 'The Extender of provision', 'abudawud 3451'),
  name('الْمُقَدِّمُ', 'আল-মুকাদ্দিম', 'Al-Muqaddim', 'যিনি এগিয়ে দেন', 'The One who brings forward', 'bukhari 1120', NIGHT_PRAYER),
  name('الْمُؤَخِّرُ', 'আল-মুআখখির', 'Al-Mu’akhkhir', 'যিনি পিছিয়ে দেন', 'The One who puts back', 'bukhari 1120', NIGHT_PRAYER),
  name('الْمُعْطِي', 'আল-মু‘তী', 'Al-Mu‘ti', 'দাতা', 'The Giver', 'bukhari 3116'),
  name('الْمَنَّانُ', 'আল-মান্নান', 'Al-Mannan', 'পরম অনুগ্রহকারী', 'The Bestower of favours', 'abudawud 1495', GREATEST_NAME_MANNAN),
  name('الْوِتْرُ', 'আল-বিতর', 'Al-Witr', 'বেজোড়, এক; যিনি বেজোড় ভালোবাসেন', 'The One, the Odd, who loves what is odd', 'bukhari 6410'),
];

export const randomName = (): DivineName =>
  DIVINE_NAMES[Math.floor(Math.random() * DIVINE_NAMES.length)];
