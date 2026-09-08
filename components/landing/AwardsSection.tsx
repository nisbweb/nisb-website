'use client';

import React, { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';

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
  // ─────────────────────────────────────────────
  // GLOBAL & MAJOR DISTINCTIONS
  // ─────────────────────────────────────────────
  {
    id: 'merwin',
    year: '2018–2026',
    category: 'GLOBAL SCHOLARSHIP',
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
      'Honoured at the 2025 AGM for continuous regional mentorship, pioneering technical bootcamps, and exemplary volunteer mobilization across Mysuru.',
    highlight: true,
    type: 'branch',
    accent: '#eab308',
    metal: 'gold',
  },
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

  // ─────────────────────────────────────────────
  // DIGITAL & CHAPTER EXCELLENCE
  // ─────────────────────────────────────────────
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
      'Dr. Shashidhara H R was honoured for extraordinary academic guidance, research mentorship, and continuous student branch empowerment.',
    highlight: true,
    type: 'individual',
    accent: '#facc15',
    metal: 'gold',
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
    metal: 'bronze',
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
    metal: 'gold',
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
    metal: 'bronze',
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
    metal: 'sapphire',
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
    metal: 'sapphire',
  },
];

const YEAR_FILTERS = [
  { id: 'ALL', label: 'All Distinctions' },
  { id: 'Scholarships', label: '⭐ Scholarships' },
  { id: '2025', label: '2025' },
  { id: '2024', label: '2024' },
  { id: '2023–24', label: '2023–24' },
  { id: '2018–22', label: '2018–22' },
  { id: 'Legacy', label: 'Legacy (2011–15)' },
];

