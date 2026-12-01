import React from 'react';
import { LineReveal, Reveal } from './Reveal';

interface PageHeadingProps {
  label: string;
  headline: string;
  highlightWord?: string;
  description?: string;
  dark?: boolean;
}

export function PageHeading({
  label,
  headline,
  highlightWord,
  description,
  dark = false,
}: PageHeadingProps) {
  const renderHeadline = () => {
    if (!highlightWord) return headline;
    const upperTarget = highlightWord.toUpperCase();
    const parts = headline.split(new RegExp(`(${highlightWord})`, 'i'));
    return parts.map((part, idx) =>
      part.toUpperCase() === upperTarget ? (
        <span key={idx} className="text-[#E31B23]">
          {part}
        </span>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );
  };

  return (
    <section
      className={`border-b ${
        dark
          ? 'bg-[#111111] text-white border-white/10 studio-dark-grid'
          : 'bg-white text-[#111111] border-black/10 studio-dot-grid'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-14 md:pt-22 md:pb-20">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E31B23] mb-5">
            {label}
          </p>
        </Reveal>
        <LineReveal delay={0.05}>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] max-w-4xl">
            {renderHeadline()}
          </h1>
        </LineReveal>
        {description && (
          <Reveal delay={0.12}>
            <div
              className={`mt-7 max-w-2xl text-base md:text-lg leading-relaxed space-y-4 ${
                dark ? 'text-white/75' : 'text-[#555555]'
              }`}
            >
              {description.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
