import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { FULL_PROCESS_STAGES, PROCESS_PREVIEW_STEPS } from '../data/defaultCmsData';
import { useCms } from '../context/CmsContext';
import { Reveal } from './Reveal';
import { SelectionHandles, StudioWindowBar } from './StudioArtboard';

export function ProcessChannelSection() {
  const { settings } = useCms();
  const [activeStep, setActiveStep] = useState(0);

  const stepSummary = PROCESS_PREVIEW_STEPS[activeStep];
  const fullStage = FULL_PROCESS_STAGES[activeStep];

  return (
    <section
      className="bg-white border-b border-black/10"
      aria-label="Creative Collaboration Workflow"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E31B23] mb-3">
                Creative Process
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#111111]">
                ONE CLEAR THREAD.{' '}
                <span className="text-[#E31B23]">BETTER RESULTS.</span>
              </h2>
            </div>

            <Link
              to="/process"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#111111] text-[#111111] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#111111] hover:text-white transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Full Process</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        {/* Interactive Step Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
          {PROCESS_PREVIEW_STEPS.map((step, idx) => {
            const isActive = idx === activeStep;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`relative text-left p-4 border transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#111111] text-white'
                    : 'bg-[#FAFAFA] border-black/10 text-[#111111] hover:border-[#E31B23]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="process-step-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-[#111111] -z-0"
                  />
                )}
                <div className="relative z-10">
                  <span className="font-mono-num text-xs font-bold text-[#E31B23] block mb-1">
                    {step.number}
                  </span>
                  <span className="font-display text-sm md:text-base font-bold block">
                    {step.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Thread Panel */}
        <div className="relative border border-black/15 bg-white">
          <SelectionHandles active tone="red" />
          <StudioWindowBar
            fileName={`project-channel · stage-${stepSummary.number}.fig`}
            monogram={settings.monogram}
          />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={stepSummary.number}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono-num font-semibold text-[#E31B23]">
                  <span>STAGE {fullStage.number} OF 05</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#777777]">{stepSummary.title}</span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-[#111111]">
                  {fullStage.title}
                </h3>
                <p className="text-sm md:text-base text-[#555555] leading-relaxed max-w-2xl">
                  {fullStage.description}
                </p>
              </div>

              <div className="lg:col-span-5 bg-[#F4F4F4] border border-black/10 p-6 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#777777] mb-1.5">
                    Stage Deliverable
                  </p>
                  <p className="font-display text-base md:text-lg font-bold text-[#111111]">
                    {fullStage.deliverable}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/10 flex items-center justify-between gap-3">
                  <span className="text-xs text-[#777777]">
                    Next: {PROCESS_PREVIEW_STEPS[(activeStep + 1) % 5].title}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveStep((prev) => (prev + 1) % 5)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#E31B23] hover:text-[#111111] transition-colors cursor-pointer"
                  >
                    <span>Next Stage</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
