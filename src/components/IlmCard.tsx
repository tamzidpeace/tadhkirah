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
  Rotate3d,
  Share2,
} from 'lucide-react';
import { UI_STRINGS, formatNumber, getCategoryLabel, getGradeLabel } from '../i18n/ui';
import type { IlmCardData, Language, MemorizeStatus } from '../types/tadhkirah';
import { getSwipeDirection } from '../utils/swipe';
import { sfx } from '../utils/sfx';
import { Card3D } from './Card3D';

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
  onRotate?: () => void;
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
  onRotate,
}: IlmCardSurfaceProps) {
  const t = UI_STRINGS[language];
  const isBlurred = recallMode && !revealed && !isPreview;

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
      <div className="relative flex min-h-0 flex-1 flex-col">
      {/* Mihrab niche: the header sits in its spandrels, the reading text inside it */}
      <div className="card-niche" aria-hidden="true">
        <svg viewBox="0 0 100 104" preserveAspectRatio="none">
          <path d="M0 104V92C0 74 10 68 26 64C40 60 46 40 50 10C54 40 60 60 74 64C90 68 100 74 100 92V104" />
        </svg>
        <div />
      </div>

      {/* Minimal Card Header */}
      <div className="relative z-10 flex shrink-0 items-center justify-between gap-2 px-5 pt-5 sm:px-6">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${catBadgeClass}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {getCategoryLabel(card.category, language)}
          </span>
          <span style={{ color: 'var(--ink-muted)' }}>
            {formatNumber(index + 1, language)}/{formatNumber(total, language)}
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
          className="-my-1 inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition hover:brightness-110 active:scale-95"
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

      <h2 className="card-title">{card.title[language]}</h2>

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
              className={`m-0 max-w-[56ch] text-[0.94rem] leading-relaxed transition ${language === 'en' ? 'italic' : ''} ${isBlurred ? 'recall-blur' : ''}`}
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

      </div>

      {/* Labelled actions, equal in weight so the text stays the loudest thing */}
      <div
        className="relative z-10 grid shrink-0 grid-cols-4 gap-1 sm:gap-2 border-t p-2 sm:p-3"
        style={{ borderColor: 'var(--gold-border-soft)' }}
      >
        <button
          type="button"
          tabIndex={isPreview ? -1 : undefined}
          onClick={onToggleRecall}
          aria-label={t.recallToggle}
          aria-pressed={recallMode}
          title={`${t.recallToggle} (R)`}
          className="card-action"
        >
          {recallMode ? <EyeOff /> : <Eye />}
          <span>{t.recallShort}</span>
        </button>

        <button
          type="button"
          tabIndex={isPreview ? -1 : undefined}
          onClick={onOpenVirtues}
          title={`${t.virtues} (V)`}
          className="card-action card-action-main"
        >
          <BookOpen />
          <span>{t.virtues}</span>
        </button>

        <button
          type="button"
          tabIndex={isPreview ? -1 : undefined}
          onClick={onShare}
          className="card-action"
        >
          <Share2 />
          <span>{t.share}</span>
        </button>

        <button
          type="button"
          tabIndex={isPreview ? -1 : undefined}
          onClick={onRotate}
          className="card-action"
        >
          <Rotate3d />
          <span>{t.rotate}</span>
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
  soundEnabled: boolean;
  bookmarkStatus?: MemorizeStatus;
  onDragProgress?: (x: number) => void;
  onSwipeNext: () => void;
  onSwipePrev: () => void;
  onToggleBookmark: () => void;
  onToggleRecall: () => void;
  onOpenVirtues: () => void;
  onShare: () => void;
  rotating: boolean;
  onRotate: () => void;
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
  soundEnabled,
  bookmarkStatus,
  onDragProgress,
  onSwipeNext,
  onSwipePrev,
  onToggleBookmark,
  onToggleRecall,
  onOpenVirtues,
  onShare,
  rotating,
  onRotate,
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
      drag={rotating ? false : 'x'}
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

      <Card3D active={rotating} language={language} soundEnabled={soundEnabled}>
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
          onToggleReveal={() => {
            setRevealed((r) => !r);
            if (revealed) sfx.close(soundEnabled);
            else sfx.reveal(soundEnabled);
          }}
          onToggleBookmark={onToggleBookmark}
          onToggleRecall={() => {
            setRevealed(false);
            onToggleRecall();
          }}
          onOpenVirtues={onOpenVirtues}
          onShare={onShare}
          onRotate={onRotate}
        />
      </Card3D>
    </motion.div>
  );
}
