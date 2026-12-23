import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { UI_STRINGS } from '../i18n/ui';
import type { Language } from '../types/tadhkirah';

interface BismillahSplashProps {
  visible: boolean;
  language: Language;
  onDismiss: () => void;
}

export function BismillahSplash({ visible, language, onDismiss }: BismillahSplashProps) {
  const t = UI_STRINGS[language];

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      onDismiss();
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [visible, onDismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Bismillah"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={onDismiss}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center px-6 text-center"
          style={{
            background:
              'radial-gradient(ellipse at 50% 42%, rgba(16, 68, 53, 0.94) 0%, rgba(5, 19, 15, 0.98) 60%, #030A08 100%)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-w-xl flex-col items-center gap-6"
          >
            {/* Subtle rotating geometric ring */}
            <svg
              className="pointer-events-none h-24 w-24 text-[#E2BA66]/55"
              viewBox="0 0 120 120"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
              <rect x="28" y="28" width="64" height="64" rx="8" stroke="currentColor" strokeWidth="1.2" />
              <rect
                x="28"
                y="28"
                width="64"
                height="64"
                rx="8"
                transform="rotate(45 60 60)"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <circle cx="60" cy="60" r="14" stroke="#F4D890" strokeWidth="1.4" />
              <circle cx="60" cy="60" r="4" fill="#F4D890" />
            </svg>

            <p
              dir="rtl"
              className="bismillah-glow m-0 font-[Amiri,serif] text-4xl leading-[1.85] text-[#F4D890] sm:text-5xl md:text-6xl"
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>

            <p className="m-0 max-w-md text-sm leading-relaxed text-[#ADC2B9] sm:text-base">
              {t.splashMeaning}
            </p>

            <div className="flex flex-col items-center gap-4 pt-1">
              <span className="font-['Cormorant_Garamond',serif] text-sm tracking-[0.22em] text-[#E2BA66]/80 uppercase">
                Tadhkirah · تَذْكِرَة · তাযকিরাহ
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDismiss();
                }}
                className="action-virtues-btn rounded-full px-8 py-2.5 text-sm font-semibold tracking-wide transition hover:brightness-105 active:scale-95"
              >
                {t.splashStart}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
