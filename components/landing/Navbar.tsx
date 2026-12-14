'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MobileNavbarThemeDial } from './RadialThemeDial';
import { navigateWithBrush } from './BrushPageTransition';

const NAV_ROUTES = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#legacy' },
  { label: 'Chapters', href: '#chapters' },
  { label: 'Events', href: '#events' },
  { label: 'Activities', href: '#activities' },
  { label: 'Team', href: '#team' },
  { label: 'NISBits', href: '#nisbits' },
  { label: 'Media', href: '#media' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Triggered by landing page after intro ends
    const handler = () => setVisible(true);
    window.addEventListener('nisb:landingReady', handler);

    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('nisb:landingReady', handler);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label?: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigateWithBrush(href, label);
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-4 inset-x-0 mx-auto z-[999] w-[92%] max-w-[92rem] transition-all duration-700 ${visible ? 'translate-y-0 opacity-100' : '-translate-y-24 opacity-0'
          }`}
      >
        <div
          className={`relative flex items-center justify-between px-5 md:px-8 py-3 rounded-full border transition-all duration-300 backdrop-blur-2xl shadow-2xl ${scrolled
            ? 'bg-[#030914]/90 border-[var(--accent)]/40 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'bg-black/60 border-white/15'
            }`}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2.5 group/logo shrink-0"
            aria-label="NISB Home"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-[var(--accent)]/50 group-hover/logo:scale-105 transition-transform bg-transparent flex items-center justify-center">
              <img
                src="/icon.png"
                alt="NISB Logo"
                className="w-full h-full object-cover rounded-full scale-[1.25]"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-black tracking-tight font-display text-white group-hover/logo:text-[var(--accent)] transition-colors leading-none">
                NISB<span className="text-[var(--accent)]"></span>
              </span>
              <span className="text-[9px] font-mono text-white/50 tracking-widest uppercase">NIE MYSURU</span>
            </div>
          </a>

          {/* ── MOBILE THEME ICON: EXACTLY IN THE MIDDLE OF THE NAVBAR ── */}
          <div className="lg:hidden flex items-center justify-center mx-auto">
            <MobileNavbarThemeDial />
          </div>

          {/* Desktop Links (Visible lg+) */}
          <nav className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            {NAV_ROUTES.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => handleNavClick(e, href, label)}
                className="kinetic-roll-link px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase text-white/80 hover:bg-white/10 transition-colors"
              >
                <span className="kinetic-roll-mask">
                  <span className="kinetic-roll-track">
                    <span>{label}</span>
                    <span aria-hidden="true" className="kinetic-roll-clone">
                      {label}
                    </span>
                  </span>
                </span>
              </a>
            ))}
          </nav>

          {/* Right Action Bar (CTA & Mobile Drawer Toggle) */}
          <div className="flex items-center gap-2.5">
            {/* Membership CTA Button */}
            <a
              href="https://tinyurl.com/MEMBERSHIPDRIVE26"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 text-xs font-mono font-extrabold uppercase tracking-wider text-[var(--void)] bg-[var(--accent)] px-5 py-2 rounded-full hover:scale-105 transition-all shadow-lg hover:shadow-[0_0_20px_var(--accent-glow)]"
            >
              <span>Join NISB</span>
              <span className="text-sm">↗</span>
            </a>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              className="lg:hidden w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-all"
            >
              <span className="text-lg font-mono leading-none">
                {mobileMenuOpen ? '✕' : '☰'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop Overlay (no backdrop-blur for 60fps mobile opening) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-[997] bg-black/80 lg:hidden"
            />

            {/* Fast GPU-Only Floating Drawer Card */}
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-20 inset-x-0 mx-auto z-[998] w-[92%] max-w-md rounded-2xl bg-[#050b16]/98 border border-[var(--accent)]/40 p-5 sm:p-6 shadow-2xl lg:hidden flex flex-col gap-4 overflow-hidden will-change-transform"
            >
              {/* Static Top Accent Hairline */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent" />

              {/* Header Info Bar */}
              <div className="flex items-center justify-between px-1 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                  <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-white font-extrabold">
                    NISB <span className="text-[var(--accent)]">INDEX</span>
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent)]/15 border border-[var(--accent)]/30 text-[9px] font-mono text-[var(--accent)] font-bold">
                  NIE MYSURU
                </span>
              </div>

              {/* Navigation Link Cards (Zero nested motion lag) */}
              <div className="grid grid-cols-2 gap-2.5">
                {NAV_ROUTES.map(({ label, href }, idx) => (
                  <a
                    key={label}
                    href={href}
                    onClick={(e) => handleNavClick(e, href, label)}
                    className={`group relative p-3 rounded-xl bg-white/[0.04] active:bg-[var(--accent)]/20 border border-white/10 hover:border-[var(--accent)]/70 text-white transition-colors duration-150 flex items-center justify-between ${
                      NAV_ROUTES.length % 2 === 1 && idx === NAV_ROUTES.length - 1 ? 'col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-1 h-3.5 rounded-full bg-white/20 group-hover:bg-[var(--accent)] transition-colors" />
                      <div className="flex flex-col">
                        <span className="text-[9px] font-mono text-[var(--accent)] font-bold tracking-widest leading-none">
                          0{idx + 1}
                        </span>
                        <span className="text-xs font-sans font-extrabold uppercase tracking-wider mt-0.5">
                          {label}
                        </span>
                      </div>
                    </div>

                    <span className="text-[var(--accent)] text-xs opacity-40 group-hover:opacity-100">
                      ➔
                    </span>
                  </a>
                ))}
              </div>

              {/* Action CTA */}
              <div className="pt-3 border-t border-white/10">
                <a
                  href="https://tinyurl.com/MEMBERSHIPDRIVE26"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 rounded-xl bg-[var(--accent)] text-[var(--void)] text-xs font-mono font-black uppercase tracking-widest text-center active:scale-[0.98] transition-transform block"
                >
                  JOIN NISB 2026 ➔
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
