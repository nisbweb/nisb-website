'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { NisbitShort } from '@/app/api/nisbits/route';

const NISBITS_PLAYLIST_URL = 'https://youtube.com/playlist?list=PLVDx7sfjQxUE&si=GvLNr1WOR9qF9mKk';

// Pre-seeded official NISBits YouTube Shorts episodes for instant 0ms first render
const INITIAL_NISBITS: NisbitShort[] = [
  {
    id: 'guveAlqzaWI',
    episode: 'BIT #10',
    title: 'Turns out, clicking "I\'m not a robot" isn\'t the test',
    description:
      'Why modern CAPTCHAs track cursor kinematics, browser signals, and interaction timing rather than just the checkbox click.',
    published: 'Aug 26, 2026',
    url: 'https://www.youtube.com/shorts/guveAlqzaWI',
    thumbnail: 'https://i.ytimg.com/vi/guveAlqzaWI/hqdefault.jpg',
  },
  {
    id: '1lLemI6Qmb0',
    episode: 'BIT #09',
    title: 'How exactly battery percentage is calculated',
    description:
      'Voltage curves, coulomb counting, and battery management algorithms behind that 1% to 100% readout on your device.',
    published: 'Aug 20, 2026',
    url: 'https://www.youtube.com/shorts/1lLemI6Qmb0',
    thumbnail: 'https://i.ytimg.com/vi/1lLemI6Qmb0/hqdefault.jpg',
  },
  {
    id: 'N_K-FtTkEPA',
    episode: 'BIT #08',
    title: 'How does 3D printing work?',
    description:
      'From CAD slicing and G-code toolpaths to layer-by-layer additive manufacturing turning digital models into physical hardware.',
    published: 'Aug 15, 2026',
    url: 'https://www.youtube.com/shorts/N_K-FtTkEPA',
    thumbnail: 'https://i.ytimg.com/vi/N_K-FtTkEPA/hqdefault.jpg',
  },
  {
    id: 'DcR2C6HULrI',
    episode: 'BIT #07',
    title: 'What if a tiny electrical signal could control something much bigger?',
    description:
      'How transistors switch billions of times per second to turn micro-level electrical signals into modern computing power.',
    published: 'Aug 10, 2026',
    url: 'https://www.youtube.com/shorts/DcR2C6HULrI',
    thumbnail: 'https://i.ytimg.com/vi/DcR2C6HULrI/hqdefault.jpg',
  },
  {
    id: 'wRzMmo0qSPA',
    episode: 'BIT #06',
    title: 'Blink — Swipe — Wow: How displays refresh',
    description:
      'Subpixels, refresh rates, and OLED emission timing working together behind every smooth scroll on your screen.',
    published: 'Aug 5, 2026',
    url: 'https://www.youtube.com/shorts/wRzMmo0qSPA',
    thumbnail: 'https://i.ytimg.com/vi/wRzMmo0qSPA/hqdefault.jpg',
  },
  {
    id: 'k_p13q9S6Sc',
    episode: 'BIT #05',
    title: 'The Internet runs under the ocean, not through satellites',
    description:
      'Submarine fiber-optic cables carry over 95% of global internet traffic across ocean floors at the speed of light in glass.',
    published: 'Jul 30, 2026',
    url: 'https://www.youtube.com/shorts/k_p13q9S6Sc',
    thumbnail: 'https://i.ytimg.com/vi/k_p13q9S6Sc/hqdefault.jpg',
  },
  {
    id: 'cjv9HTR6taQ',
    episode: 'BIT #04',
    title: '2021 Meta Outage: When BGP & DNS vanished',
    description:
      'How a single backbone BGP routing withdrawal disconnected billions of users in minutes and locked engineers out of their own tools.',
    published: 'Jul 25, 2026',
    url: 'https://www.youtube.com/shorts/cjv9HTR6taQ',
    thumbnail: 'https://i.ytimg.com/vi/cjv9HTR6taQ/hqdefault.jpg',
  },
  {
    id: 'NN-udganA6Q',
    episode: 'BIT #03',
    title: "Why don't birds get electrocuted on power lines?",
    description:
      'Electric potential difference, current paths, and why standing on a single high-voltage conductor keeps zero voltage drop across the bird.',
    published: 'Jul 20, 2026',
    url: 'https://www.youtube.com/shorts/NN-udganA6Q',
    thumbnail: 'https://i.ytimg.com/vi/NN-udganA6Q/hqdefault.jpg',
  },
  {
    id: 'Xtwz4ggBjjI',
    episode: 'BIT #02',
    title: 'What actually happens when you make a UPI payment?',
    description:
      'NPCI switching, PSP routing, cryptographic MPIN verification, and real-time settlement in under two seconds.',
    published: 'Jul 15, 2026',
    url: 'https://www.youtube.com/shorts/Xtwz4ggBjjI',
    thumbnail: 'https://i.ytimg.com/vi/Xtwz4ggBjjI/hqdefault.jpg',
  },
  {
    id: 'fzcbDRkwVFc',
    episode: 'BIT #01',
    title: 'How do QR codes actually work?',
    description:
      'Finder patterns, binary bit matrices, and Reed–Solomon error correction that let damaged QR codes still scan cleanly.',
    published: 'Jul 11, 2026',
    url: 'https://www.youtube.com/shorts/fzcbDRkwVFc',
    thumbnail: 'https://i.ytimg.com/vi/fzcbDRkwVFc/hqdefault.jpg',
  },
];

