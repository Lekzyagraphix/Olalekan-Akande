import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Pause,
  Play,
  RefreshCw,
  X,
} from 'lucide-react';
import { usePinterestFeed } from '../lib/pinterestFeed';
import type { PinterestPin } from '../types/pinterest';
import { Reveal } from './Reveal';
import { SelectionHandles } from './StudioArtboard';

interface PinterestShowcaseSliderProps {
  pinterestUrl?: string;
  surface?: 'light' | 'white';
}

function formatPinDate(raw?: string): string {
  if (!raw) return 'Pinterest Archive';
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return 'Pinterest Archive';
  return parsed.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function PinImageFrame({
  pin,
  className,
}: {
  pin: PinterestPin;
  className?: string;
}) {
  const [src, setSrc] = useState(pin.imageUrl);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSrc(pin.imageUrl);
    setFailed(false);
  }, [pin.imageUrl, pin.id]);

  const handleError = () => {
    if (src !== pin.fallbackImageUrl && pin.fallbackImageUrl) {
      setSrc(pin.fallbackImageUrl);
    } else {
      setFailed(true);
    }
  };

  if (failed || !src) {
    return (
      <div className="w-full h-full bg-[#111111] text-white flex flex-col items-center justify-center p-6 text-center">
        <span className="font-mono-num text-xs font-semibold text-[#E31B23] mb-2">PIN</span>
        <p className="font-display text-sm font-bold leading-snug line-clamp-3">{pin.title}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={pin.title}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}

export function PinterestShowcaseSlider({
  pinterestUrl,
  surface = 'light',
}: PinterestShowcaseSliderProps) {
  const targetUrl = pinterestUrl || 'https://www.pinterest.com/Lekzy_a_graphics/';
  const { pins, syncing, handle, refresh } = usePinterestFeed(targetUrl);

  const [slidesPerView, setSlidesPerView] = useState<number>(() => {
    if (typeof window === 'undefined') return 4;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 4;
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxPinIndex, setLightboxPinIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const pointerDragged = useRef(false);

  useEffect(() => {
    const updateBreakpoint = () => {
      if (window.innerWidth < 640) setSlidesPerView(1);
      else if (window.innerWidth < 1024) setSlidesPerView(2);
      else setSlidesPerView(4);
    };
    window.addEventListener('resize', updateBreakpoint);
    return () => window.removeEventListener('resize', updateBreakpoint);
  }, []);

  const maxIndex = useMemo(
    () => Math.max(0, pins.length - slidesPerView),
    [pins.length, slidesPerView]
  );

  useEffect(() => {
    setActiveIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Auto-advance slides smoothly unless paused, hovered, or lightbox is open
  useEffect(() => {
    if (!isPlaying || isHovered || lightboxPinIndex !== null || maxIndex === 0) {
      return;
    }
    const timer = window.setInterval(goNext, 4200);
    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, lightboxPinIndex, maxIndex, goNext]);

  // Keyboard navigation when Lightbox is open
  useEffect(() => {
    if (lightboxPinIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPinIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxPinIndex((prev) =>
          prev === null ? null : (prev + 1) % pins.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxPinIndex((prev) =>
          prev === null ? null : (prev - 1 + pins.length) % pins.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxPinIndex, pins.length]);

  if (pins.length === 0) return null;

  const totalPages = Math.max(1, Math.ceil(pins.length / slidesPerView));
  const currentPage =
    activeIndex >= maxIndex
      ? totalPages - 1
      : Math.min(totalPages - 1, Math.floor(activeIndex / slidesPerView));

  const visibleStart = activeIndex + 1;
  const visibleEnd = Math.min(pins.length, activeIndex + slidesPerView);

  const sectionBg = surface === 'white' ? 'bg-white' : 'bg-[#F4F4F4]';
  const cardBg = surface === 'white' ? 'bg-[#F4F4F4]' : 'bg-white';
  const activeLightboxPin =
    lightboxPinIndex !== null ? pins[lightboxPinIndex] : null;

  return (
    <section
      className={`${sectionBg} border-b border-black/10`}
      aria-label="Pinterest Designs Slideshow"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#E31B23] mb-3">
                <span>Pinterest Showcase</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#111111]">{handle}</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#111111] text-balance">
                RECENT DESIGNS &amp; CREATIVE FEED FROM PINTEREST.
              </h2>
              <p className="mt-3 text-sm md:text-base text-[#555555] leading-relaxed">
                Slide through brand flyers, social media campaigns, and digital interface concepts
                published live on my Pinterest board. Click any design to inspect it full screen.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous Pinterest slide"
                className="w-11 h-11 rounded-full border border-black/15 bg-white text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E31B23]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next Pinterest slide"
                className="w-11 h-11 rounded-full border border-black/15 bg-white text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E31B23]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                className="h-11 px-4 rounded-full border border-black/15 bg-white text-[#111111] text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-2 hover:border-[#111111] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E31B23]"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={() => void refresh()}
                disabled={syncing}
                aria-label="Refresh Pinterest feed"
                title="Sync latest pins from Pinterest"
                className="w-11 h-11 rounded-full border border-black/15 bg-white text-[#111111] flex items-center justify-center hover:border-[#E31B23] hover:text-[#E31B23] disabled:opacity-50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E31B23]"
              >
                <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
              </button>
              <a
                href={targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-5 rounded-full bg-[#E31B23] text-white text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Pinterest</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Slideshow Viewport */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            touchStartX.current = null;
          }}
          onPointerDown={(e) => {
            touchStartX.current = e.clientX;
            pointerDragged.current = false;
          }}
          onPointerMove={(e) => {
            if (touchStartX.current === null) return;
            if (Math.abs(e.clientX - touchStartX.current) > 8) {
              pointerDragged.current = true;
            }
          }}
          onPointerUp={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 40) {
              if (delta < 0) goNext();
              else goPrev();
            }
          }}
          className="relative select-none"
        >
          <div className="overflow-hidden py-1.5">
            <div className="-mx-3 overflow-hidden py-1">
              <div
                className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                style={{
                  transform: `translate3d(-${(activeIndex * 100) / slidesPerView}%, 0, 0)`,
                }}
              >
                {pins.map((pin, idx) => (
                  <div
                    key={pin.id}
                    className="shrink-0 px-3"
                    style={{ width: `${100 / slidesPerView}%` }}
                  >
                    <article
                      className={`group relative h-full ${cardBg} border border-black/10 hover:border-[#E31B23] transition-colors flex flex-col`}
                    >
                      <SelectionHandles tone="red" />
                      <button
                        type="button"
                        onClick={() => {
                          if (!pointerDragged.current) setLightboxPinIndex(idx);
                        }}
                        className="relative aspect-[3/4] w-full overflow-hidden bg-[#111111] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E31B23]"
                      >
                        <PinImageFrame
                          pin={pin}
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4">
                          <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white inline-flex items-center gap-1.5">
                            <Expand className="w-3.5 h-3.5 text-[#E31B23]" />
                            <span>Inspect Design</span>
                          </span>
                        </div>
                      </button>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 text-[11px] font-mono-num text-[#777777]">
                            <span className="font-semibold text-[#E31B23]">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{formatPinDate(pin.publishedAt)}</span>
                          </div>
                          <h3 className="mt-1.5 font-display text-sm font-bold text-[#111111] leading-snug line-clamp-2">
                            {pin.title}
                          </h3>
                        </div>

                        <div className="pt-2.5 border-t border-black/10 flex items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.12em] uppercase">
                          <button
                            type="button"
                            onClick={() => setLightboxPinIndex(idx)}
                            className="text-[#111111] hover:text-[#E31B23] transition-colors cursor-pointer"
                          >
                            Preview
                          </button>
                          <a
                            href={pin.pinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#777777] hover:text-[#E31B23] transition-colors"
                          >
                            <span>Pinterest</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Slide Progress & Page Controls */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-mono-num text-xs text-[#555555]">
              Showing {String(visibleStart).padStart(2, '0')}–
              {String(visibleEnd).padStart(2, '0')} of {String(pins.length).padStart(2, '0')}{' '}
              Pinterest designs
            </p>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, pageIdx) => {
                const isActive = pageIdx === currentPage;
                return (
                  <button
                    key={pageIdx}
                    type="button"
                    onClick={() =>
                      setActiveIndex(Math.min(maxIndex, pageIdx * slidesPerView))
                    }
                    aria-label={`Go to slide group ${pageIdx + 1}`}
                    className={`h-2 transition-all cursor-pointer ${
                      isActive
                        ? 'w-8 bg-[#E31B23]'
                        : 'w-2.5 bg-black/20 hover:bg-[#111111]'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* High-Resolution Design Lightbox */}
      {activeLightboxPin && lightboxPinIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPin.title}
          className="fixed inset-0 z-50 bg-[#111111]/95 text-white flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightboxPinIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#181818] border border-white/15 grid grid-cols-1 lg:grid-cols-12 overflow-hidden max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPinIndex(null)}
              aria-label="Close design preview"
              className="absolute top-3 right-3 z-20 w-10 h-10 bg-[#111111]/90 border border-white/20 text-white flex items-center justify-center hover:bg-[#E31B23] hover:border-[#E31B23] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="lg:col-span-7 bg-[#0B0B0B] flex items-center justify-center p-4 md:p-6 max-h-[55vh] lg:max-h-[85vh]">
              <PinImageFrame
                pin={activeLightboxPin}
                className="max-h-[50vh] lg:max-h-[78vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between gap-6 overflow-y-auto">
              <div>
                <div className="flex items-center gap-2 font-mono-num text-xs text-white/60 mb-3">
                  <span className="text-[#E31B23] font-semibold">
                    {String(lightboxPinIndex + 1).padStart(2, '0')} /{' '}
                    {String(pins.length).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{formatPinDate(activeLightboxPin.publishedAt)}</span>
                </div>

                <h3 className="font-display text-xl md:text-2xl font-extrabold tracking-tight text-white">
                  {activeLightboxPin.title}
                </h3>

                <p className="mt-4 text-sm text-white/75 leading-relaxed whitespace-pre-line">
                  {activeLightboxPin.fullCaption}
                </p>
              </div>

              <div className="space-y-4 pt-5 border-t border-white/15">
                <a
                  href={activeLightboxPin.pinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#E31B23] text-white text-xs font-semibold tracking-[0.14em] uppercase hover:bg-white hover:text-[#111111] transition-colors"
                >
                  <span>View Pin on Pinterest</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxPinIndex(
                        (lightboxPinIndex - 1 + pins.length) % pins.length
                      )
                    }
                    className="flex-1 h-11 border border-white/20 text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-1.5 hover:border-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxPinIndex((lightboxPinIndex + 1) % pins.length)
                    }
                    className="flex-1 h-11 border border-white/20 text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-1.5 hover:border-white transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
