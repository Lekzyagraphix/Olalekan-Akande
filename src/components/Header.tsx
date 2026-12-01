import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { CmsImage } from './CmsImage';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const { settings, profile, resolveMediaUrl } = useCms();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const logoResolved = resolveMediaUrl(settings.logoUrl);
  const cleanWhatsapp = (settings.whatsappNumber || '').replace(/[^\d]/g, '');
  const whatsappUrl = cleanWhatsapp
    ? `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
        "Hello Akande, I'd like to discuss a project."
      )}`
    : '';

  return (
    <>
      {settings.announcementEnabled && settings.announcementText && (
        <div className="bg-[#111111] text-white border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-1.5 flex items-center justify-center text-center gap-3">
            <Link
              to="/contact"
              className="text-[11px] font-medium tracking-[0.14em] uppercase text-white/90 hover:text-[#E31B23] transition-colors truncate"
            >
              {settings.announcementText}
            </Link>
          </div>
        </div>
      )}

      {/* Floating Dock Sticky Navigation */}
      <div
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled ? 'px-3 sm:px-6 pt-2.5 pb-1' : 'px-0 pt-0 pb-0'
        }`}
      >
        {/* Scroll Progress Hairline */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-[2px] bg-[#E31B23] origin-left z-50 pointer-events-none"
          />
        )}

        <header
          className={`mx-auto transition-all duration-300 ${
            isScrolled
              ? 'max-w-6xl rounded-full bg-white/92 backdrop-blur-md border border-black/12 shadow-[0_14px_38px_rgba(17,17,17,0.09)] px-4 sm:px-6 h-14 md:h-16'
              : 'max-w-none bg-white/95 backdrop-blur-sm border-b border-black/10 px-6 md:px-10 h-16 md:h-20'
          }`}
        >
          <div className="max-w-7xl mx-auto h-full flex items-center justify-between gap-6">
            {/* Zone 1: Single-line Brand Wordmark */}
            <Link
              to="/"
              className="font-display text-sm sm:text-base md:text-lg font-extrabold tracking-tight text-[#111111] whitespace-nowrap shrink-0 flex items-center gap-2.5"
            >
              {logoResolved ? (
                <CmsImage
                  src={settings.logoUrl}
                  alt={settings.brandName}
                  loading="eager"
                  className="h-7 md:h-8 w-auto object-contain"
                />
              ) : (
                <span>
                  {settings.brandName}
                  <span className="text-[#E31B23]">.</span>
                </span>
              )}
            </Link>

            {/* Zone 2: Clean Sliding Pill Nav Links (Desktop) */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-1.5 text-sm font-medium bg-[#F4F4F4]/90 border border-black/8 rounded-full p-1"
            >
              {NAV_ITEMS.map((item) => {
                const active =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors ${
                      active ? 'text-white' : 'text-[#111111] hover:text-[#E31B23]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="header-active-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#111111] -z-0"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action + Mobile Trigger */}
            <div className="flex items-center gap-2.5 shrink-0">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Let's Talk on WhatsApp (${settings.whatsappNumber})`}
                  className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E31B23] text-white text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0 group"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <Link
                  to="/contact"
                  className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E31B23] text-white text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#111111] transition-colors whitespace-nowrap shrink-0 group"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              )}

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center border border-black/15 text-[#111111] hover:border-[#E31B23] hover:text-[#E31B23] transition-colors cursor-pointer"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-16 z-30 bg-[#111111] text-white lg:hidden overflow-y-auto"
          >
            <div className="px-6 py-10 flex flex-col justify-between min-h-[calc(100vh-4rem)]">
              <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
                {[
                  ...NAV_ITEMS,
                  { to: '/process', label: 'Process' },
                  { to: '/experience', label: 'Experience' },
                ].map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.3 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `py-4 flex items-center justify-between font-display text-2xl font-bold tracking-tight transition-colors ${
                          isActive ? 'text-[#E31B23]' : 'text-white hover:text-[#E31B23]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-num text-xs text-white/40">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div className="pt-8 border-t border-white/10 space-y-4">
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-6 rounded-full bg-[#E31B23] text-white text-xs font-semibold tracking-[0.16em] uppercase flex items-center justify-center gap-2 hover:bg-white hover:text-[#111111] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Let&apos;s Talk on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="w-full py-4 px-6 rounded-full bg-[#E31B23] text-white text-xs font-semibold tracking-[0.16em] uppercase flex items-center justify-center gap-2 hover:bg-white hover:text-[#111111] transition-colors"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                )}
                <p className="text-xs text-white/55 text-center">
                  {settings.creativeIdentity} · {profile.location} · Remote Worldwide
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
