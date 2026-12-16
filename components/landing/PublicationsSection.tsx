'use client';

import { motion } from 'framer-motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 60, damping: 20 } },
};

interface ArchiveEdition {
  label: string;
  url: string;
}

interface PublicationItem {
  title: string;
  subtitle: string;
  edition: string;
  cover: string;
  href: string;
  secondaryHref?: string;
  secondaryCta?: string;
  desc: string;
  cta: string;
  archives?: ArchiveEdition[];
}

const PUBLICATIONS: PublicationItem[] = [
  {
    title: 'MANAS',
    subtitle: 'Half-Yearly Newsletter',
    edition: '2026 Edition',
    cover: 'https://raw.githubusercontent.com/nisbweb/nisbweb.github.io/master/assets/images/Manas%2026.png',
    href: 'https://drive.google.com/file/d/1IVuRX4ufSidQTY7JNqsXEw8h_bmfeoib/view',
    desc: "A vibrant compilation of NISB's events, industrial visits, technical workshops, social initiatives, member achievements, and memorable moments from the first half of the year.",
    cta: 'Read Newsletter ↗',
    archives: [
      { label: '2024 (Ed. 2)', url: 'https://drive.google.com/file/d/1ZG9JOIF7PYGPNckzRzu3w4Vf9Ln20XpD/view?usp=sharing' },
      { label: '2024 (Ed. 1)', url: 'https://drive.google.com/file/d/1S975hHfoUPdhYjNZgHMIAmiD9vuIJuio/view?usp=sharing' },
      { label: '2023', url: 'https://drive.google.com/file/d/1X_Y8EgUA7FaaZ4YiaG7jz8mgeNJASosf/view?usp=sharing' },
    ],
  },
  {
    title: 'JIJNASA',
    subtitle: 'Annual Flagship Magazine',
    edition: '2026 Edition',
    cover: 'https://cdnm.heyzine.com/files/r/3a6fd5a234369864efb30380ca1b8fd7a999b978f-thumb.jpg',
    href: 'https://heyzine.com/flip-book/4369864ea1.html',
    secondaryHref: 'https://drive.google.com/file/d/1Q2Dv9HtEQD5CqyjM-JAUKevBnbc8O89E/view?usp=sharing',
    secondaryCta: 'Download PDF ↗',
    desc: 'The annual flagship publication celebrating 25+ years of NISB engineering excellence, creative writing, research explorations, and student innovation.',
    cta: 'Read Flipbook ↗',
    archives: [
      { label: '2025 (Flipbook)', url: 'https://tinyurl.com/JIJNASA-2025' },
      { label: '2025 (PDF)', url: 'https://drive.google.com/file/d/1TDvLes_1qqPScCuo4VGmWwccofT2bV3R/view?usp=sharing' },
      { label: '2024 (PDF)', url: 'https://drive.google.com/file/d/1h18DkvPuZpl3GFYxeB8Lq_5Q8-lyMmL0/view?usp=sharing' },
      { label: '2023 (Vol. 9)', url: 'https://drive.google.com/file/d/1j2RivVdt2e9Hqs8nf1i05e4X1s0JxJQX/view?usp=sharing' },
    ],
  },
];

export default function PublicationsSection() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <motion.section
      id="publications"
      className="premium-section py-16 md:py-24 relative overflow-hidden"
      initial={isMobile ? false : 'hidden'}
      animate={isMobile ? 'show' : undefined}
      whileInView={isMobile ? undefined : 'show'}
      viewport={{ once: true, margin: '200px' }}
      variants={staggerContainer}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.p
            className="text-[11px] font-mono uppercase tracking-[0.25em] text-[var(--accent)] font-semibold mb-3"
            variants={fadeUp}
          >
            Knowledge Archives
          </motion.p>
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase font-display"
            variants={fadeUp}
          >
            Publications &amp; Magazines
          </motion.h2>
          <motion.p
            className="text-sm text-white/50 mt-3 font-sans leading-relaxed"
            variants={fadeUp}
          >
            Documenting the engineering breakthroughs, literary reflections, and student achievements across 25 years of IEEE NISB.
          </motion.p>
        </div>

        {/* Publications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PUBLICATIONS.map((pub) => (
            <motion.div
              key={pub.title}
              variants={fadeUp}
              className="group relative rounded-xl bg-[#090b10] border border-white/[0.08] hover:border-white/25 overflow-hidden transition-all duration-500 hover:shadow-[0_24px_60px_rgba(0,0,0,0.7)] flex flex-col sm:flex-row"
            >
              {/* Cover Art Stage */}
              <a
                href={pub.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative w-full sm:w-1/2 aspect-[3/4] sm:aspect-auto overflow-hidden bg-gradient-to-b from-black/40 to-black/80 p-6 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-white/5 cursor-pointer block"
                title={`Open ${pub.title} in new tab`}
              >
                <img
                  src={pub.cover}
                  alt={`${pub.title} Magazine Cover`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain rounded-lg shadow-[0_15px_35px_rgba(0,0,0,0.8)] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />

                {/* Edition Pill */}
                <div className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-mono text-white/80 font-medium">
                  {pub.edition}
                </div>
              </a>

              {/* Publication Details */}
              <div className="w-full sm:w-1/2 min-w-0 p-6 md:p-7 flex flex-col justify-between relative z-10">
                <div className="min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--accent)] font-semibold block">
                    {pub.subtitle}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mt-1.5 font-display break-words">
                    {pub.title}
                  </h3>
                  <p className="text-xs text-white/60 mt-3 leading-relaxed font-sans">
                    {pub.desc}
                  </p>

                  {pub.archives && pub.archives.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-white/10">
                      <span className="text-[9px] font-mono text-white/45 uppercase tracking-widest block mb-2 font-medium">
                        Previous Editions
                      </span>
                      <div className="flex items-center gap-2 flex-wrap">
                        {pub.archives.map((ed) => (
                          <a
                            key={ed.label}
                            href={ed.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-[var(--accent)]/50 text-[10px] font-mono text-white/75 hover:text-white transition-colors"
                          >
                            {ed.label} ↗
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-4 flex-wrap">
                    <a
                      href={pub.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono font-bold text-white group-hover:text-[var(--accent)] flex items-center gap-1.5 transition-colors"
                    >
                      <span>{pub.cta}</span>
                    </a>
                    {pub.secondaryHref && pub.secondaryCta && (
                      <a
                        href={pub.secondaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono font-semibold text-white/65 hover:text-white transition-colors"
                      >
                        {pub.secondaryCta}
                      </a>
                    )}
                  </div>
                  <a
                    href={pub.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/5 group-hover:bg-[var(--accent)] text-white group-hover:text-black flex items-center justify-center transition-all duration-300"
                    aria-label={`Open ${pub.title}`}
                  >
                    <svg className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
