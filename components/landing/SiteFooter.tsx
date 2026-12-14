'use client';

import { useState } from 'react';

interface SocialChannel {
  name: string;
  handle: string;
  url: string;
  color: string;
  badge: string;
  icon: string;
}

const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    name: 'WhatsApp',
    handle: 'Channel & Alerts',
    url: 'https://whatsapp.com/channel/0029Vb7IgHfFHWq8YKr29A0O',
    color: '#25D366',
    badge: 'LIVE',
    icon: 'M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.47c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08s.89 2.41 1.01 2.58c.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.29z',
  },
  {
    name: 'YouTube',
    handle: '@NIEIEEESTUDENTBRANCH',
    url: 'https://www.youtube.com/@NIEIEEESTUDENTBRANCH',
    color: '#EF4444',
    badge: 'WATCH',
    icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
  {
    name: 'NISBits',
    handle: 'Official Playlist',
    url: 'https://youtube.com/playlist?list=PLVDx7sfjQxUE&si=GvLNr1WOR9qF9mKk',
    color: '#F43F5E',
    badge: 'PLAYLIST',
    icon: 'M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z',
  },
  {
    name: 'LinkedIn',
    handle: 'NISB Official',
    url: 'https://www.linkedin.com/company/nisb',
    color: '#0A66C2',
    badge: 'NETWORK',
    icon: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z',
  },
  {
    name: 'Instagram',
    handle: '@nie_ieee',
    url: 'https://www.instagram.com/nie_ieee/',
    color: '#E1306C',
    badge: 'MEDIA',
    icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  },
  {
    name: 'Substack',
    handle: 'NISBlogs Feed',
    url: 'https://nisb.substack.com',
    color: '#FF6719',
    badge: 'BLOGS',
    icon: 'M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11L22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z',
  },
  {
    name: 'Facebook',
    handle: 'Official Page',
    url: 'https://www.facebook.com/share/1VT8aamGW5/',
    color: '#1877F2',
    badge: 'SOCIAL',
    icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  },
  {
    name: 'GitHub',
    handle: 'Code & Web',
    url: 'https://github.com/nisbweb',
    color: '#FFFFFF',
    badge: 'DEV',
    icon: 'M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z',
  },
  {
    name: 'Discord',
    handle: 'Student Server',
    url: 'https://dsc.gg/nisb',
    color: '#5865F2',
    badge: 'CHAT',
    icon: 'M18.942 5.556a16.299 16.299 0 0 0-4.126-1.297.054.054 0 0 0-.057.026c-.178.315-.377.733-.514 1.058a15.029 15.029 0 0 0-4.49 0 10.96 10.96 0 0 0-.522-1.058.056.056 0 0 0-.057-.026 16.3 16.3 0 0 0-4.126 1.297.052.052 0 0 0-.024.02 19.34 19.34 0 0 0-3.084 12.016.058.058 0 0 0 .022.046 16.4 16.4 0 0 0 4.945 2.493.056.056 0 0 0 .061-.02c.381-.52.715-1.07 1.002-1.642.016-.032.001-.07-.033-.083a10.82 10.82 0 0 1-1.536-.732.057.057 0 0 1-.006-.095c.103-.077.206-.157.304-.239a.055.055 0 0 1 .057-.008c3.242 1.48 6.757 1.48 9.96 0a.055.055 0 0 1 .058.007c.098.082.201.162.304.24a.057.057 0 0 1-.005.094 10.5 10.5 0 0 1-1.537.733.057.057 0 0 0-.033.083c.288.572.622 1.121 1.001 1.642a.055.055 0 0 0 .062.02 16.35 16.35 0 0 0 4.946-2.493.058.058 0 0 0 .022-.046c.451-4.73-.772-8.818-3.084-12.016a.046.046 0 0 0-.024-.02zM8.52 14.832c-.974 0-1.777-.895-1.777-1.996 0-1.101.787-1.996 1.777-1.996.999 0 1.792.9 1.777 1.996 0 1.101-.778 1.996-1.777 1.996zm6.96 0c-.975 0-1.777-.895-1.777-1.996 0-1.101.788-1.996 1.777-1.996.998 0 1.792.9 1.777 1.996 0 1.101-.778 1.996-1.777 1.996z',
  },
];

