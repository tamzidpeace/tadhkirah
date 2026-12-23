import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Heart,
  RotateCcw,
  Sparkles,
  Star,
  Sunrise,
} from 'lucide-react';
import { CARDS } from '../data/cards';
import { DECKS } from '../data/decks';
import { DHIKR_LIST } from '../data/dhikr';
import { UI_STRINGS } from '../i18n/ui';
import type { DeckItem, Language, TasbihMap } from '../types/tadhkirah';

interface DecksViewProps {
  language: Language;
  tasbihCounts: TasbihMap;
  activeDhikrIndex: number;
  onChangeDhikr: (index: number) => void;
  onIncrementTasbih: () => void;
  onResetTasbih: () => void;
  onSelectDeck: (deckId: string) => void;
}

function DeckIcon({ icon }: { icon: DeckItem['icon'] }) {
  const cls = 'h-5 w-5';
  switch (icon) {
    case 'sunrise':
      return <Sunrise className={cls} />;
    case 'heart':
      return <Heart className={cls} />;
    case 'book':
      return <BookOpen className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'star':
      return <Star className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
  }
}

export function DecksView({
  language,
  tasbihCounts,
  activeDhikrIndex,
  onChangeDhikr,
  onIncrementTasbih,
  onResetTasbih,
  onSelectDeck,
}: DecksViewProps) {
  const t = UI_STRINGS[language];
  const dhikr = DHIKR_LIST[activeDhikrIndex] ?? DHIKR_LIST[0];
  const count = tasbihCounts[dhikr.id] ?? 0;
  const reached = count >= dhikr.target;
  const progressPct = Math.min(100, (count / dhikr.target) * 100);

  return (
    <section className="subtle-scroll relative z-10 min-h-0 flex-1 overflow-y-auto px-4 pt-2 pb-28 sm:px-6 lg:px-10 lg:pb-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <div>
          <h1 className="m-0 text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
            {t.decksTitle}
          </h1>
          <p className="m-0 mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {t.decksSubtitle}
          </p>
        </div>

        {/* Interactive Tasbih / Allah's Names Counter */}
        <div
          className="relative overflow-hidden rounded-[26px] p-5 sm:p-7"
          style={{
            background: 'var(--card-grad)',
            border: '1px solid var(--gold-border)',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold tracking-wider uppercase" style={{ color: 'var(--gold)' }}>
                {t.tasbihTitle}
              </span>
              <p className="m-0 mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                {t.tasbihSubtitle}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous dhikr"
                onClick={() => onChangeDhikr((activeDhikrIndex - 1 + DHIKR_LIST.length) % DHIKR_LIST.length)}
                className="grid h-8 w-8 place-items-center rounded-full border transition hover:brightness-110"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next dhikr"
                onClick={() => onChangeDhikr((activeDhikrIndex + 1) % DHIKR_LIST.length)}
                className="grid h-8 w-8 place-items-center rounded-full border transition hover:brightness-110"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onResetTasbih}
                aria-label={t.tasbihReset}
                title={t.tasbihReset}
                className="grid h-8 w-8 place-items-center rounded-full border transition hover:brightness-110"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onIncrementTasbih}
            className="flex w-full flex-col items-center justify-center gap-2 rounded-2xl px-4 py-6 text-center transition active:scale-[0.985]"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--gold-border-soft)',
            }}
          >
            <span
              dir="rtl"
              className="font-[Amiri,serif] text-4xl leading-relaxed sm:text-5xl"
              style={{ color: 'var(--ink)' }}
            >
              {dhikr.arabic}
            </span>
            <span className="text-sm font-semibold" style={{ color: 'var(--emerald)' }}>
              {dhikr.transliteration[language]}
            </span>
            <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              {dhikr.meaning[language]}
            </span>

            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="text-3xl font-bold tabular-nums sm:text-4xl" style={{ color: reached ? 'var(--emerald)' : 'var(--gold-bright)' }}>
                {count}
              </span>
              <span className="text-sm tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                / {dhikr.target}
              </span>
            </div>

            <div className="mt-2 h-1.5 w-full max-w-xs overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <div
                className="h-full rounded-full transition-all duration-200"
                style={{
                  width: `${progressPct}%`,
                  background: reached ? 'var(--emerald)' : 'var(--gold)',
                }}
              />
            </div>

            <span className="mt-1 text-[11px] font-medium" style={{ color: reached ? 'var(--emerald)' : 'var(--ink-muted)' }}>
              {reached ? t.tasbihTargetReached : t.tasbihTapHint}
            </span>
          </button>
        </div>

        {/* Curated Decks Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DECKS.map((deck) => {
            const deckCount = CARDS.filter((c) => c.deckIds.includes(deck.id)).length;
            const accentBg =
              deck.accent === 'emerald'
                ? 'var(--cat-dua-bg)'
                : deck.accent === 'sky'
                  ? 'var(--cat-hadith-bg)'
                  : 'var(--cat-ayah-bg)';
            const accentInk =
              deck.accent === 'emerald'
                ? 'var(--cat-dua-ink)'
                : deck.accent === 'sky'
                  ? 'var(--cat-hadith-ink)'
                  : 'var(--cat-ayah-ink)';

            return (
              <button
                key={deck.id}
                type="button"
                onClick={() => onSelectDeck(deck.id)}
                className="group flex flex-col items-start gap-3 rounded-3xl p-5 text-left backdrop-blur-md transition hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.99]"
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--gold-border-soft)',
                }}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-2xl"
                    style={{ background: accentBg, color: accentInk }}
                  >
                    <DeckIcon icon={deck.icon} />
                  </span>
                  <span
                    className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                    style={{ background: 'var(--bg-surface-alt)', color: 'var(--ink-secondary)' }}
                  >
                    {deckCount} {t.cardsCountSuffix}
                  </span>
                </div>
                <div>
                  <h2 className="m-0 text-base font-semibold" style={{ color: 'var(--ink)' }}>
                    {deck.title[language]}
                  </h2>
                  <p className="m-0 mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    {deck.subtitle[language]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
