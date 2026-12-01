import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import type { Project } from '../types/cms';
import { CmsImage } from './CmsImage';
import { Reveal } from './Reveal';
import { SelectionHandles } from './StudioArtboard';

function getHostLabel(url?: string): string {
  if (!url) return '';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function WorkShowcaseSlider() {
  const { publishedProjects, resolveMediaUrl } = useCms();

  const [filterMode, setFilterMode] = useState<'ALL' | 'WEBSITES' | 'BRAND'>('ALL');
  const [slidesPerView, setSlidesPerView] = useState<number>(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1100) return 2;
    return 3;
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isHovered, setIsHovered] = useState(false);

  const dragStartX = useRef<number | null>(null);
  const draggingRef = useRef(false);

  const filteredProjects = useMemo<Project[]>(() => {
    if (filterMode === 'WEBSITES') {
      return publishedProjects.filter((p) => p.filterCategory === 'WEBSITE DESIGN');
    }
    if (filterMode === 'BRAND') {
      return publishedProjects.filter((p) => p.filterCategory !== 'WEBSITE DESIGN');
    }
    return publishedProjects;
  }, [publishedProjects, filterMode]);

  useEffect(() => {
    const updateBreakpoint = () => {
      if (window.innerWidth < 640) setSlidesPerView(1);
      else if (window.innerWidth < 1100) setSlidesPerView(2);
      else setSlidesPerView(3);
    };
    window.addEventListener('resize', updateBreakpoint);
    return () => window.removeEventListener('resize', updateBreakpoint);
  }, []);

  const maxIndex = useMemo(
    () => Math.max(0, filteredProjects.length - slidesPerView),
    [filteredProjects.length, slidesPerView]
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [filterMode]);

  useEffect(() => {
    setActiveIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (!isPlaying || isHovered || maxIndex === 0) return;
    const timer = window.setInterval(goNext, 4600);
    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, maxIndex, goNext]);

  if (publishedProjects.length === 0) return null;

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / slidesPerView));
  const currentPage =
    activeIndex >= maxIndex
      ? totalPages - 1
      : Math.min(totalPages - 1, Math.floor(activeIndex / slidesPerView));

  return (
    <section
      id="work-slider"
      className="bg-[#F4F4F4] border-b border-black/10 overflow-hidden"
      aria-label="Selected Work Canvas Slider"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#E31B23] mb-3">
                <span>Selected Work Canvas</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num text-[#111111]">
                  {String(filteredProjects.length).padStart(2, '0')} Projects
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#111111]">
                IDEAS BUILT TO{' '}
                <span className="text-[#E31B23]">STAND OUT ONLINE.</span>
              </h2>
              <p className="mt-3 text-sm md:text-base text-[#555555] leading-relaxed">
                Drag, swipe, or step through live websites, brand identities, and digital campaigns
                crafted end-to-end.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {/* Interactive Filter Controls */}
              <div
                role="group"
                aria-label="Filter work slides"
                className="flex items-center gap-1 p-1 bg-white border border-black/10 rounded-full"
              >
                {[
                  { id: 'ALL' as const, label: 'All Work' },
                  { id: 'WEBSITES' as const, label: 'Websites' },
                  { id: 'BRAND' as const, label: 'Brand & Social' },
                ].map((tab) => {
                  const active = filterMode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFilterMode(tab.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#111111] text-white'
                          : 'text-[#555555] hover:text-[#111111]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous work slide"
                  className="w-10 h-10 rounded-full border border-black/15 bg-white text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next work slide"
                  className="w-10 h-10 rounded-full border border-black/15 bg-white text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause work slider' : 'Play work slider'}
                  className="h-10 px-4 rounded-full border border-black/15 bg-white text-[#111111] text-xs font-semibold tracking-[0.1em] uppercase inline-flex items-center gap-1.5 hover:border-[#111111] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Kinetic Artboard Slider */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            dragStartX.current = null;
          }}
          onPointerDown={(e) => {
            dragStartX.current = e.clientX;
            draggingRef.current = false;
          }}
          onPointerMove={(e) => {
            if (dragStartX.current === null) return;
            if (Math.abs(e.clientX - dragStartX.current) > 8) {
              draggingRef.current = true;
            }
          }}
          onPointerUp={(e) => {
            if (dragStartX.current === null) return;
            const delta = e.clientX - dragStartX.current;
            dragStartX.current = null;
            if (Math.abs(delta) > 48) {
              if (delta < 0) goNext();
              else goPrev();
            }
          }}
          className="relative select-none"
        >
          <div className="overflow-hidden py-2">
            <div className="-mx-3">
              <div
                className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                style={{
                  transform: `translate3d(-${(activeIndex * 100) / slidesPerView}%, 0, 0)`,
                }}
              >
                {filteredProjects.map((project, idx) => {
                  const cover = resolveMediaUrl(project.coverImageUrl);
                  const liveHost = getHostLabel(project.liveUrl);
                  const isFocused = idx === activeIndex;

                  return (
                    <div
                      key={project.id}
                      className="shrink-0 px-3"
                      style={{ width: `${100 / slidesPerView}%` }}
                    >
                      {/* Artboard Filename Tab */}
                      <div className="flex items-center justify-between px-1 mb-1.5 text-[11px] font-mono-num">
                        <span
                          className={`truncate transition-colors ${
                            isFocused ? 'text-[#E31B23] font-semibold' : 'text-[#777777]'
                          }`}
                        >
                          {project.slug}.fig
                        </span>
                        <span className="text-[#777777]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <article
                        className={`group relative h-full bg-white border transition-colors duration-200 flex flex-col ${
                          isFocused
                            ? 'border-[#E31B23]/70'
                            : 'border-black/12 hover:border-[#E31B23]'
                        }`}
                      >
                        <SelectionHandles active={isFocused} tone="red" />

                        <Link
                          to={`/portfolio/${project.slug}`}
                          onClick={(e) => {
                            if (draggingRef.current) e.preventDefault();
                          }}
                          className="relative aspect-[16/10] bg-[#111111] overflow-hidden border-b border-black/10 block"
                        >
                          {cover ? (
                            <CmsImage
                              src={project.coverImageUrl}
                              alt={`${project.title} showcase`}
                              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            />
                          ) : (
                            <div className="w-full h-full p-6 flex flex-col justify-between bg-[#111111] text-white">
                              <span className="font-mono-num text-xs text-[#E31B23]">
                                {project.year || 'Case Study'}
                              </span>
                              <p className="font-display text-2xl font-extrabold tracking-tight">
                                {project.title}
                              </p>
                              <span className="text-xs text-white/60 truncate">
                                {project.categoryLabel}
                              </span>
                            </div>
                          )}

                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4">
                            <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white inline-flex items-center gap-1.5">
                              <span>Open Case Study</span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#E31B23]" />
                            </span>
                          </div>
                        </Link>

                        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 text-xs text-[#777777] mb-1.5">
                              <span className="truncate">{project.industry || project.filterCategory}</span>
                              {project.year && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono-num">{project.year}</span>
                                </>
                              )}
                            </div>

                            <h3 className="font-display text-lg md:text-xl font-extrabold tracking-tight text-[#111111] group-hover:text-[#E31B23] transition-colors">
                              <Link to={`/portfolio/${project.slug}`}>{project.title}</Link>
                            </h3>

                            <p className="mt-2 text-xs md:text-sm text-[#555555] leading-relaxed line-clamp-2">
                              {project.shortDescription}
                            </p>
                          </div>

                          <div className="pt-3.5 border-t border-black/10 flex items-center justify-between gap-3 text-xs font-semibold tracking-[0.12em] uppercase">
                            <Link
                              to={`/portfolio/${project.slug}`}
                              className="text-[#111111] hover:text-[#E31B23] transition-colors inline-flex items-center gap-1"
                            >
                              <span>Case Study</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#E31B23] hover:text-[#111111] transition-colors inline-flex items-center gap-1 truncate max-w-[160px]"
                              >
                                <span className="truncate">{liveHost || 'Live'}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Scrubber Track + View All CTA */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }).map((_, pageIdx) => {
                  const active = pageIdx === currentPage;
                  return (
                    <button
                      key={pageIdx}
                      type="button"
                      onClick={() =>
                        setActiveIndex(Math.min(maxIndex, pageIdx * slidesPerView))
                      }
                      aria-label={`View slide group ${pageIdx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        active
                          ? 'w-8 bg-[#E31B23]'
                          : 'w-2.5 bg-black/20 hover:bg-[#111111]'
                      }`}
                    />
                  );
                })}
              </div>
              <span className="font-mono-num text-xs text-[#777777]">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredProjects.length).padStart(2, '0')}
              </span>
            </div>

            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] text-white text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#E31B23] transition-colors self-start sm:self-auto"
            >
              <span>Explore Full Portfolio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
