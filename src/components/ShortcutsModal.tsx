import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { UI_STRINGS } from '../i18n/ui';
import type { Language } from '../types/tadhkirah';

interface ShortcutsModalProps {
  open: boolean;
  language: Language;
  onClose: () => void;
}

export function ShortcutsModal({ open, language, onClose }: ShortcutsModalProps) {
  const t = UI_STRINGS[language];

  const rows = [
    { keys: ['←', '→'], label: t.shortcutNav },
    { keys: ['V'], label: t.shortcutVirtues },
    { keys: ['R'], label: t.shortcutRecall },
    { keys: ['B'], label: t.shortcutBookmark },
    { keys: ['S'], label: t.shortcutSettings },
    { keys: ['Space'], label: t.shortcutTasbih },
    { keys: ['?'], label: t.shortcutHelp },
    { keys: ['Esc'], label: t.shortcutEsc },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t.shortcutsTitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl p-6 shadow-2xl"
            style={{
              background: 'var(--bg-drawer)',
              border: '1px solid var(--gold-border)',
            }}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="m-0 text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                {t.shortcutsTitle}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.close}
                className="grid h-8 w-8 place-items-center rounded-full"
                style={{ color: 'var(--ink-secondary)', background: 'var(--bg-surface-alt)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col gap-2.5">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 rounded-xl px-3 py-2"
                  style={{ background: 'var(--bg-surface)' }}
                >
                  <span className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {row.label}
                  </span>
                  <span className="flex shrink-0 items-center gap-1">
                    {row.keys.map((k) => (
                      <kbd
                        key={k}
                        className="rounded-md px-2 py-0.5 font-mono text-xs font-semibold"
                        style={{
                          background: 'var(--bg-gold-soft)',
                          color: 'var(--gold-bright)',
                          border: '1px solid var(--gold-border-soft)',
                        }}
                      >
                        {k}
                      </kbd>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
