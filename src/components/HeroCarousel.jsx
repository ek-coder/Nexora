import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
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
  const [videoPaused, setVideoPaused] = useState(false);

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

  // Toggle video play/pause when local MP4 is active
  const toggleVideoPlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setVideoPaused(false);
    } else {
      el.pause();
      setVideoPaused(true);
    }
  };

  return (
    <section
      aria-label="Featured Collections"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-[28px] bg-[#0B1220] shadow-2xl shadow-slate-900/15">
        <div className="relative min-h-[430px] sm:min-h-[480px] lg:min-h-[520px]">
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
          <div className="relative z-10 flex min-h-[430px] flex-col justify-end px-6 pb-16 pt-12 sm:min-h-[480px] sm:justify-center sm:px-12 sm:pb-12 lg:min-h-[520px] lg:px-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: 'easeOut' }}
                className="max-w-xl"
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

                <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {slide.title}
                </h1>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
                  {slide.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onExploreSlide(slide)}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/30 transition hover:bg-[#1D4ED8]"
                  >
                    {slide.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  {slide.featuredProductId && (
                    <button
                      type="button"
                      onClick={() => onQuickViewById(slide.featuredProductId)}
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3.5 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm transition hover:bg-white/20"
                    >
                      Quick View
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Video Controls Pill (shown when local hero MP4 video is playing) */}
          {hasVideo && videoReady && (
            <div className="absolute right-5 top-5 z-20 flex items-center gap-1.5 rounded-full bg-[#0B1220]/65 px-2 py-1 text-white ring-1 ring-white/15 backdrop-blur-md">
              <span className="flex items-center gap-1.5 pl-1.5 pr-1 text-[10px] font-bold uppercase tracking-wider text-slate-200">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F59E0B]" />
                Showcase Reel
              </span>
              <button
                type="button"
                onClick={toggleVideoPlay}
                aria-label={videoPaused ? 'Play hero video' : 'Pause hero video'}
                className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-white/15"
              >
                {videoPaused ? (
                  <Play className="h-3.5 w-3.5" />
                ) : (
                  <Pause className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          )}

          {/* Previous / Next Controls */}
          <div className="absolute bottom-5 right-5 z-20 hidden items-center gap-2 sm:flex">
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
            className="absolute bottom-6 left-6 z-20 flex items-center gap-2 sm:left-12 lg:left-16"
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
