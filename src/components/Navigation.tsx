import { Bookmark, Keyboard, Layers, LayoutGrid, Settings, Sparkles } from 'lucide-react';
import { UI_STRINGS, formatNumber } from '../i18n/ui';
import type { AppTab, Language } from '../types/tadhkirah';
import { BrandMark } from './BrandMark';

interface NavigationProps {
  activeTab: AppTab;
  language: Language;
  savedCount: number;
  onSelectTab: (tab: AppTab) => void;
  onOpenSettings: () => void;
  onOpenShortcuts: () => void;
}

export function Navigation({
  activeTab,
  language,
  savedCount,
  onSelectTab,
  onOpenSettings,
  onOpenShortcuts,
}: NavigationProps) {
  const t = UI_STRINGS[language];

  const items: Array<{ id: AppTab; label: string; icon: typeof Sparkles; badge?: number }> = [
    { id: 'cards', label: t.navCards, icon: Sparkles },
    { id: 'decks', label: t.navDecks, icon: Layers },
    { id: 'memorize', label: t.navMemorize, icon: Bookmark, badge: savedCount > 0 ? savedCount : undefined },
    { id: 'widgets', label: t.navWidgets, icon: LayoutGrid },
  ];

  return (
    <>
      {/* Desktop Left Ultra-Slim Zen Rail (76px, >= 1024px) */}
      <aside
        aria-label="Primary navigation"
        className="relative z-20 hidden h-full w-[76px] shrink-0 flex-col items-center justify-between border-r px-2 py-4 backdrop-blur-xl lg:flex"
        style={{
          background: 'var(--bg-rail)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <button
          type="button"
          onClick={() => onSelectTab('cards')}
          aria-label="Tadhkirah Home"
          className="grid h-11 w-11 place-items-center rounded-[14px] border border-[#F4D890]/45 bg-gradient-to-br from-[#187C5E] to-[#093B2D] shadow-[0_8px_22px_-6px_rgba(56,201,152,0.4)] transition hover:scale-105 active:scale-95"
        >
          <BrandMark className="h-7 w-7" />
        </button>

        <nav className="flex flex-col items-center gap-2">
          {items.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={active ? 'page' : undefined}
                title={item.label}
                className="relative flex w-[60px] flex-col items-center justify-center gap-1 rounded-2xl py-2.5 text-xs font-medium transition"
                style={{
                  color: active ? 'var(--gold-bright)' : 'var(--ink-muted)',
                  background: active ? 'var(--bg-gold-soft)' : 'transparent',
                  border: active ? '1px solid var(--gold-border-soft)' : '1px solid transparent',
                }}
              >
                <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.2 : 1.8} />
                <span className="leading-none">{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className="absolute top-1.5 right-2 grid h-4 min-w-4 place-items-center rounded-full px-1 text-[10px] font-bold"
                    style={{ background: 'var(--gold)', color: 'var(--bg-app)' }}
                  >
                    {formatNumber(item.badge, language)}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={onOpenShortcuts}
            title={`${t.shortcutsTitle} (?)`}
            aria-label={t.shortcutsTitle}
            className="grid h-10 w-10 place-items-center rounded-xl transition hover:opacity-100"
            style={{
              color: 'var(--ink-muted)',
              border: '1px solid transparent',
            }}
          >
            <Keyboard className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            title={`${t.settingsTitle} (S)`}
            aria-label={t.settingsTitle}
            className="grid h-10 w-10 place-items-center rounded-xl transition hover:opacity-100"
            style={{
              color: 'var(--ink-secondary)',
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-surface)',
            }}
          >
            <Settings className="h-[18px] w-[18px]" />
          </button>
        </div>
      </aside>

      {/* Tablet & Mobile Floating Compact Bottom Dock (54px, < 1024px) */}
      <nav
        aria-label="Bottom navigation"
        className="pb-safe pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center px-3 lg:hidden"
      >
        <div
          className="pointer-events-auto flex h-[62px] w-full max-w-[420px] items-center justify-around rounded-2xl px-2 backdrop-blur-xl"
          style={{
            background: 'var(--bg-dock)',
            boxShadow: 'var(--shadow-dock)',
          }}
        >
          {items.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className="relative flex h-[50px] flex-1 flex-col items-center justify-center gap-1 rounded-xl text-xs font-medium transition active:scale-95"
                style={{
                  color: active ? 'var(--gold-bright)' : 'var(--ink-muted)',
                  background: active ? 'var(--bg-gold-soft)' : 'transparent',
                }}
              >
                <Icon className="h-5 w-5" strokeWidth={active ? 2.2 : 1.8} />
                <span className="leading-none">{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className="absolute top-0.5 right-3 grid h-4 min-w-4 place-items-center rounded-full px-1 text-[10px] font-bold"
                    style={{ background: 'var(--gold)', color: 'var(--bg-app)' }}
                  >
                    {formatNumber(item.badge, language)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
