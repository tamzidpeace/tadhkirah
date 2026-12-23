import { AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { UI_STRINGS } from '../i18n/ui';
import type { IlmCardData, Language, MemorizeStatus } from '../types/tadhkirah';
import { IlmCard } from './IlmCard';

interface CardStageProps {
  cards: IlmCardData[];
  currentIndex: number;
  direction: number;
  language: Language;
  showTransliteration: boolean;
  recallMode: boolean;
  bookmarkStatus?: MemorizeStatus;
  onPrev: () => void;
  onNext: () => void;
  onToggleBookmark: () => void;
  onToggleRecall: () => void;
  onOpenVirtues: () => void;
  onShare: () => void;
}

export function CardStage({
  cards,
  currentIndex,
  direction,
  language,
  showTransliteration,
  recallMode,
  bookmarkStatus,
  onPrev,
  onNext,
  onToggleBookmark,
  onToggleRecall,
  onOpenVirtues,
  onShare,
}: CardStageProps) {
  const t = UI_STRINGS[language];
  const card = cards[currentIndex];

  if (!card) return null;

  return (
    <section
      aria-label="Card Reader"
      className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center px-3 pt-1 pb-[82px] sm:px-6 sm:pb-[88px] lg:px-7 lg:pt-1 lg:pb-3.5"
    >
      <div className="relative flex min-h-0 w-full flex-1 items-center justify-center gap-7">
        {/* Desktop Left Ghost Arrow (>= 1024px) */}
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous card"
          title="←"
          className="hidden h-12 w-12 shrink-0 place-items-center rounded-full backdrop-blur-md transition hover:scale-105 active:scale-95 lg:grid"
          style={{
            background: 'var(--bg-surface)',
            color: 'var(--ink-secondary)',
            border: '1px solid var(--gold-border-soft)',
          }}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Centered Hero Card Stack */}
        <div className="card-stack-wrap">
          <div className="ilm-card-ghost g2" aria-hidden="true" />
          <div className="ilm-card-ghost g1" aria-hidden="true" />
          <AnimatePresence mode="wait" initial={false}>
            <IlmCard
              key={card.id}
              card={card}
              index={currentIndex}
              total={cards.length}
              direction={direction}
              language={language}
              showTransliteration={showTransliteration}
              recallMode={recallMode}
              bookmarkStatus={bookmarkStatus}
              onSwipeNext={onNext}
              onSwipePrev={onPrev}
              onToggleBookmark={onToggleBookmark}
              onToggleRecall={onToggleRecall}
              onOpenVirtues={onOpenVirtues}
              onShare={onShare}
            />
          </AnimatePresence>
        </div>

        {/* Desktop Right Ghost Arrow (>= 1024px) */}
        <button
          type="button"
          onClick={onNext}
          aria-label="Next card"
          title="→"
          className="hidden h-12 w-12 shrink-0 place-items-center rounded-full backdrop-blur-md transition hover:scale-105 active:scale-95 lg:grid"
          style={{
            background: 'var(--bg-surface)',
            color: 'var(--ink-secondary)',
            border: '1px solid var(--gold-border-soft)',
          }}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Single Quiet Keyboard Hint Line (Desktop only) */}
      <p
        className="mt-2.5 hidden shrink-0 items-center gap-2 text-[11px] tracking-wide lg:flex"
        style={{ color: 'var(--ink-muted)' }}
      >
        <kbd className="rounded px-1.5 py-0.5 font-mono text-[10px]" style={{ background: 'var(--bg-surface)' }}>
          ← →
        </kbd>
        <kbd className="rounded px-1.5 py-0.5 font-mono text-[10px]" style={{ background: 'var(--bg-surface)' }}>
          V
        </kbd>
        <kbd className="rounded px-1.5 py-0.5 font-mono text-[10px]" style={{ background: 'var(--bg-surface)' }}>
          R
        </kbd>
        <kbd className="rounded px-1.5 py-0.5 font-mono text-[10px]" style={{ background: 'var(--bg-surface)' }}>
          B
        </kbd>
        <span>{t.kbdHint}</span>
      </p>
    </section>
  );
}
