import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';

/* ==========================================================================
   HeroCarousel
   Section 3: Responsive hero showcase with uncropped 16:9 stacked layout on
   mobile (full headphones + smoke video always visible) and cinematic overlay
   on tablet/desktop.
   ========================================================================== */
export function HeroCarousel({ onExploreSlide, onQuickViewById }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const videoRef = useRef(null);
  const touchStartX = useRef(null);

  const slide = HERO_SLIDES[index];
  const hasVideo = Boolean(slide.videoSrc);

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
      <div className="relative overflow-hidden rounded-[24px] bg-[#0B1220] shadow-xl shadow-slate-900/20 sm:rounded-[30px]">
        {/* Mobile stacked (16:9 media on top, text below) · Desktop full-bleed overlay */}
        <div className="flex flex-col sm:relative sm:block sm:h-[490px] lg:h-[min(calc(100svh-140px),560px)] xl:h-[min(calc(100svh-140px),600px)]">
          {/* Media Stage */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B1220] sm:absolute sm:inset-0 sm:aspect-auto sm:h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0.35 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.2 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="absolute inset-0"
              >
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="animate-ken-burns h-full w-full object-cover object-right sm:object-center"
                />

                {hasVideo && (
                  <video
                    ref={videoRef}
                    src={slide.videoSrc}
                    poster={slide.image}
                    preload="auto"
                    autoPlay
                    loop
                    muted
                    playsInline
                    onCanPlay={() => setVideoReady(true)}
                    onError={() => setVideoReady(false)}
                    aria-hidden="true"
                    className={`absolute inset-0 h-full w-full object-cover object-right transition-opacity duration-500 sm:object-center ${
                      videoReady ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                )}

                {/* Desktop gradient overlays for crisp text contrast */}
                <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#0B1220] via-[#0B1220]/70 to-[#0B1220]/10 sm:block" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220] via-transparent to-transparent sm:from-[#0B1220]/75" />
                <div
                  aria-hidden="true"
                  className="animate-ambient-glow pointer-events-none absolute -right-16 top-0 hidden h-72 w-72 rounded-full bg-[#2563EB]/30 blur-3xl sm:block"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Foreground Copy & CTA */}
          <div className="relative z-10 flex flex-col justify-center px-5 pb-14 pt-4 sm:h-full sm:px-12 sm:pb-12 sm:pt-10 lg:px-16 xl:px-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="max-w-2xl"
              >
                <div className="mb-3 flex flex-wrap items-center gap-2 sm:mb-4 sm:gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white ring-1 ring-white/20 sm:bg-white/10 sm:px-3.5 sm:text-xs sm:backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                    {slide.eyebrow}
                  </span>
                  <span className="rounded-full bg-[#F59E0B] px-3 py-1 text-[11px] font-bold text-[#0B1220] sm:text-xs">
                    {slide.accentTag}
                  </span>
                </div>

                <h1 className="font-display text-[28px] font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.5rem] xl:text-6xl">
                  {slide.title}
                </h1>
                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#CBD5E1] sm:mt-4 sm:text-base lg:text-[17px]">
                  {slide.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => onExploreSlide(slide)}
                    style={{ backgroundColor: '#2563EB', color: '#FFFFFF' }}
                    className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold shadow-lg transition hover:brightness-110 sm:px-7 sm:py-3.5 sm:text-[15px]"
                  >
                    {slide.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  {slide.featuredProductId && (
                    <button
                      type="button"
                      onClick={() => onQuickViewById(slide.featuredProductId)}
                      className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4.5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/20 sm:bg-white/10 sm:px-6 sm:py-3.5 sm:text-[15px] sm:backdrop-blur-sm"
                    >
                      Quick View
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop Bottom-Right Slide Arrows */}
          <div className="absolute bottom-5 right-5 z-20 hidden items-center gap-2 sm:bottom-6 sm:right-6 sm:flex">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/20 transition hover:bg-white hover:text-[#0B1220] md:bg-white/10 md:backdrop-blur-md"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/20 transition hover:bg-white hover:text-[#0B1220] md:bg-white/10 md:backdrop-blur-md"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Pagination Indicators */}
          <div
            className="absolute bottom-5 left-5 z-20 flex items-center gap-2 sm:bottom-6 sm:left-12 lg:left-16 xl:left-20"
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
                style={{
                  backgroundColor: i === index ? '#F59E0B' : 'rgba(255,255,255,0.4)',
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? 'w-7' : 'w-2'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
