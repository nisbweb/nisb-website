'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export interface AwardItem {
  id: string;
  year: string;
  category: string;
  title: string;
  issuer: string;
  description: string;
  highlight?: boolean;
  type: 'global' | 'branch' | 'chapter' | 'individual';
  accent: string;
  metal: 'gold' | 'platinum' | 'emerald' | 'sapphire' | 'bronze';
  honourees?: string[];
}

export const AWARDS_DATA: AwardItem[] = [
  // 1. PREMIER GLOBAL DISTINCTION
  {
    id: 'merwin',
    year: '2018–2026',
    category: 'GLOBAL PREMIER SCHOLARSHIP',
    title: 'Richard E. Merwin Global Scholarship (REM)',
    issuer: 'IEEE Computer Society (Global HQ)',
    description:
      'The highest worldwide student honor bestowed by IEEE Computer Society. Recognizes peerless academic standing, branch stewardship, and technical contribution across international boundaries.',
    honourees: [
      'Sriharsha M — CS Chairperson (2018–19)',
      'Varun Bheemiah — CS Chairperson (2019–20)',
      'Pranav B — CS Chairperson (2020–21)',
      'Shreesh Kulkarni — CS Chairperson (2021–22)',
      'Prerika P — CS Secretary (2025–26)',
    ],
    highlight: true,
    type: 'global',
    accent: '#f59e0b',
    metal: 'gold',
  },
  // 2. REGIONAL STUDENT SCHOLARSHIP
  {
    id: 'bangalore-scholarship',
    year: '2021–22',
    category: 'STUDENT SCHOLARSHIP',
    title: 'IEEE Bangalore Section Student Scholarship',
    issuer: 'IEEE Bangalore Section',
    description:
      'Conferred upon Madhusudan Joshi in recognition of academic brilliance, visionary student branch leadership, and high-impact volunteer contribution across the region.',
    honourees: ['Madhusudan Joshi — Chairperson (2021–22)'],
    highlight: true,
    type: 'individual',
    accent: '#38bdf8',
    metal: 'sapphire',
  },
  // 3. TOP 25 SB
  {
    id: 'top25',
    year: '2025',
    category: 'SECTION DISTINCTION',
    title: 'Top 25 Student Branch Recognition',
    issuer: 'IEEE Bangalore Section',
    description:
      'NISB was awarded the Certificate of Achievement celebrating its rank among the Top 25 Student Branches across the entire Bangalore Section for stellar campus vitality.',
    highlight: true,
    type: 'global',
    accent: '#38bdf8',
    metal: 'platinum',
  },
  // 4. MYSURU AGM 2025
  {
    id: 'mysuru-sb-2025',
    year: '2025',
    category: 'BRANCH EXCELLENCE',
    title: 'Outstanding Large Student Branch Award',
    issuer: 'IEEE Mysuru Subsection AGM',
    description:
      'Honoured at the 2025 AGM for continuous regional mentorship, pioneering technical bootcamps, and exemplary volunteer mobilization across Mysuru.',
    highlight: true,
    type: 'branch',
    accent: '#eab308',
    metal: 'gold',
  },
  // 5. BANGALORE SECTION 2023-24
  {
    id: 'large-sb-2023-24',
    year: '2023–24',
    category: 'BRANCH EXCELLENCE',
    title: 'Outstanding Large Student Branch Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'Felicitated with the Outstanding Large Student Branch trophy at the annual section awards banquet in recognition of record-setting activity and community impact.',
    highlight: true,
    type: 'branch',
    accent: '#60a5fa',
    metal: 'sapphire',
  },
  // 6. CS CHAPTER 2025
  {
    id: 'cs-out-2025',
    year: '2025',
    category: 'CHAPTER EXCELLENCE',
    title: 'Outstanding Student Branch Chapter — CS',
    issuer: 'IEEE CS Bangalore Chapter',
    description:
      'Honoured for pioneering MLOps bootcamps, open-source development leagues, and national-level competitive algorithmic hackathons.',
    highlight: true,
    type: 'chapter',
    accent: '#06b6d4',
    metal: 'sapphire',
  },
  // 7. CASS CHAPTER 2024
  {
    id: 'cass-best-2024',
    year: '2024',
    category: 'CHAPTER EXCELLENCE',
    title: 'Best Student Branch Chapter — CASS',
    issuer: 'IEEE CASS Bangalore Chapter',
    description:
      'CASS NISB won Best Chapter distinction for premier circuit design bootcamps, hands-on VLSI workshops, and hardware innovation labs.',
    highlight: true,
    type: 'chapter',
    accent: '#fbbf24',
    metal: 'gold',
  },
  // 8. GRSS CHAPTER 2024
  {
    id: 'grss-best-2024',
    year: '2024',
    category: 'CHAPTER EXCELLENCE',
    title: 'Best Student Branch Chapter — GRSS',
    issuer: 'IEEE GRSS Bangalore Chapter',
    description:
      'Awarded Best Chapter distinction for pioneering satellite remote sensing datathons, space-science seminars, and ISRO technical visits.',
    highlight: true,
    type: 'chapter',
    accent: '#c084fc',
    metal: 'emerald',
  },
  // 9. FACULTY ADVISOR
  {
    id: 'lead-faculty-2025',
    year: '2025',
    category: 'FACULTY EXCELLENCE',
    title: 'Best Faculty Advisor Award',
    issuer: 'IEEE CAS Bangalore Chapter',
    description:
      'Dr. Shashidhara H R was honoured for extraordinary academic guidance, research mentorship, and continuous student branch empowerment.',
    highlight: true,
    type: 'individual',
    accent: '#facc15',
    metal: 'gold',
  },
  // 10. DIGITAL PRESENCE
  {
    id: 'digital-2024',
    year: '2024',
    category: 'DIGITAL INNOVATION',
    title: 'Outstanding Digital Presence Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'Awarded for our state-of-the-art web portals, technical publications, Substack blogs, and the Tech & Tales podcast ecosystem.',
    highlight: true,
    type: 'chapter',
    accent: '#38bdf8',
    metal: 'sapphire',
  },
  // 11. LEADERSHIP - MAHIMA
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
    metal: 'bronze',
  },
  // 12. LEADERSHIP - DEEPASHREE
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
    metal: 'gold',
  },
  // 13. LEADERSHIP - NAMRATHA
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
    metal: 'bronze',
  },
  // 14. LEADERSHIP - SUSHA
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
    metal: 'sapphire',
  },
  // 15. LEADERSHIP - SHRADDHA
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
    metal: 'sapphire',
  },
  // 16. GRSS LARGEST
  {
    id: 'grss-large-2024',
    year: '2024',
    category: 'CHAPTER EXCELLENCE',
    title: 'Largest Student Branch Chapter — GRSS',
    issuer: 'IEEE GRSS Bangalore Chapter',
    description:
      'Recognized for cultivating the largest active student chapter focused on earth observation, satellite telemetry, and climate analytics.',
    type: 'chapter',
    accent: '#4ade80',
    metal: 'emerald',
  },
  // 17. MEMBERSHIP TOP 3
  {
    id: 'mem-top3',
    year: '2018',
    category: 'MEMBERSHIP EXCELLENCE',
    title: 'Top 3 in Student Membership Count',
    issuer: 'IEEE Bangalore Section',
    description:
      'Distinguished with a Top 3 regional ranking with a record active membership strength of 316 dedicated student engineers.',
    highlight: true,
    type: 'global',
    accent: '#c084fc',
    metal: 'platinum',
  },
  // 18. LARGE SB 2018-19
  {
    id: 'large-sb-2018-19',
    year: '2018–19',
    category: 'BRANCH EXCELLENCE',
    title: 'Best Large Outstanding Student Branch',
    issuer: 'IEEE Bangalore Section',
    description:
      'Recognized for exceptional branch vitality, multi-society collaborative symposia, and transformative student leadership empowerment.',
    highlight: true,
    type: 'branch',
    accent: '#f87171',
    metal: 'bronze',
  },
  // 19. LARGE SB 2015
  {
    id: 'large-sb-2015',
    year: '2015',
    category: 'BRANCH EXCELLENCE',
    title: 'Best Large Student Branch Award',
    issuer: 'IEEE Bangalore Section',
    description:
      'Awarded to NISB for expansive research projects, humanitarian technology outreach, and premier inter-collegiate engineering fests.',
    highlight: true,
    type: 'branch',
    accent: '#ec4899',
    metal: 'bronze',
  },
  // 20. OUTSTANDING SB 2013
  {
    id: 'out-sb-2013',
    year: '2013',
    category: 'BRANCH EXCELLENCE',
    title: 'Outstanding Student Branch Award',
    issuer: 'IEEE',
    description:
      'Honoured for sustained technical excellence, high-caliber symposium organization, and nurturing future engineering leaders.',
    highlight: true,
    type: 'branch',
    accent: '#2dd4bf',
    metal: 'platinum',
  },
  // 21. BEST SB 2011
  {
    id: 'best-sb-2011',
    year: '2011',
    category: 'BRANCH EXCELLENCE',
    title: 'Best Student Branch Award',
    issuer: 'IEEE',
    description:
      'Recognized for stellar operational vitality, high-impact student engagement, and pioneering technical workshops that set benchmark standards.',
    highlight: true,
    type: 'branch',
    accent: '#34d399',
    metal: 'platinum',
  },
];

