import { useState } from 'react';
import { motion, type PanInfo } from 'framer-motion';
import { Bookmark, BookmarkCheck, BookOpen, Clock, Eye, EyeOff, Share2 } from 'lucide-react';
import { DHIKR_LIST } from '../data/dhikr';
import { UI_STRINGS, getCategoryLabel, getGradeLabel } from '../i18n/ui';
import type { IlmCardData, Language, MemorizeStatus } from '../types/tadhkirah';

interface IlmCardProps {
  card: IlmCardData;
  index: number;
  total: number;
  direction: number;
  language: Language;
  showTransliteration: boolean;
  recallMode: boolean;
  bookmarkStatus?: MemorizeStatus;
  onSwipeNext: () => void;
  onSwipePrev: () => void;
  onToggleBookmark: () => void;
  onToggleRecall: () => void;
  onOpenVirtues: () => void;
  onShare: () => void;
}

const SWIPE_THRESHOLD = 75;

export function IlmCard({
  card,
  index,
  total,
  direction,
  language,
  showTransliteration,
  recallMode,
  bookmarkStatus,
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

  const isBlurred = recallMode && !revealed;
  const watermark = DHIKR_LIST[index % DHIKR_LIST.length].arabic;

  const catBadgeClass =
    card.category === 'dua'
      ? 'cat-badge-dua'
      : card.category === 'ayah'
        ? 'cat-badge-ayah'
        : 'cat-badge-hadith';

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -500) {
      onSwipeNext();
    } else if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 500) {
      onSwipePrev();
    }
  };

  return (
    <motion.div
      key={card.id}
      initial={{ opacity: 0, x: direction >= 0 ? 52 : -52, scale: 0.985 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: direction >= 0 ? -52 : 52, scale: 0.985 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.28}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={handleDragEnd}
      className="relative h-full w-full"
    >
      {/* Calm 2D idle float wrapper — freezes completely on hover/touch/focus/drag */}
      <div className={`ilm-card card-float-idle ${isDragging ? 'card-float-paused cursor-grabbing' : 'cursor-grab'}`}>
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
              role={recallMode ? 'button' : undefined}
              tabIndex={recallMode ? 0 : undefined}
              onClick={() => {
                if (recallMode) setRevealed((r) => !r);
              }}
              onKeyDown={(e) => {
                if (recallMode && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  setRevealed((r) => !r);
                }
              }}
              className={`flex w-full max-w-[56ch] flex-col items-center ${recallMode ? 'cursor-pointer' : ''}`}
            >
              <p
                className={`card-meaning ${!card.arabic ? 'hadith-hero' : ''} ${isBlurred ? 'recall-blur' : ''}`}
              >
                {card.meaning[language]}
              </p>
              {isBlurred && (
                <span className="mt-2 text-xs font-semibold tracking-wide" style={{ color: 'var(--gold)' }}>
                  {t.revealHint}
                </span>
              )}
            </div>

            <p
              className="m-0 pt-1 text-xs font-medium tracking-wide"
              style={{ color: 'var(--ink-muted)' }}
            >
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
            onClick={() => {
              setRevealed(false);
              onToggleRecall();
            }}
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
            onClick={onOpenVirtues}
            className="action-virtues-btn inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-[14px] text-sm font-bold transition hover:brightness-105 active:scale-[0.98]"
          >
            <BookOpen className="h-4 w-4" />
            <span>{t.virtues}</span>
          </button>

          <button
            type="button"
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
    </motion.div>
  );
}
