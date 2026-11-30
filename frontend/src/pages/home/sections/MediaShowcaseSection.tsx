import { useCallback, useEffect, useId, useMemo, useRef, useState, type TouchEvent } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Play, Sparkles, X } from 'lucide-react';
import { showcaseItems, type ShowcaseItem, type ShowcaseMediaType } from '@/data/showcase';
import { getSydneyDateKey, seededShuffle } from '@/utils/dailyShuffle';
import { useReveal } from '@/hooks/useReveal';
import { useQuoteModal } from '@/features/quote';

const ENABLE_DAILY_ROTATION = true;
const MIDNIGHT_CHECK_INTERVAL_MS = 10 * 60 * 1000;

function interleaveMedia(images: ShowcaseItem[], videos: ShowcaseItem[]): ShowcaseItem[] {
  const result: ShowcaseItem[] = [];
  let imgIdx = 0;
  let vidIdx = 0;

  while (imgIdx < images.length || vidIdx < videos.length) {
    if (imgIdx < images.length) {
      result.push(images[imgIdx++]);
    }
    if (vidIdx < videos.length) {
      result.push(videos[vidIdx++]);
    }
    const remainingImages = images.length - imgIdx;
    const remainingVideos = videos.length - vidIdx;
    if (remainingVideos > 0 && remainingImages > remainingVideos) {
      result.push(images[imgIdx++]);
    }
  }

  return result;
}

type FilterTab = 'all' | ShowcaseMediaType;

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'video', label: 'Videos' },
  { id: 'image', label: 'Creatives' },
];

