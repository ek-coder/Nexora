import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';

/* ==========================================================================
   HeroCarousel
   Lightweight hero carousel. Only mounts the single active slide image to
   keep decoded bitmap memory minimal. Skips the <video> decoder entirely on
   mobile, touch, Save-Data, and reduced-motion devices; on desktop it stays
   mounted once and pauses whenever offscreen or the tab is hidden.
   ========================================================================== */
export function HeroCarousel({ onExploreSlide, onQuickViewById }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [allowVideo, setAllowVideo] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const touchStartX = useRef(null);

  const slide = HERO_SLIDES[index];
  const videoSlide = HERO_SLIDES[0];

  // Enable hero video strictly on wide, fine-pointer desktop devices
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mqDesktop = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = Boolean(navigator.connection?.saveData);

    const evaluate = () => {
      setAllowVideo(mqDesktop.matches && !mqReduced.matches && !saveData);
    };
    evaluate();

    mqDesktop.addEventListener?.('change', evaluate);
    mqReduced.addEventListener?.('change', evaluate);
    return () => {
      mqDesktop.removeEventListener?.('change', evaluate);
      mqReduced.removeEventListener?.('change', evaluate);
    };
  }, []);

  // Track tab visibility to pause timers and desktop video in background
  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Pause desktop video when hero scrolls out of view
  useEffect(() => {
    if (!allowVideo || !sectionRef.current || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [allowVideo]);

  // Auto-advance slides cleanly (paused on hover or hidden tab)
  useEffect(() => {
    if (paused || !tabVisible) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [paused, tabVisible]);

  // Pause/resume persistent desktop <video> with debounce so rapid slide taps
  // never thrash the media decoder pipeline
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const shouldPlay = index === 0 && isVisible && tabVisible;
    const timer = setTimeout(() => {
      if (shouldPlay) {
        if (el.paused) el.play().catch(() => {});
      } else if (!el.paused) {
        el.pause();
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [index, isVisible, tabVisible, allowVideo]);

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
      ref={sectionRef}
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
            {/* Reuse a SINGLE <img> element and swap src in-place (zero remount churn on rapid clicks) */}
            <img
              src={slide.image}
              alt={slide.imageAlt}
              width="960"
              height="540"
              loading="eager"
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'auto'}
              className="absolute inset-0 h-full w-full object-cover object-right sm:object-center"
            />

            {/* Persistent looping <video> mounted ONLY on desktop fine-pointer devices */}
            {allowVideo && videoSlide.videoSrc && (
              <video
                ref={videoRef}
                src={videoSlide.videoSrc}
                poster={videoSlide.image}
                preload="metadata"
                autoPlay
                loop
                muted
                playsInline
                onCanPlay={() => setVideoReady(true)}
                onError={() => setVideoReady(false)}
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-right transition-opacity duration-300 sm:object-center ${
                  index === 0 && videoReady ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}

            {/* Contrast Gradient Overlays */}
            <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#0B1220] via-[#0B1220]/70 to-[#0B1220]/10 sm:block" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220] via-transparent to-transparent sm:from-[#0B1220]/75" />
          </div>

          {/* Foreground Copy & CTA (updated in-place without remounting on rapid clicks) */}
          <div className="relative z-10 flex flex-col justify-center px-5 pb-14 pt-4 sm:h-full sm:px-12 sm:pb-12 sm:pt-10 lg:px-16 xl:px-20">
            <div className="max-w-2xl">
              <div className="mb-3 flex flex-wrap items-center gap-2 sm:mb-4 sm:gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white ring-1 ring-white/20 sm:px-3.5 sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                  {slide.eyebrow}
                </span>
                <span
                  style={{ backgroundColor: '#F59E0B', color: '#0B1220' }}
                  className="rounded-full px-3 py-1 text-[11px] font-bold sm:text-xs"
                >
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
                    className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4.5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/20 sm:px-6 sm:py-3.5 sm:text-[15px]"
                  >
                    Quick View
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Bottom-Right Slide Arrows */}
          <div className="absolute bottom-5 right-5 z-20 hidden items-center gap-2 sm:bottom-6 sm:right-6 sm:flex">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/20 transition hover:bg-white hover:text-[#0B1220]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/20 transition hover:bg-white hover:text-[#0B1220]"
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
                  backgroundColor:
                    i === index ? '#F59E0B' : 'rgba(255,255,255,0.4)',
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