// ─────────────────────────────────────────────────────────────
// 3D TACTILE VAULT CARD WITH REAL-TIME MOUSE REFLECTION
// ─────────────────────────────────────────────────────────────
function VaultAwardCard({ award, index }: { award: AwardItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 220, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 220, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set((mouseX / rect.width) - 0.5);
    y.set((mouseY / rect.height) - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Bespoke Metal Styling Tokens
  const metalGradients = {
    gold: 'from-amber-400/20 via-yellow-500/5 to-transparent border-amber-400/30 hover:border-amber-300/60',
    platinum: 'from-slate-200/15 via-white/5 to-transparent border-white/20 hover:border-white/50',
    sapphire: 'from-sky-500/20 via-blue-500/5 to-transparent border-sky-400/30 hover:border-sky-300/60',
    emerald: 'from-emerald-500/20 via-teal-500/5 to-transparent border-emerald-400/30 hover:border-emerald-300/60',
    bronze: 'from-rose-500/15 via-orange-500/5 to-transparent border-rose-400/25 hover:border-rose-300/50',
  };

  const metalTagColors = {
    gold: 'text-amber-300 bg-amber-400/10 border-amber-400/30',
    platinum: 'text-slate-200 bg-white/10 border-white/20',
    sapphire: 'text-sky-300 bg-sky-400/10 border-sky-400/30',
    emerald: 'text-emerald-300 bg-emerald-400/10 border-emerald-400/30',
    bronze: 'text-rose-300 bg-rose-400/10 border-rose-400/30',
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '150px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`group relative rounded-[28px] bg-gradient-to-br from-[#0c0f18] to-[#06080e] border ${metalGradients[award.metal]} p-7 flex flex-col justify-between overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.95)] transition-all duration-300`}
    >
      {/* Background Architectural Index Watermark */}
      <span className="absolute -top-4 -right-2 text-[80px] font-display font-black text-white/[0.03] select-none pointer-events-none group-hover:text-white/[0.06] transition-colors leading-none">
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* Dynamic Cursor Light Glint */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(255,255,255,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="space-y-4 relative z-10">
        {/* Card Header: Year Pill & Category */}
        <div className="flex items-center justify-between gap-3">
          <span className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase border backdrop-blur-md ${metalTagColors[award.metal]}`}>
            {award.year}
          </span>

          <span className="text-[9px] font-mono tracking-[0.2em] text-white/40 uppercase font-semibold">
            {award.category}
          </span>
        </div>

        {/* Sculptural Laurel Medal Icon */}
        <div className="w-10 h-10 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/80 group-hover:scale-110 group-hover:text-white transition-all duration-300 shadow-sm">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2l2.4 4.86L20 7.64l-3.6 3.51.85 4.96L12 13.77l-4.25 2.34.85-4.96L5 7.64l5.6-.78L12 2z" />
          </svg>
        </div>

        {/* Award Title & Issuer */}
        <div>
          <h4 className="text-lg sm:text-xl font-black font-display uppercase tracking-tight text-white group-hover:text-[var(--star-white)] transition-colors leading-snug">
            {award.title}
          </h4>
          <p className="text-xs font-mono text-white/50 mt-1.5 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            <span>{award.issuer}</span>
          </p>
        </div>

        {/* Narrative Description */}
        <p className="text-xs text-white/70 font-sans leading-relaxed pt-1">
          {award.description}
        </p>

        {/* Honourees / Individual Citations */}
        {award.honourees && award.honourees.length > 0 && award.id !== 'merwin' && (
          <div className="pt-3 border-t border-white/10">
            <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-amber-300/80 font-bold block mb-1">
              Laureate Distinction:
            </span>
            <div className="text-[11px] font-mono text-white/90 bg-white/[0.04] border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-2">
              <span className="text-amber-400">★</span>
              <span>{award.honourees.join(', ')}</span>
            </div>
          </div>
        )}
      </div>

      {/* Card Footer: Formal Seal */}
      <div className="pt-4 mt-6 border-t border-white/[0.08] flex items-center justify-between text-[10px] font-mono text-white/40 relative z-10">
        <span className="uppercase tracking-widest font-medium">NISB • IEEE Distinction</span>
        <span className="group-hover:translate-x-1 transition-transform text-white/70">✦</span>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN ARTIST-DIRECTED AWARDS SECTION
// ─────────────────────────────────────────────────────────────
export default function AwardsSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL');
  const [activeLaureateIdx, setActiveLaureateIdx] = useState<number | null>(null);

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
      className="premium-section py-20 md:py-32 bg-[#04060a] text-[#f4f4f7] relative overflow-hidden border-b border-white/[0.08]"
    >
      {/* Dynamic Ambient Optical Atmosphere */}
      <div className="absolute top-1/4 right-0 w-[700px] h-[500px] bg-gradient-to-b from-amber-500/[0.06] to-transparent rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[700px] h-[500px] bg-gradient-to-t from-sky-500/[0.05] to-transparent rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-[88rem] mx-auto px-4 md:px-10 relative z-10 space-y-16">
        {/* ── 1. CINEMATIC MONUMENTAL HEADER ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/[0.08]">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-300 font-bold">
                The Vault of Accolades • Est. 1999
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase font-display tracking-tight text-white leading-none">
              Awards &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-amber-400">Honours</span>
            </h2>

            <p className="text-sm sm:text-base text-white/60 font-sans leading-relaxed max-w-2xl">
              From global IEEE Computer Society distinctions to regional large student branch championships, explore twenty-five years of unrelenting engineering distinction.
            </p>
          </div>

          {/* Quick Stat Badges */}
          <div className="flex items-center gap-4 flex-wrap self-start lg:self-end">
            <div className="px-5 py-3 rounded-2xl bg-gradient-to-br from-white/[0.06] to-white/[0.01] border border-white/15 backdrop-blur-md">
              <span className="block text-2xl font-black font-display text-amber-300">5</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 font-semibold">Global Merwin Scholars</span>
            </div>
            <div className="px-5 py-3 rounded-2xl bg-gradient-to-br from-white/[0.06] to-white/[0.01] border border-white/15 backdrop-blur-md">
              <span className="block text-2xl font-black font-display text-white">21+</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 font-semibold">Section &amp; Global Awards</span>
            </div>
          </div>
        </div>

        {/* ── 2. HERO MONUMENT: RICHARD E. MERWIN GLOBAL SCHOLARSHIP LAUREATES VAULT ── */}
        {merwinAward && (
          <div className="relative rounded-[36px] bg-gradient-to-br from-[#0e1322] via-[#090d16] to-[#04060b] border border-amber-400/30 p-8 sm:p-12 md:p-14 shadow-[0_30px_90px_rgba(0,0,0,0.95)] overflow-hidden group">
            {/* Ambient Radial Foil Glint */}
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-1000" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative z-10">
              {/* Left Column: Monument Citation */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-400/20 to-yellow-500/20 border border-amber-400/40 text-[10px] font-mono font-bold text-amber-300 uppercase tracking-widest flex items-center gap-1.5">
                    <span>👑</span>
                    <span>Global Premier Distinction</span>
                  </span>
                  <span className="text-xs font-mono text-white/40">2018–2026</span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-3xl sm:text-4xl md:text-5xl font-black font-display uppercase tracking-tight text-white leading-tight">
                    Richard E. Merwin Scholarship
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-amber-300/90 font-semibold">
                    IEEE Computer Society (Global Headquarters)
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed">
                  The most prestigious student accolade conferred worldwide by the IEEE Computer Society. Recognizes peerless academic standing, branch stewardship, and technical contribution.
                </p>

                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-white/40 block">
                      Total NISB Recipients
                    </span>
                    <span className="text-xl font-bold font-display text-white">
                      5 International Laureates
                    </span>
                  </div>
                  <div className="text-2xl">🎖️</div>
                </div>
              </div>

              {/* Right Column: Interactive Constellation of all 5 Merwin Laureates */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-300 font-bold">
                    Laureates Hall of Honor
                  </span>
                  <span className="text-[10px] font-mono text-white/40">
                    Hover card to spotlight
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {merwinAward.honourees?.map((laureate, idx) => {
                    const [name, tenure] = laureate.split(' — ');
                    const isHovered = activeLaureateIdx === idx;
                    return (
                      <div
                        key={idx}
                        onMouseEnter={() => setActiveLaureateIdx(idx)}
                        onMouseLeave={() => setActiveLaureateIdx(null)}
                        className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                          isHovered
                            ? 'bg-amber-400/15 border-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.3)] scale-[1.02]'
                            : 'bg-white/[0.03] border-white/10 hover:border-amber-400/40 hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-amber-400 text-sm font-bold">★</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-white/80 font-semibold">
                            {idx === 4 ? 'Current Laureate' : `Laureate #${idx + 1}`}
                          </span>
                        </div>

                        <h5 className="text-base font-bold text-white mt-2 font-display">
                          {name}
                        </h5>

                        <p className="text-[11px] font-mono text-white/60 mt-0.5">
                          {tenure}
                        </p>
                      </div>
                    );
                  })}

                  {/* Bangalore Section Student Scholarship Feature Card */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-500/10 to-blue-500/5 border border-sky-400/30 hover:border-sky-400 transition-all sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sky-400">◆</span>
                        <span className="text-sm font-bold text-white font-display">
                          Madhusudan Joshi
                        </span>
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-sky-400/20 text-sky-300 font-bold">
                          Chairperson (2021–22)
                        </span>
                      </div>
                      <p className="text-xs font-mono text-sky-200/70">
                        IEEE Bangalore Section Student Scholarship Recipient
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest block">Session</span>
                      <span className="text-xs font-mono font-bold text-white">2021–22</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── 3. INTERACTIVE CATEGORY RUNWAY & SEARCH FILTERS ── */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              {YEAR_FILTERS.map((f) => {
                const isActive = selectedFilter === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFilter(f.id)}
                    className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-300 border ${
                      isActive
                        ? 'bg-[var(--star-white)] text-[var(--void)] font-black border-white shadow-[0_0_20px_rgba(255,255,255,0.4)] scale-105'
                        : 'bg-white/[0.03] text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-mono text-white/40 font-medium">
              Showing {filteredAwards.length} of {AWARDS_DATA.length} distinctions
            </span>
          </div>

          {/* ── 4. RESPONSIVE 3D TACTILE EXHIBITION MASONRY / GRID ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredAwards.map((award, idx) => (
                <VaultAwardCard key={award.id} award={award} index={idx} />
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* ── 5. ARCHITECTURAL LEDGER MARQUEE ── */}
        <div className="relative overflow-hidden py-5 border-y border-white/10 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent rounded-2xl">
          <div className="flex items-center gap-8 whitespace-nowrap animate-[marquee_30s_linear_infinite]">
            {[
              'RICHARD E. MERWIN GLOBAL SCHOLARSHIP RECIPIENTS',
              '✦',
              'OUTSTANDING LARGE STUDENT BRANCH BANGALORE SECTION',
              '✦',
              'BEST STUDENT BRANCH CHAPTER CASS 2024',
              '✦',
              'BEST STUDENT BRANCH CHAPTER GRSS 2024',
              '✦',
              'OUTSTANDING STUDENT BRANCH CHAPTER CS 2025',
              '✦',
              'TOP 25 STUDENT BRANCH BANGALORE SECTION',
              '✦',
              'IEEE MYSURU SUBSECTION EXCELLENCE',
              '✦',
              '25+ YEARS OF CONTINUOUS RECOGNIZED ENGINEERING DISTINCTION',
              '✦',
            ].map((text, idx) => (
              <span
                key={idx}
                className="text-xs font-mono font-bold tracking-[0.25em] text-white/40 uppercase hover:text-white transition-colors"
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
