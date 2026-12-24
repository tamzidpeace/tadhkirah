import { BookOpen, Clock, Copy, Download, ShieldCheck, X } from 'lucide-react';
import { UI_STRINGS, getCategoryLabel, getGradeLabel } from '../i18n/ui';
import type { IlmCardData, Language } from '../types/tadhkirah';
import { Sheet } from './Sheet';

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
    <Sheet open={open && card !== null} label={t.fazilatTitle} onClose={onClose}>
      {card && (
        <>
          <div
            className="flex shrink-0 items-center justify-between border-b px-6 pt-1 pb-4 lg:pt-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div>
              <span className="text-[11px] font-semibold" style={{ color: 'var(--gold)' }}>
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
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full transition hover:brightness-110"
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
                <div className="mb-2 flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--gold)' }}>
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
                <div className="mb-2 flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--emerald)' }}>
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
                <div className="mb-2 flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>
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
        </>
      )}
    </Sheet>
  );
}
