// Renders the public website for one language. Card and name texts come from src/data.
import { shamsa } from './ornament.mjs';

const REPO = 'https://github.com/tamzidpeace/tadhkirah';
const URL_ROOT = 'https://tamzidpeace.github.io/tadhkirah/';

/** The hero's cards in the order of the day. `from` is the hour each one is shown from. */
const HOURS = [
  { id: 'dawn', from: 4, card: 'dua-afiyah-12', bn: 'ভোর', en: 'Dawn' },
  { id: 'morning', from: 7, card: 'dua-leaving-home-10', bn: 'সকাল', en: 'Morning' },
  { id: 'noon', from: 11, card: 'hadith-dhikr-words-03', bn: 'দুপুর', en: 'Midday' },
  { id: 'dusk', from: 16, card: 'ayah-rad-28-04', bn: 'সন্ধ্যা', en: 'Evening' },
  { id: 'night', from: 20, card: 'dua-sleep-11', bn: 'রাত', en: 'Night' },
];

const COPY = {
  bn: {
    title: 'Tadhkirah (তাযকিরাহ): প্রতিদিনের দোয়া, আয়াত ও হাদিস',
    description: 'ছোট ছোট কার্ডে দোয়া, কুরআনের আয়াত ও হাদিস, বাংলা অর্থ ও সূত্রসহ। বিজ্ঞাপন নেই, অ্যাকাউন্ট লাগে না, ইন্টারনেট ছাড়াও চলে।',
    skip: 'মূল লেখায় যান',
    other: 'English',
    open: 'অ্যাপ খুলুন',
    h1: 'দিনের প্রতিটি সময়ে আল্লাহর স্মরণ',
    lead: (n) => `${n}টি ছোট কার্ডে দোয়া, আয়াত ও হাদিস, অর্থ ও সূত্রসহ। এক মিনিটে পড়া যায়, সারা দিন মনে থাকে।`,
    facts: 'ফ্রি। বিজ্ঞাপন নেই, অ্যাকাউন্ট লাগে না।',
    how: 'ফোনে রাখবেন যেভাবে',
    arcade: 'দিনের পাঁচ সময়ের পাঁচটি কার্ড',
    when: 'কখন পড়বেন',
    nameTitle: 'কার্ডের ওপাশে আল্লাহর একটি নাম',
    nameBody: 'যেকোনো কার্ড ঘুরালে পেছনে আল্লাহর একটি নাম আসে, অর্থ ও সূত্রসহ। প্রতিবার নতুন একটি নাম।',
    nameNote: 'নামগুলো কুরআনের আয়াত ও হাদিস থেকে নেওয়া। যে নামে নির্দিষ্ট আমলের সহীহ বা হাসান হাদিস পাওয়া গেছে, শুধু সেখানেই আমলের কথা লেখা।',
    turn: 'কার্ডটি ঘুরান',
    turnAgain: 'আরেকটি নাম দেখুন',
    tasbihTitle: 'হাতের তাসবিহ, ফোনের পর্দায়',
    tasbihBody: 'মালায় চাপ দিন, একটি করে দানা সরবে।',
    tasbihBtn: 'একটি দানা সরান',
    tasbihDone: 'মালা পূর্ণ হয়েছে, আলহামদুলিল্লাহ',
    reset: 'আবার শুরু',
    insideTitle: 'পড়ুন, বুঝুন, মুখস্থ করুন',
    inside: [
      ['virtues', 'কেন পড়ব, কখন পড়ব', 'প্রতিটি কার্ডে ফজিলত, পড়ার সময় আর হাদিসের মান আলাদা করে লেখা।'],
      ['recall', 'অর্থ ঢেকে নিজেকে যাচাই', 'অনুশীলন চালু করলে অর্থ ঝাপসা হয়ে যায়। মনে করে দেখুন, তারপর চাপ দিয়ে মিলিয়ে নিন।'],
      ['decks', 'মনের অবস্থা বুঝে সংকলন', 'দুশ্চিন্তা, শোকর, ইলম বা আখলাক: যা দরকার সেই বিষয়ের কার্ড একসাথে।'],
    ],
    trustTitle: 'প্রতিটি কথার সূত্র আছে',
    trustBody: 'কার্ডের নিচেই লেখা থাকে কোন সূরার কোন আয়াত, বা কোন হাদিসগ্রন্থের কত নম্বর হাদিস। নিজে মিলিয়ে দেখতে পারবেন।',
    trustFix: 'কোনো ভুল চোখে পড়লে জানান, ঠিক করে দেব।',
    report: 'ভুল জানান',
    privacyTitle: 'আপনার আমল আপনারই থাকে',
    privacyBody: 'কী পড়ছেন, কত তাসবিহ গুনছেন, কী মুখস্থ করছেন, সব শুধু আপনার ফোনেই থাকে। অ্যাপটি এসব কোথাও পাঠায় না।',
    installTitle: 'ফোনে রাখুন, ইন্টারনেট ছাড়াই পড়ুন',
    installBody: 'Play Store বা App Store লাগবে না। অ্যাপটি একবার খুলে হোম স্ক্রিনে যোগ করে নিন।',
    install: [
      ['Android', 'Chrome-এ অ্যাপ খুলুন', 'উপরের ⋮ মেনু চাপুন', '“Install app” বা “Add to Home screen” বেছে নিন'],
      ['iPhone', 'Safari-তে অ্যাপ খুলুন', 'Share বোতাম চাপুন', '“Add to Home Screen” বেছে নিন'],
      ['কম্পিউটার', 'Chrome বা Edge-এ অ্যাপ খুলুন', 'অ্যাড্রেস বারের ইনস্টল চিহ্নে চাপুন', '“Install” বেছে নিন'],
    ],
    footer: 'সাদাকায়ে জারিয়ার নিয়তে বানানো, সবার জন্য উন্মুক্ত।',
    source: 'GitHub-এ কোড দেখুন',
  },
  en: {
    title: 'Tadhkirah: daily duas, ayahs and hadith on small cards',
    description: 'Duas, Qur’an ayahs and hadith on small cards, with meaning and source. No ads, no account, and it works offline.',
    skip: 'Skip to content',
    other: 'বাংলা',
    open: 'Open the app',
    h1: 'Remembrance of Allah for every hour of the day',
    lead: (n) => `${n} small cards of dua, ayah and hadith, each with its meaning and source. A minute to read, a day to carry.`,
    facts: 'Free. No ads, no account.',
    how: 'Keep it on your phone',
    arcade: 'Five cards for five times of the day',
    when: 'When to read',
    nameTitle: 'Behind every card, a name of Allah',
    nameBody: 'Turn any card and its back shows one of the names of Allah, with the meaning and where it occurs. A new name each time.',
    nameNote: 'The names are taken from Qur’an verses and hadith. A practice is mentioned only where a sahih or hasan hadith was found for it.',
    turn: 'Turn the card',
    turnAgain: 'See another name',
    tasbihTitle: 'The tasbih in your hand, on your screen',
    tasbihBody: 'Tap the string to move one bead.',
    tasbihBtn: 'Move one bead',
    tasbihDone: 'The string is complete, alhamdulillah',
    reset: 'Start again',
    insideTitle: 'Read it, understand it, memorize it',
    inside: [
      ['virtues', 'Why to read it, and when', 'Every card lists its virtue, the time to read it and the grade of the hadith.'],
      ['recall', 'Cover the meaning and test yourself', 'Recall mode blurs the meaning. Try to remember it, then tap to check.'],
      ['decks', 'Collections for how you feel', 'Worry, gratitude, knowledge or character: the cards you need, gathered by topic.'],
    ],
    trustTitle: 'Every text has its source',
    trustBody: 'Each card names the surah and verse, or the hadith book and number, so you can look it up yourself.',
    trustFix: 'If you notice a mistake, tell us and we will correct it.',
    report: 'Report a mistake',
    privacyTitle: 'Your worship stays yours',
    privacyBody: 'What you read, count and memorize is kept only on your device. The app does not send it anywhere.',
    installTitle: 'Keep it on your phone and read offline',
    installBody: 'No Play Store or App Store needed. Open the app once and add it to your home screen.',
    install: [
      ['Android', 'Open the app in Chrome', 'Tap the ⋮ menu', 'Choose “Install app” or “Add to Home screen”'],
      ['iPhone', 'Open the app in Safari', 'Tap the Share button', 'Choose “Add to Home Screen”'],
      ['Computer', 'Open the app in Chrome or Edge', 'Click the install icon in the address bar', 'Choose “Install”'],
    ],
    footer: 'Made as sadaqah jariyah and open to everyone.',
    source: 'See the code on GitHub',
  },
};

