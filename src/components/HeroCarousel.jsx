import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';

/* ==========================================================================
   HeroCarousel
   Section 3: Cinematic hero banner with looping product video support on
   slide 1 (graceful Ken Burns image fallback), swipe gestures, prev/next
   controls, pagination dots, and quick collection CTAs.
   ========================================================================== */
export function HeroCarousel({ onExploreSlide, onQuickViewById }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const videoRef = useRef(null);
  const touchStartX = useRef(null);

  const slide = HERO_SLIDES[index];
  const hasVideo = Boolean(slide.videoSrc);

  // Auto-advance carousel smoothly unless hovered or user paused video
  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [paused]);

  const goNext = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  const goPrev = () =>
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  // Mobile swipe navigation
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      delta < 0 ? goNext() : goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <section
      aria-label="Featured Collections"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="mx-auto max-w-[1520px] px-4 pt-3 sm:px-6 sm:pt-4 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-[26px] bg-[#0B1220] shadow-xl shadow-slate-900/18 sm:rounded-[30px]">
        <div className="relative h-[440px] sm:h-[490px] lg:h-[min(calc(100svh-140px),560px)] xl:h-[min(calc(100svh-140px),600px)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0.25, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.2 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              {/* High-resolution poster / animated Ken Burns fallback image */}
              <img
                src={slide.image}
                alt={slide.imageAlt}
                className="animate-ken-burns h-full w-full object-cover object-center"
              />

              {/* Optional looping MP4 product video on featured slide */}
              {hasVideo && (
                <video
                  ref={videoRef}
                  src={slide.videoSrc}
                  poster={slide.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  onCanPlay={() => setVideoReady(true)}
                  onError={() => setVideoReady(false)}
                  aria-hidden="true"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    videoReady ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )}

              {/* Cinematic atmospheric gradient layers for razor-sharp text legibility */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1220] via-[#0B1220]/80 to-[#0B1220]/15 sm:via-[#0B1220]/65" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220]/80 via-transparent to-transparent" />
              <div
                aria-hidden="true"
                className="animate-ambient-glow pointer-events-none absolute -right-16 top-0 h-72 w-72 rounded-full bg-[#2563EB]/30 blur-3xl"
              />
            </motion.div>
          </AnimatePresence>

          {/* Foreground Copy & CTA */}
          <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-16 pt-10 sm:justify-center sm:px-12 sm:pb-12 lg:px-16 xl:px-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: 'easeOut' }}
                className="max-w-2xl"
              >
                <div className="mb-4 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/20 backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                    {slide.eyebrow}
                  </span>
                  <span className="rounded-full bg-[#F59E0B] px-3 py-1 text-xs font-bold text-[#0B1220]">
                    {slide.accentTag}
                  </span>
                </div>

                <h1 className="font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.5rem] xl:text-6xl">
                  {slide.title}
                </h1>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base lg:text-[17px]">
                  {slide.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onExploreSlide(slide)}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#2563EB]/30 transition hover:bg-[#1D4ED8] sm:px-7 sm:py-3.5 sm:text-[15px]"
                  >
                    {slide.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  {slide.featuredProductId && (
                    <button
                      type="button"
                      onClick={() => onQuickViewById(slide.featuredProductId)}
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur-sm transition hover:bg-white/20 sm:px-6 sm:py-3.5 sm:text-[15px]"
                    >
                      Quick View
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Grouped Bottom-Right Slide Arrows */}
          <div className="absolute bottom-5 right-5 z-20 hidden items-center gap-2 sm:bottom-6 sm:right-6 sm:flex">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur-md transition hover:bg-white hover:text-[#0B1220]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur-md transition hover:bg-white hover:text-[#0B1220]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Pagination Indicators */}
          <div
            className="absolute bottom-6 left-6 z-20 flex items-center gap-2 sm:left-12 lg:left-16 xl:left-20"
            role="tablist"
            aria-label="Hero slides"
          >
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to slide ${i + 1}: ${s.title}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index
                    ? 'w-8 bg-[#F59E0B]'
                    : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
