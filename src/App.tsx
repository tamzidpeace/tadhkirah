import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BismillahSplash } from './components/BismillahSplash';
import { CardStage } from './components/CardStage';
import { CosmosCanvas } from './components/CosmosCanvas';
import { DecksView } from './components/DecksView';
import { MemorizeView } from './components/MemorizeView';
import { Navigation } from './components/Navigation';
import { SettingsDrawer } from './components/SettingsDrawer';
import { ShortcutsModal } from './components/ShortcutsModal';
import { TopBar } from './components/TopBar';
import { VirtuesDrawer } from './components/VirtuesDrawer';
import { WidgetsView, type BeforeInstallPromptEvent } from './components/WidgetsView';
import { CARDS } from './data/cards';
import { DHIKR_LIST } from './data/dhikr';
import { UI_STRINGS } from './i18n/ui';
import type {
  AppSettings,
  AppTab,
  BookmarkMap,
  CategoryFilter,
  MemorizeStatus,
  TasbihMap,
} from './types/tadhkirah';
import { hapticLight, hapticMedium } from './utils/haptics';
import { sfx } from './utils/sfx';
import { copyCardText, shareOrDownloadCard } from './utils/shareCardImage';
import {
  applySettingsToDocument,
  loadBookmarks,
  loadSettings,
  loadTasbih,
  saveBookmarks,
  saveSettings,
  saveTasbih,
  syncWidgetCard,
} from './utils/storage';

