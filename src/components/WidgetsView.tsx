import { CheckCircle2, Download, Smartphone, WifiOff } from 'lucide-react';
import { UI_STRINGS, getCategoryLabel } from '../i18n/ui';
import type { IlmCardData, Language } from '../types/tadhkirah';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface WidgetsViewProps {
  activeCard: IlmCardData;
  language: Language;
  installPrompt: BeforeInstallPromptEvent | null;
  isInstalled: boolean;
  onInstallPwa: () => void;
}

export function WidgetsView({
  activeCard,
  language,
  installPrompt,
  isInstalled,
  onInstallPwa,
}: WidgetsViewProps) {
  const t = UI_STRINGS[language];

  return (
    <section className="subtle-scroll relative z-10 min-h-0 flex-1 overflow-y-auto px-4 pt-2 pb-28 sm:px-6 lg:px-10 lg:pb-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="m-0 text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              {t.widgetsTitle}
            </h1>
            <p className="m-0 mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {t.widgetsSubtitle}
            </p>
          </div>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
            style={{
              background: 'var(--bg-emerald-soft)',
              color: 'var(--emerald)',
              border: '1px solid var(--gold-border-soft)',
            }}
          >
            <WifiOff className="h-3.5 w-3.5" />
            {t.offlineBadge}
          </span>
        </div>

        {/* PWA Install Banner */}
        <div
          className="flex flex-col items-start justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center"
          style={{
            background: 'var(--card-grad)',
            border: '1px solid var(--gold-border)',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <div className="flex items-start gap-4">
            <span
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
              style={{ background: 'var(--bg-gold-soft)', color: 'var(--gold-bright)' }}
            >
              <Smartphone className="h-6 w-6" />
            </span>
            <div>
              <h2 className="m-0 text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                {t.pwaInstallTitle}
              </h2>
              <p className="m-0 mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {t.pwaInstallDesc}
              </p>
              {!isInstalled && !installPrompt && (
                <p className="m-0 mt-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {t.pwaManualNote}
                </p>
              )}
            </div>
          </div>

          {isInstalled ? (
            <span
              className="inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold"
              style={{ background: 'var(--bg-emerald-soft)', color: 'var(--emerald)' }}
            >
              <CheckCircle2 className="h-4 w-4" />
              {t.pwaInstalled}
            </span>
          ) : installPrompt ? (
            <button
              type="button"
              onClick={onInstallPwa}
              className="action-virtues-btn inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-6 text-sm font-bold transition hover:brightness-105 active:scale-95"
            >
              <Download className="h-4 w-4" />
              {t.pwaInstallBtn}
            </button>
          ) : null}
        </div>

        {/* Live Widget Previews */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 4x2 Widget Preview */}
          <div className="flex flex-col gap-2.5 lg:col-span-8">
            <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
              {t.widget42Label}
            </span>
            <div
              className="flex min-h-[196px] flex-col justify-between rounded-[26px] p-5"
              style={{
                background: 'var(--card-grad)',
                border: '1px solid var(--gold-border)',
                boxShadow: 'var(--card-shadow)',
              }}
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span style={{ color: 'var(--gold)' }}>
                  {getCategoryLabel(activeCard.category, language)} · {activeCard.title[language]}
                </span>
                <span className="font-['Cormorant_Garamond',serif] tracking-wide" style={{ color: 'var(--ink-muted)' }}>
                  Tadhkirah
                </span>
              </div>

              <div className="my-3 text-center">
                {activeCard.arabic && (
                  <p
                    dir="rtl"
                    className="m-0 mb-2 line-clamp-2 font-[Amiri,serif] text-2xl leading-relaxed"
                    style={{ color: 'var(--ink)' }}
                  >
                    {activeCard.arabic}
                  </p>
                )}
                <p className="m-0 line-clamp-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {activeCard.meaning[language]}
                </p>
              </div>

              <div className="text-right text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                {activeCard.reference[language]}
              </div>
            </div>
          </div>

          {/* 2x2 Widget Preview */}
          <div className="flex flex-col gap-2.5 lg:col-span-4">
            <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
              {t.widget22Label}
            </span>
            <div
              className="flex min-h-[196px] flex-col items-center justify-between rounded-[26px] p-5 text-center"
              style={{
                background: 'var(--card-grad)',
                border: '1px solid var(--gold-border)',
                boxShadow: 'var(--card-shadow)',
              }}
            >
              <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--gold)' }}>
                {getCategoryLabel(activeCard.category, language)}
              </span>
              {activeCard.arabic ? (
                <p dir="rtl" className="m-0 line-clamp-2 font-[Amiri,serif] text-xl leading-relaxed" style={{ color: 'var(--ink)' }}>
                  {activeCard.arabic}
                </p>
              ) : (
                <p className="m-0 line-clamp-3 text-xs leading-relaxed" style={{ color: 'var(--ink)' }}>
                  {activeCard.meaning[language]}
                </p>
              )}
              <span className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                {activeCard.reference[language]}
              </span>
            </div>
          </div>
        </div>

        <p className="m-0 text-xs" style={{ color: 'var(--ink-muted)' }}>
          {t.widgetSyncNote}
        </p>
      </div>
    </section>
  );
}
