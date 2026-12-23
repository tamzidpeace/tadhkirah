import type { IlmCardData } from '../types/tadhkirah';

export const CARDS: IlmCardData[] = [
  // =============================================
  // 12 DAILY DUAS (Authentic Arabic + Translit + Meaning)
  // =============================================
  {
    id: 'dua-anxiety-01',
    category: 'dua',
    title: { bn: 'দুশ্চিন্তা ও ঋণমুক্তির দোয়া', en: 'Relief from Anxiety & Debt' },
    arabic:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ',
    transliteration: {
      bn: 'আল্লাহুম্মা ইন্নী আ‘ঊযু বিকা মিনাল হাম্মি ওয়াল হাযানি, ওয়াল ‘আজযি ওয়াল কাসালি, ওয়াল বুখলি ওয়াল জুবনি, ওয়া দালা‘ইদ দাইনি ওয়া গালাবাতির রিজাল।',
      en: 'Allahumma inni a‘udhu bika minal-hammi wal-hazan, wal-‘ajzi wal-kasal, wal-bukhli wal-jubn, wa dala‘id-dayni wa ghalabatir-rijal.',
    },
    meaning: {
      bn: 'হে আল্লাহ! আমি আপনার কাছে আশ্রয় চাই দুশ্চিন্তা ও বিষণ্ণতা থেকে, অক্ষমতা ও অলসতা থেকে, কৃপণতা ও ভীরুতা থেকে, এবং ঋণের বোঝা ও মানুষের আধিপত্য থেকে।',
      en: 'O Allah, I seek refuge in You from worry and grief, from incapacity and laziness, from miserliness and cowardice, and from being burdened by debt and overpowered by people.',
    },
    fazilat: {
      bn: 'রাসূলুল্লাহ (সা.) এই দোয়াটি নিয়মিত পাঠ করতেন। এটি মানুষের মানসিক চাপ, অসহায়ত্ব, অলসতা ও ঋণের বোঝা থেকে আল্লাহর কাছে পরিপূর্ণ আশ্রয় প্রার্থনার অন্যতম শ্রেষ্ঠ দোয়া।',
      en: 'The Prophet (peace be upon him) frequently recited this supplication. It gathers comprehensive refuge from emotional distress, inertia, fear, debt, and oppression.',
    },
    whenToRead: {
      bn: 'সকাল-সন্ধ্যায়, মন অস্থির থাকলে বা কাজের চাপে ভারী লাগলে।',
      en: 'Morning and evening, or whenever feeling anxious, overwhelmed, or burdened.',
    },
    reference: { bn: 'সহীহ বুখারী ৬৩৬৯', en: 'Sahih al-Bukhari 6369' },
    grade: 'Sahih',
    deckIds: ['anxiety-peace', 'morning-evening'],
  },
  {
    id: 'dua-rabbana-02',
    category: 'dua',
    title: { bn: 'দুনিয়া ও আখিরাতের কল্যাণ', en: 'Good in Both Worlds' },
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration: {
      bn: 'রাব্বানা আতিনা ফিদ্দুনিয়া হাসানাতাঁও ওয়া ফিল আখিরাতি হাসানাতাঁও ওয়া কিনা ‘আযাবান নার।',
      en: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adhaban-nar.',
    },
    meaning: {
      bn: 'হে আমাদের রব! আমাদেরকে দুনিয়াতে কল্যাণ দান করুন এবং আখিরাতেও কল্যাণ দান করুন, আর আমাদেরকে জাহান্নামের আযাব থেকে রক্ষা করুন।',
      en: 'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
    },
    fazilat: {
      bn: 'আনাস (রা.) বলেন, নবী করীম (সা.) সবচেয়ে বেশি এই দোয়াটি পড়তেন। এটি দুনিয়ার সুস্থতা, বরকত ও আখিরাতের সফলতা একসাথে চাওয়ার সর্বোত্তম কোরআনিক দোয়া।',
      en: 'Anas (may Allah be pleased with him) narrated that this was the supplication the Prophet (peace be upon him) recited most often, uniting every good of this life and the next.',
    },
    whenToRead: {
      bn: 'নামাজের পর, তাওয়াফের সময় এবং যেকোনো মুহূর্তে।',
      en: 'After prayers, during Tawaf, and at any moment of remembrance.',
    },
    reference: { bn: 'সূরা আল-বাকারা ২:২০১', en: 'Surah Al-Baqarah 2:201' },
    grade: 'Quran',
    deckIds: ['quranic-gems', 'gratitude-patience'],
  },
  {
    id: 'dua-knowledge-03',
    category: 'dua',
    title: { bn: 'জ্ঞান বৃদ্ধির দোয়া', en: 'Increase in Knowledge' },
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    transliteration: {
      bn: 'রাব্বি যিদনী ‘ইলমা।',
      en: 'Rabbi zidni ‘ilma.',
    },
    meaning: {
      bn: 'হে আমার রব! আমার জ্ঞান বাড়িয়ে দিন।',
      en: 'My Lord, increase me in knowledge.',
    },
    fazilat: {
      bn: 'পবিত্র কোরআনে আল্লাহ তা‘আলা তাঁর রাসূলকে (সা.) কেবল একটি জিনিসই বাড়িয়ে চাওয়ার নির্দেশ দিয়েছেন—তা হলো উপকারী ইলম বা জ্ঞান।',
      en: 'In the entire Quran, the only thing Allah explicitly instructed His Prophet (peace be upon him) to ask more of is beneficial knowledge.',
    },
    whenToRead: {
      bn: 'পড়াশোনা, বই পড়া বা নতুন কিছু শেখার আগে।',
      en: 'Before studying, reading, or starting any learning session.',
    },
    reference: { bn: 'সূরা ত্বাহা ২০:১১৪', en: 'Surah Taha 20:114' },
    grade: 'Quran',
    deckIds: ['knowledge-guidance', 'quranic-gems'],
  },
  {
    id: 'dua-yunus-04',
    category: 'dua',
    title: { bn: 'ইউনুস (আ.)-এর দোয়া', en: 'Supplication of Yunus (AS)' },
    arabic: 'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    transliteration: {
      bn: 'লা ইলাহা ইল্লা আনতা সুবহানাকা ইন্নী কুনতু মিনায যালিমীন।',
      en: 'La ilaha illa anta subhanaka inni kuntu minaz-zalimin.',
    },
    meaning: {
      bn: 'আপনি ছাড়া কোনো সত্য উপাস্য নেই, আপনি পবিত্র। নিশ্চয়ই আমি নিজের ওপর অবিচারকারীদের অন্তর্ভুক্ত ছিলাম।',
      en: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
    },
    fazilat: {
      bn: 'কঠিন সংকটে ইউনুস (আ.) এই দোয়া পড়েছিলেন এবং আল্লাহ তাঁকে মুক্তি দিয়েছিলেন। যেকোনো মুমিন যখন এই দোয়া দিয়ে কিছু চায়, আল্লাহ তাকে বিপদ থেকে উদ্ধার করেন।',
      en: 'Allah answered Prophet Yunus (AS) through these words in deepest darkness, and promised to likewise rescue believers who call upon Him sincerely.',
    },
    whenToRead: {
      bn: 'কঠিন বিপদ, অনুশোচনা বা মানসিক সংকটের সময়ে।',
      en: 'During distress, moments of regret, or seemingly impossible situations.',
    },
    reference: { bn: 'সূরা আল-আম্বিয়া ২১:৮৭', en: 'Surah Al-Anbiya 21:87' },
    grade: 'Quran',
    deckIds: ['anxiety-peace', 'quranic-gems'],
  },
  {
    id: 'dua-guidance-05',
    category: 'dua',
    title: { bn: 'হেদায়াত ও তাকওয়ার দোয়া', en: 'Guidance & Taqwa' },
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى',
    transliteration: {
      bn: 'আল্লাহুম্মা ইন্নী আসআলুকাল হুদা ওয়াত তুক্বা ওয়াল ‘আফাফা ওয়াল গিনা।',
      en: 'Allahumma inni as’alukal-huda wat-tuqa wal-‘afafa wal-ghina.',
    },
    meaning: {
      bn: 'হে আল্লাহ! আমি আপনার কাছে হেদায়াত, তাকওয়া, পবিত্রতা ও আত্মনির্ভরশীলতা (সচ্ছলতা) প্রার্থনা করছি।',
      en: 'O Allah, I ask You for guidance, piety, chastity, and contentment (self-sufficiency).',
    },
    fazilat: {
      bn: 'চারটি ছোট শব্দে দুনিয়া ও আখিরাতের পরিপূর্ণ সৌন্দর্য: সঠিক দিকনির্দেশনা, আল্লাহভীতি, চরিত্রের পবিত্রতা এবং মনের অভাবমুক্ত প্রশান্তি।',
      en: 'Four concise blessings covering an entire upright life: right direction, God-consciousness, moral purity, and inner independence.',
    },
    whenToRead: {
      bn: 'ফজর ও মাগরিবের পর বা নতুন সিদ্ধান্তের আগে।',
      en: 'After Fajr/Maghrib prayers or before making important life choices.',
    },
    reference: { bn: 'সহীহ মুসলিম ২৭২১', en: 'Sahih Muslim 2721' },
    grade: 'Sahih',
    deckIds: ['knowledge-guidance', 'morning-evening'],
  },
  {
    id: 'dua-heart-06',
    category: 'dua',
    title: { bn: 'অন্তরকে স্থির রাখার দোয়া', en: 'Steadfastness of the Heart' },
    arabic: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ',
    transliteration: {
      bn: 'ইয়া মুক্বাল্লিবাল ক্বুলূবি সাব্বিত ক্বালবী ‘আলা দীনিক।',
      en: 'Ya muqallibal-qulubi thabbit qalbi ‘ala dinik.',
    },
    meaning: {
      bn: 'হে অন্তরসমূহের পরিবর্তনকারী! আমার অন্তরকে আপনার দ্বীনের ওপর অবিচল রাখুন।',
      en: 'O Turner of the hearts, keep my heart firm upon Your religion.',
    },
    fazilat: {
      bn: 'নবী (সা.) নিজেও এই দোয়া বেশি বেশি পড়তেন, কারণ মানুষের অন্তর দ্রুত বদলে যায়। এটি ঈমান ও সঠিক পথে টিকে থাকার সবচেয়ে গুরুত্বপূর্ণ দোয়াগুলোর একটি।',
      en: 'The Prophet (peace be upon him) frequently recited this supplication, reminding us that hearts turn easily and steadfast faith is a gift from Allah.',
    },
    whenToRead: {
      bn: 'নামাজের সেজদায়, ফিতনার সময়ে বা অন্তরে অস্থিরতা অনুভব করলে।',
      en: 'In prostration (Sujud), during trials, or when feeling spiritually distracted.',
    },
    reference: { bn: 'জামে তিরমিযী ২১৪০', en: 'Jami‘ at-Tirmidhi 2140' },
    grade: 'Sahih',
    deckIds: ['knowledge-guidance', 'anxiety-peace'],
  },
  {
    id: 'dua-protection-07',
    category: 'dua',
    title: { bn: 'সকাল-সন্ধ্যার সুরক্ষা দোয়া', en: 'Daily Protection Supplication' },
    arabic:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration: {
      bn: 'বিসমিল্লাহিল্লাযী লা ইয়াদুররু মা‘আসমিহী শাইউন ফিল আরদি ওয়া লা ফিস সামা-ই ওয়া হুয়াস সামী‘উল ‘আলীম।',
      en: 'Bismillahilladhi la yadurru ma‘asmihi shay’un fil-ardi wa la fis-sama’i wa huwas-sami‘ul-‘alim.',
    },
    meaning: {
      bn: 'আল্লাহর নামে, যাঁর নামের বরকতে আসমান ও জমিনের কোনো কিছুই ক্ষতি করতে পারে না; আর তিনি সর্বশ্রোতা, সর্বজ্ঞ।',
      en: 'In the name of Allah, with whose name nothing can harm on earth or in the heavens; and He is the All-Hearing, All-Knowing.',
    },
    fazilat: {
      bn: 'হাদিসে বর্ণিত আছে, যে ব্যক্তি সকাল ও সন্ধ্যায় তিনবার এটি পাঠ করবে, কোনো কিছুই তার আকস্মিক ক্ষতি করতে পারবে না।',
      en: 'Whoever recites this three times in the morning and three times in the evening will not be afflicted by any sudden calamity, by Allah’s leave.',
    },
    whenToRead: {
      bn: 'সকালে ও সন্ধ্যায় ৩ বার করে।',
      en: 'Three times every morning and evening.',
    },
    reference: { bn: 'সুনানে আবু দাউদ ৫০৮৮', en: 'Sunan Abi Dawud 5088' },
    grade: 'Sahih',
    deckIds: ['morning-evening', 'anxiety-peace'],
  },
  {
    id: 'dua-worship-08',
    category: 'dua',
    title: { bn: 'যিকির ও শোকরের সাহায্য প্রার্থনা', en: 'Aid in Dhikr & Gratitude' },
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
    transliteration: {
      bn: 'আল্লাহুম্মা আ‘ইন্নী ‘আলা যিকরিকা ওয়া শুকরিকা ওয়া হুসনি ‘ইবাদাতিক।',
      en: 'Allahumma a‘inni ‘ala dhikrika wa shukrika wa husni ‘ibadatik.',
    },
    meaning: {
      bn: 'হে আল্লাহ! আমাকে আপনার যিকির, আপনার কৃতজ্ঞতা এবং সুন্দরভাবে আপনার ইবাদত করার তাওফিক দান করুন।',
      en: 'O Allah, help me to remember You, to give thanks to You, and to worship You in the best manner.',
    },
    fazilat: {
      bn: 'রাসূলুল্লাহ (সা.) মু‘আয ইবনে জাবাল (রা.)-এর হাত ধরে ভালোবাসার সাথে বলেছিলেন, প্রত্যেক ফরজ নামাজের পর যেন এই দোয়া কখনোই ছেড়ে না দেন।',
      en: 'The Prophet (peace be upon him) took Mu‘adh ibn Jabal by the hand out of love and advised him never to omit this supplication after every obligatory prayer.',
    },
    whenToRead: {
      bn: 'প্রত্যেক ফরজ নামাজের সালাম ফেরানোর পর।',
      en: 'Immediately after concluding each obligatory prayer.',
    },
    reference: { bn: 'সুনানে আবু দাউদ ১৫২২', en: 'Sunan Abi Dawud 1522' },
    grade: 'Sahih',
    deckIds: ['gratitude-patience', 'morning-evening'],
  },
  {
    id: 'dua-parents-09',
    category: 'dua',
    title: { bn: 'মা-বাবার জন্য দোয়া', en: 'Mercy for Parents' },
    arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    transliteration: {
      bn: 'রাব্বির হামহুমা কামা রাব্বাইয়ানী সাগীরা।',
      en: 'Rabbir-hamhuma kama rabbayani saghira.',
    },
    meaning: {
      bn: 'হে আমার রব! তাদের উভয়ের প্রতি রহম করুন, যেমন তারা আমাকে শৈশবে স্নেহভরে লালন-পালন করেছেন।',
      en: 'My Lord, have mercy upon them as they brought me up when I was small.',
    },
    fazilat: {
      bn: 'জীবিত বা প্রয়াত—মা-বাবার জন্য এটি কোরআন শেখানো সবচেয়ে সুন্দর দোয়া। নেক সন্তানের দোয়া মৃত্যুর পরও মা-বাবার আমলনামায় সাদাকায়ে জারিয়া হিসেবে পৌঁছায়।',
      en: 'This Quranic prayer honors parents in both life and death, serving as an enduring gift of mercy and righteousness.',
    },
    whenToRead: {
      bn: 'নামাজের পর এবং যখনই মা-বাবার কথা মনে পড়ে।',
      en: 'After prayers and whenever remembering your parents.',
    },
    reference: { bn: 'সূরা আল-ইসরা ১৭:২৪', en: 'Surah Al-Isra 17:24' },
    grade: 'Quran',
    deckIds: ['quranic-gems', 'gratitude-patience'],
  },
  {
    id: 'dua-leaving-home-10',
    category: 'dua',
    title: { bn: 'ঘর থেকে বের হওয়ার দোয়া', en: 'Leaving Home' },
    arabic: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration: {
      bn: 'বিসমিল্লাহি, তাওয়াক্কালতু ‘আলাল্লাহি, ওয়া লা হাওলা ওয়া লা ক্বুওয়াতা ইল্লা বিল্লাহ।',
      en: 'Bismillahi, tawakkaltu ‘alallahi, wa la hawla wa la quwwata illa billah.',
    },
    meaning: {
      bn: 'আল্লাহর নামে (বের হচ্ছি), আল্লাহর ওপর ভরসা করলাম। আর আল্লাহর সাহায্য ছাড়া কোনো শক্তি বা ক্ষমতা নেই।',
      en: 'In the name of Allah, I place my trust in Allah; there is no power nor strength except through Allah.',
    },
    fazilat: {
      bn: 'এই দোয়া বলে ঘর থেকে বের হলে বান্দাকে বলা হয়—তোমাকে পথ দেখানো হলো, যথেষ্ট করা হলো এবং সুরক্ষিত করা হলো; ফলে শয়তান তার কাছ থেকে দূরে সরে যায়।',
      en: 'Whoever says this upon leaving home is told: you are guided, sufficed, and protected—and Shaytan turns away from him.',
    },
    whenToRead: {
      bn: 'অফিস, ক্লাস বা যেকোনো প্রয়োজনে বাসা থেকে বের হওয়ার সময়।',
      en: 'Whenever stepping out of the house for work, study, or travel.',
    },
    reference: { bn: 'সুনানে আবু দাউদ ৫০৯৫', en: 'Sunan Abi Dawud 5095' },
    grade: 'Sahih',
    deckIds: ['morning-evening', 'gratitude-patience'],
  },
  {
    id: 'dua-sleep-11',
    category: 'dua',
    title: { bn: 'ঘুমানোর আগের দোয়া', en: 'Before Sleeping' },
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    transliteration: {
      bn: 'বিসমিকা আল্লাহুম্মা আমূতু ওয়া আহ্‌ইয়া।',
      en: 'Bismika Allahumma amutu wa ahya.',
    },
    meaning: {
      bn: 'হে আল্লাহ! আপনার নামেই আমি মৃত্যুবরণ করি (ঘুমাই) এবং আপনার নামেই জীবিত হই (জাগ্রত হই)।',
      en: 'In Your name, O Allah, I die (sleep) and I live (wake).',
    },
    fazilat: {
      bn: 'ঘুমকে কোরআন ও হাদিসে ছোট মৃত্যু বলা হয়েছে। এই ছোট্ট দোয়াটি রাতের শেষ মুহূর্তকে আল্লাহর স্মরণ ও পরিপূর্ণ তাওয়াক্কুলের মাধ্যমে রাঙিয়ে তোলে।',
      en: 'Ending the day with these brief words frames sleep as a moment of trust and surrender to Allah.',
    },
    whenToRead: {
      bn: 'রাতে বিছানায় শুয়ে ঘুমানোর ঠিক আগে।',
      en: 'When lying down to sleep at night.',
    },
    reference: { bn: 'সহীহ বুখারী ৬৩২৪', en: 'Sahih al-Bukhari 6324' },
    grade: 'Sahih',
    deckIds: ['morning-evening'],
  },
  {
    id: 'dua-afiyah-12',
    category: 'dua',
    title: { bn: 'ক্ষমা ও সুস্থতার দোয়া', en: 'Asking for Afiyah' },
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ',
    transliteration: {
      bn: 'আল্লাহুম্মা ইন্নী আসআলুকাল ‘আফওয়া ওয়াল ‘আফিয়াতা ফিদ দুনিয়া ওয়াল আখিরাহ।',
      en: 'Allahumma inni as’alukal-‘afwa wal-‘afiyata fid-dunya wal-akhirah.',
    },
    meaning: {
      bn: 'হে আল্লাহ! আমি আপনার কাছে দুনিয়া ও আখিরাতে ক্ষমা এবং পরিপূর্ণ নিরাপত্তা ও সুস্থতা (‘আফিয়াহ) প্রার্থনা করছি।',
      en: 'O Allah, I ask You for pardon and well-being (‘Afiyah) in this world and the Hereafter.',
    },
    fazilat: {
      bn: 'নবী (সা.) বলেন, ইয়াকিন বা দৃঢ় বিশ্বাসের পর কোনো বান্দাকে ‘আফিয়াহ বা সার্বিক সুস্থতা ও নিরাপত্তার চেয়ে উত্তম কিছু আর দেওয়া হয়নি।',
      en: 'The Prophet (peace be upon him) taught that after certainty of faith, nothing better is given to a servant than ‘Afiyah—comprehensive well-being.',
    },
    whenToRead: {
      bn: 'সকাল ও সন্ধ্যায় এবং যেকোনো দোয়ার সময়।',
      en: 'Morning and evening, and in daily personal supplications.',
    },
    reference: { bn: 'সুনানে ইবনে মাজাহ ৩৮৭১', en: 'Sunan Ibn Majah 3871' },
    grade: 'Sahih',
    deckIds: ['morning-evening', 'anxiety-peace'],
  },

  // =============================================
  // 12 SHORT QURANIC AYAHS (Arabic + Translit + Meaning)
  // =============================================
  {
    id: 'ayah-inshirah-01',
    category: 'ayah',
    title: { bn: 'কষ্টের সাথেই স্বস্তি', en: 'Ease With Hardship' },
    arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    transliteration: {
      bn: 'ফা ইন্না মা‘আল ‘উসরি ইউসরা। ইন্না মা‘আল ‘উসরি ইউসরা।',
      en: 'Fa inna ma‘al-‘usri yusra. Inna ma‘al-‘usri yusra.',
    },
    meaning: {
      bn: 'নিশ্চয়ই কষ্টের সাথেই রয়েছে স্বস্তি। নিঃসন্দেহে কষ্টের সাথেই রয়েছে স্বস্তি।',
      en: 'For indeed, with hardship comes ease. Indeed, with hardship comes ease.',
    },
    fazilat: {
      bn: 'আল্লাহ বলেননি যে কষ্টের ‘পরে’ স্বস্তি, বরং বলেছেন কষ্টের ‘সাথেই’ স্বস্তি। মুফাসসিরগণ বলেন, একটি কষ্ট কখনোই দুটি স্বস্তিকে পরাজিত করতে পারে না।',
      en: 'Notice Allah says ease comes *with* hardship, not merely after it. Classical scholars note: one hardship can never overcome two eases.',
    },
    whenToRead: {
      bn: 'পরীক্ষা, ব্যর্থতা বা কঠিন সময় পার করার সময় মনকে সাহস দিতে।',
      en: 'Whenever facing trials, setbacks, or moments of discouragement.',
    },
    reference: { bn: 'সূরা আল-ইনশিরাহ ৯৪:৫-৬', en: 'Surah Al-Inshirah 94:5-6' },
    grade: 'Quran',
    deckIds: ['quranic-gems', 'anxiety-peace', 'gratitude-patience'],
  },
  {
    id: 'ayah-baqarah-286-02',
    category: 'ayah',
    title: { bn: 'সাধ্যের অতীত বোঝা নেই', en: 'No Burden Beyond Capacity' },
    arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    transliteration: {
      bn: 'লা ইউকাল্লিফুল্লাহু নাফসান ইল্লা উস‘আহা।',
      en: 'La yukallifullahu nafsan illa wus‘aha.',
    },
    meaning: {
      bn: 'আল্লাহ কোনো ব্যক্তিকেই তার সাধ্যের অতীত বোঝা চাপিয়ে দেন না।',
      en: 'Allah does not burden a soul beyond that it can bear.',
    },
    fazilat: {
      bn: 'যখন মনে হয় আর পারা যাচ্ছে না, তখন এই আয়াত মনে করিয়ে দেয় যে আপনার স্রষ্টা আপনার শক্তি ও দুর্বলতা সবচেয়ে ভালো জানেন এবং এই পরীক্ষায় টিকে থাকার ক্ষমতা আপনার ভেতরেই আছে।',
      en: 'Whenever life feels unbearable, this verse reminds you that Allah knows your exact strength and never places a test you cannot survive with His help.',
    },
    whenToRead: {
      bn: 'মানসিক ক্লান্তি, দায়িত্বের চাপ বা হতাশার মুহূর্তে।',
      en: 'During exhaustion, heavy responsibilities, or emotional burnout.',
    },
    reference: { bn: 'সূরা আল-বাকারা ২:২৮৬', en: 'Surah Al-Baqarah 2:286' },
    grade: 'Quran',
    deckIds: ['quranic-gems', 'anxiety-peace'],
  },
  {
    id: 'ayah-baqarah-152-03',
    category: 'ayah',
    title: { bn: 'আল্লাহকে স্মরণ করো', en: 'Remember Me' },
    arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
    transliteration: {
      bn: 'ফাযকুরূনী আযকুরকুম ওয়াশকুরূ লী ওয়া লা তাকফুরূন।',
      en: 'Fadhkuruni adhkurkum washkuru li wa la takfurun.',
    },
    meaning: {
      bn: 'অতএব তোমরা আমাকে স্মরণ করো, আমিও তোমাদেরকে স্মরণ করব; আর আমার কৃতজ্ঞতা আদায় করো, অকৃতজ্ঞ হয়ো না।',
      en: 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',
    },
    fazilat: {
      bn: 'সাত আসমানের অধিপতি আল্লাহ তা‘আলা বান্দার জন্য কী অকল্পনীয় মর্যাদা রেখেছেন—তুমি যখন তাঁকে মনে করো, তিনিও তাঁর শান অনুযায়ী তোমাকে স্মরণ করেন।',
      en: 'An astonishing promise from the Creator of the heavens: when a humble heart remembers Him, He remembers that servant in return.',
    },
    whenToRead: {
      bn: 'একাকিত্ব অনুভব করলে বা অবসর সময়ে যিকিরে বসার আগে।',
      en: 'When feeling lonely, or whenever pausing for a moment of Dhikr.',
    },
    reference: { bn: 'সূরা আল-বাকারা ২:১৫২', en: 'Surah Al-Baqarah 2:152' },
    grade: 'Quran',
    deckIds: ['quranic-gems', 'gratitude-patience'],
  },
  {
    id: 'ayah-rad-28-04',
    category: 'ayah',
    title: { bn: 'হৃদয়ের প্রকৃত প্রশান্তি', en: 'Tranquility of Hearts' },
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    transliteration: {
      bn: 'আলা বিযিকরিল্লাহি তাতমা-ইন্নুল ক্বুলূব।',
      en: 'Ala bidhikrillahi tatma’innul-qulub.',
    },
    meaning: {
      bn: 'জেনে রাখো! আল্লাহর স্মরণেই অন্তরসমূহ প্রশান্তি লাভ করে।',
      en: 'Unquestionably, by the remembrance of Allah hearts are assured.',
    },
    fazilat: {
      bn: 'সোশ্যাল মিডিয়া বা দুনিয়ার ক্ষণস্থায়ী বিনোদন কেবল মনকে ভুলিয়ে রাখে, শান্ত করে না। সত্যিকারের গভীর প্রশান্তি আসে কেবল স্রষ্টার স্মরণেই।',
      en: 'Endless scrolling distracts the mind; only remembrance of Allah gives the heart deep, lasting stillness.',
    },
    whenToRead: {
      bn: 'অস্থিরতা, অতিরিক্ত চিন্তা বা অযথা রিলস স্ক্রলিং থেকে ফিরতে চাইলে।',
      en: 'When restless, overthinking, or replacing mindless scrolling with stillness.',
    },
    reference: { bn: 'সূরা আর-রা‘দ ১৩:২৮', en: 'Surah Ar-Ra‘d 13:28' },
    grade: 'Quran',
    deckIds: ['quranic-gems', 'anxiety-peace'],
  },
  {
    id: 'ayah-talaq-3-05',
    category: 'ayah',
    title: { bn: 'আল্লাহই যথেষ্ট', en: 'Sufficiency of Trust' },
    arabic: 'وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    transliteration: {
      bn: 'ওয়া মাইঁ ইয়াতাওয়াক্কাল ‘আলাল্লাহি ফাহুওয়া হাসবুহ্।',
      en: 'Wa man yatawakkal ‘alallahi fahuwa hasbuh.',
    },
    meaning: {
      bn: 'আর যে ব্যক্তি আল্লাহর ওপর ভরসা করে, তিনিই তার জন্য যথেষ্ট হয়ে যান।',
      en: 'And whoever relies upon Allah—then He is sufficient for him.',
    },
    fazilat: {
      bn: 'নিজের সামর্থ্য অনুযায়ী সর্বোচ্চ চেষ্টা করার পর ফলাফল আল্লাহর হাতে ছেড়ে দেওয়ার নামই তাওয়াক্কুল। আর যার পাশে আল্লাহ আছেন, তার আর কোনো অভাব থাকে না।',
      en: 'After taking your best honest effort, entrust the outcome to Allah. When He is enough for you, anxiety loses its grip.',
    },
    whenToRead: {
      bn: 'ভবিষ্যৎ নিয়ে দুশ্চিন্তা হলে বা বড় কোনো কাজের আগে।',
      en: 'Before big steps, interviews, exams, or whenever worrying about tomorrow.',
    },
    reference: { bn: 'সূরা আত-তালাক ৬৫:৩', en: 'Surah At-Talaq 65:3' },
    grade: 'Quran',
    deckIds: ['quranic-gems', 'gratitude-patience'],
  },
  {
    id: 'ayah-zumar-53-06',
    category: 'ayah',
    title: { bn: 'রহমত থেকে নিরাশ হয়ো না', en: 'Never Despair of Mercy' },
    arabic: 'لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ',
    transliteration: {
      bn: 'লা তাক্বনাতূ মির রাহমাতিল্লাহ।',
      en: 'La taqnatu min rahmatillah.',
    },
    meaning: {
      bn: 'তোমরা আল্লাহর রহমত থেকে নিরাশ হয়ো না।',
      en: 'Do not despair of the mercy of Allah.',
    },
    fazilat: {
      bn: 'কোরআনের সবচেয়ে আশাজাগানিয়া আয়াতগুলোর একটি। গুনাহ যত বড়ই হোক বা ভুল যত বারই হোক, আন্তরিক তওবার দরজা আল্লাহর রহমতে সর্বদা খোলা।',
      en: 'One of the most hopeful commands in the Quran: no past mistake is larger than the mercy of Allah when you return sincerely.',
    },
    whenToRead: {
      bn: 'ভুলের পর অনুশোচনা ও হতাশা কাজ করলে, তওবা করার সময়।',
      en: 'When weighed down by guilt, regret, or fear that it is too late to change.',
    },
    reference: { bn: 'সূরা আয-যুমার ৩৯:৫৩', en: 'Surah Az-Zumar 39:53' },
    grade: 'Quran',
    deckIds: ['quranic-gems', 'anxiety-peace'],
  },
  {
    id: 'ayah-baqarah-153-07',
    category: 'ayah',
    title: { bn: 'সবর ও সালাতের মাধ্যমে সাহায্য', en: 'Help Through Patience & Prayer' },
    arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    transliteration: {
      bn: 'ইয়া আইয়ুহাল্লাযীনা আমানুসতা‘ঈনূ বিসসাবরি ওয়াস সালাহ, ইন্নাল্লাহা মা‘আস সাবিরীন।',
      en: 'Ya ayyuhalladhina amanusta‘inu bis-sabri was-salah, innallaha ma‘as-sabirin.',
    },
    meaning: {
      bn: 'হে মুমিনগণ! তোমরা ধৈর্য ও নামাজের মাধ্যমে সাহায্য প্রার্থনা করো। নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন।',
      en: 'O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient.',
    },
    fazilat: {
      bn: 'সবরের মানে শুধু চুপ থাকা নয়, বরং ভেঙে না পড়ে আল্লাহর দিকে স্থিরভাবে ফিরে আসা। আর আল্লাহ যখন কারও ‘সাথে’ থাকেন, তখন সে কখনোই একা নয়।',
      en: 'True patience is active perseverance anchored in prayer. And Allah’s special companionship belongs to those who endure gracefully.',
    },
    whenToRead: {
      bn: 'অন্যায়, অপেক্ষা বা দীর্ঘ পরীক্ষার সময়।',
      en: 'During long periods of waiting, hardship, or when tested by others.',
    },
    reference: { bn: 'সূরা আল-বাকারা ২:১৫৩', en: 'Surah Al-Baqarah 2:153' },
    grade: 'Quran',
    deckIds: ['gratitude-patience', 'quranic-gems'],
  },
  {
    id: 'ayah-ibrahim-7-08',
    category: 'ayah',
    title: { bn: 'কৃতজ্ঞতায় নেয়ামত বাড়ে', en: 'Gratitude Multiplies Blessings' },
    arabic: 'لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
    transliteration: {
      bn: 'লা-ইন শাকারতুম লা-আযীদান্নাকুম।',
      en: 'La’in shakartum la-azidannakum.',
    },
    meaning: {
      bn: 'যদি তোমরা কৃতজ্ঞতা প্রকাশ করো, তবে অবশ্যই আমি তোমাদের (নেয়ামত) আরও বাড়িয়ে দেব।',
      en: 'If you are grateful, I will surely increase you [in favor].',
    },
    fazilat: {
      bn: 'এটি আল্লাহ তা‘আলার সরাসরি ওয়াদা। অল্প যা আছে তার শোকর করলে আল্লাহ কেবল সম্পদই নয়, বরং মনে বরকত, প্রশান্তি ও কল্যাণও বাড়িয়ে দেন।',
      en: 'A direct promise from Allah: recognizing today’s blessings opens the door to even greater barakah and contentment.',
    },
    whenToRead: {
      bn: 'অভাববোধ এলে বা নিজের সাফল্য ও নেয়ামত লক্ষ্য করলে।',
      en: 'When comparing yourself to others, or when appreciating a blessing.',
    },
    reference: { bn: 'সূরা ইবরাহীম ১৪:৭', en: 'Surah Ibrahim 14:7' },
    grade: 'Quran',
    deckIds: ['gratitude-patience', 'quranic-gems'],
  },
  {
    id: 'ayah-baqarah-186-09',
    category: 'ayah',
    title: { bn: 'আল্লাহ খুব নিকটে', en: 'Allah Is Near' },
    arabic: 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ',
    transliteration: {
      bn: 'ওয়া ইযা সাআলাকা ‘ইবাদী ‘আন্নী ফা-ইন্নী ক্বারীব।',
      en: 'Wa idha sa’alaka ‘ibadi ‘anni fa inni qarib.',
    },
    meaning: {
      bn: 'আর আমার বান্দারা যখন আমার সম্পর্কে আপনাকে জিজ্ঞাসা করে, তবে (বলুন) নিশ্চয়ই আমি খুবই নিকটে।',
      en: 'And when My servants ask you concerning Me—indeed I am near.',
    },
    fazilat: {
      bn: 'কোরআনের অন্য সব প্রশ্নের উত্তরে আল্লাহ ‘কুল’ (বলুন) বলেছেন, কিন্তু বান্দা যখন তাঁকে খোঁজে, তখন তিনি সরাসরি বলেছেন—আমি খুব নিকটে! কোনো মাধ্যম ছাড়াই দোয়া পৌঁছে যায়।',
      en: 'Unlike most questions in the Quran where Allah says “Say,” here He answers directly without intermediary: “Indeed, I am near.”',
    },
    whenToRead: {
      bn: 'মনে যখন একাকিত্ব লাগে বা গভীর রাতে দোয়া করার সময়।',
      en: 'During quiet nights, moments of solitude, or right before raising your hands in Dua.',
    },
    reference: { bn: 'সূরা আল-বাকারা ২:১৮৬', en: 'Surah Al-Baqarah 2:186' },
    grade: 'Quran',
    deckIds: ['anxiety-peace', 'quranic-gems'],
  },
  {
    id: 'ayah-ankabut-69-10',
    category: 'ayah',
    title: { bn: 'চেষ্টার পথে হেদায়াত', en: 'Striving Opens Guidance' },
    arabic: 'وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا',
    transliteration: {
      bn: 'ওয়াল্লাযীনা জাহাদূ ফীনা লানাহদিয়ান্নাহুম সুবুলানা।',
      en: 'Walladhina jahadu fina lanahdiyannahum subulana.',
    },
    meaning: {
      bn: 'আর যারা আমার পথে সাধনা ও চেষ্টা করে, আমি অবশ্যই তাদেরকে আমার পথসমূহে পরিচালিত করব।',
      en: 'And those who strive for Us—We will surely guide them to Our ways.',
    },
    fazilat: {
      bn: 'সঠিক পথে চলতে গিয়ে প্রথমেই সব সহজ হয় না; কিন্তু যে আন্তরিকভাবে নিজেকে শুধরানোর চেষ্টা করে, আল্লাহ নিজে তার জন্য নতুন নতুন পথ খুলে দেন।',
      en: 'You only need to take sincere steps toward good; Allah Himself promises to illuminate the roads ahead.',
    },
    whenToRead: {
      bn: 'নিজের খারাপ অভ্যাস ছাড়তে বা নতুন ভালো আমল শুরু করতে গিয়ে।',
      en: 'When building a righteous habit or struggling to break a bad one.',
    },
    reference: { bn: 'সূরা আল-আনকাবুত ২৯:৬৯', en: 'Surah Al-Ankabut 29:69' },
    grade: 'Quran',
    deckIds: ['knowledge-guidance', 'gratitude-patience'],
  },
  {
    id: 'ayah-imran-173-11',
    category: 'ayah',
    title: { bn: 'হাসবুনাল্লাহ', en: 'Sufficient for Us Is Allah' },
    arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    transliteration: {
      bn: 'হাসবুনাল্লাহু ওয়া নি‘মাল ওয়াকীল।',
      en: 'Hasbunallahu wa ni‘mal-wakil.',
    },
    meaning: {
      bn: 'আমাদের জন্য আল্লাহই যথেষ্ট এবং তিনি কতই না উত্তম কর্মবিধায়ক!',
      en: 'Sufficient for us is Allah, and [He is] the best Disposer of affairs.',
    },
    fazilat: {
      bn: 'ইবরাহীম (আ.) যখন আগুনে নিক্ষিপ্ত হয়েছিলেন এবং সাহাবীগণ যখন কঠিন হুমকির মুখে ছিলেন, তখন তাঁরা এই বাক্যই পাঠ করেছিলেন।',
      en: 'The unwavering declaration spoken by Prophet Ibrahim (AS) and the Companions at moments of intense fear and threat.',
    },
    whenToRead: {
      bn: 'ভয়, অনিশ্চয়তা বা মানুষের শত্রুতা অনুভব করলে।',
      en: 'When facing intimidation, uncertainty, or circumstances beyond your control.',
    },
    reference: { bn: 'সূরা আলে ইমরান ৩:১৭৩', en: 'Surah Al-Imran 3:173' },
    grade: 'Quran',
    deckIds: ['anxiety-peace', 'quranic-gems'],
  },
  {
    id: 'ayah-mulk-2-12',
    category: 'ayah',
    title: { bn: 'উত্তম আমলের পরীক্ষা', en: 'Best in Deed' },
    arabic: 'الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا',
    transliteration: {
      bn: 'আল্লাযী খালাক্বাল মাওতা ওয়াল হায়াতা লিয়াবলুওয়াকুম আইয়ুকুম আহসানু ‘আমালা।',
      en: 'Alladhi khalaqal-mawta wal-hayata liyabluwakum ayyukum ahsanu ‘amala.',
    },
    meaning: {
      bn: 'যিনি মৃত্যু ও জীবন সৃষ্টি করেছেন, যাতে তিনি তোমাদের পরীক্ষা করতে পারেন—কে তোমাদের মধ্যে কর্মে অধিক উত্তম।',
      en: 'Who created death and life to test you as to which of you is best in deed.',
    },
    fazilat: {
      bn: 'লক্ষ্যণীয়, আল্লাহ বলেননি ‘কে বেশি আমল করে’, বলেছেন ‘কে উত্তম (আহসান) আমল করে’। অর্থাৎ কাজের সংখ্যার চেয়ে আন্তরিকতা ও গুণগত মানই মুখ্য।',
      en: 'Allah did not say “most in deed,” He said “best in deed.” Sincerity, excellence, and consistency outweigh mere quantity.',
    },
    whenToRead: {
      bn: 'নিজের জীবনের উদ্দেশ্য ও কাজের নিয়ত নতুন করে যাচাই করতে।',
      en: 'When reflecting on life purpose, focus, and quality of daily actions.',
    },
    reference: { bn: 'সূরা আল-মুলক ৬৭:২', en: 'Surah Al-Mulk 67:2' },
    grade: 'Quran',
    deckIds: ['knowledge-guidance', 'quranic-gems'],
  },

  // =============================================
  // 12 SHORT AUTHENTIC HADITHS (NO Arabic / NO Transliteration)
  // =============================================
  {
    id: 'hadith-intentions-01',
    category: 'hadith',
    title: { bn: 'সকল কাজ নিয়তের ওপর নির্ভরশীল', en: 'Actions Are by Intentions' },
    meaning: {
      bn: 'নিশ্চয়ই সকল কাজ নিয়তের ওপর নির্ভরশীল, এবং প্রত্যেক ব্যক্তি তা-ই পাবে যা সে নিয়ত করবে।',
      en: 'Actions are judged strictly by intentions, and every person will receive what they intended.',
    },
    fazilat: {
      bn: 'ইসলামের অন্যতম ভিত্তিপ্রস্তর হাদিস। একটি সাধারণ দৈনন্দিন কাজও কেবল বিশুদ্ধ নিয়ত—আল্লাহর সন্তুষ্টি—যোগ করলেই ইবাদতে রূপান্তরিত হয়।',
      en: 'A foundational pillar of Islam. Even ordinary daily tasks turn into enduring worship when done sincerely for the sake of Allah.',
    },
    whenToRead: {
      bn: 'যেকোনো নতুন কাজ, প্রজেক্ট বা ইবাদত শুরু করার মুহূর্তে নিয়ত ঝালিয়ে নিতে।',
      en: 'At the start of any work, study session, or act of worship.',
    },
    reference: { bn: 'সহীহ বুখারী ১', en: 'Sahih al-Bukhari 1' },
    grade: 'Sahih',
    deckIds: ['knowledge-guidance', 'prophetic-character'],
  },
  {
    id: 'hadith-quran-02',
    category: 'hadith',
    title: { bn: 'শ্রেষ্ঠ মানুষ', en: 'The Best Among You' },
    meaning: {
      bn: 'তোমাদের মধ্যে সেই ব্যক্তিই সর্বোত্তম, যে নিজে কোরআন শেখে এবং অন্যকে তা শেখায়।',
      en: 'The best among you are those who learn the Quran and teach it.',
    },
    fazilat: {
      bn: 'পবিত্র কোরআনের সাথে সম্পর্ক গড়া এবং সেই আলো অন্যের কাছে পৌঁছে দেওয়া পৃথিবীর সবচেয়ে সম্মানজনক কাজ। ছোট একটি আয়াত শেখানোও এতে অন্তর্ভুক্ত।',
      en: 'Building a lifelong bond with the Quran and passing even a single verse accurately to another carries unmatched honor.',
    },
    whenToRead: {
      bn: 'কোরআন তিলাওয়াত বা তাফসির পড়ার আগ্রহ বাড়াতে।',
      en: 'When seeking motivation to read, memorize, or share the Quran.',
    },
    reference: { bn: 'সহীহ বুখারী ৫০২৭', en: 'Sahih al-Bukhari 5027' },
    grade: 'Sahih',
    deckIds: ['knowledge-guidance', 'prophetic-character'],
  },
  {
    id: 'hadith-dhikr-words-03',
    category: 'hadith',
    title: { bn: 'পাল্লায় ভারী দুটি বাক্য', en: 'Two Beloved Words' },
    meaning: {
      bn: 'দুটি বাক্য জিহ্বায় উচ্চারণে খুবই সহজ, আমলের পাল্লায় অত্যন্ত ভারী এবং পরম করুণাময়ের কাছে অত্যন্ত প্রিয়: “সুবহানাল্লাহি ওয়া বিহামদিহি, সুবহানাল্লাহিল আযীম।”',
      en: 'Two phrases are light on the tongue, heavy on the Scale, and beloved to the Most Merciful: “SubhanAllahi wa bihamdihi, SubhanAllahil-‘Azim.”',
    },
    fazilat: {
      bn: 'কাজের ফাঁকে বা হাঁটাচলার সময় মাত্র ২ সেকেন্ডেই পড়া যায়, অথচ এর সওয়াব মিজানের পাল্লায় অসামান্য ভারী।',
      en: 'Taking barely two seconds between tasks or during a commute, these words carry immense weight on the Day of Judgment.',
    },
    whenToRead: {
      bn: 'বাসে, লাইনে দাঁড়িয়ে বা যেকোনো অবসর মুহূর্তে।',
      en: 'While commuting, waiting in line, or taking a short break.',
    },
    reference: { bn: 'সহীহ বুখারী ৬৪০৬', en: 'Sahih al-Bukhari 6406' },
    grade: 'Sahih',
    deckIds: ['gratitude-patience', 'prophetic-character'],
  },
  {
    id: 'hadith-purity-04',
    category: 'hadith',
    title: { bn: 'পবিত্রতা ঈমানের অর্ধেক', en: 'Purity Is Half of Faith' },
    meaning: {
      bn: 'পবিত্রতা হলো ঈমানের অর্ধেক, এবং “আলহামদুলিল্লাহ” মিজানের পাল্লাকে পূর্ণ করে দেয়।',
      en: 'Purity is half of faith, and “Alhamdulillah” fills the Scale.',
    },
    fazilat: {
      bn: 'এখানে বাহ্যিক পরিচ্ছন্নতার পাশাপাশি অন্তরের পরিচ্ছন্নতাও (হিংসা, অহংকার ও কপটতা থেকে মুক্তি) বোঝানো হয়েছে।',
      en: 'Encompasses both physical cleanliness and purity of the heart from envy, arrogance, and resentment.',
    },
    whenToRead: {
      bn: 'অজু করার সময় বা কৃতজ্ঞতা চর্চার মুহূর্তে।',
      en: 'During Wudu or when reflecting on inner and outer cleanliness.',
    },
    reference: { bn: 'সহীহ মুসলিম ২২৩', en: 'Sahih Muslim 223' },
    grade: 'Sahih',
    deckIds: ['gratitude-patience', 'prophetic-character'],
  },
  {
    id: 'hadith-knowledge-05',
    category: 'hadith',
    title: { bn: 'জ্ঞান অন্বেষণের পথ', en: 'The Path of Knowledge' },
    meaning: {
      bn: 'যে ব্যক্তি জ্ঞান অর্জনের উদ্দেশ্যে কোনো পথ অবলম্বন করে, আল্লাহ তার জন্য জান্নাতের পথ সহজ করে দেন।',
      en: 'Whoever treads a path seeking knowledge, Allah will make easy for him a path to Paradise.',
    },
    fazilat: {
      bn: 'বই পড়া, একটি অথেন্টিক হাদিস জানা বা একটি ছোট দোয়া শেখাও এই জ্ঞান অন্বেষণের অংশ—যার মাধ্যমে জান্নাতের পথ সুগম হয়।',
      en: 'Reading beneficial knowledge, verifying a Hadith, or memorizing a short Dua are all steps along this blessed path.',
    },
    whenToRead: {
      bn: 'পড়াশোনা বা উপকারী ইলম শেখার সময়।',
      en: 'Whenever dedicating time to learning, reading, or studying.',
    },
    reference: { bn: 'সহীহ মুসলিম ২৬৯৯', en: 'Sahih Muslim 2699' },
    grade: 'Sahih',
    deckIds: ['knowledge-guidance'],
  },
  {
    id: 'hadith-smile-06',
    category: 'hadith',
    title: { bn: 'মুচকি হাসিও সাদাকা', en: 'A Smile Is Charity' },
    meaning: {
      bn: 'তোমার ভাইয়ের দিকে তাকিয়ে মুচকি হাসাও তোমার জন্য একটি সাদাকা (দান)।',
      en: 'Your smile in the face of your brother is charity for you.',
    },
    fazilat: {
      bn: 'টাকা ছাড়াই সওয়াব অর্জনের সবচেয়ে সুন্দর উপায়। মানুষের সাথে মিষ্টি ব্যবহার ও হাসিমুখ সমাজে ভালোবাসা ও প্রশান্তি ছড়ায়।',
      en: 'A gentle reminder that kindness costs nothing; warmth and a sincere smile are themselves rewarded acts of charity.',
    },
    whenToRead: {
      bn: 'পরিবার, বন্ধু বা সহকর্মীদের সাথে দেখা হওয়ার আগে।',
      en: 'Before meeting family, friends, or colleagues throughout the day.',
    },
    reference: { bn: 'জামে তিরমিযী ১৯৫৬', en: 'Jami‘ at-Tirmidhi 1956' },
    grade: 'Hasan',
    deckIds: ['prophetic-character'],
  },
  {
    id: 'hadith-consistency-07',
    category: 'hadith',
    title: { bn: 'অল্প হলেও ধারাবাহিক আমল', en: 'Consistent Small Deeds' },
    meaning: {
      bn: 'আল্লাহর কাছে সবচেয়ে প্রিয় আমল হলো তা, যা নিয়মিত করা হয়—যদিও তা পরিমাণে অল্প হয়।',
      en: 'The most beloved deeds to Allah are those done consistently, even if they are small.',
    },
    fazilat: {
      bn: 'একদিনে অনেক করে ক্লান্ত হয়ে ছেড়ে দেওয়ার চেয়ে প্রতিদিন মাত্র ১টি দোয়া বা ২ মিনিটের যিকির ধরে রাখা আল্লাহর কাছে অনেক বেশি মূল্যবান।',
      en: 'Rather than burning out on rare bursts of effort, steady daily remembrance—even one card a day—is what endures and is most loved.',
    },
    whenToRead: {
      bn: 'আমলে ধারাবাহিকতা হারিয়ে ফেলার ভয় হলে বা নতুন অভ্যাস গড়ার সময়।',
      en: 'When building sustainable daily habits without burnout.',
    },
    reference: { bn: 'সহীহ বুখারী ৬৪৬৪', en: 'Sahih al-Bukhari 6464' },
    grade: 'Sahih',
    deckIds: ['gratitude-patience', 'prophetic-character'],
  },
  {
    id: 'hadith-brotherhood-08',
    category: 'hadith',
    title: { bn: 'অন্যের জন্য কল্যাণ কামনা', en: 'Love for Others' },
    meaning: {
      bn: 'তোমাদের কেউই প্রকৃত মুমিন হতে পারবে না, যতক্ষণ না সে নিজের জন্য যা পছন্দ করে তার ভাইয়ের জন্যও তা-ই পছন্দ করে।',
      en: 'None of you truly believes until he loves for his brother what he loves for himself.',
    },
    fazilat: {
      bn: 'হিংসা ও স্বার্থপরতামুক্ত সমাজ গড়ার মূলমন্ত্র। অন্যের উন্নতি ও সুখে আন্তরিকভাবে খুশি হতে পারাই পরিপূর্ণ ঈমানের সৌন্দর্য।',
      en: 'The cure for envy and selfishness: genuinely wishing for others the peace, success, and guidance you desire for yourself.',
    },
    whenToRead: {
      bn: 'কারও সাফল্য দেখে মনে হিংসা বা তুলনা কাজ করলে।',
      en: 'When tempted to compare yourself or feel envy toward someone else.',
    },
    reference: { bn: 'সহীহ বুখারী ১৩', en: 'Sahih al-Bukhari 13' },
    grade: 'Sahih',
    deckIds: ['prophetic-character'],
  },
  {
    id: 'hadith-ease-09',
    category: 'hadith',
    title: { bn: 'সহজ করো, কঠিন কোরো না', en: 'Make Things Easy' },
    meaning: {
      bn: 'তোমরা সহজ করো, কঠিন কোরো না; সুসংবাদ দাও, মানুষকে তাড়িয়ে দিও না।',
      en: 'Make things easy and do not make them difficult; give glad tidings and do not drive people away.',
    },
    fazilat: {
      bn: 'দ্বীন প্রচার, পরিবার পরিচালনা কিংবা কর্মক্ষেত্রে—সব জায়গায় মানুষের জন্য সহানুভূতিশীল ও সহজ আচরণই নবীজীর (সা.) আদর্শ।',
      en: 'Prophetic wisdom for teachers, parents, leaders, and friends: empathy and clarity draw hearts closer to goodness.',
    },
    whenToRead: {
      bn: 'কাউকে উপদেশ দেওয়ার সময় বা কোনো দলগত কাজে নেতৃত্ব দেওয়ার সময়।',
      en: 'Before offering advice, correcting someone, or leading a team.',
    },
    reference: { bn: 'সহীহ বুখারী ৬৯', en: 'Sahih al-Bukhari 69' },
    grade: 'Sahih',
    deckIds: ['prophetic-character', 'knowledge-guidance'],
  },
  {
    id: 'hadith-speech-10',
    category: 'hadith',
    title: { bn: 'ভালো কথা বলো, নইলে চুপ থাকো', en: 'Speak Good or Be Silent' },
    meaning: {
      bn: 'যে ব্যক্তি আল্লাহ ও শেষ দিবসের প্রতি ঈমান রাখে, সে যেন উত্তম কথা বলে অথবা চুপ থাকে।',
      en: 'Whoever believes in Allah and the Last Day should speak good or remain silent.',
    },
    fazilat: {
      bn: 'গীবত, অপ্রয়োজনীয় তর্ক এবং ইন্টারনেটে কটু মন্তব্য থেকে বাঁচার সবচেয়ে কার্যকর মূলনীতি। অনেক সময় নীরবতাই সবচেয়ে বড় ইবাদত।',
      en: 'An indispensable guardrail for both spoken words and online comments. Restraining the tongue protects your heart and deeds.',
    },
    whenToRead: {
      bn: 'তর্ক শুরু হলে বা অনলাইনে কোনো মন্তব্য লেখার আগে।',
      en: 'Before joining an argument, gossip, or posting a reaction online.',
    },
    reference: { bn: 'সহীহ বুখারী ৬০১৮', en: 'Sahih al-Bukhari 6018' },
    grade: 'Sahih',
    deckIds: ['prophetic-character'],
  },
  {
    id: 'hadith-anger-11',
    category: 'hadith',
    title: { bn: 'রাগ কোরো না', en: 'Do Not Get Angry' },
    meaning: {
      bn: 'এক ব্যক্তি নবী (সা.)-কে বলল, আমাকে সংক্ষিপ্ত উপদেশ দিন। তিনি বললেন: “রাগ কোরো না।” লোকটি বারবার জিজ্ঞাসা করল, প্রতিবারই তিনি বললেন: “রাগ কোরো না।”',
      en: 'A man asked the Prophet (peace be upon him) for concise advice. He replied: “Do not get angry.” The man repeated his request several times, and each time he said: “Do not get angry.”',
    },
    fazilat: {
      bn: 'একটি মুহূর্তের রাগ বছরের সম্পর্ক ও নিজের মানসিক শান্তি নষ্ট করে দিতে পারে। রাগ নিয়ন্ত্রণ করাই প্রকৃত মানসিক শক্তির পরিচয়।',
      en: 'One moment of unchecked anger can undo years of trust. Restraining anger is a profound sign of strength and dignity.',
    },
    whenToRead: {
      bn: 'কোনো কথায় বা পরিস্থিতিতে মেজাজ গরম হয়ে গেলে।',
      en: 'When provoked, frustrated, or feeling tempers rising.',
    },
    reference: { bn: 'সহীহ বুখারী ৬১১৪', en: 'Sahih al-Bukhari 6114' },
    grade: 'Sahih',
    deckIds: ['prophetic-character', 'anxiety-peace'],
  },
  {
    id: 'hadith-goodword-12',
    category: 'hadith',
    title: { bn: 'সুন্দর কথাও একটি সাদাকা', en: 'A Good Word Is Charity' },
    meaning: {
      bn: 'একটি সুন্দর ও কল্যাণকর কথা বলাও একটি সাদাকা (দান)।',
      en: 'A good word is charity.',
    },
    fazilat: {
      bn: 'কারও প্রশংসা করা, সান্ত্বনা দেওয়া, ধন্যবাদ জানানো বা সুন্দর দোয়া দেওয়া—ছোট এই কথাগুলো ভাঙা মন জোড়া লাগিয়ে দিতে পারে।',
      en: 'A kind compliment, sincere thanks, or word of encouragement can lift a heavy heart and counts as an act of charity.',
    },
    whenToRead: {
      bn: 'কারও সাথে কথা বলার সময় বা উৎসাহ দেওয়ার মুহূর্তে।',
      en: 'Whenever checking in on someone or sharing an encouraging word.',
    },
    reference: { bn: 'সহীহ বুখারী ২৯৮৯', en: 'Sahih al-Bukhari 2989' },
    grade: 'Sahih',
    deckIds: ['prophetic-character', 'gratitude-patience'],
  },
];