export default function SiteFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('nisb@nie.ac.in');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard blocked; fallback silently
    }
  };

  return (
    <footer
      id="contact"
      className="footer relative overflow-hidden border-t border-white/10 bg-[var(--void)] text-[var(--star-white)] pt-20 pb-10 px-4 sm:px-8 md:px-14"
      role="contentinfo"
    >
      {/* Subtle Architectural Grid Hairlines + Ambient Accent Halo */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 -translate-x-1/2 w-[900px] h-[360px] rounded-full blur-[160px] opacity-20"
        style={{ backgroundColor: 'var(--accent)' }}
        aria-hidden="true"
      />

      <div className="max-w-[88rem] mx-auto relative z-10 space-y-14 sm:space-y-16">
        {/* ── 1. EDITORIAL TRANSMISSION HEADER ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/15">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.28em] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-2 text-[var(--accent)] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
                OPEN FREQUENCY
              </span>
              <span className="text-white/25">/</span>
              <span>12.2995° N, 76.6409° E — MYSURU</span>
            </div>

            <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase font-syne tracking-tight leading-[0.95] text-white">
              GET IN{' '}
              <span className="font-serif italic font-normal lowercase tracking-normal text-5xl sm:text-7xl md:text-[5.25rem] kinetic-sheen pr-2">
                touch
              </span>
            </h2>
          </div>

          {/* Quick Actions: Copy Email + Compose + Join */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group px-5 py-3 rounded-full border border-white/20 hover:border-[var(--accent)] bg-white/[0.03] hover:bg-[var(--accent)]/10 text-xs font-mono tracking-wider text-white transition-all flex items-center gap-2.5"
              title="Copy official branch email"
            >
              <span className="text-[var(--accent)] font-bold">
                {copiedEmail ? '✓' : '⌘'}
              </span>
              <span>{copiedEmail ? 'COPIED nisb@nie.ac.in' : 'nisb@nie.ac.in'}</span>
            </button>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=nisb@nie.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--void)] text-xs font-mono font-bold uppercase tracking-wider hover:scale-[1.03] transition-transform shadow-[0_0_25px_var(--accent-glow)]"
            >
              Send Mail ↗
            </a>
          </div>
        </div>

        {/* ── 2. ASYMMETRIC ARCHITECTURAL WORKSPACE: DARK RADAR MAP (5) + DIRECTORY & CHANNELS (7) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/15 bg-[#040812]/80">
          {/* LEFT (5 cols): Dark-Mode Tactical Campus Map */}
          <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-[480px] border-b lg:border-b-0 lg:border-r border-white/15 overflow-hidden group">
            {/* Dark-inverted Google Map so it blends seamlessly into the void */}
            <iframe
              title="NIE Mysuru Location Map"
              src="https://maps.google.com/maps?q=The%20National%20Institute%20of%20Engineering%20South%20Campus%20Mysuru&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              className="absolute inset-0 w-full h-full transition-all duration-700 grayscale-[35%] group-hover:grayscale-0"
              style={{
                border: 0,
                filter: 'invert(92%) hue-rotate(180deg) contrast(1.06) brightness(0.92) saturate(0.85)',
              }}
              allowFullScreen={false}
              loading="lazy"
            />

            {/* Subtle Edge Vignette so map frames cleanly */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                boxShadow: 'inset 0 0 60px rgba(3, 7, 18, 0.85)',
              }}
            />

            {/* Top-Left HUD Badge */}
            <div className="pointer-events-none absolute top-4 left-4 px-3 py-1.5 bg-[#030712]/90 border border-white/15 text-[10px] font-mono uppercase tracking-[0.2em] text-white/90 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
              <span>NIE SOUTH CAMPUS // 570008</span>
            </div>

            {/* Bottom Floating Campus Bar */}
            <div className="absolute bottom-4 inset-x-4 px-4 py-3 bg-[#030712]/90 border border-white/15 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--accent)]">
                  CAMPUS HQ
                </p>
                <p className="text-xs font-sans font-semibold text-white truncate">
                  Manandavadi Rd, Mysuru, Karnataka
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=The+National+Institute+of+Engineering+South+Campus+Mysuru"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-3.5 py-1.5 border border-[var(--accent)]/50 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--void)] transition-colors"
              >
                Open Maps ↗
              </a>
            </div>
          </div>

          {/* RIGHT (7 cols): Direct Lines + Symmetrical 3x3 Editorial Signal Matrix */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {/* Top Directory Row: Open Typographic Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-white/15">
              <div className="p-6 sm:p-8 border-b sm:border-b-0 sm:border-r border-white/15 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-[var(--accent)] font-bold block">
                  01 / STUDENT BRANCH
                </span>
                <p className="text-lg font-display font-bold text-white">
                  NIE IEEE Student Branch
                </p>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=nisb@nie.ac.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-mono text-[var(--accent)] hover:underline inline-block"
                >
                  nisb@nie.ac.in ↗
                </a>
                <p className="text-xs font-sans text-white/55 pt-1">
                  The National Institute of Engineering, Mysuru — 570008
                </p>
              </div>

              <div className="p-6 sm:p-8 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-[var(--accent)] font-bold block">
                  02 / CHAIRPERSON DESK
                </span>
                <p className="text-lg font-display font-bold text-white">
                  Sagar Kumar Singh
                </p>
                <div className="flex flex-col gap-0.5 font-mono text-xs">
                  <a
                    href="tel:+918660318339"
                    className="text-white/80 hover:text-[var(--accent)] transition-colors"
                  >
                    +91 86603 18339
                  </a>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=sagarks@ieee.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent)] hover:underline inline-block"
                  >
                    sagarks@ieee.org ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom 3x3 Symmetrical Channel Matrix (9 Channels — Zero Orphans) */}
            <div>
              <div className="px-6 sm:px-8 py-3 border-b border-white/10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.25em] text-white/50">
                <span>DIGITAL CHANNELS</span>
                <span>09 ACTIVE NODES</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3">
                {SOCIAL_CHANNELS.map((item, idx) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${item.name} — ${item.handle}`}
                    className="group relative p-5 border-b border-white/10 sm:border-r sm:[&:nth-child(3n)]:border-r-0 sm:[&:nth-last-child(-n+3)]:border-b-0 overflow-hidden transition-colors duration-300 hover:bg-white/[0.04] flex items-center justify-between gap-3"
                  >
                    {/* Animated Left Edge Accent Bar on Hover */}
                    <span
                      className="absolute left-0 top-0 bottom-0 w-[3px] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom"
                      style={{ backgroundColor: item.color }}
                    />

                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className="w-9 h-9 shrink-0 rounded-full flex items-center justify-center border border-white/10 bg-white/[0.03] transition-transform duration-300 group-hover:scale-110"
                        style={{ color: item.color }}
                      >
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d={item.icon} />
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-mono text-white/35">
                            0{idx + 1}
                          </span>
                          <h4 className="text-sm font-display font-bold text-white group-hover:text-[var(--accent)] transition-colors truncate">
                            {item.name}
                          </h4>
                        </div>
                        <p className="text-[11px] font-mono text-white/50 truncate mt-0.5">
                          {item.handle}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-mono text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── 3. STREAMLINED IEEE AFFILIATIONS STRIP ── */}
        <div className="py-6 border-y border-white/10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[var(--accent)] font-bold">
              IEEE REGION 10 • BANGALORE SECTION
            </span>
            <p className="text-xs font-sans text-white/60 max-w-xl">
              Established in 1977, IEEE Bangalore Section stands among the most active IEEE sections globally with over 23,000 members.
            </p>
          </div>

          <div className="flex items-center gap-7 flex-wrap justify-center">
            <a
              href="https://www.ieee.org"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-80 hover:opacity-100 hover:scale-105 transition-all"
              title="IEEE Global"
            >
              <img src="/ieee-white.png" alt="IEEE Global" className="h-7 w-auto object-contain brightness-125" />
            </a>
            <span className="h-5 w-px bg-white/15 hidden sm:inline-block" />
            <a
              href="https://ieeebangalore.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-80 hover:opacity-100 hover:scale-105 transition-all"
              title="IEEE Bangalore Section"
            >
              <img src="/ieee-bangalore-white.png" alt="IEEE Bangalore Section" className="h-8 w-auto object-contain brightness-125" />
            </a>
            <span className="h-5 w-px bg-white/15 hidden sm:inline-block" />
            <a
              href="https://ieeebangalore.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-80 hover:opacity-100 hover:scale-105 transition-all"
              title="IEEE Mysore Subsection"
            >
              <img src="/ieee-mysore-white.png" alt="IEEE Mysore Subsection" className="h-8 w-auto object-contain brightness-125" />
            </a>
            <span className="h-5 w-px bg-white/15 hidden sm:inline-block" />
            <a
              href="#hero"
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 hover:bg-[var(--accent)]/20 transition-all"
              title="NISB Student Branch"
            >
              <img src="/nisb-logo-white.png" alt="NISB Logo" className="h-5 w-auto object-contain" />
              <span className="text-[11px] font-mono font-bold text-[var(--accent)] tracking-wider">NISB</span>
            </a>
          </div>
        </div>

        {/* ── 4. ARCHITECTURAL SIGN-OFF & BACK TO TOP ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="flex items-baseline gap-3">
            <span className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight kinetic-stroke-fill cursor-default">
              NISB
            </span>
            <span className="text-[11px] font-mono text-white/45 tracking-wider">
              © {new Date().getFullYear()} NIE IEEE STUDENT BRANCH • MYSURU
            </span>
          </div>

          <a
            href="#hero"
            data-brush-label="HOME"
            className="px-5 py-2 rounded-full border border-white/15 hover:border-[var(--accent)] text-[11px] font-mono uppercase tracking-[0.2em] text-white/75 hover:text-[var(--accent)] transition-all flex items-center gap-2"
          >
            <span>Back To Top</span>
            <span>↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
