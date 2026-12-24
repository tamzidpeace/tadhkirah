import type { ReactNode } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';

interface SheetProps {
  open: boolean;
  label: string;
  onClose: () => void;
  children: ReactNode;
}

/** Bottom sheet (drag the handle down to close) below 1024px, right slide-over above it. */
export function Sheet({ open, label, onClose, children }: SheetProps) {
  const dragControls = useDragControls();
  const isDesktop = window.matchMedia?.('(min-width: 1024px)').matches ?? false;
  const offscreen = isDesktop ? { x: 420, y: 0 } : { x: 0, y: window.innerHeight };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={offscreen}
            animate={{ x: 0, y: 0 }}
            exit={offscreen}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            drag={isDesktop ? false : 'y'}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 1 }}
            onDragEnd={(_e, info) => {
              if (info.offset.y > 110 || info.velocity.y > 500) onClose();
            }}
            className="fixed inset-x-0 bottom-0 z-50 flex max-h-[86dvh] flex-col rounded-t-[28px] shadow-2xl lg:inset-y-0 lg:right-0 lg:left-auto lg:h-full lg:max-h-full lg:w-[400px] lg:rounded-t-none lg:rounded-l-[28px]"
            style={{
              background: 'var(--bg-drawer)',
              borderTop: '1px solid var(--gold-border)',
              borderLeft: '1px solid var(--gold-border-soft)',
            }}
          >
            <div
              onPointerDown={(e) => dragControls.start(e)}
              className="flex shrink-0 cursor-grab touch-none justify-center py-3 lg:hidden"
            >
              <span className="h-1 w-10 rounded-full" style={{ background: 'var(--gold-border)' }} />
            </div>
            {children}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
