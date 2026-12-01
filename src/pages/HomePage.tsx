import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Instagram,
  Layers,
  LayoutGrid,
  Megaphone,
  MessageCircle,
  PenTool,
  Sparkles,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { MANAGED_SOCIAL_PAGES } from '../data/defaultCmsData';
import { LineReveal, Reveal } from '../components/Reveal';
import { CmsImage } from '../components/CmsImage';
import {
  MagneticWrapper,
  SelectionHandles,
  StudioWindowBar,
} from '../components/StudioArtboard';
import { WorkShowcaseSlider } from '../components/WorkShowcaseSlider';
import { ServicesDeckSlider } from '../components/ServicesDeckSlider';
import { PinterestShowcaseSlider } from '../components/PinterestShowcaseSlider';
import { StudioComparisonCanvas } from '../components/StudioComparisonCanvas';
import { ProcessChannelSection } from '../components/ProcessChannelSection';
import { TestimonialsSection } from '../components/TestimonialsSection';

function formatHost(url?: string): string {
  if (!url) return '';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function HomePage() {
  usePageSeo('home');
  const { settings, profile, publishedProjects, resolveMediaUrl } = useCms();
  const shouldReduceMotion = useReducedMotion();

  const liveWebsites = publishedProjects.filter(
    (p) => Boolean(p.liveUrl) && !(p.liveUrl ?? '').toLowerCase().includes('instagram.com')
  );
  const portraitResolved = resolveMediaUrl(profile.portraitUrl);
  const isCutoutAvatar = portraitResolved.includes('LAG_Invoice_pp_');
  const [portraitError, setPortraitError] = useState(false);
  const [stampCount, setStampCount] = useState(0);
  const [ctaSpot, setCtaSpot] = useState({ x: 50, y: 50 });

  // Subtle pointer-driven spring parallax for Hero Portrait Stage
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const portraitX = useSpring(pointerX, { stiffness: 120, damping: 22 });
  const portraitY = useSpring(pointerY, { stiffness: 120, damping: 22 });

  useEffect(() => {
    setPortraitError(false);
  }, [portraitResolved]);

  const cleanWhatsapp = (settings.whatsappNumber || '').replace(/[^\d]/g, '');
  const whatsappUrl = cleanWhatsapp
    ? `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
        "Hello Akande, I'd like to discuss a project."
      )}`
    : '';

  const supportingParagraphs = settings.heroSupportingText
    .split('\n\n')
    .map((p) => p.trim())
    .filter(Boolean);

  const renderHighlightedHeadline = () => {
    const words = settings.heroHighlightWords
      .split(',')
      .map((w) => w.trim())
      .filter(Boolean);
    if (words.length === 0) return settings.heroHeadline;

    const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
    const parts = settings.heroHeadline.split(regex);

    return parts.map((part, idx) => {
      const isMatch = words.some((w) => w.toLowerCase() === part.toLowerCase());
      return isMatch ? (
        <span key={idx} className="text-[#E31B23]">
          {part}
        </span>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      );
    });
  };

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx * 18);
    pointerY.set(ny * 12);
  };

  const handleHeroMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const orbitCards = [
    {
      index: '01',
      title: 'Brand Identity',
      subtitle: 'Logos, guidelines & systems',
      to: '/services',
      icon: Layers,
      accent: 'bg-[#E31B23] text-white',
    },
    {
      index: '02',
      title: 'Graphic & Social',
      subtitle: 'Campaigns & marketing art',
      to: '/portfolio',
      icon: Megaphone,
      accent: 'bg-[#111111] text-white',
    },
    {
      index: '03',
      title: 'Web Development',
      subtitle: 'Responsive sites & shops',
      to: '/services',
      icon: Globe,
      accent: 'bg-[#E31B23] text-white',
    },
    {
      index: '04',
      title: 'Product UI/UX',
      subtitle: 'Intuitive interfaces',
      to: '/portfolio',
      icon: LayoutGrid,
      accent: 'bg-[#111111] text-white',
    },
  ];

  const Icon0 = orbitCards[0].icon;
  const Icon1 = orbitCards[1].icon;
  const Icon2 = orbitCards[2].icon;
  const Icon3 = orbitCards[3].icon;

  return (
    <div>
      {/* Section 1: Kinetic Studio Hero (OhhMyDesign Frame & Motion + Red/Black/White Identity) */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative bg-white border-b border-black/10 overflow-hidden studio-dot-grid"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[440px] bg-[radial-gradient(ellipse_at_center_bottom,rgba(244,244,244,0.95)_0%,rgba(255,255,255,0)_74%)]"
        />

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-10 md:pt-14 pb-0">
          {/* Top Centered Studio Frame + Headline */}
          <div className="relative max-w-4xl mx-auto text-center">
            {/* Rotating Studio Seal Stamp (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden xl:flex absolute -right-24 top-4 w-24 h-24 items-center justify-center"
            >
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full text-[#111111] animate-spin-slow"
              >
                <defs>
                  <path
                    id="hero-stamp-circle"
                    d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                  />
                </defs>
                <text
                  fill="currentColor"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="2.8"
                  className="uppercase"
                >
                  <textPath href="#hero-stamp-circle">
                    {settings.creativeIdentity} · LAGOS NIGERIA ·
                  </textPath>
                </text>
              </svg>
              <span className="absolute text-[#E31B23] text-xl leading-none font-bold">✦</span>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#E31B23] mb-4">
              <span>{settings.heroLabel}</span>
              <span aria-hidden="true" className="text-black/30">·</span>
              <span className="text-[#111111]">{settings.creativeIdentity}</span>
            </div>

            {/* Selection-Handled Kinetic Headline */}
            <div className="relative inline-block px-3 sm:px-6 py-3 sm:py-4 border border-black/15 bg-white/85 backdrop-blur-xs">
              <SelectionHandles active tone="red" />
              <LineReveal delay={0.04}>
                <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.06] text-[#111111] text-balance">
                  {renderHighlightedHeadline()}
                </h1>
              </LineReveal>
            </div>

            <Reveal delay={0.12}>
              <p className="mt-6 text-sm sm:text-base md:text-lg text-[#555555] leading-relaxed max-w-2xl mx-auto">
                {supportingParagraphs[0] || settings.heroSupportingText}
              </p>
            </Reveal>

            {/* Centered Magnetic Dual CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <MagneticWrapper>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#111111] text-white text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#E31B23] transition-colors whitespace-nowrap shrink-0 group"
                >
                  <span>See the Work</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </MagneticWrapper>

              <MagneticWrapper>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white border border-black/20 text-[#111111] text-xs font-semibold tracking-[0.14em] uppercase hover:border-[#E31B23] hover:text-[#E31B23] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-[#E31B23]" />
                    <span>Let&apos;s Talk</span>
                    <ArrowUpRight className="w-4 h-4 text-[#E31B23]" />
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white border border-black/20 text-[#111111] text-xs font-semibold tracking-[0.14em] uppercase hover:border-[#E31B23] hover:text-[#E31B23] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Let&apos;s Work Together</span>
                    <ArrowUpRight className="w-4 h-4 text-[#E31B23]" />
                  </Link>
                )}
              </MagneticWrapper>
            </div>
          </div>

          {/* Interactive Centerpiece Portrait & Floating Discipline Artboards */}
          <div className="relative mt-10 md:mt-12 min-h-[380px] sm:min-h-[440px] lg:min-h-[470px] flex flex-col justify-end">
            {/* Subtle Connecting Arcs */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 420"
              fill="none"
              className="hidden lg:block pointer-events-none absolute inset-x-0 top-0 w-full h-[380px] text-black/15"
            >
              <path d="M 145 70 Q 320 280 510 245" stroke="currentColor" strokeWidth="1.25" />
              <path d="M 1055 95 Q 880 285 690 245" stroke="currentColor" strokeWidth="1.25" />
            </svg>

            {/* Left Tilted Artboard Card */}
            <Link
              to="/process"
              className="group hidden lg:block absolute left-2 xl:left-6 -top-8 w-60 bg-white border border-black/15 rounded-2xl p-5 shadow-[0_14px_34px_rgba(17,17,17,0.07)] -rotate-6 hover:rotate-0 hover:border-[#E31B23] transition-all duration-300 z-10"
            >
              <SelectionHandles tone="red" />
              <div className="w-8 h-8 rounded-lg bg-[#111111] text-white flex items-center justify-center mb-3">
                <PenTool className="w-4 h-4" />
              </div>
              <p className="font-display text-base font-bold text-[#111111] leading-snug">
                Turn ideas into purpose.
              </p>
              <p className="mt-1.5 text-xs text-[#777777] leading-relaxed">
                Strategy, design and web solutions built to communicate clearly.
              </p>
            </Link>

            {/* Right Tilted Artboard Card */}
            <Link
              to="/services"
              className="group hidden lg:block absolute right-2 xl:right-6 -top-4 w-60 bg-white border border-black/15 rounded-2xl p-5 shadow-[0_14px_34px_rgba(17,17,17,0.07)] rotate-6 hover:rotate-0 hover:border-[#E31B23] transition-all duration-300 z-10"
            >
              <SelectionHandles tone="red" />
              <div className="flex items-center justify-between mb-3">
                <span className="font-display text-xs font-extrabold tracking-tight text-[#111111] px-2.5 py-1 rounded-md bg-[#F4F4F4] border border-black/10">
                  {settings.monogram}
                </span>
                <span className="w-7 h-7 rounded-lg bg-[#E31B23] text-white flex items-center justify-center">
                  <Globe className="w-3.5 h-3.5" />
                </span>
              </div>
              <p className="font-display text-base font-bold text-[#111111] leading-snug">
                Brands, anywhere, anytime.
              </p>
              <p className="mt-1.5 text-xs text-[#777777] leading-relaxed">
                Remote collaboration across the UK, Europe, Africa and worldwide.
              </p>
            </Link>

            {/* Centerpiece Parallax Portrait + 4 Floating Discipline Chips */}
            <div className="relative mx-auto w-full max-w-4xl flex flex-col items-center justify-end">
              <Link
                to={orbitCards[0].to}
                className="group hidden md:block absolute left-6 lg:left-16 top-10 lg:top-8 z-20 w-52 bg-white/95 backdrop-blur-md border border-black/12 rounded-xl p-3.5 shadow-[0_12px_30px_rgba(17,17,17,0.08)] hover:border-[#E31B23] transition-colors animate-float-slow"
              >
                <SelectionHandles tone="red" />
                <div className="flex items-center gap-2.5 mb-1">
                  <span
                    className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${orbitCards[0].accent}`}
                  >
                    <Icon0 className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-display text-sm font-bold text-[#111111] truncate">
                    {orbitCards[0].title}
                  </span>
                </div>
                <p className="text-[11px] text-[#777777]">{orbitCards[0].subtitle}</p>
              </Link>

              <Link
                to={orbitCards[1].to}
                className="group hidden md:block absolute left-0 lg:left-4 bottom-20 lg:bottom-24 z-20 w-52 bg-white/95 backdrop-blur-md border border-black/12 rounded-xl p-3.5 shadow-[0_12px_30px_rgba(17,17,17,0.08)] hover:border-[#E31B23] transition-colors animate-float-delayed"
              >
                <SelectionHandles tone="red" />
                <div className="flex items-center gap-2.5 mb-1">
                  <span
                    className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${orbitCards[1].accent}`}
                  >
                    <Icon1 className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-display text-sm font-bold text-[#111111] truncate">
                    {orbitCards[1].title}
                  </span>
                </div>
                <p className="text-[11px] text-[#777777]">{orbitCards[1].subtitle}</p>
              </Link>

              <Link
                to={orbitCards[2].to}
                className="group hidden md:block absolute right-6 lg:right-16 top-12 lg:top-10 z-20 w-52 bg-white/95 backdrop-blur-md border border-black/12 rounded-xl p-3.5 shadow-[0_12px_30px_rgba(17,17,17,0.08)] hover:border-[#E31B23] transition-colors animate-float-delayed"
              >
                <SelectionHandles tone="red" />
                <div className="flex items-center gap-2.5 mb-1">
                  <span
                    className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${orbitCards[2].accent}`}
                  >
                    <Icon2 className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-display text-sm font-bold text-[#111111] truncate">
                    {orbitCards[2].title}
                  </span>
                </div>
                <p className="text-[11px] text-[#777777]">{orbitCards[2].subtitle}</p>
              </Link>

              <Link
                to={orbitCards[3].to}
                className="group hidden md:block absolute right-0 lg:right-4 bottom-16 lg:bottom-20 z-20 w-52 bg-white/95 backdrop-blur-md border border-black/12 rounded-xl p-3.5 shadow-[0_12px_30px_rgba(17,17,17,0.08)] hover:border-[#E31B23] transition-colors animate-float-slow"
              >
                <SelectionHandles tone="red" />
                <div className="flex items-center gap-2.5 mb-1">
                  <span
                    className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${orbitCards[3].accent}`}
                  >
                    <Icon3 className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-display text-sm font-bold text-[#111111] truncate">
                    {orbitCards[3].title}
                  </span>
                </div>
                <p className="text-[11px] text-[#777777]">{orbitCards[3].subtitle}</p>
              </Link>

              {/* Centerpiece Parallax Portrait Frame */}
              {portraitResolved && !portraitError ? (
                <motion.div
                  style={shouldReduceMotion ? undefined : { x: portraitX, y: portraitY }}
                  className={`relative z-10 w-72 sm:w-80 md:w-[385px] h-[340px] sm:h-[385px] md:h-[420px] flex items-end justify-center ${
                    isCutoutAvatar ? 'pt-4' : ''
                  }`}
                >
                  <img
                    src={portraitResolved}
                    alt={`${profile.fullName} — ${profile.professionalTitle}`}
                    loading="eager"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className={
                      isCutoutAvatar
                        ? 'w-full h-full object-contain object-bottom animate-portrait-breathe drop-shadow-[0_18px_36px_rgba(17,17,17,0.18)]'
                        : 'w-full h-full object-cover object-top rounded-t-3xl border-x border-t border-black/10'
                    }
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white/80 via-white/20 to-transparent"
                  />
                </motion.div>
              ) : (
                <div className="relative z-10 w-72 sm:w-80 h-80 bg-[#111111] text-white flex flex-col items-center justify-center border border-black/15 rounded-t-3xl">
                  <span className="font-display text-5xl font-extrabold">{settings.monogram}</span>
                  <span className="mt-2 text-xs tracking-[0.2em] uppercase text-[#E31B23]">
                    {settings.creativeIdentity}
                  </span>
                </div>
              )}
            </div>

            {/* Bottom Corner Coordinates (Desktop — OhhMyDesign Signature) */}
            <div className="hidden lg:block absolute left-0 bottom-8 max-w-[230px]">
              <div className="w-6 h-px bg-[#E31B23] mb-3" />
              <p className="text-xs font-semibold text-[#111111]">{settings.heroLocationText}</p>
              <p className="text-xs text-[#777777] mt-1 leading-relaxed">
                {settings.heroAvailabilityRemote}
              </p>
            </div>

            <div className="hidden lg:block absolute right-0 bottom-8 text-right max-w-[230px]">
              <span className="inline-block text-[#E31B23] text-base leading-none mb-2">✦</span>
              <p className="text-xs font-semibold text-[#111111]">{settings.creativeIdentity}</p>
              <p className="text-xs text-[#777777] mt-1 leading-relaxed">
                {settings.heroAvailabilityTypes}
              </p>
            </div>
          </div>

          {/* Mobile/Tablet Discipline Cards & Corner Summary */}
          <div className="lg:hidden py-8 border-t border-black/10 space-y-6">
            <div className="grid grid-cols-2 gap-3 md:hidden">
              {orbitCards.map((card) => (
                <Link
                  key={card.index}
                  to={card.to}
                  className="bg-white border border-black/10 p-4"
                >
                  <p className="font-mono-num text-[11px] font-semibold text-[#E31B23] mb-1">
                    {card.index}
                  </p>
                  <p className="font-display text-sm font-bold text-[#111111]">{card.title}</p>
                  <p className="text-[11px] text-[#777777] mt-0.5">{card.subtitle}</p>
                </Link>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E31B23] mb-1">
                  Location
                </p>
                <p className="text-sm font-semibold text-[#111111]">{settings.heroLocationText}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E31B23] mb-1">
                  Remote Readiness
                </p>
                <p className="text-sm font-semibold text-[#111111]">
                  {settings.heroAvailabilityRemote}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E31B23] mb-1">
                  Availability
                </p>
                <p className="text-sm font-semibold text-[#111111]">
                  {settings.heroAvailabilityTypes}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Kinetic Obsidian Studio Marquee */}
      <div className="bg-[#111111] text-white py-3.5 overflow-hidden border-b border-white/10">
        <div className="animate-marquee text-xs font-semibold tracking-[0.2em] uppercase">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              <span>Product Design</span>
              <span className="text-[#E31B23]">/</span>
              <span>Brand Identity</span>
              <span className="text-[#E31B23]">/</span>
              <span>Graphic &amp; Social Media Design</span>
              <span className="text-[#E31B23]">/</span>
              <span>Website Design &amp; Development</span>
              <span className="text-[#E31B23]">/</span>
              <span>{settings.creativeIdentity}</span>
              <span className="text-[#E31B23]">/</span>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Horizontal Kinetic Work Slider (OhhMyDesign .omw rhythm right below Hero) */}
      <WorkShowcaseSlider />

      {/* Section 4: About Statement Bento Canvas + Studio Stats + Live Index */}
      <section className="bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
          {/* Interactive Statement Studio Frame */}
          <Reveal>
            <div className="relative border border-black/15 bg-white">
              <SelectionHandles active tone="red" />
              <StudioWindowBar
                fileName="statement.txt · lekzy-graphics"
                monogram={settings.monogram}
              />

              <div className="p-7 sm:p-10 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E31B23] mb-4">
                      A Little About Me
                    </p>
                    <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight leading-[1.08] text-[#111111]">
                      CREATIVE THINKING. STRATEGIC DESIGN.{' '}
                      <span className="text-[#E31B23]">DIGITAL SOLUTIONS.</span>
                    </h2>
                  </div>

                  <div>
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-[#111111] text-[#111111] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#111111] hover:text-white transition-colors"
                    >
                      <span>More About Me</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-[#555555] leading-relaxed">
                  <p>
                    I am a designer who enjoys turning complex ideas into simple, functional and
                    visually engaging experiences.
                  </p>
                  <p>
                    My work sits at the intersection of creativity, technology and communication.
                    From developing brand identities and creating marketing materials to designing
                    websites and digital interfaces, I approach every project with the goal of
                    creating something purposeful and impactful.
                  </p>
                  <p>
                    Over the years, I have worked with different clients, businesses and
                    organisations across various industries, helping them communicate their ideas,
                    establish stronger brand identities and build a better digital presence.
                  </p>
                  <p className="text-[#111111] font-semibold">
                    I believe great design goes beyond aesthetics. It is about understanding
                    people, identifying problems and creating solutions that make a difference.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editable Statistics Strip */}
          {settings.statsItems && settings.statsItems.length > 0 && (
            <div className="mt-12 pt-10 border-t border-black/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {settings.statsItems.map((stat, idx) => (
                <div key={`${stat.label}-${idx}`}>
                  <p className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-[#111111]">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs md:text-sm text-[#777777]">{stat.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Live Websites & Managed Social Directory */}
          <div className="mt-14 pt-12 border-t border-black/10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#E31B23] mb-4">
                <Globe className="w-3.5 h-3.5" />
                <span>Websites Built &amp; Live</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {liveWebsites.map((site) => (
                  <a
                    key={site.id}
                    href={site.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex items-center justify-between gap-3 p-3.5 bg-[#F4F4F4] border border-black/10 hover:bg-[#111111] hover:text-white transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-20 aspect-[16/10] shrink-0 overflow-hidden bg-[#111111] border border-black/10 group-hover:border-white/15">
                        <CmsImage
                          src={site.coverImageUrl}
                          alt={`${site.title} website preview`}
                          className="w-full h-full object-cover object-top"
                          fallback={
                            <div className="w-full h-full flex items-center justify-center text-[10px] font-mono-num text-white/70">
                              WEB
                            </div>
                          }
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold truncate">{site.title}</p>
                        <p className="text-[11px] text-[#777777] group-hover:text-white/75 truncate">
                          {formatHost(site.liveUrl)}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#E31B23] group-hover:text-white shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#E31B23] mb-4">
                <Instagram className="w-3.5 h-3.5" />
                <span>Social Media Pages Managed</span>
              </div>
              <div className="border border-black/10 divide-y divide-black/10 bg-white">
                {MANAGED_SOCIAL_PAGES.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-[#111111] hover:text-white transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold truncate">{channel.name}</p>
                      <p className="font-mono-num text-[11px] text-[#777777] group-hover:text-white/75 truncate">
                        {channel.platform} · {channel.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#E31B23] group-hover:text-white shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Interactive Services Horizontal Deck Slider */}
      <ServicesDeckSlider />

      {/* Section 6: Pinterest Live Graphic Designs Slideshow */}
      <PinterestShowcaseSlider pinterestUrl={settings.pinterestUrl} surface="white" />

      {/* Section 7: Same Brief. Different Craft Comparison Canvas */}
      <StudioComparisonCanvas />

      {/* Section 8: Interactive Project Process Channel */}
      <ProcessChannelSection />

      {/* Section 9: Client Testimonials (shown automatically when published in CMS) */}
      <TestimonialsSection />

      {/* Section 10: Interactive Kinetic Final CTA */}
      <section
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setCtaSpot({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
          });
        }}
        className="relative bg-[#111111] text-white overflow-hidden"
      >
        {/* Subtle cursor-reactive studio red ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at ${ctaSpot.x}% ${ctaSpot.y}%, rgba(227, 27, 35, 0.16), transparent 65%)`,
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E31B23] mb-4">
                  Next Step
                </p>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.08]">
                  HAVE AN IDEA?{' '}
                  <span className="text-[#E31B23]">LET&apos;S BRING IT TO LIFE.</span>
                </h2>
                <div className="mt-6 space-y-3 text-base text-white/75 max-w-2xl leading-relaxed">
                  <p>
                    Whether you&apos;re building a new brand, improving your digital presence or
                    looking for a creative partner to support your next project, I&apos;d love to
                    hear from you.
                  </p>
                  <p>
                    Let&apos;s discuss your ideas and explore how we can create something
                    meaningful together.
                  </p>
                </div>

                {/* Playful OhhMyDesign-style Creative Sign-off Interaction */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setStampCount((c) => c + 1)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 text-xs font-medium text-white/80 hover:border-[#E31B23] hover:text-white transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#E31B23]" />
                    <span>
                      {stampCount === 0
                        ? 'Tap for a studio high-five'
                        : `Studio appreciation ×${stampCount} — ready when you are`}
                    </span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
                <MagneticWrapper>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#E31B23] text-white text-xs font-semibold tracking-[0.16em] uppercase hover:bg-white hover:text-[#111111] transition-colors whitespace-nowrap"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </MagneticWrapper>

                {whatsappUrl ? (
                  <MagneticWrapper>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full border border-white/25 text-white text-xs font-semibold tracking-[0.16em] uppercase hover:border-white transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#E31B23]" />
                      <span>WhatsApp Direct</span>
                    </a>
                  </MagneticWrapper>
                ) : (
                  <MagneticWrapper>
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full border border-white/25 text-white text-xs font-semibold tracking-[0.16em] uppercase hover:border-white transition-colors whitespace-nowrap"
                    >
                      <span>Contact Me</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </MagneticWrapper>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
