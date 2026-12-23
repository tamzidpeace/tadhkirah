import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Clock, Copy, Download, ShieldCheck, X } from 'lucide-react';
import { UI_STRINGS, getCategoryLabel, getGradeLabel } from '../i18n/ui';
import type { IlmCardData, Language } from '../types/tadhkirah';

interface VirtuesDrawerProps {
  open: boolean;
  card: IlmCardData | null;
  language: Language;
  onClose: () => void;
  onCopy: () => void;
  onDownloadPoster: () => void;
}

export function VirtuesDrawer({
  open,
  card,
  language,
  onClose,
  onCopy,
  onDownloadPoster,
}: VirtuesDrawerProps) {
  const t = UI_STRINGS[language];

  return (
    <AnimatePresence>
      {open && card && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px]"
          />

          {/* Responsive Drawer: Right Slide-Over (400px) on Desktop, Bottom Sheet on < 1024px */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={t.fazilatTitle}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-50 flex max-h-[84dvh] flex-col rounded-t-[28px] shadow-2xl lg:inset-y-0 lg:right-0 lg:left-auto lg:h-full lg:max-h-full lg:w-[400px] lg:rounded-t-none lg:rounded-l-[28px]"
            style={{
              background: 'var(--bg-drawer)',
              borderTop: '1px solid var(--gold-border)',
              borderLeft: '1px solid var(--gold-border-soft)',
            }}
          >
            {/* Mobile grab handle */}
            <div className="flex justify-center pt-2.5 lg:hidden">
              <span className="h-1 w-10 rounded-full" style={{ background: 'var(--gold-border)' }} />
            </div>

            <div
              className="flex shrink-0 items-center justify-between border-b px-6 py-4"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div>
                <span className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: 'var(--gold)' }}>
                  {getCategoryLabel(card.category, language)} · {getGradeLabel(card.grade, language)}
                </span>
                <h2 className="m-0 mt-0.5 text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                  {card.title[language]}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.close}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full transition hover:brightness-110"
                style={{ background: 'var(--bg-surface-alt)', color: 'var(--ink-secondary)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="subtle-scroll flex-1 overflow-y-auto px-6 py-5">
              <div className="flex flex-col gap-5">
                <section
                  className="rounded-2xl p-4"
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--gold-border-soft)',
                  }}
                >
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wide uppercase" style={{ color: 'var(--gold)' }}>
                    <BookOpen className="h-4 w-4" />
                    <span>{t.fazilatTitle}</span>
                  </div>
                  <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
                    {card.fazilat[language]}
                  </p>
                </section>

                <section
                  className="rounded-2xl p-4"
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wide uppercase" style={{ color: 'var(--emerald)' }}>
                    <Clock className="h-4 w-4" />
                    <span>{t.whenToRead}</span>
                  </div>
                  <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {card.whenToRead[language]}
                  </p>
                </section>

                <section
                  className="rounded-2xl p-4"
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wide uppercase" style={{ color: 'var(--ink-muted)' }}>
                    <ShieldCheck className="h-4 w-4" />
                    <span>{t.referenceTitle}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium" style={{ color: 'var(--ink)' }}>
                      {card.reference[language]}
                    </span>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                      style={{
                        background: 'var(--bg-emerald-soft)',
                        color: 'var(--emerald)',
                      }}
                    >
                      {getGradeLabel(card.grade, language)}
                    </span>
                  </div>
                </section>
              </div>
            </div>

            <div
              className="pb-safe flex shrink-0 items-center gap-3 border-t px-6 pt-4 pb-5"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <button
                type="button"
                onClick={onCopy}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition hover:brightness-110 active:scale-95"
                style={{
                  background: 'var(--bg-surface)',
                  borderColor: 'var(--gold-border-soft)',
                  color: 'var(--ink)',
                }}
              >
                <Copy className="h-4 w-4" />
                <span>{t.copyText}</span>
              </button>
              <button
                type="button"
                onClick={onDownloadPoster}
                className="action-virtues-btn inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl text-sm font-bold transition hover:brightness-105 active:scale-95"
              >
                <Download className="h-4 w-4" />
                <span>{t.downloadPoster}</span>
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
