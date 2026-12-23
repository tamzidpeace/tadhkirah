import { useEffect, useRef, useState } from 'react';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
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
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const activeDeck = activeDeckId ? DECKS.find((d) => d.id === activeDeckId) : null;

  const filterLabel =
    categoryFilter === 'all'
      ? t.filterAll
      : categoryFilter === 'dua'
        ? t.filterDua
        : categoryFilter === 'ayah'
          ? t.filterAyah
          : t.filterHadith;

  useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const filterOptions: Array<{ id: CategoryFilter; label: string }> = [
    { id: 'all', label: t.filterAll },
    { id: 'dua', label: t.filterDua },
    { id: 'ayah', label: t.filterAyah },
    { id: 'hadith', label: t.filterHadith },
  ];

  return (
    <header className="relative z-20 flex h-12 shrink-0 items-center justify-between px-4 sm:px-6 lg:h-14 lg:px-7">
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

      <div className="flex items-center gap-2">
        {activeTab === 'cards' && activeDeck && (
          <button
            type="button"
            onClick={onClearDeck}
            className="inline-flex h-8 max-w-[160px] items-center gap-1.5 rounded-full px-3 text-xs font-medium transition hover:brightness-110 sm:max-w-[220px]"
            style={{
              background: 'var(--bg-gold-soft)',
              color: 'var(--gold-bright)',
              border: '1px solid var(--gold-border)',
            }}
            title={t.clearDeck}
          >
            <span className="truncate">{activeDeck.title[language]}</span>
            <X className="h-3.5 w-3.5 shrink-0" />
          </button>
        )}

        {activeTab === 'cards' && !activeDeck && (
          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-haspopup="listbox"
              className="inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold backdrop-blur-md transition hover:brightness-110"
              style={{
                background: 'var(--bg-surface)',
                color: 'var(--ink)',
                border: '1px solid var(--gold-border-soft)',
              }}
            >
              <span>{filterLabel}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${menuOpen ? 'rotate-180' : ''}`}
                style={{ color: 'var(--gold)' }}
              />
            </button>

            {menuOpen && (
              <div
                role="listbox"
                className="absolute right-0 mt-2 w-36 overflow-hidden rounded-2xl p-1.5 shadow-2xl backdrop-blur-xl"
                style={{
                  background: 'var(--bg-drawer)',
                  border: '1px solid var(--gold-border-soft)',
                }}
              >
                {filterOptions.map((opt) => {
                  const selected = categoryFilter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        onSelectFilter(opt.id);
                        setMenuOpen(false);
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition"
                      style={{
                        background: selected ? 'var(--bg-gold-soft)' : 'transparent',
                        color: selected ? 'var(--gold-bright)' : 'var(--ink-secondary)',
                      }}
                    >
                      <span>{opt.label}</span>
                      {selected && <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--gold)' }} />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label={t.settingsTitle}
          title={t.settingsTitle}
          className="grid h-8 w-8 place-items-center rounded-full backdrop-blur-md transition hover:brightness-110 lg:h-9 lg:w-9"
          style={{
            background: 'var(--bg-surface)',
            color: 'var(--ink-secondary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <SlidersHorizontal className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
