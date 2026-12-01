import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/defaultCmsData';
import { SelectionHandles } from './StudioArtboard';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`group relative border transition-colors ${
              isOpen
                ? 'bg-white border-[#E31B23]'
                : 'bg-[#FAFAFA] border-black/10 hover:border-black/30'
            }`}
          >
            <SelectionHandles active={isOpen} tone="red" />

            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-5 md:px-6 py-4 md:py-5 flex items-center justify-between gap-6 text-left cursor-pointer"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono-num text-xs font-semibold text-[#E31B23]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-base md:text-lg font-bold text-[#111111] group-hover:text-[#E31B23] transition-colors">
                  {item.question}
                </span>
              </div>
              <span
                className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center border transition-colors ${
                  isOpen
                    ? 'bg-[#E31B23] border-[#E31B23] text-white'
                    : 'border-black/15 bg-white text-[#111111] group-hover:border-[#E31B23] group-hover:text-[#E31B23]'
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 md:px-6 pb-5 pt-1 pl-12 md:pl-14 pr-12 text-sm md:text-base text-[#555555] leading-relaxed border-t border-black/8">
                    <div className="pt-3">{item.answer}</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