export default function App() {
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [bookmarks, setBookmarks] = useState<BookmarkMap>(() => loadBookmarks());
  const [tasbihCounts, setTasbihCounts] = useState<TasbihMap>(() => loadTasbih());

  const [activeTab, setActiveTab] = useState<AppTab>('cards');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [activeDeckId, setActiveDeckId] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const [recallMode, setRecallMode] = useState(false);
  const [virtuesOpen, setVirtuesOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [splashVisible, setSplashVisible] = useState(true);
  const [activeDhikrIndex, setActiveDhikrIndex] = useState(0);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia?.('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true
    );
  });

  const t = UI_STRINGS[settings.language];

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  useEffect(() => {
    applySettingsToDocument(settings);
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    saveBookmarks(bookmarks);
  }, [bookmarks]);

  useEffect(() => {
    saveTasbih(tasbihCounts);
  }, [tasbihCounts]);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const filteredCards = useMemo(() => {
    if (activeDeckId) {
      return CARDS.filter((c) => c.deckIds.includes(activeDeckId));
    }
    if (categoryFilter === 'all') return CARDS;
    return CARDS.filter((c) => c.category === categoryFilter);
  }, [activeDeckId, categoryFilter]);

  const safeIndex = filteredCards.length > 0 ? currentIndex % filteredCards.length : 0;
  const activeCard = filteredCards[safeIndex] ?? CARDS[0];

  // Sync active card to Capacitor Preferences for native Android home screen widget
  useEffect(() => {
    if (activeCard) {
      void syncWidgetCard(activeCard, settings.language);
    }
  }, [activeCard, settings.language]);

  const handleUpdateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => {
      sfx.switch(patch.soundEnabled ?? prev.soundEnabled);
      return { ...prev, ...patch };
    });
  }, []);

  const handleNext = useCallback(() => {
    if (filteredCards.length <= 1) return;
    setDirection(1);
    setCurrentIndex((i) => (i + 1) % filteredCards.length);
    sfx.swipe(settings.soundEnabled);
    void hapticLight();
  }, [filteredCards.length, settings.soundEnabled]);

  const handlePrev = useCallback(() => {
    if (filteredCards.length <= 1) return;
    setDirection(-1);
    setCurrentIndex((i) => (i - 1 + filteredCards.length) % filteredCards.length);
    sfx.swipe(settings.soundEnabled);
    void hapticLight();
  }, [filteredCards.length, settings.soundEnabled]);

  const handleToggleBookmark = useCallback(() => {
    if (!activeCard) return;
    setBookmarks((prev) => {
      const next = { ...prev };
      const current = next[activeCard.id];
      if (!current) {
        next[activeCard.id] = 'learning';
        showToast(t.savedToast);
      } else if (current === 'learning') {
        next[activeCard.id] = 'memorized';
        showToast(t.memorizedToast);
      } else {
        delete next[activeCard.id];
        showToast(t.removedToast);
      }
      return next;
    });
    sfx.click(settings.soundEnabled);
    void hapticMedium();
  }, [activeCard, settings.soundEnabled, showToast, t]);

  const handleSetBookmarkStatus = useCallback(
    (cardId: string, status: MemorizeStatus) => {
      setBookmarks((prev) => ({ ...prev, [cardId]: status }));
      showToast(status === 'memorized' ? t.memorizedToast : t.learningToast);
      sfx.click(settings.soundEnabled);
    },
    [settings.soundEnabled, showToast, t],
  );

  const handleRemoveBookmark = useCallback(
    (cardId: string) => {
      setBookmarks((prev) => {
        const next = { ...prev };
        delete next[cardId];
        return next;
      });
      showToast(t.removedToast);
      sfx.click(settings.soundEnabled);
    },
    [settings.soundEnabled, showToast, t],
  );

  const handleIncrementTasbih = useCallback(() => {
    const dhikr = DHIKR_LIST[activeDhikrIndex] ?? DHIKR_LIST[0];
    setTasbihCounts((prev) => {
      const nextCount = (prev[dhikr.id] ?? 0) + 1;
      const reached = nextCount === dhikr.target;
      sfx.tasbih(settings.soundEnabled, reached);
      if (reached) void hapticMedium();
      else void hapticLight();
      return { ...prev, [dhikr.id]: nextCount };
    });
  }, [activeDhikrIndex, settings.soundEnabled]);

  const handleResetTasbih = useCallback(() => {
    const dhikr = DHIKR_LIST[activeDhikrIndex] ?? DHIKR_LIST[0];
    setTasbihCounts((prev) => ({ ...prev, [dhikr.id]: 0 }));
    sfx.switch(settings.soundEnabled);
  }, [activeDhikrIndex, settings.soundEnabled]);

  const handleSelectTab = useCallback(
    (tab: AppTab) => {
      setActiveTab(tab);
      setVirtuesOpen(false);
      sfx.switch(settings.soundEnabled);
    },
    [settings.soundEnabled],
  );

  const handleSelectFilter = useCallback(
    (filter: CategoryFilter) => {
      setActiveDeckId(null);
      setCategoryFilter(filter);
      setCurrentIndex(0);
      sfx.switch(settings.soundEnabled);
    },
    [settings.soundEnabled],
  );

  const handleSelectDeck = useCallback(
    (deckId: string) => {
      setCategoryFilter('all');
      setActiveDeckId(deckId);
      setCurrentIndex(0);
      setActiveTab('cards');
      sfx.click(settings.soundEnabled);
    },
    [settings.soundEnabled],
  );

  const handleOpenInRecall = useCallback(
    (cardId: string) => {
      setActiveDeckId(null);
      setCategoryFilter('all');
      const idx = CARDS.findIndex((c) => c.id === cardId);
      if (idx >= 0) setCurrentIndex(idx);
      setRecallMode(true);
      setActiveTab('cards');
      sfx.click(settings.soundEnabled);
    },
    [settings.soundEnabled],
  );

  const handleCopyCard = useCallback(async () => {
    if (!activeCard) return;
    const ok = await copyCardText(activeCard, settings.language);
    if (ok) showToast(t.copiedToast);
    sfx.click(settings.soundEnabled);
  }, [activeCard, settings.language, settings.soundEnabled, showToast, t]);

  const handleShareCard = useCallback(
    async (mode: 'share' | 'download' = 'share') => {
      if (!activeCard) return;
      const result = await shareOrDownloadCard(activeCard, settings.language, mode);
      if (result === 'shared') showToast(t.sharedToast);
      else if (result === 'downloaded') showToast(t.downloadedToast);
      else showToast(t.copiedToast);
      sfx.click(settings.soundEnabled);
    },
    [activeCard, settings.language, settings.soundEnabled, showToast, t],
  );

  const handleInstallPwa = useCallback(async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setInstallPrompt(null);
  }, [installPrompt]);

  const dismissSplash = useCallback(() => {
    setSplashVisible((prev) => {
      if (prev) sfx.welcome(settings.soundEnabled);
      return false;
    });
  }, [settings.soundEnabled]);

  // Global keyboard shortcuts (Desktop-friendly)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Escape') {
        if (splashVisible) dismissSplash();
        else if (shortcutsOpen) setShortcutsOpen(false);
        else if (settingsOpen) setSettingsOpen(false);
        else if (virtuesOpen) setVirtuesOpen(false);
        return;
      }

      if (splashVisible) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          dismissSplash();
        }
        return;
      }

      if (e.key === '?') {
        e.preventDefault();
        setShortcutsOpen((o) => !o);
        return;
      }

      if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        setVirtuesOpen(false);
        setSettingsOpen((o) => !o);
        sfx.switch(settings.soundEnabled);
        return;
      }

      if (activeTab === 'decks' && e.code === 'Space') {
        e.preventDefault();
        handleIncrementTasbih();
        return;
      }

      if (activeTab === 'cards') {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleNext();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handlePrev();
        } else if (e.key === 'v' || e.key === 'V') {
          e.preventDefault();
          setSettingsOpen(false);
          setVirtuesOpen((o) => !o);
          sfx.switch(settings.soundEnabled);
        } else if (e.key === 'r' || e.key === 'R') {
          e.preventDefault();
          setRecallMode((r) => !r);
          sfx.switch(settings.soundEnabled);
        } else if (e.key === 'b' || e.key === 'B') {
          e.preventDefault();
          handleToggleBookmark();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeTab,
    dismissSplash,
    handleIncrementTasbih,
    handleNext,
    handlePrev,
    handleToggleBookmark,
    settings.soundEnabled,
    settingsOpen,
    shortcutsOpen,
    splashVisible,
    virtuesOpen,
  ]);

  const savedCount = Object.keys(bookmarks).length;

  return (
    <div className="app-shell">
      <CosmosCanvas theme={settings.theme} />

      <Navigation
        activeTab={activeTab}
        language={settings.language}
        savedCount={savedCount}
        onSelectTab={handleSelectTab}
        onOpenSettings={() => {
          setVirtuesOpen(false);
          setSettingsOpen(true);
          sfx.switch(settings.soundEnabled);
        }}
        onOpenShortcuts={() => {
          setShortcutsOpen(true);
          sfx.switch(settings.soundEnabled);
        }}
      />

      <main className="relative z-10 flex min-w-0 flex-1 flex-col overflow-hidden">
        <TopBar
          activeTab={activeTab}
          language={settings.language}
          categoryFilter={categoryFilter}
          activeDeckId={activeDeckId}
          onSelectFilter={handleSelectFilter}
          onClearDeck={() => {
            setActiveDeckId(null);
            setCurrentIndex(0);
            sfx.switch(settings.soundEnabled);
          }}
          onOpenSettings={() => {
            setVirtuesOpen(false);
            setSettingsOpen(true);
            sfx.switch(settings.soundEnabled);
          }}
          onGoHome={() => handleSelectTab('cards')}
        />

        {activeTab === 'cards' && (
          <CardStage
            cards={filteredCards}
            currentIndex={safeIndex}
            direction={direction}
            language={settings.language}
            showTransliteration={settings.showTransliteration}
            recallMode={recallMode}
            bookmarkStatus={bookmarks[activeCard.id]}
            onPrev={handlePrev}
            onNext={handleNext}
            onToggleBookmark={handleToggleBookmark}
            onToggleRecall={() => {
              setRecallMode((r) => !r);
              sfx.switch(settings.soundEnabled);
            }}
            onOpenVirtues={() => {
              setSettingsOpen(false);
              setVirtuesOpen(true);
              sfx.switch(settings.soundEnabled);
            }}
            onShare={() => void handleShareCard('share')}
          />
        )}

        {activeTab === 'decks' && (
          <DecksView
            language={settings.language}
            tasbihCounts={tasbihCounts}
            activeDhikrIndex={activeDhikrIndex}
            onChangeDhikr={(idx) => {
              setActiveDhikrIndex(idx);
              sfx.switch(settings.soundEnabled);
            }}
            onIncrementTasbih={handleIncrementTasbih}
            onResetTasbih={handleResetTasbih}
            onSelectDeck={handleSelectDeck}
          />
        )}

        {activeTab === 'memorize' && (
          <MemorizeView
            language={settings.language}
            bookmarks={bookmarks}
            onBrowseCards={() => handleSelectTab('cards')}
            onOpenInRecall={handleOpenInRecall}
            onSetStatus={handleSetBookmarkStatus}
            onRemove={handleRemoveBookmark}
          />
        )}

        {activeTab === 'widgets' && (
          <WidgetsView
            activeCard={activeCard}
            language={settings.language}
            installPrompt={installPrompt}
            isInstalled={isInstalled}
            onInstallPwa={() => void handleInstallPwa()}
          />
        )}
      </main>

      <VirtuesDrawer
        open={virtuesOpen}
        card={activeCard}
        language={settings.language}
        onClose={() => setVirtuesOpen(false)}
        onCopy={() => void handleCopyCard()}
        onDownloadPoster={() => void handleShareCard('download')}
      />

      <SettingsDrawer
        open={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onUpdate={handleUpdateSettings}
        onReplaySplash={() => {
          setSettingsOpen(false);
          setSplashVisible(true);
        }}
      />

      <ShortcutsModal
        open={shortcutsOpen}
        language={settings.language}
        onClose={() => setShortcutsOpen(false)}
      />

      <BismillahSplash
        visible={splashVisible}
        language={settings.language}
        onDismiss={dismissSplash}
      />

      {/* Quiet Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="pointer-events-none fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full px-5 py-2 text-xs font-semibold shadow-xl backdrop-blur-xl lg:bottom-7"
            style={{
              background: 'var(--bg-drawer)',
              color: 'var(--gold-bright)',
              border: '1px solid var(--gold-border)',
            }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