const FONTS = {
  bn: 'family=Amiri:wght@400;700&family=Cormorant+Garamond:wght@600&family=Hind+Siliguri:wght@400;500;600&family=Noto+Serif+Bengali:wght@500;600',
  en: 'family=Amiri:wght@400;700&family=Cormorant+Garamond:wght@500;600&family=Hind+Siliguri:wght@500&family=Plus+Jakarta+Sans:wght@400;500;600',
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const NICHE = 'M0 104V92C0 74 10 68 26 64C40 60 46 40 50 10C54 40 60 60 74 64C90 68 100 74 100 92V104';

const niche = `<svg class="niche" viewBox="0 0 100 104" preserveAspectRatio="none" aria-hidden="true"><path d="${NICHE}"/></svg>`;

const hourCard = (hour, card, lang, t, shown) => `
          <article class="card${shown ? ' shown' : ''}" id="${hour.id}">
            ${niche}
            <h3>${esc(card.title[lang])}</h3>
            ${card.arabic ? `<p class="ar" lang="ar" dir="rtl">${card.arabic}</p>` : ''}
            <p class="meaning">${esc(card.meaning[lang])}</p>
            <p class="ref">${esc(card.reference[lang])}</p>
            <p class="when"><b>${t.when}</b> ${esc(card.whenToRead[lang])}</p>
          </article>`;

export function renderPage(lang, { cards, names, dhikr }) {
  const t = COPY[lang];
  const root = lang === 'bn' ? '' : '../';
  const digits = (n) => n.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US');
  const byId = (id) => {
    const card = cards.find((c) => c.id === id);
    if (!card) throw new Error(`The website needs card "${id}", which is no longer in src/data/cards.ts`);
    return card;
  };
  const refs = cards.map((c) => c.reference[lang]);
  const turnCard = byId('ayah-inshirah-01');
  // "<" must not appear in inline JSON
  const data = JSON.stringify({
    names,
    dhikr: dhikr.map((d) => ({ ar: d.arabic, tr: d.transliteration[lang], target: d.target })),
    text: { turn: t.turn, again: t.turnAgain, done: t.tasbihDone },
  }).replace(/</g, '\\u003c');

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${t.title}</title>
  <meta name="description" content="${esc(t.description)}">
  <meta name="theme-color" content="#06110E">
  <link rel="canonical" href="${URL_ROOT}${lang === 'bn' ? '' : 'en/'}">
  <link rel="alternate" hreflang="bn" href="${URL_ROOT}">
  <link rel="alternate" hreflang="en" href="${URL_ROOT}en/">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${t.title}">
  <meta property="og:description" content="${esc(t.description)}">
  <meta property="og:image" content="${URL_ROOT}img/share-${lang}.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="${root}icon.svg">
  <script>
    // The app used to live at this address, so an installed copy still starts here
    if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) location.replace('${root}app/');
    document.documentElement.classList.add('js');
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?${FONTS[lang]}&display=swap">
  <link rel="stylesheet" href="${root}style.css">
</head>
<body>
  <div class="cosmos" aria-hidden="true"><i></i><i></i><canvas id="stars"></canvas></div>
  <a class="skip" href="#main">${t.skip}</a>
  <header class="top">
    <a class="brand" href="./"><img src="${root}icon.svg" width="40" height="40" alt=""><span>Tadhkirah</span> <span lang="ar" dir="rtl" class="brand-ar">تَذْكِرَة</span></a>
    <nav>
      <a href="${lang === 'bn' ? 'en/' : '../'}" lang="${lang === 'bn' ? 'en' : 'bn'}" hreflang="${lang === 'bn' ? 'en' : 'bn'}">${t.other}</a>
      <a class="btn small" href="${root}app/">${t.open}</a>
    </nav>
  </header>

  <main id="main">
    <section class="hero">
      <div class="intro">
        <h1>${t.h1}</h1>
        <p class="lead">${t.lead(digits(cards.length))}</p>
        <p class="actions"><a class="btn" href="${root}app/">${t.open}</a><a class="link" href="#install">${t.how}</a></p>
        <p class="facts">${t.facts}</p>
      </div>
      <div class="stage">
        ${shamsa()}
        <h2 class="sr">${t.arcade}</h2>
        <div class="cards">${HOURS.map((h, i) => hourCard(h, byId(h.card), lang, t, i === 0)).join('')}
        </div>
        <div class="hours js-only">${HOURS.map((h, i) => `<button type="button" aria-pressed="${i === 0}" aria-controls="${h.id}" data-from="${h.from}">${h[lang]}</button>`).join('')}</div>
      </div>
    </section>

    <section class="names">
      <div class="names-text">
        <h2>${t.nameTitle}</h2>
        <p>${t.nameBody}</p>
        <button type="button" class="btn js-only" id="turn">${t.turn}</button>
        <p class="note">${t.nameNote}</p>
      </div>
      <div class="turner" id="turner">
        <div class="turner-body">
          <div class="face front">
            ${niche}
            <p class="face-title">${esc(turnCard.title[lang])}</p>
            <p class="ar" lang="ar" dir="rtl">${turnCard.arabic}</p>
            <p class="meaning">${esc(turnCard.meaning[lang])}</p>
            <p class="ref">${esc(turnCard.reference[lang])}</p>
          </div>
          <div class="face back" aria-live="polite">
            <div class="plate"><p class="ar" lang="ar" dir="rtl"></p><p class="name-tr"></p><p class="meaning"></p><p class="ref"></p></div>
          </div>
        </div>
      </div>
    </section>

    <section class="tasbih js-only">
      <div class="tasbih-head">
        <h2>${t.tasbihTitle}</h2>
        <p>${t.tasbihBody}</p>
      </div>
      <button type="button" class="string" id="string" aria-label="${t.tasbihBtn}"><svg id="beads" aria-hidden="true"><defs>
        <radialGradient id="bead" cx=".36" cy=".3" r=".75"><stop stop-color="#9be3c8"/><stop offset=".22" stop-color="#2c8f70"/><stop offset=".7" stop-color="#0c4a39"/><stop offset="1" stop-color="#04211a"/></radialGradient>
        <radialGradient id="bead-on" cx=".36" cy=".3" r=".75"><stop stop-color="#fff6d6"/><stop offset=".25" stop-color="#ecc673"/><stop offset=".72" stop-color="#a87527"/><stop offset="1" stop-color="#4f330c"/></radialGradient>
      </defs><path/></svg></button>
      <div class="count">
        <p class="ar" lang="ar" dir="rtl" id="dhikr-ar"></p>
        <p id="dhikr-tr"></p>
        <p class="number" role="status"><span id="count"></span><small id="target"></small></p>
        <button type="button" class="link" id="reset">${t.reset}</button>
      </div>
    </section>

    <section class="inside">
      <h2>${t.insideTitle}</h2>
      <ul>${t.inside
        .map(
          ([img, title, body]) => `
        <li><img src="${root}img/${img}-${lang}.webp" width="600" height="1231" loading="lazy" alt="${esc(title)}"><h3>${title}</h3><p>${body}</p></li>`,
        )
        .join('')}
      </ul>
    </section>

    <section class="trust">
      <div class="trust-text">
        <h2>${t.trustTitle}</h2>
        <p>${t.trustBody}</p>
        <p>${t.trustFix} <a class="link" href="${REPO}/issues/new">${t.report}</a></p>
      </div>
      <ul class="refs">${[...new Set(refs)].map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
      <div class="privacy">
        <h2>${t.privacyTitle}</h2>
        <p>${t.privacyBody}</p>
      </div>
    </section>

    <section class="install" id="install">
      <div class="install-head">
        <h2>${t.installTitle}</h2>
        <p>${t.installBody}</p>
        <a class="btn" href="${root}app/">${t.open}</a>
      </div>
      <div class="steps">${t.install
        .map(([device, ...steps]) => `<div><h3>${device}</h3><ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol></div>`)
        .join('')}</div>
    </section>
  </main>

  <footer>
    <p>${t.footer}</p>
    <a class="link" href="${REPO}">${t.source}</a>
    <script defer src="https://my-analytics.curious-arafat.workers.dev/tracker.js" data-site="tadhkirah" data-badge="true" data-label="visits" data-theme="auto"></script>
  </footer>
  <script type="application/json" id="data">${data}</script>
  <script src="${root}main.js" defer></script>
</body>
</html>
`;
}
