import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  Layers,
  LayoutGrid,
  Megaphone,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { CmsImage } from './CmsImage';
import { Reveal } from './Reveal';
import { SelectionHandles, StudioWindowBar } from './StudioArtboard';

const SERVICE_ICONS = [Layers, Megaphone, Globe, LayoutGrid];

export function ServicesDeckSlider() {
  const { publishedServices, resolveMediaUrl, settings } = useCms();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  if (publishedServices.length === 0) return null;

  const safeIdx = Math.min(activeIndex, publishedServices.length - 1);
  const activeService = publishedServices[safeIdx];
  const IconComp = SERVICE_ICONS[safeIdx % SERVICE_ICONS.length];
  const resolvedImage = resolveMediaUrl(activeService.imageUrl);

  const selectIndex = (nextIdx: number) => {
    const normalized =
      (nextIdx + publishedServices.length) % publishedServices.length;
    setDirection(nextIdx >= safeIdx ? 1 : -1);
    setActiveIndex(normalized);
  };

  return (
    <section
      id="services-deck"
      className="bg-[#F4F4F4] border-b border-black/10 overflow-hidden"
      aria-label="Creative Services Interactive Deck"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#E31B23] mb-3">
                <span>What I Build</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#111111]">4 Core Disciplines</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#111111]">
                FOUR DISCIPLINES.{' '}
                <span className="text-[#E31B23]">ONE STUDIO WORKFLOW.</span>
              </h2>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => selectIndex(safeIdx - 1)}
                aria-label="Previous service"
                className="w-11 h-11 rounded-full border border-black/15 bg-white text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => selectIndex(safeIdx + 1)}
                aria-label="Next service"
                className="w-11 h-11 rounded-full border border-black/15 bg-white text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <Link
                to="/services"
                className="h-11 px-6 rounded-full bg-[#111111] text-white text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 hover:bg-[#E31B23] transition-colors whitespace-nowrap shrink-0"
              >
                <span>All Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Interactive Tab Rail */}
        <div
          role="tablist"
          aria-label="Select a creative discipline"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
        >
          {publishedServices.map((service, idx) => {
            const isSelected = idx === safeIdx;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectIndex(idx)}
                className={`relative text-left p-4 md:p-5 border transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#111111] text-white'
                    : 'bg-white border-black/10 text-[#111111] hover:border-[#E31B23]'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="services-active-card"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 bg-[#111111] -z-0"
                  />
                )}
                <div className="relative z-10 flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`font-mono-num text-xs font-bold ${
                      isSelected ? 'text-[#E31B23]' : 'text-[#E31B23]'
                    }`}
                  >
                    {service.number}
                  </span>
                  <span
                    className={`text-[10px] font-semibold tracking-[0.14em] uppercase ${
                      isSelected ? 'text-white/60' : 'text-[#777777]'
                    }`}
                  >
                    {service.category}
                  </span>
                </div>
                <p className="relative z-10 font-display text-sm md:text-base font-bold leading-snug truncate">
                  {service.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Sliding Service Artboard Canvas */}
        <div className="relative bg-white border border-black/15">
          <SelectionHandles active tone="red" />
          <StudioWindowBar
            fileName={`service-${activeService.number}-${activeService.id}.fig`}
            monogram={settings.monogram}
          />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, x: direction > 0 ? 28 : -28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -28 : 28 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 p-7 md:p-11 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r border-black/10">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="w-10 h-10 bg-[#E31B23] text-white flex items-center justify-center shrink-0">
                      <IconComp className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-mono-num text-xs font-bold text-[#E31B23]">
                        DISCIPLINE {activeService.number}
                      </p>
                      <p className="text-xs font-semibold text-[#777777] uppercase tracking-[0.12em]">
                        {activeService.category}
                      </p>
                    </div>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111] leading-[1.12]">
                    {activeService.headline || activeService.title}
                  </h3>

                  <p className="mt-4 text-sm md:text-base text-[#555555] leading-relaxed">
                    {activeService.description?.split('\n\n')[0] ||
                      activeService.shortDescription}
                  </p>

                  {activeService.idealFor && (
                    <p className="mt-5 pt-5 border-t border-black/10 text-xs md:text-sm font-medium text-[#111111]">
                      {activeService.idealFor}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E31B23] text-white text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#111111] transition-colors whitespace-nowrap"
                  >
                    <span>Book This Scope</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-black/15 text-[#111111] text-xs font-semibold tracking-[0.14em] uppercase hover:border-[#111111] transition-colors whitespace-nowrap"
                  >
                    <span>Full Specifications</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Interactive Canvas Preview */}
              <div className="lg:col-span-6 p-7 md:p-11 bg-[#FAFAFA] studio-dot-grid flex flex-col justify-between gap-6">
                {resolvedImage ? (
                  <div className="aspect-[16/10] bg-[#111111] border border-black/10 overflow-hidden">
                    <CmsImage
                      src={activeService.imageUrl}
                      alt={activeService.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="bg-white border border-black/10 p-6 md:p-7">
                    <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-black/10">
                      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#111111]">
                        Deliverables &amp; Scope Included
                      </span>
                      <span className="font-mono-num text-xs text-[#E31B23] font-semibold">
                        {String(activeService.deliverables.length).padStart(2, '0')} items
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                      {activeService.deliverables.slice(0, 8).map((item, i) => (
                        <div
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#111111]"
                        >
                          <span className="font-mono-num text-[11px] font-semibold text-[#E31B23] mt-0.5 shrink-0">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-[#777777] pt-2">
                  <span>Remote &amp; Direct Collaboration</span>
                  <span className="font-mono-num text-[#111111] font-semibold">
                    Slide {String(safeIdx + 1).padStart(2, '0')} /{' '}
                    {String(publishedServices.length).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
