import {
  BookOpen,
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
import { UI_STRINGS, formatNumber } from '../i18n/ui';
import type { DeckItem, Language, TasbihMap } from '../types/tadhkirah';
import { TasbihRing } from './TasbihRing';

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

        <div className="grid items-start gap-6 lg:grid-cols-2">
        {/* Tasbih counter */}
        <div
          className="flex min-w-0 flex-col items-center gap-5 rounded-[26px] p-5"
          style={{ background: 'var(--card-grad)', border: '1px solid var(--gold-border)' }}
        >
          <div className="chip-row w-full" role="group" aria-label={t.tasbihTitle}>
            {DHIKR_LIST.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={i === activeDhikrIndex}
                onClick={(e) => {
                  onChangeDhikr(i);
                  e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
                }}
                className="chip"
              >
                {item.transliteration[language]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onIncrementTasbih}
            className="relative grid aspect-square w-full max-w-[300px] place-items-center rounded-full transition active:scale-[0.98]"
          >
            <TasbihRing count={count} target={dhikr.target} />
            <span className="flex max-w-[210px] flex-col items-center gap-1">
              <span
                dir="rtl"
                lang="ar"
                className="font-[Amiri,serif] text-[1.7rem] leading-relaxed"
                style={{ color: 'var(--ink)' }}
              >
                {dhikr.arabic}
              </span>
              <span
                aria-live="polite"
                className="text-5xl leading-tight font-semibold tabular-nums"
                style={{ color: reached ? 'var(--emerald)' : 'var(--gold-bright)' }}
              >
                {formatNumber(count, language)}
              </span>
              <span className="text-sm" style={{ color: 'var(--ink-muted)' }}>
                /{formatNumber(dhikr.target, language)}
              </span>
            </span>
          </button>

          <div className="flex w-full items-center justify-between gap-3">
            <div>
              <p className="m-0 text-[15px]" style={{ color: 'var(--ink)' }}>
                {dhikr.meaning[language]}
              </p>
              <p className="m-0 mt-0.5 text-[13px]" style={{ color: reached ? 'var(--emerald)' : 'var(--ink-muted)' }}>
                {reached ? t.tasbihTargetReached : t.tasbihTapHint}
              </p>
            </div>
            <button type="button" onClick={onResetTasbih} disabled={count === 0} className="chip disabled:opacity-40">
              <RotateCcw className="h-4 w-4" />
              {t.tasbihReset}
            </button>
          </div>
        </div>

        {/* Curated decks */}
        <div className="flex flex-col gap-2.5">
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
                className="flex min-h-[76px] items-center gap-4 rounded-2xl px-4 py-3 text-left transition hover:brightness-110 active:scale-[0.99]"
                style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}
              >
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full"
                  style={{ background: accentBg, color: accentInk }}
                >
                  <DeckIcon icon={deck.icon} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-semibold" style={{ color: 'var(--ink)' }}>
                    {deck.title[language]}
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
                    {deck.subtitle[language]}
                  </span>
                </span>
                <span className="shrink-0 text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
                  {formatNumber(deckCount, language)}
                  {language === 'en' && ' '}
                  {t.cardsCountSuffix}
                </span>
              </button>
            );
          })}
        </div>
        </div>
      </div>
    </section>
  );
}
