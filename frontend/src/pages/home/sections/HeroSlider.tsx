import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

const slides = [
  {
    desktop: "/benner/first-desktop.webp",
    mobile: "/benner/first-mobile.webp",
  },

  {
    desktop: "/benner/9991-desktop.webp",
    mobile: "/benner/9991-mobile.webp",
  },

  {
    desktop: "/benner/10991-desktop.webp",
    mobile: "/benner/10991-mobile.webp",
  },
  {
    desktop: "/benner/11991-desktop.webp",
    mobile: "/benner/11991-mobile.webp",
  },
  {
    desktop: "/benner/15991-desktop.webp",
    mobile: "/benner/15991-mobile.webp",
  },


  {
    desktop: "/benner/6991-desktop.webp",
    mobile: "/benner/6991-mobile.webp",
  },

  {
    desktop: "/benner/9991b-desktop.webp",
    mobile: "/benner/9991b-mobile.webp",
  },
  {
    desktop: "/benner/11991b-desktop.webp",
    mobile: "/benner/11991b-mobile.webp",
  },
];

const AUTO_SLIDE_MS = 5000;
const SWIPE_THRESHOLD_PX = 40;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Auto-advance through all 8 slides; resets whenever current changes or user interacts
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setTimeout(goNext, AUTO_SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [current, isPaused, goNext]);

  const handlePointerDown = (e: PointerEvent<HTMLElement>) => {
    // Ignore clicks on navigation buttons/dots
    if ((e.target as HTMLElement).closest("button")) return;
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLElement>) => {
    if (pointerStartX.current === null) return;
    const deltaX = e.clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handlePointerCancel = () => {
    pointerStartX.current = null;
  };

  return (
    <section
      id="hero-slider"
      aria-roledescription="carousel"
      aria-label="Teck Solar featured banners"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        pointerStartX.current = null;
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") goPrev();
        if (e.key === "ArrowRight") goNext();
      }}
      className="group relative w-full aspect-3/4 md:aspect-video max-h-[90vh] overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing bg-brand-blue-900"
    >
      {slides.map((slide, i) => {
        const isActive = i === current;
        const isNext = i === (current + 1) % slides.length;
        const isPrev = i === (current - 1 + slides.length) % slides.length;

        return (
          <div
            key={slide.desktop}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
          >
            <picture className="block w-full h-full">
              <source media="(min-width: 768px)" srcSet={slide.desktop} />
              <img
                src={slide.mobile}
                alt={`Teck Solar promotion banner ${i + 1}`}
                width={900}
                height={1200}
                loading={i === 0 || isActive || isNext || isPrev ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                decoding="async"
                draggable={false}
                className="w-full h-full object-fill object-center pointer-events-none"
              />
            </picture>
          </div>
        );
      })}



      {/* Slide Indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/35 backdrop-blur-xs">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current ? "true" : undefined}
            className={`transition-all duration-300 rounded-full cursor-pointer ${i === current
              ? "w-7 h-2.5 bg-[#F38335]"
              : "w-2.5 h-2.5 bg-white/50 hover:bg-white/85"
              }`}
          />
        ))}
      </div>
    </section>
  );
}
