import { SlidersHorizontal, X } from 'lucide-react';
import { DECKS } from '../data/decks';
import { UI_STRINGS } from '../i18n/ui';
import type { AppTab, CategoryFilter, Language } from '../types/tadhkirah';
import { BrandMark } from './BrandMark';

interface TopBarProps {
  activeTab: AppTab;
  language: Language;
  categoryFilter: CategoryFilter;
  activeDeckId: string | null;
  onSelectFilter: (filter: CategoryFilter) => void;
  onClearDeck: () => void;
  onOpenSettings: () => void;
  onGoHome: () => void;
}

export function TopBar({
  activeTab,
  language,
  categoryFilter,
  activeDeckId,
  onSelectFilter,
  onClearDeck,
  onOpenSettings,
  onGoHome,
}: TopBarProps) {
  const t = UI_STRINGS[language];
  const activeDeck = activeDeckId ? DECKS.find((d) => d.id === activeDeckId) : null;

  const filterOptions: Array<{ id: CategoryFilter; label: string }> = [
    { id: 'all', label: t.filterAll },
    { id: 'dua', label: t.filterDua },
    { id: 'ayah', label: t.filterAyah },
    { id: 'hadith', label: t.filterHadith },
  ];

  return (
    <header className="relative z-20 flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6 lg:px-7">
      <button
        type="button"
        onClick={onGoHome}
        className="flex items-center gap-2.5 text-left transition hover:opacity-90"
      >
        <span className="grid h-8 w-8 place-items-center rounded-xl border border-[#F4D890]/40 bg-gradient-to-br from-[#187C5E] to-[#093B2D] lg:hidden">
          <BrandMark className="h-5 w-5" />
        </span>
        <span className="flex items-baseline gap-2">
          <span
            className="font-['Cormorant_Garamond',serif] text-xl font-semibold tracking-tight sm:text-2xl"
            style={{ color: 'var(--ink)' }}
          >
            {t.appName}
          </span>
          <span
            dir="rtl"
            className="font-[Amiri,serif] text-base sm:text-lg"
            style={{ color: 'var(--gold)' }}
          >
            تَذْكِرَة
          </span>
        </span>
      </button>

      {activeTab === 'cards' && (
        <div className="chip-row order-last w-full lg:order-none lg:ml-auto lg:w-auto">
          {activeDeck ? (
            <button type="button" aria-pressed="true" onClick={onClearDeck} title={t.clearDeck} className="chip">
              <span>{activeDeck.title[language]}</span>
              <X className="h-4 w-4" aria-label={t.clearDeck} />
            </button>
          ) : (
            filterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={categoryFilter === opt.id}
                onClick={() => onSelectFilter(opt.id)}
                className="chip flex-1 justify-center"
              >
                {opt.label}
              </button>
            ))
          )}
        </div>
      )}

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label={t.settingsTitle}
          title={t.settingsTitle}
          className="grid h-10 w-10 place-items-center rounded-full transition hover:brightness-110"
          style={{
            background: 'var(--bg-surface)',
            color: 'var(--ink-secondary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <SlidersHorizontal className="h-4 w-4" />
        </button>
    </header>
  );
}
