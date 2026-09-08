'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface AwardItem {
  id: string;
  year: string;
  category: string;
  title: string;
  issuer: string;
  description: string;
  highlight?: boolean;
  type: 'global' | 'branch' | 'chapter' | 'individual';
  accent?: string;
  honourees?: string[];
}

export const AWARDS_DATA: AwardItem[] = [
  // ─────────────────────────────────────────────
  // GLOBAL & MAJOR DISTINCTIONS
  // ─────────────────────────────────────────────
  {
    id: 'merwin',
    year: '2018–2026',
    category: 'GLOBAL DISTINCTION',
    title: 'Richard E. Merwin Scholarship (REM)',
    issuer: 'IEEE Computer Society (Global)',
    description:
      'The highest worldwide student distinction awarded by the IEEE Computer Society. Recognizes exceptional student branch leaders for academic standing, sustained branch vitality, and pioneering technical stewardship.',
    honourees: [
      'Sriharsha M — CS Chairperson (2018–19)',
      'Varun Bheemiah — CS Chairperson (2019–20)',
      'Pranav B — CS Chairperson (2020–21)',
      'Shreesh Kulkarni — CS Chairperson (2021–22)',
      'Prerika P — CS Secretary (2025–26)',
    ],
    highlight: true,
    type: 'global',
    accent: '#d4af37',
  },
  {
    id: 'bangalore-scholarship',
    year: '2021–22',
    category: 'STUDENT SCHOLARSHIP',
    title: 'IEEE Bangalore Section Student Scholarship',
    issuer: 'IEEE Bangalore Section',
    description:
      'Awarded to Madhusudan Joshi in recognition of outstanding academic distinction, student branch leadership, and high-impact volunteer commitment across regional initiatives.',
    honourees: ['Madhusudan Joshi — Chairperson (2021–22)'],
    highlight: true,
    type: 'individual',
    accent: '#38bdf8',
  },
  {
    id: 'top25',
    year: '2025',
    category: 'GLOBAL RECOGNITION',
    title: 'Top 25 Student Branch Recognition',
    issuer: 'IEEE Bangalore Section',
    description:
      'NISB was awarded the official Certificate of Achievement recognizing its ranking among the Top 25 Student Branches across the entire Bangalore Section.',
    highlight: true,
    type: 'global',
    accent: '#38bdf8',
  },
  {
    id: 'mem-top3',
    year: '2018',
    category: 'MEMBERSHIP EXCELLENCE',
    title: 'Top 3 in Student Membership Count',
    issuer: 'IEEE Bangalore Section',
    description:
      'Secured a Top 3 regional position with a record active membership strength of 316 dedicated student engineers.',
    highlight: true,
    type: 'global',
    accent: '#c084fc',
  },

  // ─────────────────────────────────────────────
  // STUDENT BRANCH EXCELLENCE
  // ─────────────────────────────────────────────
  {
    id: 'mysuru-sb-2025',
    year: '2025',
    category: 'BRANCH EXCELLENCE',
    title: 'Outstanding Large Student Branch Award',
    issuer: 'IEEE Mysuru Subsection AGM',
    description:
      'NISB was honoured for its continuous regional mentorship, hackathons, cross-college technical symposia, and high volunteer engagement.',
    highlight: true,
    type: 'branch',
    accent: '#eab308',
  },
  {
    id: 'large-sb-2023-24',
    year: '2023–24',
    category: 'BRANCH EXCELLENCE',
    title: 'Outstanding Large Student Branch Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'NISB was felicitated with the Outstanding Large Student Branch trophy at the annual section awards banquet in recognition of record-setting activity.',
    highlight: true,
    type: 'branch',
    accent: '#60a5fa',
  },
  {
    id: 'large-sb-2018-19',
    year: '2018–19',
    category: 'BRANCH EXCELLENCE',
    title: 'Best Large Outstanding Student Branch',
    issuer: 'IEEE Bangalore Section',
    description:
      'Recognized for exceptional branch vitality, technical symposium excellence, and impactful volunteer development.',
    highlight: true,
    type: 'branch',
    accent: '#f87171',
  },
  {
    id: 'large-sb-2015',
    year: '2015',
    category: 'BRANCH EXCELLENCE',
    title: 'Best Large Student Branch Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'Distinguished as the premier large student branch across the region for expansive research projects, social drives, and inter-collegiate fests.',
    highlight: true,
    type: 'branch',
    accent: '#ec4899',
  },
  {
    id: 'out-sb-2013',
    year: '2013',
    category: 'BRANCH EXCELLENCE',
    title: 'Outstanding Student Branch Award',
    issuer: 'IEEE',
    description:
      'Honoured NISB for sustained technical excellence, student leadership development, and exemplary regional symposium organization.',
    highlight: true,
    type: 'branch',
    accent: '#2dd4bf',
  },
  {
    id: 'best-sb-2011',
    year: '2011',
    category: 'BRANCH EXCELLENCE',
    title: 'Best Student Branch Award',
    issuer: 'IEEE',
    description:
      'Recognized NISB for stellar operational vitality, high-impact student engagement, and pioneering technical workshops across Karnataka.',
    highlight: true,
    type: 'branch',
    accent: '#34d399',
  },

  // ─────────────────────────────────────────────
  // DIGITAL & CHAPTER EXCELLENCE
  // ─────────────────────────────────────────────
  {
    id: 'digital-2024',
    year: '2024',
    category: 'DIGITAL EXCELLENCE',
    title: 'Outstanding Digital Presence Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'Awarded for our state-of-the-art web portals, technical publications, Substack blogs, and Tech & Tales podcasts.',
    highlight: true,
    type: 'chapter',
    accent: '#38bdf8',
  },
  {
    id: 'cs-out-2025',
    year: '2025',
    category: 'CHAPTER EXCELLENCE',
    title: 'Outstanding Student Branch Chapter — CS',
    issuer: 'IEEE CS Bangalore Chapter',
    description:
      'Recognized for exceptional MLOps bootcamps, open-source development leagues, and competitive algorithmic hackathons.',
    highlight: true,
    type: 'chapter',
    accent: '#06b6d4',
  },
  {
    id: 'cass-best-2024',
    year: '2024',
    category: 'CHAPTER EXCELLENCE',
    title: 'Best Student Branch Chapter — CASS',
    issuer: 'IEEE CASS Bangalore Chapter',
    description:
      'NISB CASS was recognized as the Best Student Branch Chapter for premier circuit design bootcamps and hands-on VLSI workshops.',
    highlight: true,
    type: 'chapter',
    accent: '#fbbf24',
  },
  {
    id: 'grss-best-2024',
    year: '2024',
    category: 'CHAPTER EXCELLENCE',
    title: 'Best Student Branch Chapter — GRSS',
    issuer: 'IEEE GRSS Bangalore Chapter',
    description:
      'NISB GRSS was awarded the Best Chapter distinction for pioneering satellite remote sensing datathons and ISRO technical visits.',
    highlight: true,
    type: 'chapter',
    accent: '#c084fc',
  },
  {
    id: 'grss-large-2024',
    year: '2024',
    category: 'CHAPTER EXCELLENCE',
    title: 'Largest Student Branch Chapter — GRSS',
    issuer: 'IEEE GRSS Bangalore Chapter',
    description:
      'Recognized for cultivating the largest active student chapter focused on earth observation, satellite analytics, and climate sensing.',
    type: 'chapter',
    accent: '#4ade80',
  },

  // ─────────────────────────────────────────────
  // INDIVIDUAL & LEADERSHIP RECOGNITION
  // ─────────────────────────────────────────────
  {
    id: 'lead-faculty-2025',
    year: '2025',
    category: 'FACULTY EXCELLENCE',
    title: 'Best Faculty Advisor Award',
    issuer: 'IEEE CAS Bangalore Chapter',
    description:
      'Dr. Shashidhara H R was honoured for extraordinary academic stewardship, research guidance, and sustained student branch empowerment.',
    highlight: true,
    type: 'individual',
    accent: '#facc15',
  },
  {
    id: 'lead-mahima-2025',
    year: '2025',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Outstanding Student Volunteer Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'Mahima Shripad Hegde was recognized for exemplary student leadership and dedicated service to the IEEE engineering community.',
    highlight: true,
    type: 'individual',
    accent: '#f472b6',
  },
  {
    id: 'lead-deepashree-2024',
    year: '2024',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Best Student Volunteer Award',
    issuer: 'IEEE Bangalore CASS Chapter',
    description:
      'Deepashree was felicitated for outstanding dedication, technical leadership, and hardware project coordination.',
    type: 'individual',
    accent: '#fbbf24',
  },
  {
    id: 'lead-namratha-2024',
    year: '2024',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Outstanding Student Volunteer Award',
    issuer: 'IEEE WIE Bangalore Section',
    description:
      'Namratha Gopinath was honoured for impactful leadership as WIE Chairperson and driving technical literacy in rural schools.',
    type: 'individual',
    accent: '#fb7185',
  },
  {
    id: 'lead-susha-2025',
    year: '2025',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Outstanding Student Volunteer Award',
    issuer: 'IEEE Mysuru Subsection',
    description:
      'Susha Hegde was recognized for valuable contributions and high-energy volunteer coordination across regional events.',
    type: 'individual',
    accent: '#38bdf8',
  },
  {
    id: 'lead-shraddha-2025',
    year: '2025',
    category: 'LEADERSHIP EXCELLENCE',
    title: 'Best Student Volunteer Award',
    issuer: 'IEEE CEDA Bangalore Chapter',
    description:
      'Shraddha Satish Amalkar was honoured for leadership and driving electronic design automation initiatives.',
    type: 'individual',
    accent: '#60a5fa',
  },
];

