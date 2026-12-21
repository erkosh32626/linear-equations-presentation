import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Wifi,
  Flower2,
} from 'lucide-react';

interface ChromeShellProps {
  currentSlide: number;
  totalSlides: number;
  slideShortTitle: string;
  authorName: string;
  onPrev: () => void;
  onNext: () => void;
  onSelectSlide: (idx: number) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const ChromeShell: React.FC<ChromeShellProps> = ({
  currentSlide,
  totalSlides,
  slideShortTitle,
  authorName,
  onPrev,
  onNext,
  onSelectSlide,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const prefersReduced = useReducedMotion();
  const [clock, setClock] = useState<string>(() => {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(`${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`);
    };
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  const progressPct = ((currentSlide + 1) / totalSlides) * 100;
  const paddedCurrent = String(currentSlide + 1).padStart(2, '0');
  const paddedTotal = String(totalSlides).padStart(2, '0');

  return (
    <>
      {/* Top 3px Lilac -> Rose-Orchid -> Pearl Progress Bar */}
      <div className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-white/12">
        <motion.div
          className="h-full"
          initial={false}
          animate={{ width: `${progressPct}%` }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { type: 'spring', stiffness: 220, damping: 28 }
          }
          style={{
            background: 'linear-gradient(90deg, #C084FC 0%, #F472B6 65%, #FFFFFF 100%)',
            boxShadow: '0 0 16px rgba(240, 171, 252, 0.88), 0 0 6px rgba(255, 255, 255, 0.92)',
          }}
        />
      </div>

      {/* Top iOS Status Bar + Dynamic Island */}
      <header className="pointer-events-none fixed top-[3px] right-0 left-0 z-40 flex h-16 items-center justify-between px-5 md:px-9">
        <div className="pointer-events-auto flex items-center gap-2 text-[15px] font-semibold tracking-tight text-white/90 tabular-nums">
          <span>{clock}</span>
        </div>

        {/* Dynamic Island Capsule */}
        <motion.div
          layout
          transition={
            prefersReduced
              ? { duration: 0 }
              : { type: 'spring', stiffness: 360, damping: 29 }
          }
          className="pointer-events-auto flex h-[46px] max-w-[74vw] items-center gap-3.5 rounded-full px-5"
          style={{
            background: 'linear-gradient(180deg, #1D1029 0%, #09040E 100%)',
            border: '1px solid rgba(233, 213, 255, 0.22)',
            boxShadow:
              '0 14px 32px rgba(10, 3, 20, 0.65), 0 0 24px rgba(216, 180, 254, 0.26), inset 0 1px 1.5px rgba(255, 255, 255, 0.24)',
          }}
        >
          <span
            className="relative flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#12091c] ring-1 ring-purple-200/20"
            aria-hidden="true"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-purple-300/80 shadow-[0_0_4px_#d8b4fe]" />
          </span>

          <motion.div
            key={currentSlide}
            initial={prefersReduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            className="font-display truncate text-[16px] font-bold tracking-tight text-white md:text-[17.5px] tabular-nums"
          >
            <span className="text-purple-200">{paddedCurrent}</span>
            <span className="mx-1 text-white/40">/</span>
            <span className="text-white/65">{paddedTotal}</span>
            <span className="mx-2 text-pink-300">•</span>
            <span className="text-white">{slideShortTitle}</span>
          </motion.div>

          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-300 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-purple-300 shadow-[0_0_10px_#e9d5ff]" />
          </span>
        </motion.div>

        <div className="pointer-events-auto hidden sm:flex items-center gap-2.5 text-white/90">
          <svg width="17" height="12" viewBox="0 0 17 12" fill="none" aria-hidden="true">
            <rect x="0.5" y="8" width="2.6" height="3.5" rx="0.8" fill="currentColor" />
            <rect x="4.6" y="5.8" width="2.6" height="5.7" rx="0.8" fill="currentColor" />
            <rect x="8.7" y="3.3" width="2.6" height="8.2" rx="0.8" fill="currentColor" />
            <rect x="12.8" y="0.8" width="2.6" height="10.7" rx="0.8" fill="currentColor" />
          </svg>
          <Wifi className="h-4 w-4" strokeWidth={2.3} />
          <div className="flex items-center gap-1.5 text-xs font-bold tabular-nums">
            <span>100%</span>
            <div className="relative flex h-3.5 w-6 items-center rounded-[4px] border border-white/75 p-[1.5px]">
              <div className="h-full w-full rounded-[2px] bg-emerald-300" />
              <div className="absolute -right-[3px] h-1.5 w-[2px] rounded-r-sm bg-white/75" />
            </div>
          </div>
        </div>
      </header>

      {/* Bottom Floating Lilac Glass Dock */}
      <footer className="pointer-events-none fixed right-0 bottom-1.5 left-0 z-40 flex flex-col items-center gap-2 px-3">
        <div
          className="pointer-events-auto flex items-center gap-2.5 rounded-full px-3.5 py-2 md:gap-3.5 md:px-5"
          style={{
            background: 'rgba(36, 16, 56, 0.58)',
            backdropFilter: 'blur(32px) saturate(160%)',
            WebkitBackdropFilter: 'blur(32px) saturate(160%)',
            border: '1px solid rgba(243, 232, 255, 0.26)',
            boxShadow:
              '0 18px 42px rgba(14, 4, 26, 0.65), inset 0 1px 1px rgba(255, 255, 255, 0.36)',
          }}
        >
          <span className="font-display px-1.5 text-xs font-bold tracking-wider text-white/90 md:text-sm tabular-nums">
            {paddedCurrent} / {paddedTotal}
          </span>

          <div className="h-4 w-px bg-white/15" />

          <button
            type="button"
            onClick={onPrev}
            disabled={currentSlide === 0}
            aria-label="Предыдущий слайд"
            title="Предыдущий слайд (←)"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2.5} />
          </button>

          <div className="flex items-center gap-1.5 px-1" role="tablist" aria-label="Навигация по слайдам">
            {Array.from({ length: totalSlides }).map((_, idx) => {
              const active = idx === currentSlide;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Слайд ${idx + 1}`}
                  onClick={() => onSelectSlide(idx)}
                  className="group py-1.5 focus:outline-none"
                >
                  <motion.span
                    layout
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 28 }
                    }
                    className={`block h-2 rounded-full transition-colors ${
                      active
                        ? 'w-7 bg-white shadow-[0_0_12px_rgba(255,255,255,0.92)]'
                        : 'w-2 bg-purple-200/35 group-hover:bg-purple-100/70'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onNext}
            disabled={currentSlide === totalSlides - 1}
            aria-label="Следующий слайд"
            title="Следующий слайд (→ / Пробел)"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-200/40 bg-gradient-to-b from-[#C084FC] to-[#7E22CE] text-white shadow-[0_0_16px_rgba(216,180,254,0.5)] transition hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2.6} />
          </button>

          {/* Subtle Author Pill in Dock on large screens */}
          <div className="hidden lg:flex items-center gap-1.5 rounded-full border border-purple-200/20 bg-purple-300/12 px-3 py-1 text-[11.5px] font-semibold text-purple-100">
            <Flower2 className="h-3.5 w-3.5 text-pink-200" />
            <span>{authorName}</span>
          </div>

          <div className="h-4 w-px bg-white/15" />

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label="Полный экран (F)"
            title="Полный экран (клавиша F)"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20 active:scale-95"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" strokeWidth={2.2} />
            ) : (
              <Maximize2 className="h-4 w-4" strokeWidth={2.2} />
            )}
          </button>
        </div>

        <div
          className="h-[4px] w-32 rounded-full bg-white/45 shadow-[0_0_8px_rgba(255,255,255,0.3)]"
          aria-hidden="true"
        />
      </footer>
    </>
  );
};
