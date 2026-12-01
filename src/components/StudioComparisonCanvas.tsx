import React, { useState } from 'react';
import { Check, MoveHorizontal, X } from 'lucide-react';
import { WHY_WORK_WITH_ME } from '../data/defaultCmsData';
import { useCms } from '../context/CmsContext';
import { Reveal } from './Reveal';
import { SelectionHandles, StudioWindowBar } from './StudioArtboard';

const TYPICAL_APPROACH = [
  {
    number: '01',
    title: 'Decoration Without Strategy',
    description: 'Visuals made to fill space without tying back to clear brand goals.',
  },
  {
    number: '02',
    title: 'Template Layouts',
    description: 'Recycled structures that look like every competitor in your sector.',
  },
  {
    number: '03',
    title: 'Disconnected Systems',
    description: 'Website, logo, and social media feel designed by separate teams.',
  },
  {
    number: '04',
    title: 'Slow Hand-Offs',
    description: 'Long chains of account managers before anything ever gets designed.',
  },
  {
    number: '05',
    title: 'Vague Communication',
    description: 'Unclear timelines, scattered feedback threads, and endless revisions.',
  },
];

export function StudioComparisonCanvas() {
  const { settings } = useCms();
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section
      className="bg-[#111111] text-white border-b border-white/10 studio-dark-grid overflow-hidden"
      aria-label="Studio Craft Comparison"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E31B23] mb-3">
                Same Brief · Different Craft
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
                DESIGN WITH PURPOSE.{' '}
                <span className="text-[#E31B23]">CREATIVITY WITH DIRECTION.</span>
              </h2>
            </div>

            {/* Interactive Preset Controls */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span className="text-xs text-white/55 mr-1 hidden sm:inline">
                Compare view:
              </span>
              {[
                { label: 'Typical', value: 82 },
                { label: 'Split 50/50', value: 50 },
                { label: 'With Lekzy', value: 18 },
              ].map((preset) => {
                const isClose = Math.abs(sliderPos - preset.value) < 12;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setSliderPos(preset.value)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                      isClose
                        ? 'bg-[#E31B23] text-white'
                        : 'bg-[#1A1A1A] border border-white/15 text-white/75 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Figma Comparison Window */}
        <div className="border border-white/15 bg-[#161616]">
          <StudioWindowBar
            fileName="why-work-with-lekzy.fig"
            monogram={settings.monogram}
            dark
          />

          {/* Interactive Scrubber Range Bar (Desktop + Mobile) */}
          <div className="px-5 py-3.5 bg-[#1A1A1A] border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-white/70">
              <MoveHorizontal className="w-4 h-4 text-[#E31B23]" />
              <span>Slide to weigh typical design workflow against direct studio execution</span>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-64">
              <span className="font-mono-num text-[11px] text-white/45 shrink-0">Typical</span>
              <input
                type="range"
                min={10}
                max={90}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Compare typical workflow vs Lekzy Graphics workflow"
                className="w-full accent-[#E31B23] cursor-pointer"
              />
              <span className="font-mono-num text-[11px] text-[#E31B23] font-semibold shrink-0">
                Lekzy
              </span>
            </div>
          </div>

          {/* Two Side-by-Side Comparison Artboards */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Frame: Typical Approach (locked / muted when slider emphasizes right) */}
            <div
              className="p-6 md:p-9 border-b lg:border-b-0 lg:border-r border-white/10 transition-opacity duration-200 lg:col-span-6"
              style={{
                opacity: sliderPos < 35 ? 0.48 : 1,
              }}
            >
              <div className="flex items-center justify-between gap-3 pb-4 mb-6 border-b border-white/10">
                <div>
                  <span className="font-mono-num text-[11px] text-white/45 uppercase tracking-[0.14em]">
                    Typical Experience
                  </span>
                  <h3 className="font-display text-lg font-bold text-white/75 mt-0.5">
                    Generic Templates &amp; Handoffs
                  </h3>
                </div>
                <span className="font-mono-num text-[11px] text-white/40 uppercase tracking-[0.14em]">
                  Locked
                </span>
              </div>

              <ul className="space-y-4">
                {TYPICAL_APPROACH.map((item) => (
                  <li
                    key={item.number}
                    className="flex items-start gap-3.5 text-white/55"
                  >
                    <span className="w-6 h-6 mt-0.5 border border-white/15 bg-white/5 flex items-center justify-center shrink-0">
                      <X className="w-3.5 h-3.5 text-white/45" />
                    </span>
                    <div>
                      <p className="font-display text-sm md:text-base font-semibold text-white/75">
                        {item.title}
                      </p>
                      <p className="text-xs md:text-sm text-white/45 mt-0.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Frame: Working With Lekzy (active selection handles) */}
            <div
              className="relative p-6 md:p-9 bg-[#1A1A1A] transition-opacity duration-200 lg:col-span-6"
              style={{
                opacity: sliderPos > 72 ? 0.55 : 1,
              }}
            >
              <SelectionHandles active={sliderPos <= 72} tone="red" />

              <div className="flex items-center justify-between gap-3 pb-4 mb-6 border-b border-white/15">
                <div>
                  <span className="font-mono-num text-[11px] text-[#E31B23] font-semibold uppercase tracking-[0.14em]">
                    {settings.creativeIdentity} Standard
                  </span>
                  <h3 className="font-display text-lg font-bold text-white mt-0.5">
                    Why Brands Work With Me
                  </h3>
                </div>
                <span className="font-mono-num text-[11px] text-[#E31B23] font-semibold uppercase tracking-[0.14em]">
                  Selected
                </span>
              </div>

              <ul className="space-y-4">
                {WHY_WORK_WITH_ME.map((item) => (
                  <li key={item.number} className="flex items-start gap-3.5">
                    <span className="w-6 h-6 mt-0.5 bg-[#E31B23] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono-num text-xs font-semibold text-[#E31B23]">
                          {item.number}
                        </span>
                        <p className="font-display text-sm md:text-base font-bold text-white">
                          {item.title}
                        </p>
                      </div>
                      <p className="text-xs md:text-sm text-white/75 mt-0.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
