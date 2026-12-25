import { useState } from 'react';
import { Bookmark, BookmarkCheck, Clock, Eye, Trash2 } from 'lucide-react';
import { CARDS } from '../data/cards';
import { UI_STRINGS, formatNumber, getCategoryLabel } from '../i18n/ui';
import type { BookmarkMap, Language, MemorizeStatus } from '../types/tadhkirah';
import { sfx } from '../utils/sfx';

interface MemorizeViewProps {
  language: Language;
  bookmarks: BookmarkMap;
  soundEnabled: boolean;
  onBrowseCards: () => void;
  onOpenInRecall: (cardId: string) => void;
  onSetStatus: (cardId: string, status: MemorizeStatus) => void;
  onRemove: (cardId: string) => void;
}

export function MemorizeView({
  language,
  bookmarks,
  soundEnabled,
  onBrowseCards,
  onOpenInRecall,
  onSetStatus,
  onRemove,
}: MemorizeViewProps) {
  const t = UI_STRINGS[language];
  const [filter, setFilter] = useState<'all' | MemorizeStatus>('all');

  const selectFilter = (next: 'all' | MemorizeStatus) => {
    setFilter(next);
    sfx.switch(soundEnabled);
  };

  const savedCards = CARDS.filter((c) => Boolean(bookmarks[c.id]));
  const learningCount = savedCards.filter((c) => bookmarks[c.id] === 'learning').length;
  const memorizedCount = savedCards.filter((c) => bookmarks[c.id] === 'memorized').length;

  const visibleCards =
    filter === 'all' ? savedCards : savedCards.filter((c) => bookmarks[c.id] === filter);

  return (
    <section className="subtle-scroll relative z-10 min-h-0 flex-1 overflow-y-auto px-4 pt-2 pb-28 sm:px-6 lg:px-10 lg:pb-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="m-0 text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              {t.memorizeTitle}
            </h1>
            <p className="m-0 mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {t.memorizeSubtitle}
            </p>
          </div>

          <div className="chip-row">
            <button
              type="button"
              onClick={() => selectFilter('all')}
              aria-pressed={filter === 'all'}
              className="chip"
            >
              {t.memAll} {formatNumber(savedCards.length, language)}
            </button>
            <button
              type="button"
              onClick={() => selectFilter('learning')}
              aria-pressed={filter === 'learning'}
              className="chip"
            >
              {t.memLearning} {formatNumber(learningCount, language)}
            </button>
            <button
              type="button"
              onClick={() => selectFilter('memorized')}
              aria-pressed={filter === 'memorized'}
              className="chip"
            >
              {t.memDone} {formatNumber(memorizedCount, language)}
            </button>
          </div>
        </div>

        {visibleCards.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center rounded-3xl px-6 py-16 text-center"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--gold-border-soft)',
            }}
          >
            <span
              className="mb-4 grid h-14 w-14 place-items-center rounded-2xl"
              style={{ background: 'var(--bg-gold-soft)', color: 'var(--gold)' }}
            >
              <Bookmark className="h-6 w-6" />
            </span>
            <h2 className="m-0 text-lg font-semibold" style={{ color: 'var(--ink)' }}>
              {t.memEmptyTitle}
            </h2>
            <p className="m-0 mt-2 max-w-sm text-sm" style={{ color: 'var(--ink-muted)' }}>
              {t.memEmptyDesc}
            </p>
            <button
              type="button"
              onClick={onBrowseCards}
              className="action-virtues-btn mt-5 rounded-full px-6 py-2.5 text-sm font-bold transition hover:brightness-105 active:scale-95"
            >
              {t.browseCards}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {visibleCards.map((card) => {
              const status = bookmarks[card.id];
              const isMemorized = status === 'memorized';
              return (
                <article
                  key={card.id}
                  className="flex flex-col gap-3 rounded-3xl p-5 backdrop-blur-md"
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--gold-border-soft)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold" style={{ color: 'var(--gold)' }}>
                      {getCategoryLabel(card.category, language)} · {card.reference[language]}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                      style={{
                        background: isMemorized ? 'var(--cat-dua-bg)' : 'var(--cat-hadith-bg)',
                        color: isMemorized ? 'var(--cat-dua-ink)' : 'var(--cat-hadith-ink)',
                      }}
                    >
                      {isMemorized ? <BookmarkCheck className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                      {isMemorized ? t.memorized : t.learning}
                    </span>
                  </div>

                  {card.arabic && (
                    <p
                      dir="rtl"
                      className="m-0 font-[Amiri,serif] text-xl leading-relaxed"
                      style={{ color: 'var(--ink)' }}
                    >
                      {card.arabic}
                    </p>
                  )}

                  <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {card.meaning[language]}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenInRecall(card.id)}
                      className="inline-flex h-11 items-center gap-1.5 rounded-xl px-3.5 text-[13px] font-semibold transition hover:brightness-110"
                      style={{
                        background: 'var(--bg-gold-soft)',
                        color: 'var(--gold-bright)',
                        border: '1px solid var(--gold-border-soft)',
                      }}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {t.practiceRecall}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSetStatus(card.id, isMemorized ? 'learning' : 'memorized')}
                      className="inline-flex h-11 items-center gap-1.5 rounded-xl px-3.5 text-[13px] font-semibold transition hover:brightness-110"
                      style={{
                        background: 'var(--bg-surface-alt)',
                        color: 'var(--ink)',
                      }}
                    >
                      {isMemorized ? t.markLearning : t.markMemorized}
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemove(card.id)}
                      aria-label={t.removeBookmark}
                      title={t.removeBookmark}
                      className="ml-auto grid h-11 w-11 place-items-center rounded-xl transition hover:brightness-110"
                      style={{ color: 'var(--ink-muted)', background: 'var(--bg-surface-alt)' }}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
