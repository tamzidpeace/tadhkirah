import { AnimatePresence, motion } from 'framer-motion';
import { Moon, RotateCcw, Sparkles, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { UI_STRINGS } from '../i18n/ui';
import type { AppSettings, ArabicFont, ArabicSize } from '../types/tadhkirah';

interface SettingsDrawerProps {
  open: boolean;
  settings: AppSettings;
  onClose: () => void;
  onUpdate: (patch: Partial<AppSettings>) => void;
  onReplaySplash: () => void;
}

export function SettingsDrawer({
  open,
  settings,
  onClose,
  onUpdate,
  onReplaySplash,
}: SettingsDrawerProps) {
  const t = UI_STRINGS[settings.language];

  const optionStyle = (active: boolean) => ({
    background: active ? 'var(--bg-gold-soft)' : 'var(--bg-surface)',
    color: active ? 'var(--gold-bright)' : 'var(--ink-secondary)',
    border: active ? '1px solid var(--gold-border)' : '1px solid var(--border-subtle)',
  });

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={t.settingsTitle}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-50 flex max-h-[86dvh] flex-col rounded-t-[28px] shadow-2xl lg:inset-y-0 lg:right-0 lg:left-auto lg:h-full lg:max-h-full lg:w-[400px] lg:rounded-t-none lg:rounded-l-[28px]"
            style={{
              background: 'var(--bg-drawer)',
              borderTop: '1px solid var(--gold-border)',
              borderLeft: '1px solid var(--gold-border-soft)',
            }}
          >
            <div className="flex justify-center pt-2.5 lg:hidden">
              <span className="h-1 w-10 rounded-full" style={{ background: 'var(--gold-border)' }} />
            </div>

            <div
              className="flex shrink-0 items-center justify-between border-b px-6 py-4"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <h2 className="m-0 text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                {t.settingsTitle}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.close}
                className="grid h-9 w-9 place-items-center rounded-full"
                style={{ background: 'var(--bg-surface-alt)', color: 'var(--ink-secondary)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="subtle-scroll pb-safe flex-1 overflow-y-auto px-6 py-5">
              <div className="flex flex-col gap-5">
                {/* Language */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
                    {t.langLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdate({ language: 'bn' })}
                      className="h-10 rounded-xl text-sm font-semibold transition"
                      style={optionStyle(settings.language === 'bn')}
                    >
                      বাংলা
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdate({ language: 'en' })}
                      className="h-10 rounded-xl text-sm font-semibold transition"
                      style={optionStyle(settings.language === 'en')}
                    >
                      English
                    </button>
                  </div>
                </div>

                {/* Theme */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
                    {t.themeLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdate({ theme: 'dark' })}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition"
                      style={optionStyle(settings.theme === 'dark')}
                    >
                      <Moon className="h-4 w-4" />
                      <span>{t.themeDark}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdate({ theme: 'light' })}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition"
                      style={optionStyle(settings.theme === 'light')}
                    >
                      <Sun className="h-4 w-4" />
                      <span>{t.themeLight}</span>
                    </button>
                  </div>
                </div>

                {/* Sound Effects */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
                    {t.sfxLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdate({ soundEnabled: true })}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition"
                      style={optionStyle(settings.soundEnabled)}
                    >
                      <Volume2 className="h-4 w-4" />
                      <span>{t.sfxOn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdate({ soundEnabled: false })}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition"
                      style={optionStyle(!settings.soundEnabled)}
                    >
                      <VolumeX className="h-4 w-4" />
                      <span>{t.sfxOff}</span>
                    </button>
                  </div>
                </div>

                {/* Transliteration */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
                    {t.translitLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdate({ showTransliteration: true })}
                      className="h-10 rounded-xl text-sm font-semibold transition"
                      style={optionStyle(settings.showTransliteration)}
                    >
                      {t.translitShow}
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdate({ showTransliteration: false })}
                      className="h-10 rounded-xl text-sm font-semibold transition"
                      style={optionStyle(!settings.showTransliteration)}
                    >
                      {t.translitHide}
                    </button>
                  </div>
                </div>

                {/* Arabic Font */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
                    {t.arabicFontLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['amiri', 'scheherazade'] as ArabicFont[]).map((font) => (
                      <button
                        key={font}
                        type="button"
                        onClick={() => onUpdate({ arabicFont: font })}
                        className="h-10 rounded-xl text-sm font-semibold transition"
                        style={optionStyle(settings.arabicFont === font)}
                      >
                        {font === 'amiri' ? 'Amiri' : 'Scheherazade'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Arabic Size */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
                    {t.arabicSizeLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {([
                      { id: 'sm', label: t.sizeSm },
                      { id: 'md', label: t.sizeMd },
                      { id: 'lg', label: t.sizeLg },
                    ] as Array<{ id: ArabicSize; label: string }>).map((sz) => (
                      <button
                        key={sz.id}
                        type="button"
                        onClick={() => onUpdate({ arabicSize: sz.id })}
                        className="h-10 rounded-xl text-sm font-semibold transition"
                        style={optionStyle(settings.arabicSize === sz.id)}
                      >
                        {sz.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Replay Bismillah Splash */}
                <button
                  type="button"
                  onClick={onReplaySplash}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition hover:brightness-110 active:scale-[0.98]"
                  style={{
                    background: 'var(--bg-surface)',
                    borderColor: 'var(--gold-border-soft)',
                    color: 'var(--gold-bright)',
                  }}
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{t.replaySplash}</span>
                </button>

                {/* Sadaqah Jariyah Note */}
                <div
                  className="rounded-2xl p-4"
                  style={{
                    background: 'var(--bg-emerald-soft)',
                    border: '1px solid var(--gold-border-soft)',
                  }}
                >
                  <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--emerald)' }}>
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{t.sadaqahTitle}</span>
                  </div>
                  <p className="m-0 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {t.sadaqahBody}
                  </p>
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
