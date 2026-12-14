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
  year: string;
  url: string;
}

interface PublicationItem {
  title: string;
  subtitle: string;
  edition: string;
  cover: string;
  href: string;
  desc: string;
  cta: string;
  archives?: ArchiveEdition[];
}

const PUBLICATIONS: PublicationItem[] = [
  {
    title: 'MANAS',
    subtitle: 'NISB Half-Yearly Newsletter',
    edition: 'Volume 12',
    cover: 'https://raw.githubusercontent.com/nisbweb/nisbweb.github.io/master/assets/images/Manas%2026.png',
    href: 'https://drive.google.com/file/d/1IVuRX4ufSidQTY7JNqsXEw8h_bmfeoib/view',
    desc: "A vibrant compilation of NISB's events, industrial visits, technical workshops, social initiatives, member achievements, and memorable moments from the first half of the year.",
    cta: 'Read Newsletter ↗',
    archives: [
      { year: 'Volume 12', url: 'https://drive.google.com/file/d/1IVuRX4ufSidQTY7JNqsXEw8h_bmfeoib/view' },
      { year: 'Volume 11', url: 'https://drive.google.com/file/d/1IVuRX4ufSidQTY7JNqsXEw8h_bmfeoib/view' },
      { year: 'Volume 10', url: 'https://drive.google.com/file/d/1IVuRX4ufSidQTY7JNqsXEw8h_bmfeoib/view' },
      { year: 'Volume 9', url: 'https://drive.google.com/file/d/1IVuRX4ufSidQTY7JNqsXEw8h_bmfeoib/view' },
    ],
  },
  {
    title: 'JIJNASA',
    subtitle: 'NISB Annual Flagship Magazine',
    edition: 'Jijnasa 26 Flagship',
    cover: 'https://cdnm.heyzine.com/files/r/3a6fd5a234369864efb30380ca1b8fd7a999b978f-thumb.jpg',
    href: 'https://heyzine.com/flip-book/4369864ea1.html',
    desc: 'The annual flagship publication celebrating 25+ years of NISB engineering excellence, creative writing, research explorations, and student innovation.',
    cta: 'Read Flipbook ↗',
    archives: [
      { year: '2026 Flipbook', url: 'https://heyzine.com/flip-book/4369864ea1.html' },
      { year: '2026 PDF', url: 'https://drive.google.com/file/d/1Q2Dv9HtEQD5CqyjM-JAUKevBnbc8O89E/view?usp=sharing' },
      { year: 'Volume 11', url: 'https://tinyurl.com/JIJNASA-2025' },
      { year: 'Volume 10', url: 'https://tinyurl.com/JIJNASA-2025' },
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

                  {/* Previous Editions Archive */}
                  {pub.archives && pub.archives.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-white/5">
                      <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest block mb-2 font-medium">
                        Archive Editions
                      </span>
                      <div className="flex items-center gap-2 flex-wrap">
                        {pub.archives.map((ed) => (
                          <a
                            key={ed.year}
                            href={ed.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-white/25 text-[10px] font-mono text-white/70 hover:text-white transition-colors"
                          >
                            {ed.year} ↗
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <a
                    href={pub.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono font-bold text-white group-hover:text-[var(--accent)] flex items-center gap-1.5 transition-colors"
                  >
                    <span>{pub.cta}</span>
                  </a>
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
