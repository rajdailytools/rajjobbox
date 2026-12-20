import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ToolCategoryRecord } from '../data/toolCategories';
import { getToolsForToolCategory } from '../data';
import { CategoryCircleIcon3D } from './CategoryIcon3D';

export function CategoryCarousel({
  categories,
  onNavigate,
}: {
  categories: ToolCategoryRecord[];
  onNavigate: (path: string) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const hasDraggedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Duplicate list for seamless looping
  const looped = useMemo(() => [...categories, ...categories], [categories]);
  const counts = useMemo(
    () =>
      categories.reduce<Record<string, number>>((acc, cat) => {
        acc[cat.slug] = getToolsForToolCategory(cat.slug).length;
        return acc;
      }, {}),
    [categories]
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const scheduleResume = (delay = 2200) => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false;
    }, delay);
  };

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  // Continuous slow right-to-left auto-scroll
  useEffect(() => {
    const el = trackRef.current;
    if (!el || reducedMotion || categories.length === 0) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 28; // Slow, smooth right-to-left motion

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      if (!pausedRef.current && !draggingRef.current && el) {
        const half = el.scrollWidth / 2;
        if (half > 0) {
          el.scrollLeft += speedPxPerSec * dt;
          if (el.scrollLeft >= half) {
            el.scrollLeft -= half;
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [categories.length, reducedMotion]);

  // Compute centered/active category index for subtle scale & indicators
  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || categories.length === 0) return;
    const half = el.scrollWidth / 2;
    const center = (el.scrollLeft % Math.max(half, 1)) + el.clientWidth / 2;
    const approxCardWidth = half / categories.length;
    if (approxCardWidth > 0) {
      const idx = Math.floor(center / approxCardWidth) % categories.length;
      setActiveIndex(idx);
    }
  };

  const scrollByStep = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    pausedRef.current = true;
    const half = el.scrollWidth / 2;
    const step = Math.max(200, Math.round(el.clientWidth * 0.65));
    if (dir === -1 && el.scrollLeft <= step / 2 && half > 0) {
      el.scrollLeft += half;
    }
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
    scheduleResume(2600);
  };

  const jumpToCategoryIndex = (idx: number) => {
    const el = trackRef.current;
    if (!el || categories.length === 0) return;
    pausedRef.current = true;
    const half = el.scrollWidth / 2;
    const cardWidth = half / categories.length;
    const target = Math.max(0, idx * cardWidth - el.clientWidth / 2 + cardWidth / 2);
    el.scrollTo({ left: target, behavior: 'smooth' });
    setActiveIndex(idx);
    scheduleResume(3000);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return; // let native touch scrolling handle mobile swipe
    const el = trackRef.current;
    if (!el) return;
    draggingRef.current = true;
    pausedRef.current = true;
    hasDraggedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = el.scrollLeft;
    el.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 5) hasDraggedRef.current = true;
    el.scrollLeft = dragStartScrollRef.current - dx;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    trackRef.current?.releasePointerCapture?.(e.pointerId);
    scheduleResume(2200);
  };

  // Group 15 categories into 5 pagination dots
  const dotCount = 5;
  const activeDot = Math.floor((activeIndex / Math.max(categories.length, 1)) * dotCount);

  return (
    <div
      className="relative group"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        if (!draggingRef.current) pausedRef.current = false;
      }}
      onFocus={() => {
        pausedRef.current = true;
      }}
      onBlur={() => {
        scheduleResume(1200);
      }}
    >
      {/* Left Arrow */}
      <button
        type="button"
        onClick={() => scrollByStep(-1)}
        aria-label="Previous exam tool categories"
        className="absolute left-1 sm:-left-3 top-1/2 -translate-y-7 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 dark:bg-[#161B52]/95 border border-[#D9D6FE] dark:border-white/20 text-[#10133F] dark:text-white shadow-[0_6px_20px_rgba(16,19,63,0.22)] hover:scale-105 hover:border-[#8B35F5] flex items-center justify-center transition-transform cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={() => scrollByStep(1)}
        aria-label="Next exam tool categories"
        className="absolute right-1 sm:-right-3 top-1/2 -translate-y-7 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 dark:bg-[#161B52]/95 border border-[#D9D6FE] dark:border-white/20 text-[#10133F] dark:text-white shadow-[0_6px_20px_rgba(16,19,63,0.22)] hover:scale-105 hover:border-[#8B35F5] flex items-center justify-center transition-transform cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Scrollable Track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onTouchStart={() => {
          pausedRef.current = true;
        }}
        onTouchEnd={() => scheduleResume(2400)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="flex gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar px-2 sm:px-4 pt-3 pb-7 cursor-grab active:cursor-grabbing select-none"
        role="region"
        aria-label="15 Popular Exam Tool Categories Carousel"
      >
        {looped.map((cat, idx) => {
          const count = counts[cat.slug] ?? 0;
          const isCenter = idx % categories.length === activeIndex;
          const isDuplicate = idx >= categories.length;
          return (
            <a
              key={`${cat.slug}-${idx}`}
              href={`/category/${cat.slug}`}
              tabIndex={isDuplicate ? -1 : 0}
              aria-hidden={isDuplicate ? true : undefined}
              draggable={false}
              onClick={(e) => {
                e.preventDefault();
                if (hasDraggedRef.current) {
                  hasDraggedRef.current = false;
                  return;
                }
                onNavigate(`/category/${cat.slug}`);
              }}
              className={`relative shrink-0 w-[166px] sm:w-[192px] md:w-[205px] rounded-3xl p-[2px] bg-gradient-to-b from-white/80 via-white/30 to-white/60 transition-transform duration-300 rjb-card-reflection ${
                isCenter ? 'scale-[1.045] z-10' : 'scale-100 opacity-[0.97]'
              }`}
            >
              <div
                className={`h-full rounded-[22px] bg-gradient-to-br ${cat.cardGradient} ${cat.glowShadow} px-3.5 py-4 flex flex-col items-center text-center justify-between min-h-[192px] border border-white/25 overflow-hidden relative`}
              >
                {/* Soft inner highlight ring */}
                <span className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full bg-white/18 blur-xl" />
                <span className="pointer-events-none absolute inset-x-3 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/75 to-transparent" />

                <CategoryCircleIcon3D
                  iconName={cat.iconName}
                  gradient={cat.iconGradient}
                  size="md"
                  className="mt-0.5"
                />

                <h3 className="mt-3 font-display font-bold text-[13px] sm:text-sm text-white leading-snug line-clamp-2 drop-shadow-sm">
                  {cat.name}
                </h3>

                <span className="mt-2.5 text-[11px] font-extrabold tracking-wide text-[#FFE066] drop-shadow-xs font-mono-num">
                  {count > 0 ? `${count} ${count === 1 ? 'Tool' : 'Tools'}` : 'Coming Soon'}
                </span>
              </div>
            </a>
          );
        })}
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2 mt-1" role="tablist" aria-label="Carousel position indicators">
        {Array.from({ length: dotCount }).map((_, dotIdx) => {
          const isCurrent = dotIdx === activeDot;
          const targetIdx = Math.round((dotIdx / dotCount) * categories.length);
          return (
            <button
              key={dotIdx}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Jump to category group ${dotIdx + 1}`}
              onClick={() => jumpToCategoryIndex(targetIdx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                isCurrent
                  ? 'w-7 bg-gradient-to-r from-[#FFC928] to-[#F97316] shadow-[0_0_10px_rgba(255,201,40,0.65)]'
                  : 'w-2.5 bg-[#8B35F5]/35 hover:bg-[#8B35F5]/70 dark:bg-white/25 dark:hover:bg-white/55'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
