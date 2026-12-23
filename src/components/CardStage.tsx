import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
} from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { UI_STRINGS } from '../i18n/ui';
import type { IlmCardData, Language, MemorizeStatus } from '../types/tadhkirah';
import { IlmCard, IlmCardSurface } from './IlmCard';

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
  const dragX = useMotionValue(0);
  const [peekDir, setPeekDir] = useState<'next' | 'prev'>('next');

  // Reset shared drag offset whenever the active card changes
  useEffect(() => {
    dragX.set(0);
    setPeekDir('next');
  }, [card?.id, dragX]);

  // Swap the real underneath preview card dynamically based on drag direction
  useMotionValueEvent(dragX, 'change', (latest) => {
    if (latest > 14 && peekDir !== 'prev') {
      setPeekDir('prev');
    } else if (latest < -14 && peekDir !== 'next') {
      setPeekDir('next');
    }
  });

  const underScale = useTransform(dragX, [-200, 0, 200], [1, 0.95, 1]);
  const underY = useTransform(dragX, [-200, 0, 200], [0, 14, 0]);
  const underOpacity = useTransform(dragX, [-200, 0, 200], [1, 0.72, 1]);

  if (!card) return null;

  const hasMultiple = cards.length > 1;
  const underIndex =
    peekDir === 'next'
      ? (currentIndex + 1) % cards.length
      : (currentIndex - 1 + cards.length) % cards.length;
  const underCard = hasMultiple ? cards[underIndex] : null;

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

        {/* Centered Hero Card Stack (True Tinder-Style Layered Stack) */}
        <div className="card-stack-wrap">
          {hasMultiple && <div className="ilm-card-ghost g2" aria-hidden="true" />}

          {/* Real underneath card rises smoothly as the top card drags away */}
          {underCard && (
            <motion.div
              aria-hidden="true"
              style={{ scale: underScale, y: underY, opacity: underOpacity }}
              className="pointer-events-none absolute inset-0 z-[2] h-full w-full will-change-transform"
            >
              <IlmCardSurface
                card={underCard}
                index={underIndex}
                total={cards.length}
                language={language}
                showTransliteration={showTransliteration}
                recallMode={recallMode}
                revealed={false}
                isPreview
              />
            </motion.div>
          )}

          {/* Active top card — NO mode="wait" so the card underneath appears instantly */}
          <AnimatePresence initial={false} custom={direction}>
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
              onDragProgress={(latest) => dragX.set(latest)}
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