export default function NisbitsSection() {
  const [shorts, setShorts] = useState<NisbitShort[]>(INITIAL_NISBITS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Background refresh from live YouTube playlist RSS
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/nisbits');
        if (!res.ok) return;
        const data = await res.json();
        if (active && data.success && Array.isArray(data.shorts) && data.shorts.length > 0) {
          setShorts(data.shorts);
        }
      } catch {
        // Keep pre-seeded episodes silently
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const safeIndex = shorts.length > 0 ? Math.min(activeIndex, shorts.length - 1) : 0;
  const activeShort = shorts[safeIndex] || INITIAL_NISBITS[0];

  const selectShort = useCallback((idx: number, autoPlay = false) => {
    setActiveIndex(idx);
    setIsPlaying(autoPlay);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % shorts.length);
  }, [shorts.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + shorts.length) % shorts.length);
  }, [shorts.length]);

  return (
    <section
      id="nisbits"
      className="premium-section py-20 sm:py-28 px-4 sm:px-8 md:px-12 bg-[var(--void)] text-[var(--star-white)] relative overflow-hidden border-b border-white/10"
    >
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute top-1/3 right-1/4 w-[520px] h-[520px] rounded-full blur-[160px] opacity-15"
        style={{ backgroundColor: 'var(--accent)' }}
        aria-hidden="true"
      />

      <div className="max-w-[88rem] mx-auto relative z-10 space-y-10 sm:space-y-12">
        {/* ── SECTION HEADER ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/15">
          <div className="space-y-2.5">

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold uppercase font-display tracking-tight text-white leading-[0.98]">
              TECH IN{' '}
              <span className="font-serif italic font-normal lowercase tracking-normal text-5xl sm:text-6xl md:text-7xl kinetic-sheen pr-2">
                60 seconds
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <p className="text-xs sm:text-sm font-sans text-white/65 max-w-sm leading-relaxed">
              Bite-sized YouTube Shorts breaking down everyday engineering — from submarine fiber cables and UPI to transistors and CAPTCHAs.
            </p>
            <a
              href={NISBITS_PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 px-5 py-2.5 rounded-full border border-white/20 hover:border-[var(--accent)] bg-white/[0.04] hover:bg-[var(--accent)]/15 text-xs font-mono font-bold uppercase tracking-wider text-white transition-all flex items-center gap-2"
            >
              <span>Full Playlist</span>
              <span className="text-[var(--accent)]">↗</span>
            </a>
          </div>
        </div>

        {/* ── INTERACTIVE 9:16 SHORTS REEL STAGE + EPISODE INDEX ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT (5 cols): Vertical 9:16 Reel Monitor */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[330px] sm:max-w-[350px] space-y-4">
              {/* Vertical 9:16 Shorts Viewport */}
              <div className="relative aspect-[9/16] rounded-2xl overflow-hidden border border-white/20 bg-[#040812] shadow-[0_25px_70px_rgba(0,0,0,0.9)]">
                <AnimatePresence mode="wait">
                  {isPlaying ? (
                    <motion.div
                      key={`player-${activeShort.id}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black"
                    >
                      <iframe
                        src={`https://www.youtube.com/embed/${activeShort.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                        title={activeShort.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`preview-${activeShort.id}`}
                      initial={{ opacity: 0.4, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      onClick={() => setIsPlaying(true)}
                      className="absolute inset-0 cursor-pointer group/reel"
                    >
                      <img
                        src={activeShort.thumbnail}
                        alt={activeShort.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover/reel:scale-105 transition-transform duration-500 brightness-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/25 to-black/55" />

                      {/* Top Reel HUD */}
                      <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-full bg-black/75 border border-white/15 text-[10px] font-mono font-bold text-[var(--accent)] tracking-wider">
                          {activeShort.episode}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-rose-600/90 text-white text-[9px] font-mono font-bold uppercase tracking-widest">
                          60s SHORT
                        </span>
                      </div>

                      {/* Center Play Trigger */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-[var(--accent)] text-[var(--void)] flex items-center justify-center shadow-[0_0_35px_var(--accent-glow)] group-hover/reel:scale-110 transition-transform">
                          <svg className="w-6 h-6 translate-x-0.5 fill-current" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>

                      {/* Bottom Reel Title Overlay */}
                      <div className="absolute bottom-4 inset-x-4 space-y-1.5">
                        <span className="text-[10px] font-mono text-white/60 block">
                          {activeShort.published} • TAP TO PLAY
                        </span>
                        <h3 className="text-lg font-bold font-display text-white leading-snug line-clamp-3">
                          {activeShort.title}
                        </h3>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Reel Controls Bar */}
              <div className="flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="w-10 h-10 rounded-full border border-white/20 hover:border-[var(--accent)] text-white flex items-center justify-center text-sm transition-colors"
                    title="Previous Short"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-10 h-10 rounded-full border border-white/20 hover:border-[var(--accent)] text-white flex items-center justify-center text-sm transition-colors"
                    title="Next Short"
                  >
                    ↓
                  </button>
                  <span className="text-[11px] font-mono text-white/50 ml-1">
                    {String(safeIndex + 1).padStart(2, '0')} / {String(shorts.length).padStart(2, '0')}
                  </span>
                </div>

                <a
                  href={activeShort.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-white/[0.06] hover:bg-rose-600 border border-white/15 hover:border-rose-500 text-[11px] font-mono font-bold text-white transition-colors"
                >
                  YouTube Shorts ↗
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT (7 cols): Active Short Breakdown + Scrollable Episode Index */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Active Short Breakdown Header */}
            <div className="p-6 sm:p-7 border border-white/15 bg-[#050a14]/90 space-y-3">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-[var(--accent)] font-bold">
                  NOW SELECTED • {activeShort.episode}
                </span>
                <span className="text-[11px] font-mono text-white/45">
                  {activeShort.published}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-white tracking-tight leading-tight">
                {activeShort.title}
              </h3>
              <p className="text-base font-serif italic text-white/75 leading-relaxed">
                {activeShort.description}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="px-5 py-2 rounded-full bg-[var(--accent)] text-[var(--void)] text-xs font-mono font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  {isPlaying ? 'Stop Preview' : '▶ Watch 60s Short'}
                </button>
                <a
                  href={activeShort.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-white/65 hover:text-[var(--accent)] transition-colors"
                >
                  Open directly on YouTube ↗
                </a>
              </div>
            </div>

            {/* Architectural Episode Index List */}
            <div className="border border-white/15 divide-y divide-white/10 bg-[#040812]/70 max-h-[430px] overflow-y-auto">
              {shorts.map((item, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectShort(idx, true)}
                    className={`group w-full text-left p-4 sm:px-6 sm:py-4 relative transition-colors flex items-center justify-between gap-4 ${isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                      }`}
                  >
                    {/* Active / Hover Left Indicator Bar */}
                    <span
                      className={`absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--accent)] transition-transform duration-300 origin-bottom ${isSelected ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100'
                        }`}
                    />

                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={item.thumbnail}
                        alt=""
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-12 h-16 rounded-md object-cover shrink-0 border border-white/10"
                      />
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 text-[10px] font-mono">
                          <span className={isSelected ? 'text-[var(--accent)] font-bold' : 'text-white/45'}>
                            {item.episode}
                          </span>
                          <span className="text-white/25">•</span>
                          <span className="text-white/40">{item.published}</span>
                        </div>
                        <h4
                          className={`text-sm sm:text-base font-display font-bold leading-snug truncate ${isSelected ? 'text-[var(--accent)]' : 'text-white group-hover:text-[var(--accent)]'
                            } transition-colors`}
                        >
                          {item.title}
                        </h4>
                        <p className="text-xs font-sans text-white/50 truncate">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center text-xs transition-all ${isSelected
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--void)] font-bold'
                          : 'border-white/15 text-white/50 group-hover:border-white/40 group-hover:text-white'
                        }`}
                    >
                      ▶
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