const metalGradients = {
  gold: 'from-amber-400/20 via-yellow-500/5 to-[#080b14] border-amber-400/35 hover:border-amber-300/70',
  platinum: 'from-slate-200/15 via-white/5 to-[#080b14] border-white/20 hover:border-white/50',
  sapphire: 'from-sky-500/20 via-blue-500/5 to-[#080b14] border-sky-400/35 hover:border-sky-300/70',
  emerald: 'from-emerald-500/20 via-teal-500/5 to-[#080b14] border-emerald-400/35 hover:border-emerald-300/70',
  bronze: 'from-rose-500/15 via-orange-500/5 to-[#080b14] border-rose-400/30 hover:border-rose-300/60',
};

const metalTagColors = {
  gold: 'text-amber-300 bg-amber-400/15 border-amber-400/40',
  platinum: 'text-slate-200 bg-white/10 border-white/25',
  sapphire: 'text-sky-300 bg-sky-400/15 border-sky-400/40',
  emerald: 'text-emerald-300 bg-emerald-400/15 border-emerald-400/40',
  bronze: 'text-rose-300 bg-rose-400/15 border-rose-400/40',
};

export default function AwardsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Hook scroll progress to the outer 300vh track
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Smooth buttery spring physics for horizontal translation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    restDelta: 0.0005,
  });

  // Translates the horizontal track from right to left as user scrolls down
  // 21 awards = approx ~80% of track length needs to scroll through view
  const x = useTransform(smoothProgress, [0, 1], ['0%', '-83%']);

  return (
    <section
      ref={containerRef}
      id="awards"
      className="relative h-[340vh] bg-[#05070c] text-[#f4f4f7]"
    >
      {/* ── STICKY VIEWPORT PINNED TO FULL SCREEN ── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-8 md:py-12 select-none border-b border-white/[0.08]">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-amber-500/[0.03] rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/3 w-[500px] h-[500px] bg-sky-500/[0.03] rounded-full blur-[160px] pointer-events-none" />

        {/* ── TOP SECTION HEADER & SCROLL TELEMETRY ── */}
        <div className="max-w-[92rem] w-full mx-auto px-6 sm:px-12 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 z-20">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-amber-300">
                Hall of Distinction • 1999–2026
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase font-display tracking-tight text-white leading-none">
              Awards &amp; Honours
            </h2>
          </div>

          {/* Interactive Scroll Guide & Visual Runway Indicator */}
          <div className="flex items-center gap-4 self-stretch sm:self-auto justify-between sm:justify-end">
            <div className="space-y-1 text-right">
              <div className="flex items-center gap-2 text-[11px] font-mono text-white/50">
                <span className="text-amber-300 font-bold">SCROLL DOWN</span>
                <span>TO EXPLORE RUNWAY</span>
                <span className="text-amber-400 font-bold animate-pulse">➔</span>
              </div>
              <div className="w-44 sm:w-64 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
                  className="w-full h-full bg-gradient-to-r from-amber-400 via-sky-400 to-amber-300 rounded-full"
                />
              </div>
            </div>

            <span className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-white/80 font-bold shrink-0">
              21 Honours
            </span>
          </div>
        </div>

        {/* ── CONTINUOUS SCROLL-LINKED HORIZONTAL AWARDS RUNWAY ── */}
        <div className="relative w-full my-auto overflow-hidden py-4 z-10">
          <motion.div
            style={{ x }}
            className="flex items-stretch gap-6 sm:gap-8 px-6 sm:px-16 will-change-transform"
          >
            {AWARDS_DATA.map((award, idx) => {
              const isMerwin = award.id === 'merwin';

              // ── CARD 1: EXPANSIVE MERWIN GLOBAL SCHOLARSHIP HERO CARD ──
              if (isMerwin) {
                return (
                  <div
                    key={award.id}
                    className="w-[85vw] sm:w-[680px] md:w-[760px] shrink-0 rounded-[34px] bg-gradient-to-br from-[#121728] via-[#0a0e1a] to-[#04060c] border border-amber-400/40 p-7 sm:p-9 md:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.9)] flex flex-col justify-between relative overflow-hidden group"
                  >
                    {/* Background Index Watermark */}
                    <span className="absolute -top-6 -right-2 text-[130px] font-display font-black text-amber-400/[0.04] select-none pointer-events-none leading-none">
                      01
                    </span>

                    <div className="space-y-5 relative z-10">
                      <div className="flex items-center justify-between gap-3">
                        <span className="px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-[10px] font-mono font-bold text-amber-300 uppercase tracking-widest flex items-center gap-1.5">
                          <span>👑</span>
                          <span>Global Premier Distinction</span>
                        </span>
                        <span className="text-xs font-mono text-white/50">{award.year}</span>
                      </div>

                      <div>
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-black font-display uppercase tracking-tight text-white leading-tight">
                          {award.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-mono text-amber-300/80 mt-1.5 font-semibold">
                          {award.issuer}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed">
                        {award.description}
                      </p>

                      {/* All 5 Merwin Laureates Integrated Cleanly */}
                      <div className="pt-3 space-y-2">
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-300 font-bold block">
                          NISB Laureates Roster (5 International Winners)
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {award.honourees?.map((laureate, lIdx) => {
                            const [name, role] = laureate.split(' — ');
                            return (
                              <div
                                key={lIdx}
                                className="p-2.5 sm:p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-amber-400/25 transition-all flex items-center justify-between gap-2"
                              >
                                <div className="truncate">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-amber-400 text-xs">★</span>
                                    <span className="text-xs font-bold text-white tracking-tight">
                                      {name}
                                    </span>
                                  </div>
                                  <p className="text-[10px] font-mono text-white/50 pl-3.5 truncate">
                                    {role}
                                  </p>
                                </div>
                                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/10 text-white/70 shrink-0">
                                  #{lIdx + 1}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 mt-6 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/50 relative z-10">
                      <span className="uppercase tracking-widest text-amber-300 font-bold">
                        ✦ IEEE Computer Society International Award
                      </span>
                      <span>NISB PREMIER</span>
                    </div>
                  </div>
                );
              }

              // ── REGULAR TACTILE AWARDS CARDS ──
              return (
                <div
                  key={award.id}
                  className={`w-[78vw] sm:w-[380px] md:w-[420px] shrink-0 rounded-[30px] bg-gradient-to-br ${metalGradients[award.metal]} p-7 md:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.85)] relative overflow-hidden group hover:-translate-y-1.5 transition-transform duration-300`}
                >
                  {/* Background Watermark Index */}
                  <span className="absolute -top-3 -right-1 text-[85px] font-display font-black text-white/[0.03] select-none pointer-events-none group-hover:text-white/[0.06] transition-colors leading-none">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="space-y-4 relative z-10">
                    {/* Header: Year Pill & Category */}
                    <div className="flex items-center justify-between gap-3">
                      <span className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase border backdrop-blur-md ${metalTagColors[award.metal]}`}>
                        {award.year}
                      </span>

                      <span className="text-[9px] font-mono tracking-[0.2em] text-white/40 uppercase font-semibold truncate">
                        {award.category}
                      </span>
                    </div>

                    {/* Medal Laurel Icon */}
                    <div className="w-10 h-10 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/80 group-hover:scale-110 transition-transform">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2l2.4 4.86L20 7.64l-3.6 3.51.85 4.96L12 13.77l-4.25 2.34.85-4.96L5 7.64l5.6-.78L12 2z" />
                      </svg>
                    </div>

                    {/* Title & Issuer */}
                    <div>
                      <h4 className="text-xl sm:text-2xl font-black font-display uppercase tracking-tight text-white leading-tight group-hover:text-amber-200 transition-colors">
                        {award.title}
                      </h4>
                      <p className="text-xs font-mono text-white/50 mt-1.5 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                        <span>{award.issuer}</span>
                      </p>
                    </div>

                    {/* Narrative Description */}
                    <p className="text-xs text-white/70 font-sans leading-relaxed">
                      {award.description}
                    </p>

                    {/* Honouree / Laureate Citation */}
                    {award.honourees && award.honourees.length > 0 && (
                      <div className="pt-3 border-t border-white/10">
                        <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-amber-300/80 font-bold block mb-1">
                          Recipient Citation:
                        </span>
                        <div className="text-[11px] font-mono text-white/90 bg-white/[0.04] border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-2">
                          <span className="text-amber-400">★</span>
                          <span className="truncate">{award.honourees.join(', ')}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="pt-4 mt-6 border-t border-white/[0.08] flex items-center justify-between text-[10px] font-mono text-white/40 relative z-10">
                    <span className="uppercase tracking-widest font-medium">NISB • IEEE Distinction</span>
                    <span className="group-hover:translate-x-1 transition-transform text-white/70">✦</span>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* ── BOTTOM CONTINUOUS MARQUEE TICKER ── */}
        <div className="relative overflow-hidden py-3 border-y border-white/[0.08] bg-white/[0.01] w-full z-20">
          <div className="flex items-center gap-8 whitespace-nowrap animate-[marquee_30s_linear_infinite]">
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
              '25+ YEARS OF CONTINUOUS RECOGNIZED ENGINEERING DISTINCTION',
              '•',
            ].map((text, idx) => (
              <span
                key={idx}
                className="text-[10px] font-mono font-medium tracking-[0.25em] text-white/40 uppercase"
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