export default function MediaShowcaseSection() {
  const { ref: sectionRef, visible } = useReveal(0.08);
  const { openModal: openQuoteModal } = useQuoteModal();

  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [showAll, setShowAll] = useState(false);
  const [activeItem, setActiveItem] = useState<ShowcaseItem | null>(null);
  const [dateKey, setDateKey] = useState<string>(() => getSydneyDateKey());

  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const headingId = useId();

  useEffect(() => {
    if (!ENABLE_DAILY_ROTATION) return;
    const intervalId = window.setInterval(() => {
      const nextKey = getSydneyDateKey();
      setDateKey(prev => (prev !== nextKey ? nextKey : prev));
    }, MIDNIGHT_CHECK_INTERVAL_MS);
    return () => window.clearInterval(intervalId);
  }, []);

  const sortedItems = useMemo(() => {
    if (!ENABLE_DAILY_ROTATION) {
      return [...showcaseItems].sort((a, b) => a.order - b.order);
    }
    const shuffledImages = seededShuffle(
      showcaseItems.filter(item => item.type === 'image'),
      `${dateKey}-images`
    );
    const shuffledVideos = seededShuffle(
      showcaseItems.filter(item => item.type === 'video'),
      `${dateKey}-videos`
    );
    return interleaveMedia(shuffledImages, shuffledVideos);
  }, [dateKey]);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return sortedItems;
    return sortedItems.filter(item => item.type === activeFilter);
  }, [activeFilter, sortedItems]);

  // Top bento block (5 items) + top 4 in bottom row = 9 for 'all'; top 4 for filtered tabs
  const initialLimit = activeFilter === 'all' ? 9 : 4;
  const hasMore = filteredItems.length > initialLimit;
  const visibleItems = useMemo(
    () => (showAll ? filteredItems : filteredItems.slice(0, initialLimit)),
    [filteredItems, showAll, initialLimit]
  );

  const imageItems = useMemo(
    () => sortedItems.filter(item => item.type === 'image'),
    [sortedItems]
  );

  const openLightbox = useCallback((item: ShowcaseItem) => {
    setActiveItem(item);
  }, []);

  const closeLightbox = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setActiveItem(null);
  }, []);

  const navigateImage = useCallback(
    (direction: -1 | 1) => {
      if (!activeItem || activeItem.type !== 'image' || imageItems.length <= 1) return;
      const currentIdx = imageItems.findIndex(img => img.id === activeItem.id);
      if (currentIdx === -1) return;
      const nextIdx = (currentIdx + direction + imageItems.length) % imageItems.length;
      setActiveItem(imageItems[nextIdx]);
    },
    [activeItem, imageItems]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeItem && !dialog.open) {
      dialog.showModal();
    }
  }, [activeItem]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setActiveItem(null);
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  // Fallback for browsers without native <dialog closedby="any"> support (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const handleClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isInsideContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;

      if (!isInsideContent) {
        dialog.close();
      }
    };

    dialog.addEventListener('click', handleClick);
    return () => dialog.removeEventListener('click', handleClick);
  }, []);

  useEffect(() => {
    if (!activeItem || activeItem.type !== 'image') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigateImage(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigateImage(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeItem, navigateImage]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || activeItem?.type !== 'image') return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) > 45) {
      navigateImage(delta > 0 ? -1 : 1);
    }
  };

  const activeImageIndex =
    activeItem?.type === 'image' ? imageItems.findIndex(img => img.id === activeItem.id) : -1;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="ai-media-showcase"
        aria-labelledby={headingId}
        ref={sectionRef}
        className="relative py-20 sm:py-24 lg:py-28 bg-white overflow-hidden border-t border-slate-100"
      >
        {/* Subtle ambient background accents */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/4 w-[520px] h-[520px] bg-[#144E9A]/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-1/4 w-[460px] h-[460px] bg-[#F38335]/5 rounded-full blur-3xl pointer-events-none translate-y-1/2"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-0.5 bg-[#144E9A] rounded-full" />
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-heading font-bold uppercase tracking-[0.2em] text-[#144E9A]">
                  <Sparkles className="w-3.5 h-3.5 text-[#F38335]" aria-hidden="true" />
                  Watch &amp; Explore
                </span>
              </div>

              <h2
                id={headingId}
                className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-slate-900 font-serif tracking-tight leading-[1.12] mb-4"
              >
                See Teck Solar in Action
              </h2>

              <p className="text-base sm:text-lg text-slate-600 font-light leading-relaxed">
                Real Australian rooftop installations, smart energy visuals, and proven bill savings
                engineered for your home.
              </p>
            </motion.div>

            {/* Filter Tabs */}
            <motion.div
              role="tablist"
              aria-label="Filter media showcase"
              initial={{ opacity: 0, y: 16 }}
              animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex self-start lg:self-end items-center p-1.5 rounded-full bg-slate-100 border border-slate-200/80 shadow-xs"
            >
              {FILTER_TABS.map(tab => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveFilter(tab.id);
                      setShowAll(false);
                    }}
                    className={`relative px-5 py-2 rounded-full text-sm font-heading font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144E9A] ${
                      isActive ? 'text-white' : 'text-slate-800 hover:text-slate-900'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="showcase-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#144E9A] shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </motion.div>
          </div>

          {/* Animated Interleaved Bento Grid (zero text/badges over images or videos) */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 grid-flow-dense auto-rows-85 sm:auto-rows-57.5 lg:auto-rows-92 gap-4 sm:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item, index) => {
                const isVideo = item.type === 'video';
                const isFeaturedSlot =
                  activeFilter === 'all'
                    ? ENABLE_DAILY_ROTATION
                      ? index === 1
                      : item.featured
                    : false;
                const spanClass = isFeaturedSlot ? 'sm:col-span-2 sm:row-span-2 h-full' : 'h-full';

                return (
                  <motion.button
                    key={item.id}
                    layout
                    type="button"
                    onClick={() => openLightbox(item)}
                    aria-label={item.alt}
                    initial={{ opacity: 0, y: 24, scale: 0.96 }}
                    animate={
                      visible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.96 }
                    }
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{
                      opacity: { duration: 0.4, delay: Math.min(index * 0.045, 0.35) },
                      y: {
                        duration: 0.45,
                        delay: Math.min(index * 0.045, 0.35),
                        ease: [0.22, 1, 0.36, 1],
                      },
                      scale: { duration: 0.4, delay: Math.min(index * 0.045, 0.35) },
                      layout: { type: 'spring', stiffness: 320, damping: 30 },
                    }}
                    whileHover={{ y: -4 }}
                    className={`group relative w-full overflow-hidden rounded-xl sm:rounded-xl bg-slate-900 border border-slate-200/80 shadow-sm hover:shadow-2xl hover:shadow-[#144E9A]/15 hover:border-[#144E9A]/30 transition-shadow duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144E9A] ${spanClass}`}
                  >
                    <img
                      src={isVideo ? item.poster : item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-fill transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Subtle hover darken only, zero text */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-slate-950/0 transition-colors duration-300 group-hover:bg-slate-950/25"
                    />

                    {/* Centered Play Icon for Videos Only */}
                    {isVideo && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
                      >
                        <span className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#144E9A]/90 text-white shadow-xl ring-4 ring-white/30 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#F38335] group-hover:ring-white/50">
                          <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" />
                        </span>
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Show More / Show Less + Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-4"
          >
            {hasMore && (
              <button
                type="button"
                onClick={() => setShowAll(prev => !prev)}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white hover:bg-slate-50 text-[#144E9A] border-2 border-[#144E9A] font-heading font-bold text-base shadow-sm transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144E9A]"
              >
                <span>
                  {showAll ? 'Show Less' : `Show More (${filteredItems.length - initialLimit})`}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={openQuoteModal}
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#144E9A] hover:bg-[#103B74] text-white font-heading font-bold text-base shadow-lg shadow-[#144E9A]/20 hover:shadow-xl hover:shadow-[#144E9A]/30 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144E9A]"
            >
              <span>Get Your Free Solar Quote</span>
              <ArrowRight
                className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </motion.div>
        </div>

        {/* Native Modal Lightbox (<dialog>) */}
        <dialog
          ref={dialogRef}
          closedby="any"
          aria-label={activeItem?.alt || 'Media preview'}
          className="showcase-lightbox m-auto w-fit max-w-[92vw] max-h-[90dvh] bg-transparent text-white rounded-xl sm:rounded-xl p-0 border-0 shadow-2xl overflow-hidden"
        >
          {activeItem && (
            <div
              className="relative flex items-center justify-center rounded-xl sm:rounded-xl overflow-hidden border border-white/15 bg-black"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Floating Close & Counter */}
              <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
                {activeItem.type === 'image' && imageItems.length > 1 && (
                  <span className="px-2.5 py-1 rounded-full bg-slate-950/75 text-xs font-heading text-slate-200 backdrop-blur-sm border border-white/10">
                    {activeImageIndex + 1} / {imageItems.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={closeLightbox}
                  autoFocus
                  aria-label="Close lightbox"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-950/80 hover:bg-white/20 text-white backdrop-blur-sm border border-white/15 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Media Stage */}
              {activeItem.type === 'video' ? (
                <video
                  key={activeItem.id}
                  controls
                  autoPlay
                  playsInline
                  preload="none"
                  poster={activeItem.poster}
                  width={activeItem.width}
                  height={activeItem.height}
                  className="block max-h-[86dvh] max-w-[90vw] w-auto h-auto object-fill bg-black"
                >
                  <source src={activeItem.src} type="video/mp4" />
                </video>
              ) : (
                <>
                  <img
                    src={activeItem.src}
                    alt={activeItem.alt}
                    width={activeItem.width}
                    height={activeItem.height}
                    className="block max-h-[86dvh] max-w-[90vw] w-auto h-auto object-contain select-none"
                  />

                  {imageItems.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => navigateImage(-1)}
                        aria-label="Previous creative"
                        className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-950/75 hover:bg-[#144E9A] text-white border border-white/15 backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateImage(1)}
                        aria-label="Next creative"
                        className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-950/75 hover:bg-[#144E9A] text-white border border-white/15 backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <ChevronRight className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </>
              )}
            </div>
          )}
        </dialog>
      </section>
    </MotionConfig>
  );
}
