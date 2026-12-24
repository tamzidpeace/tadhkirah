import { useRef, useState } from 'react';
import {
  motion,
  useIsPresent,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type PanInfo,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Clock,
  Eye,
  EyeOff,
  Share2,
} from 'lucide-react';
import { DHIKR_LIST } from '../data/dhikr';
import { UI_STRINGS, getCategoryLabel, getGradeLabel } from '../i18n/ui';
import type { IlmCardData, Language, MemorizeStatus } from '../types/tadhkirah';
import { getSwipeDirection } from '../utils/swipe';

interface IlmCardSurfaceProps {
  card: IlmCardData;
  index: number;
  total: number;
  language: Language;
  showTransliteration: boolean;
  recallMode: boolean;
  revealed: boolean;
  bookmarkStatus?: MemorizeStatus;
  isPreview?: boolean;
  isDragging?: boolean;
  onToggleReveal?: () => void;
  onToggleBookmark?: () => void;
  onToggleRecall?: () => void;
  onOpenVirtues?: () => void;
  onShare?: () => void;
}

export function IlmCardSurface({
  card,
  index,
  total,
  language,
  showTransliteration,
  recallMode,
  revealed,
  bookmarkStatus,
  isPreview = false,
  isDragging = false,
  onToggleReveal,
  onToggleBookmark,
  onToggleRecall,
  onOpenVirtues,
  onShare,
}: IlmCardSurfaceProps) {
  const t = UI_STRINGS[language];
  const isBlurred = recallMode && !revealed && !isPreview;
  const watermark = DHIKR_LIST[index % DHIKR_LIST.length].arabic;

  const catBadgeClass =
    card.category === 'dua'
      ? 'cat-badge-dua'
      : card.category === 'ayah'
        ? 'cat-badge-ayah'
        : 'cat-badge-hadith';

  return (
    <div
      className={`ilm-card ${
        isPreview
          ? 'pointer-events-none select-none'
          : `card-float-idle ${isDragging ? 'card-float-paused cursor-grabbing' : 'cursor-grab'}`
      }`}
    >
      {/* Ornamental corner brackets */}
      <span className="card-corner tl" aria-hidden="true" />
      <span className="card-corner tr" aria-hidden="true" />
      <span className="card-corner bl" aria-hidden="true" />
      <span className="card-corner br" aria-hidden="true" />

      {/* Subtle Arabic Dhikr watermark */}
      <div className="card-watermark" aria-hidden="true">
        {watermark}
      </div>

      {/* Minimal Card Header */}
      <div className="relative z-10 flex shrink-0 items-center justify-between gap-2 px-5 pt-4 pb-2 sm:px-7 sm:pt-5">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${catBadgeClass}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {getCategoryLabel(card.category, language)}
          </span>
          <span style={{ color: 'var(--ink-muted)' }}>
            {index + 1} / {total}
          </span>
        </div>

        <button
          type="button"
          tabIndex={isPreview ? -1 : undefined}
          onClick={onToggleBookmark}
          aria-label={
            bookmarkStatus === 'memorized'
              ? t.memorized
              : bookmarkStatus === 'learning'
                ? t.learning
                : t.save
          }
          className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition hover:brightness-110 active:scale-95"
          style={{
            background:
              bookmarkStatus === 'memorized'
                ? 'var(--cat-dua-bg)'
                : bookmarkStatus === 'learning'
                  ? 'var(--cat-hadith-bg)'
                  : 'rgba(255,255,255,0.04)',
            color:
              bookmarkStatus === 'memorized'
                ? 'var(--cat-dua-ink)'
                : bookmarkStatus === 'learning'
                  ? 'var(--cat-hadith-ink)'
                  : 'var(--ink-secondary)',
            border: '1px solid var(--gold-border-soft)',
          }}
        >
          {bookmarkStatus === 'memorized' ? (
            <>
              <BookmarkCheck className="h-3.5 w-3.5" />
              <span>{t.memorized}</span>
            </>
          ) : bookmarkStatus === 'learning' ? (
            <>
              <Clock className="h-3.5 w-3.5" />
              <span>{t.learning}</span>
            </>
          ) : (
            <>
              <Bookmark className="h-3.5 w-3.5" />
              <span>{t.save}</span>
            </>
          )}
        </button>
      </div>

      {/* Non-Clipping Vertically Centered Reading Core */}
      <div className="card-center">
        <div className="card-center-inner">
          {card.arabic ? (
            <p className="card-arabic" lang="ar" dir="rtl">
              {card.arabic}
            </p>
          ) : (
            <span
              className="rounded-full px-3.5 py-1 text-xs font-semibold tracking-wider uppercase"
              style={{
                background: 'var(--bg-gold-soft)',
                color: 'var(--gold)',
                border: '1px solid var(--gold-border-soft)',
              }}
            >
              {t.noArabicHadithBadge}
            </span>
          )}

          {card.transliteration && showTransliteration && (
            <p
              className={`m-0 max-w-[56ch] text-[0.94rem] leading-relaxed italic transition ${isBlurred ? 'recall-blur' : ''}`}
              style={{ color: 'var(--emerald)' }}
            >
              {card.transliteration[language]}
            </p>
          )}

          <div
            className="h-px w-14 shrink-0"
            style={{
              background: 'linear-gradient(90deg, transparent, var(--gold-border), transparent)',
            }}
            aria-hidden="true"
          />

          <div
            role={recallMode && !isPreview ? 'button' : undefined}
            tabIndex={recallMode && !isPreview ? 0 : undefined}
            onClick={() => {
              if (recallMode && !isPreview) onToggleReveal?.();
            }}
            onKeyDown={(e) => {
              if (recallMode && !isPreview && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onToggleReveal?.();
              }
            }}
            className={`flex w-full max-w-[56ch] flex-col items-center ${recallMode && !isPreview ? 'cursor-pointer' : ''}`}
          >
            <p className={`card-meaning ${!card.arabic ? 'hadith-hero' : ''} ${isBlurred ? 'recall-blur' : ''}`}>
              {card.meaning[language]}
            </p>
            {isBlurred && (
              <span className="mt-2 text-xs font-semibold tracking-wide" style={{ color: 'var(--gold)' }}>
                {t.revealHint}
              </span>
            )}
          </div>

          <p className="m-0 pt-1 text-xs font-medium tracking-wide" style={{ color: 'var(--ink-muted)' }}>
            {card.reference[language]} · {getGradeLabel(card.grade, language)}
          </p>
        </div>
      </div>

      {/* Essential 3-Action Card Footer */}
      <div
        className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-t px-5 pt-3 pb-4 sm:px-6 sm:pb-5"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <button
          type="button"
          tabIndex={isPreview ? -1 : undefined}
          onClick={onToggleRecall}
          aria-label={t.recallToggle}
          aria-pressed={recallMode}
          title={`${t.recallToggle} (R)`}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] border transition hover:brightness-110 active:scale-95"
          style={{
            background: recallMode ? 'var(--bg-gold-soft)' : 'rgba(255,255,255,0.04)',
            borderColor: recallMode ? 'var(--gold-border)' : 'var(--border-subtle)',
            color: recallMode ? 'var(--gold-bright)' : 'var(--ink-secondary)',
          }}
        >
          {recallMode ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
        </button>

        <button
          type="button"
          tabIndex={isPreview ? -1 : undefined}
          onClick={onOpenVirtues}
          className="action-virtues-btn inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-[14px] text-sm font-bold transition hover:brightness-105 active:scale-[0.98]"
        >
          <BookOpen className="h-4 w-4" />
          <span>{t.virtues}</span>
        </button>

        <button
          type="button"
          tabIndex={isPreview ? -1 : undefined}
          onClick={onShare}
          aria-label={t.share}
          title={t.share}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] border transition hover:brightness-110 active:scale-95"
          style={{
            background: 'rgba(255,255,255,0.04)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          <Share2 className="h-[18px] w-[18px]" />
        </button>
      </div>
    </div>
  );
}

interface IlmCardProps {
  card: IlmCardData;
  index: number;
  total: number;
  direction: number;
  /** Pose of the preview card this one replaces, so the hand-off has no jump */
  enterFrom: { scale: number; y: number };
  language: Language;
  showTransliteration: boolean;
  recallMode: boolean;
  bookmarkStatus?: MemorizeStatus;
  onDragProgress?: (x: number) => void;
  onSwipeNext: () => void;
  onSwipePrev: () => void;
  onToggleBookmark: () => void;
  onToggleRecall: () => void;
  onOpenVirtues: () => void;
  onShare: () => void;
}

const cardVariants = {
  animate: {
    scale: 1,
    y: 0,
    x: 0,
    transition: { type: 'spring' as const, stiffness: 360, damping: 30 },
  },
  // Fully off-screen on any width; the spring picks up the finger's release velocity
  exit: (dir: number) => ({
    x: (dir >= 0 ? -1 : 1) * (window.innerWidth / 2 + 400),
    transition: { type: 'spring' as const, stiffness: 170, damping: 26, restDelta: 20, restSpeed: 200 },
  }),
};

export function IlmCard({
  card,
  index,
  total,
  direction,
  enterFrom,
  language,
  showTransliteration,
  recallMode,
  bookmarkStatus,
  onDragProgress,
  onSwipeNext,
  onSwipePrev,
  onToggleBookmark,
  onToggleRecall,
  onOpenVirtues,
  onShare,
}: IlmCardProps) {
  const t = UI_STRINGS[language];
  const [revealed, setRevealed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const isPresent = useIsPresent();
  const draggedRef = useRef(false);

  // Per-card MotionValue so an exiting card flies off cleanly while the next card enters at x: 0
  const dragX = useMotionValue(0);

  useMotionValueEvent(dragX, 'change', (latest) => {
    if (isPresent) {
      onDragProgress?.(latest);
    }
  });

  // Real-time 1:1 Tinder-style tilt and edge direction pills
  const rotate = useTransform(dragX, [-260, 0, 260], [-14, 0, 14]);
  const leftIndicatorOpacity = useTransform(dragX, [-110, -28], [1, 0]);
  const rightIndicatorOpacity = useTransform(dragX, [28, 110], [0, 1]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    // pointercancel means the browser took over (vertical scroll), not a swipe
    if (event.type === 'pointercancel') return;
    const swipe = getSwipeDirection(info.offset.x, info.velocity.x);
    if (swipe === 'next') onSwipeNext();
    else if (swipe === 'prev') onSwipePrev();
  };

  return (
    <motion.div
      custom={direction}
      variants={cardVariants}
      initial={enterFrom}
      animate="animate"
      exit="exit"
      style={{ x: dragX, rotate, transformOrigin: '50% 85%' }}
      drag="x"
      dragDirectionLock
      dragSnapToOrigin
      dragTransition={{ bounceStiffness: 420, bounceDamping: 32 }}
      onPointerDownCapture={() => {
        draggedRef.current = false;
      }}
      onDragStart={() => {
        draggedRef.current = true;
        setIsDragging(true);
      }}
      onDragEnd={handleDragEnd}
      // A drag that starts on a button must not also click it on release
      onClickCapture={(e) => {
        if (draggedRef.current && e.detail > 0) e.stopPropagation();
      }}
      className={`absolute inset-0 h-full w-full will-change-transform ${
        isPresent ? 'z-[3]' : 'pointer-events-none z-[4]'
      }`}
    >
      {/* Subtle swipe direction badges during drag */}
      <motion.div
        style={{
          opacity: leftIndicatorOpacity,
          background: 'rgba(11, 45, 36, 0.90)',
          border: '1px solid var(--gold-border)',
          color: 'var(--gold-bright)',
        }}
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-5 z-30 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-lg backdrop-blur-md"
      >
        <span>{t.swipeNextHint}</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </motion.div>

      <motion.div
        style={{
          opacity: rightIndicatorOpacity,
          background: 'rgba(11, 45, 36, 0.90)',
          border: '1px solid var(--emerald)',
          color: 'var(--emerald)',
        }}
        aria-hidden="true"
        className="pointer-events-none absolute top-6 left-5 z-30 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-lg backdrop-blur-md"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{t.swipePrevHint}</span>
      </motion.div>

      <IlmCardSurface
        card={card}
        index={index}
        total={total}
        language={language}
        showTransliteration={showTransliteration}
        recallMode={recallMode}
        revealed={revealed}
        bookmarkStatus={bookmarkStatus}
        isDragging={isDragging}
        onToggleReveal={() => setRevealed((r) => !r)}
        onToggleBookmark={onToggleBookmark}
        onToggleRecall={() => {
          setRevealed(false);
          onToggleRecall();
        }}
        onOpenVirtues={onOpenVirtues}
        onShare={onShare}
      />
    </motion.div>
  );
}