const YEAR_FILTERS = [
  { id: 'ALL', label: 'All Honours' },
  { id: 'Scholarships', label: '⭐ Scholarships' },
  { id: '2025', label: '2025' },
  { id: '2024', label: '2024' },
  { id: '2023–24', label: '2023–24' },
  { id: '2018–22', label: '2018–22' },
  { id: 'Legacy', label: 'Legacy (2011–15)' },
];

export default function AwardsSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL');

  const filteredAwards = useMemo(() => {
    return AWARDS_DATA.filter((award) => {
      if (selectedFilter === 'ALL') return true;
      if (selectedFilter === 'Scholarships') {
        return (
          award.category.includes('SCHOLARSHIP') ||
          award.id === 'merwin' ||
          award.id === 'bangalore-scholarship'
        );
      }
      if (selectedFilter === '2025') return award.year.includes('2025');
      if (selectedFilter === '2024') return award.year.includes('2024');
      if (selectedFilter === '2023–24') {
        return award.year.includes('2023') || award.year.includes('2024');
      }
      if (selectedFilter === '2018–22') {
        return (
          award.year.includes('2018') ||
          award.year.includes('2019') ||
          award.year.includes('2020') ||
          award.year.includes('2021') ||
          award.year.includes('2022')
        );
      }
      if (selectedFilter === 'Legacy') {
        return (
          award.year.includes('2011') ||
          award.year.includes('2013') ||
          award.year.includes('2015')
        );
      }
      return true;
    });
  }, [selectedFilter]);

  const merwinAward = AWARDS_DATA.find((a) => a.id === 'merwin');

  return (
    <section
      id="awards"
      className="premium-section py-20 md:py-28 bg-[#06080e] text-[#f4f4f7] relative overflow-hidden border-b border-white/[0.08]"
    >
      {/* Restrained Architectural Subtle Backlight (Zero blinding neon) */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[350px] bg-amber-500/[0.03] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[350px] bg-sky-500/[0.03] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[88rem] mx-auto px-4 md:px-10 relative z-10 space-y-12">
        {/* ── 1. EDITORIAL HEADER ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400/80" />
              <span className="text-[11px] font-mono font-bold tracking-[0.25em] uppercase text-amber-300/90">
                Hall of Distinction • 1999–2026
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase font-display tracking-tight text-white leading-none">
              Awards &amp; Honours
            </h2>
            <p className="text-xs sm:text-sm text-white/55 font-sans leading-relaxed max-w-2xl">
              Celebrating over a quarter-century of recognized engineering excellence, leadership distinctions, and international student branch achievements.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <div className="px-4 py-2 rounded-2xl bg-white/[0.03] border border-white/10 font-mono text-xs text-white/70">
              <span className="text-white font-bold text-sm">21+</span> Major IEEE Accolades
            </div>
          </div>
        </div>

        {/* ── 2. PRESTIGE SPOTLIGHT: RICHARD E. MERWIN SCHOLARSHIP ── */}
        {merwinAward && (
          <div className="relative rounded-3xl bg-gradient-to-br from-[#0c0f18] via-[#090b12] to-[#05070c] border border-amber-400/25 p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden">
            {/* Subtle Metallic Laurel Crest Watermark */}
            <div className="absolute top-0 right-0 p-8 opacity-[0.04] pointer-events-none hidden md:block">
              <svg className="w-80 h-80 text-amber-300" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Citation */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-[10px] font-mono text-amber-300 font-bold uppercase tracking-widest">
                    ★ Global Distinction
                  </span>
                  <span className="text-xs font-mono text-white/50">
                    2018 – 2026
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase font-display text-white tracking-tight leading-tight">
                  Richard E. Merwin Scholarship (REM)
                </h3>

                <p className="text-xs font-mono text-amber-300/80 font-medium">
                  Conferred by IEEE Computer Society (Global)
                </p>

                <p className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed pt-1">
                  The most prestigious worldwide student distinction awarded by the IEEE Computer Society. Recognizes peerless academic standing, branch stewardship, and technical contribution. NISB proudly holds 5 international laureates:
                </p>
              </div>

              {/* Right Column: All 5 Laureates Displayed in Full Dignity (No cramped scrollbar) */}
              <div className="lg:col-span-6 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 font-bold block">
                  NISB Merwin Laureates Roster
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {merwinAward.honourees?.map((laureate, idx) => {
                    const [name, role] = laureate.split(' — ');
                    return (
                      <div
                        key={idx}
                        className="p-3 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-amber-400/40 transition-all group"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-amber-400 text-xs">★</span>
                          <span className="text-xs font-bold text-white tracking-tight group-hover:text-amber-200 transition-colors">
                            {name}
                          </span>
                        </div>
                        {role && (
                          <p className="text-[10px] font-mono text-white/50 mt-1 pl-4">
                            {role}
                          </p>
                        )}
                      </div>
                    );
                  })}

                  {/* Bangalore Section Student Scholarship Feature */}
                  <div className="p-3 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-sky-400/25 transition-all group sm:col-span-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sky-400 text-xs">◆</span>
                        <span className="text-xs font-bold text-white tracking-tight group-hover:text-sky-200 transition-colors">
                          Madhusudan Joshi
                        </span>
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-sky-400/15 text-sky-300 font-bold">
                          Chairperson (2021–22)
                        </span>
                      </div>
                      <span className="text-[9px] font-mono text-white/40">2021–22</span>
                    </div>
                    <p className="text-[10px] font-mono text-sky-300/80 mt-1 pl-4">
                      Recipient of the IEEE Bangalore Section Student Scholarship
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── 3. ARCHITECTURAL FILTER BAR ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 mr-1 font-bold">
              Filter:
            </span>
            {YEAR_FILTERS.map((f) => {
              const isActive = selectedFilter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setSelectedFilter(f.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 border ${
                    isActive
                      ? 'bg-white text-black font-extrabold border-white shadow-md'
                      : 'bg-white/[0.03] text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <span className="text-[11px] font-mono text-white/40">
            Showing {filteredAwards.length} of {AWARDS_DATA.length} honours
          </span>
        </div>

        {/* ── 4. ARCHITECTURAL HONOURS GRID (SPACIOUS, ELEGANT, UNTRUNCATED) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredAwards.map((award) => (
              <motion.div
                key={award.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-3xl bg-[#090b12] border border-white/[0.08] hover:border-white/25 p-6 md:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_15px_40px_rgba(0,0,0,0.7)] hover:-translate-y-1"
              >
                <div className="space-y-4">
                  {/* Top Bar: Clean Year Badge & Category */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono font-bold text-white">
                      {award.year}
                    </span>

                    <span className="text-[9px] font-mono uppercase tracking-[0.15em] text-white/50 font-semibold truncate">
                      {award.category}
                    </span>
                  </div>

                  {/* Title & Issuer */}
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold font-display uppercase tracking-tight text-white group-hover:text-amber-200 transition-colors leading-snug">
                      {award.title}
                    </h4>
                    <p className="text-[11px] font-mono text-white/45 mt-1">
                      {award.issuer}
                    </p>
                  </div>

                  {/* Unclipped Full Narrative Description */}
                  <p className="text-xs text-white/70 font-sans leading-relaxed">
                    {award.description}
                  </p>

                  {/* Honouree details if present */}
                  {award.honourees && award.honourees.length > 0 && award.id !== 'merwin' && (
                    <div className="pt-2 border-t border-white/5">
                      <span className="text-[9px] font-mono uppercase tracking-wider text-amber-300/80 font-bold block mb-1">
                        Recognized Leader:
                      </span>
                      <div className="text-[11px] font-mono text-white/90 bg-white/[0.03] border border-white/10 px-2.5 py-1 rounded-lg">
                        {award.honourees.join(', ')}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Institutional Seal */}
                <div className="pt-4 mt-6 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-white/40">
                  <span className="uppercase tracking-widest group-hover:text-white/70 transition-colors">
                    IEEE NISB • Branch Distinction
                  </span>
                  <span>↗</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* ── 5. BASE ARCHITECTURAL MARQUEE TICKER ── */}
        <div className="relative overflow-hidden py-4 border-y border-white/[0.08] bg-white/[0.01] rounded-2xl">
          <div className="flex items-center gap-8 whitespace-nowrap animate-[marquee_28s_linear_infinite]">
            {[
              'RICHARD E. MERWIN GLOBAL SCHOLARSHIP RECIPIENTS',
              '•',
              'OUTSTANDING LARGE STUDENT BRANCH BANGALORE SECTION',
              '•',
              'BEST STUDENT BRANCH CHAPTER CASS 2024',
              '•',
              'BEST STUDENT BRANCH CHAPTER GRSS 2024',
              '•',
              'OUTSTANDING STUDENT BRANCH CHAPTER CS 2025',
              '•',
              'TOP 25 STUDENT BRANCH BANGALORE SECTION',
              '•',
              '25+ YEARS OF RECOGNIZED ENGINEERING DISTINCTION',
              '•',
            ].map((text, idx) => (
              <span
                key={idx}
                className="text-[11px] font-mono font-medium tracking-[0.2em] text-white/40 uppercase"
              >
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
